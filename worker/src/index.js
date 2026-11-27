// Benclau Shop — motor de pedidos (Cloudflare Worker)
// 1) POST /checkout: recibe el carrito, recalcula precios con el catálogo oficial y crea el pago en Mercado Pago.
// 2) POST /webhook/mp: Mercado Pago avisa el pago; si está aprobado, crea el pedido en CJ Dropshipping.
// 3) GET /pedido?id=...: estado de un pedido (para la página de "gracias").
// Secretos (no están en el código): MP_ACCESS_TOKEN, CJ_API_KEY. Datos en KV: PEDIDOS.

const CJ = 'https://developers.cjdropshipping.com/api2.0/v1/';
const MP = 'https://api.mercadopago.com/';

const json = (data, status = 200, env) => new Response(JSON.stringify(data), {
  status, headers: { 'Content-Type': 'application/json', ...cors(env) }
});
const cors = env => ({
  'Access-Control-Allow-Origin': env?.SITE_ORIGIN || '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
});

// Catálogo oficial: se lee de la propia tienda, así los precios no se pueden falsear desde el navegador.
async function catalogo(env) {
  const r = await fetch(env.SITE_URL + 'productos.js', { cf: { cacheTtl: 300 } });
  const txt = await r.text();
  return JSON.parse(txt.slice(txt.indexOf('['), txt.lastIndexOf(']') + 1));
}

async function cjToken(env) {
  const cached = await env.PEDIDOS.get('cj_token', 'json');
  if (cached && cached.exp > Date.now() + 86400000) return cached.token;
  const r = await fetch(CJ + 'authentication/getAccessToken', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ apiKey: env.CJ_API_KEY })
  }).then(r => r.json());
  if (!r.result) throw new Error('CJ auth: ' + r.message);
  const token = r.data.accessToken;
  await env.PEDIDOS.put('cj_token', JSON.stringify({ token, exp: Date.parse(r.data.accessTokenExpiryDate) || Date.now() + 7 * 86400000 }));
  return token;
}

async function cj(env, path, body) {
  const token = await cjToken(env);
  const r = await fetch(CJ + path, {
    method: body ? 'POST' : 'GET',
    headers: { 'CJ-Access-Token': token, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  return r.json();
}

const PAISES = { AR: 'AR', US: 'US', EU: null };

async function checkout(req, env) {
  const b = await req.json();
  const cat = await catalogo(env);
  const c = b.cliente || {};
  for (const k of ['nombre', 'email', 'direccion', 'ciudad', 'cp', 'pais'])
    if (!c[k] || String(c[k]).length > 200) return json({ error: 'Faltan datos: ' + k }, 400, env);
  if (!Array.isArray(b.items) || !b.items.length || b.items.length > 20) return json({ error: 'Carrito vacío' }, 400, env);

  const items = [], lineas = [];
  for (const it of b.items) {
    const p = cat.find(x => x.id === it.id);
    const q = Math.max(1, Math.min(10, parseInt(it.q) || 1));
    if (!p) return json({ error: 'Producto inexistente' }, 400, env);
    const vid = it.variante ? p.variantes?.[it.variante] : Object.values(p.variantes || {})[0];
    if (!vid) return json({ error: 'Variante inexistente' }, 400, env);
    items.push({ id: p.id, title: `${p.nombre.es}${it.variante ? ' (' + it.variante.replace('|', ' · ') + ')' : ''}`,
      quantity: q, unit_price: p.precioArs, currency_id: 'ARS', picture_url: p.fotos?.[0] });
    lineas.push({ id: p.id, variante: it.variante || '', vid, q, precio: p.precioArs });
  }
  const pedido = 'BC-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
  const total = lineas.reduce((s, l) => s + l.precio * l.q, 0);

  const pref = await fetch(MP + 'checkout/preferences', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + env.MP_ACCESS_TOKEN, 'Content-Type': 'application/json', 'X-Idempotency-Key': pedido },
    body: JSON.stringify({
      items, external_reference: pedido,
      payer: { name: c.nombre, email: c.email },
      back_urls: { success: env.SITE_URL + '#gracias', pending: env.SITE_URL + '#gracias', failure: env.SITE_URL + '#pago-fallido' },
      auto_return: 'approved',
      notification_url: new URL('/webhook/mp', req.url).toString(),
      statement_descriptor: 'BENCLAU SHOP'
    })
  }).then(r => r.json());
  if (!pref.init_point) return json({ error: 'No se pudo crear el pago', detalle: pref.message }, 502, env);

  await env.PEDIDOS.put('pedido:' + pedido, JSON.stringify({
    pedido, estado: 'esperando_pago', creado: new Date().toISOString(), total, moneda: 'ARS', cliente: c, lineas, prefId: pref.id
  }), { expirationTtl: 60 * 60 * 24 * 120 });

  const sandbox = String(env.MP_ACCESS_TOKEN).startsWith('TEST-') || env.MP_MODO === 'prueba';
  return json({ pedido, url: sandbox ? pref.sandbox_init_point : pref.init_point }, 200, env);
}

async function crearPedidoCJ(env, o) {
  const c = o.cliente;
  const pais = c.pais || 'AR';
  // Envío más barato disponible
  let logistic = 'CJPacket Ordinary';
  try {
    const f = await cj(env, 'logistic/freightCalculate', { startCountryCode: 'CN', endCountryCode: pais,
      products: o.lineas.map(l => ({ quantity: l.q, vid: l.vid })) });
    const opts = (f.data || []).sort((a, b) => a.logisticPrice - b.logisticPrice);
    if (opts[0]) logistic = opts[0].logisticName;
  } catch (e) {}
  const body = {
    orderNumber: o.pedido,
    shippingZip: c.cp, shippingCountryCode: pais, shippingCountry: pais,
    shippingProvince: c.provincia || c.ciudad, shippingCity: c.ciudad,
    shippingAddress: c.direccion, shippingCustomerName: c.nombre,
    shippingPhone: c.telefono || '', email: c.email, remark: 'Benclau Shop',
    logisticName: logistic, fromCountryCode: 'CN',
    // 3 = crear el pedido sin pagarlo (lo confirmás vos en CJ). Cambiar a 2 para pagar solo con el saldo.
    payType: parseInt(env.CJ_PAYTYPE || '3'),
    products: o.lineas.map(l => ({ vid: l.vid, quantity: l.q }))
  };
  return cj(env, 'shopping/order/createOrderV2', body);
}

async function webhookMP(req, env) {
  const url = new URL(req.url);
  let id = url.searchParams.get('data.id') || url.searchParams.get('id');
  let tipo = url.searchParams.get('type') || url.searchParams.get('topic');
  try { const b = await req.json(); id = b?.data?.id || id; tipo = b?.type || tipo; } catch (e) {}
  if (tipo !== 'payment' || !id) return new Response('ok');

  // Siempre se consulta el pago a Mercado Pago (no se confía en lo que llega en el aviso)
  const pago = await fetch(MP + 'v1/payments/' + encodeURIComponent(id), {
    headers: { Authorization: 'Bearer ' + env.MP_ACCESS_TOKEN }
  }).then(r => r.json());
  const ref = pago.external_reference;
  if (!ref) return new Response('ok');
  const key = 'pedido:' + ref;
  const o = await env.PEDIDOS.get(key, 'json');
  if (!o) return new Response('ok');

  o.pagoId = pago.id; o.pagoEstado = pago.status;
  if (pago.status === 'approved' && !o.cj && Math.round(pago.transaction_amount) >= Math.round(o.total)) {
    o.estado = 'pagado';
    try {
      const r = await crearPedidoCJ(env, o);
      o.cj = { ok: !!r.result, id: r.data?.orderId || null, mensaje: r.message };
      o.estado = r.result ? 'enviado_a_proveedor' : 'pagado_revisar';
    } catch (e) { o.cj = { ok: false, mensaje: String(e) }; o.estado = 'pagado_revisar'; }
  } else if (pago.status === 'rejected' || pago.status === 'cancelled') o.estado = 'pago_rechazado';
  await env.PEDIDOS.put(key, JSON.stringify(o), { expirationTtl: 60 * 60 * 24 * 120 });
  return new Response('ok');
}

async function estado(req, env) {
  const id = new URL(req.url).searchParams.get('id') || '';
  if (!/^BC-[A-Z0-9]{4,20}$/.test(id)) return json({ error: 'id inválido' }, 400, env);
  const o = await env.PEDIDOS.get('pedido:' + id, 'json');
  if (!o) return json({ error: 'no encontrado' }, 404, env);
  return json({ pedido: o.pedido, estado: o.estado, total: o.total, moneda: o.moneda }, 200, env);
}

// Lista de pedidos para el dueño (protegida con ADMIN_KEY)
async function admin(req, env) {
  if (new URL(req.url).searchParams.get('key') !== env.ADMIN_KEY || !env.ADMIN_KEY) return json({ error: 'no autorizado' }, 401, env);
  const list = await env.PEDIDOS.list({ prefix: 'pedido:' });
  const out = [];
  for (const k of list.keys.slice(-50)) out.push(await env.PEDIDOS.get(k.name, 'json'));
  return json(out.reverse(), 200, env);
}

export default {
  async fetch(req, env) {
    const { pathname } = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(env) });
    try {
      if (pathname === '/checkout' && req.method === 'POST') return await checkout(req, env);
      if (pathname === '/webhook/mp') return await webhookMP(req, env);
      if (pathname === '/pedido') return await estado(req, env);
      if (pathname === '/admin/pedidos') return await admin(req, env);
      return json({ ok: true, servicio: 'Benclau Shop' }, 200, env);
    } catch (e) {
      return json({ error: 'Error interno' }, 500, env);
    }
  }
};
