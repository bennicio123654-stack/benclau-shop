{
const C = window.CONFIG, ALL = window.PRODUCTOS;
const $ = s => document.querySelector(s);
const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
};

// ---------- textos ----------
const T = {
  en: { cart:"Cart", hp:"Everyday clothing, tech and useful things, shipped straight from the supplier with tracking.",
    see:"Shop now", track:"Tracked", cat:"Products",
    t1:"Tracked shipping", t1p:"You get a code to follow your parcel to your door.",
    t2:"Secure payment", t2p:"Pay by transfer or Mercado Pago in Argentina, or PayPal anywhere else. We never see your card details.",
    t3:"WhatsApp support", t3p:"A real person answers before and after your purchase.",
    faq:"FAQ", q1:"How long does delivery take?", q2:"Can I return a product?",
    a2:"Yes. See the returns policy below. Message us and we'll fix it.",
    q4:"How do I pay?", a4:"At checkout choose bank transfer or Mercado Pago (Argentina) or PayPal (US and Europe). You can also confirm on WhatsApp.",
    legal:"Legal", total:"Total", buy:"Checkout", fname:"Full name", femail:"Email", fphone:"Phone",
    faddr:"Full address (street, number, city, postcode, country)", confirm:"Place order",
    add:"Add to cart", added:"Added to cart", empty:"Your cart is empty.", all:"All", hogar:"Home", viaje:"Travel", tecnologia:"Tech", ropa:"Clothing", talle:"Size", color:"Color", nostock:"That combination is not available",
    cvu:"Bank transfer to CVU", mp:"Mercado Pago (card)", pp:"PayPal", wa:"Confirm on WhatsApp", missing:"Please fill in name, email and address.",
    sent:"Order ready. Here is the summary:", copy:"Copy summary", copied:"Copied",
    paycvu:"Transfer the total to this CVU and send the receipt on WhatsApp with your order number:",
    nopay:"Send us this summary on WhatsApp and we'll reply with the payment link.",
    open:"Pay now", openwa:"Send on WhatsApp", contact:"Contact", rights:"All rights reserved.",
    regret:"Cancellation button", regretp:"You can cancel your purchase within 10 calendar days of receiving it. Send us your order number and we'll give you a tracking code within 24 hours.",
    regretbtn:"Cancel my purchase on WhatsApp", consumer:"Consumer protection: file a complaint here" },
  es: { add:"Agregar al carrito", added:"Agregado al carrito", empty:"Tu carrito está vacío.", all:"Todo", hogar:"Hogar", viaje:"Viaje", tecnologia:"Tecnología", ropa:"Ropa", talle:"Talle", color:"Color", nostock:"Esa combinación no está disponible",
    cvu:"Transferencia a CVU", mp:"Mercado Pago (tarjeta)", pp:"PayPal", wa:"Confirmar por WhatsApp", missing:"Completá nombre, email y dirección.",
    sent:"Pedido listo. Este es el resumen:", copy:"Copiar resumen", copied:"Copiado",
    paycvu:"Transferí el total a este CVU y mandanos el comprobante por WhatsApp con tu número de pedido:",
    nopay:"Mandanos este resumen por WhatsApp y te respondemos con el link de pago.",
    open:"Ir a pagar", openwa:"Enviar por WhatsApp", contact:"Contacto", rights:"Todos los derechos reservados.",
    regret:"Botón de arrepentimiento", regretp:"Podés arrepentirte de tu compra dentro de los 10 días corridos desde que la recibís. Mandanos tu número de pedido y en 24 horas te damos un código de trámite.",
    regretbtn:"Arrepentirme por WhatsApp", consumer:"Defensa de las y los consumidores: para reclamos ingresá acá" }
};
const ES = {}; document.querySelectorAll('[data-t]').forEach(n => ES[n.dataset.t] = n.textContent);
const t = k => (lang === 'en' ? T.en[k] : (T.es[k] || ES[k])) || ES[k] || k;

// ---------- legales ----------
const LEGAL = {
  es: [
    ["Términos y condiciones", `Benclau Shop vende productos nuevos que despacha el proveedor directamente a tu domicilio. Los precios están expresados en la moneda elegida e incluyen impuestos y envío. El pedido queda confirmado cuando se acredita el pago. Si un producto se queda sin stock después de tu compra, te avisamos y te devolvemos el 100% de lo pagado. Las imágenes son ilustrativas.`],
    ["Envíos", `Argentina: ${C.envio.AR.es} Estados Unidos: ${C.envio.US.es} Europa: ${C.envio.EU.es} Te mandamos el código de seguimiento por WhatsApp o email cuando sale el paquete.`],
    ["Cambios y devoluciones", `Argentina: tenés derecho a arrepentirte de la compra dentro de los 10 días corridos desde que recibís el producto (art. 34 de la Ley 24.240), sin costo para vos. El producto tiene que estar sin uso y en su empaque. Cambios de talle: 30 días. Si un producto llega fallado o dañado, lo cambiamos o te devolvemos el dinero. Unión Europea: 14 días de desistimiento desde la entrega. Estados Unidos: 30 días para devoluciones. Para iniciar un cambio o devolución escribinos por WhatsApp.`],
    ["Privacidad", `Usamos tus datos (nombre, email, teléfono y dirección) solo para procesar y entregar tu pedido; los compartimos únicamente con el proveedor y la empresa de correo. No los vendemos ni los usamos para publicidad de terceros. Podés pedir verlos, corregirlos o borrarlos escribiéndonos (Ley 25.326 en Argentina; RGPD en la Unión Europea). El carrito se guarda solo en tu navegador.`]
  ],
  en: [
    ["Terms and conditions", `Benclau Shop sells new products shipped by the supplier straight to your address. Prices are shown in the selected currency and include taxes and shipping. Your order is confirmed once payment is received. If an item goes out of stock after you buy it, we let you know and refund 100%. Images are for illustration.`],
    ["Shipping", `Argentina: ${C.envio.AR.en} United States: ${C.envio.US.en} Europe: ${C.envio.EU.en} We send the tracking code by WhatsApp or email once your parcel ships.`],
    ["Returns and exchanges", `European Union: 14-day right of withdrawal from delivery. United States: 30 days for returns. Argentina: 10 calendar days to cancel from delivery (Law 24.240, art. 34), free of charge. Items must be unused and in their packaging. Size exchanges: 30 days. If an item arrives faulty or damaged, we replace it or refund you. Message us on WhatsApp to start a return.`],
    ["Privacy", `We use your data (name, email, phone and address) only to process and deliver your order, and share it only with the supplier and the carrier. We never sell it or use it for third-party advertising. You can ask to see, correct or delete it by messaging us (GDPR in the European Union; Law 25.326 in Argentina). Your cart is stored only in your browser.`]
  ]
};

// ---------- estado ----------
const guessRegion = () => { const l = (navigator.language || '').toLowerCase();
  if (l.endsWith('-us')) return 'US';
  if (/^(de|fr|it|pt|nl)|-es$|-de$|-fr$|-it$/.test(l)) return 'EU'; return 'AR'; };
let region = store.get('region', guessRegion());
let lang = store.get('lang', (navigator.language || 'es').startsWith('en') ? 'en' : 'es');
let cart = store.get('cart2', {});
let filter = 'all';
const CUR = { AR:'ARS', US:'USD', EU:'EUR' };
const P = () => ALL.filter(p => !p.regiones || p.regiones.includes(region));

const val = (p, k) => {
  if (region === 'AR') return p[k + 'Ars'] != null ? p[k + 'Ars'] : (p[k] ? Math.round(p[k] * C.tipoCambio.ARS / 100) * 100 : 0);
  if (region === 'EU') return p[k + 'Eur'] != null ? p[k + 'Eur'] : (p[k] ? Math.round(p[k] * C.tipoCambio.EUR) - 0.01 : 0);
  return p[k] || 0;
};
const fmt = v => {
  const cur = CUR[region];
  return new Intl.NumberFormat(cur === 'ARS' ? 'es-AR' : cur === 'EUR' ? 'es-ES' : 'en-US',
    { style:'currency', currency:cur, maximumFractionDigits: cur === 'ARS' ? 0 : 2 }).format(v);
};
const money = (p, k = 'precio') => fmt(val(p, k));

// ---------- dibujos ----------
const art = (k, c) => {
  const s = `<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="108" rx="38" ry="6" fill="#000" opacity=".12"/>`;
  const d = {
    lampara:`<circle cx="60" cy="54" r="40" fill="${c}"/><circle cx="46" cy="44" r="7" fill="#000" opacity=".08"/><circle cx="72" cy="66" r="10" fill="#000" opacity=".08"/><circle cx="70" cy="38" r="4" fill="#000" opacity=".08"/><path d="M30 34a40 40 0 0 1 30-20" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/><rect x="44" y="94" width="32" height="10" rx="3" fill="#6b4a2a"/>`,
    botella:`<rect x="46" y="10" width="28" height="14" rx="4" fill="#1b1712"/><rect x="38" y="22" width="44" height="82" rx="14" fill="${c}"/><rect x="38" y="52" width="44" height="14" fill="#000" opacity=".1"/><rect x="45" y="30" width="6" height="64" rx="3" fill="#fff" opacity=".55"/>`,
    auriculares:`<rect x="22" y="58" width="76" height="44" rx="22" fill="#f2f2f2"/><rect x="22" y="58" width="76" height="12" rx="6" fill="#000" opacity=".08"/><path d="M40 20c12 0 14 10 14 18v24h-10V40c0-6-2-10-8-10z" fill="${c}"/><path d="M80 20c-12 0-14 10-14 18v24h10V40c0-6 2-10 8-10z" fill="${c}"/><circle cx="36" cy="26" r="10" fill="${c}"/><circle cx="84" cy="26" r="10" fill="${c}"/><circle cx="33" cy="23" r="3" fill="#fff" opacity=".7"/>`,
    reloj:`<rect x="44" y="6" width="32" height="108" rx="10" fill="#1b1712"/><rect x="30" y="30" width="60" height="60" rx="16" fill="#2b2620"/><rect x="36" y="36" width="48" height="48" rx="11" fill="${c}"/><path d="M44 62h8l4-10 6 18 4-8h10" stroke="#1b1712" stroke-width="3.5" fill="none" stroke-linejoin="round"/>`,
    mochila:`<path d="M44 26c0-12 32-12 32 0" stroke="#1b1712" stroke-width="6" fill="none"/><rect x="26" y="26" width="68" height="78" rx="20" fill="${c}"/><rect x="36" y="58" width="48" height="34" rx="10" fill="#000" opacity=".12"/><rect x="36" y="56" width="48" height="4" rx="2" fill="#1b1712"/><rect x="32" y="32" width="8" height="50" rx="4" fill="#fff" opacity=".4"/>`,
    perfume:`<rect x="50" y="12" width="20" height="14" rx="3" fill="#1b1712"/><rect x="54" y="24" width="12" height="10" fill="#c9b27a"/><rect x="26" y="34" width="68" height="70" rx="12" fill="${c}"/><rect x="26" y="34" width="68" height="70" rx="12" fill="#fff" opacity=".18"/><rect x="40" y="58" width="40" height="22" rx="3" fill="#fff" opacity=".85"/><rect x="33" y="40" width="7" height="56" rx="3.5" fill="#fff" opacity=".5"/>`,
    perfume2:`<circle cx="60" cy="18" r="10" fill="#c9b27a"/><rect x="54" y="24" width="12" height="12" fill="#1b1712"/><path d="M60 34c26 0 36 20 36 38s-14 32-36 32-36-14-36-32 10-38 36-38z" fill="${c}"/><path d="M60 34c26 0 36 20 36 38s-14 32-36 32-36-14-36-32 10-38 36-38z" fill="#fff" opacity=".18"/><rect x="44" y="66" width="32" height="16" rx="3" fill="#fff" opacity=".85"/><path d="M36 60c2-10 8-16 14-18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`,
    remera:`<path d="M40 14 22 22 8 46l18 10 8-12v60h52V44l8 12 18-10-14-24-18-8c-4 10-12 14-20 14s-16-4-20-14z" fill="${c}" stroke="#1b1712" stroke-opacity=".15" stroke-width="2"/><path d="M40 14c4 10 12 14 20 14s16-4 20-14" stroke="#1b1712" stroke-opacity=".3" stroke-width="3" fill="none"/>`,
    buzo:`<path d="M42 16 24 24 10 92l16 4 10-46v54h48V50l10 46 16-4-14-68-18-8z" fill="${c}"/><path d="M42 16c0 0 4 24 18 24s18-24 18-24c-4-6-10-8-18-8s-14 2-18 8z" fill="#000" opacity=".18"/><path d="M44 72h32l4 14H40z" fill="#000" opacity=".14"/><path d="M56 40v14M64 40v14" stroke="#fff" stroke-width="2.5" opacity=".8"/>`,
    pantalon:`<path d="M36 10h48l8 92H66L60 40l-6 62H28z" fill="${c}"/><rect x="36" y="10" width="48" height="10" fill="#000" opacity=".18"/><rect x="26" y="50" width="16" height="18" rx="3" fill="#000" opacity=".14"/><rect x="78" y="50" width="16" height="18" rx="3" fill="#000" opacity=".14"/><path d="M28 96h26M66 96h26" stroke="#000" stroke-opacity=".25" stroke-width="6"/>`
  };
  return s + (d[k] || d.lampara) + '</svg>';
};

// ---------- fotos ----------
// Si el producto tiene "fotos", muestra la primera; si no, el dibujo.
const img = p => p.fotos && p.fotos.length ? `<img class="photo" src="${esc(p.fotos[0])}" alt="${esc(p.nombre[lang])}" loading="lazy">` : art(p.dibujo, p.color);

// ---------- render ----------
const name = p => esc(p.nombre[lang]);
const envio = () => C.envio[region][lang];
// Selectores de opciones (color / talle) a partir de las variantes de CJ
const optVals = (p, i) => [...new Set(Object.keys(p.variantes || {}).map(k => k.split('|')[i]))];
const sizeSel = p => !p.opciones ? '' : `<div class="opts">${p.opciones.map((o, i) =>
  `<label>${t(o)}<select class="sel" data-opt="${i}">${optVals(p, i).map(x => `<option>${esc(x)}</option>`).join('')}</select></label>`).join('')}</div>`;
const chosen = (box, p) => p.opciones ? p.opciones.map((o, i) => box.querySelector(`[data-opt="${i}"]`).value).join('|') : '';
const varLabel = v => v ? v.split('|').join(' · ') : '';
const priceRow = p => `<div class="price"><strong>${money(p)}</strong>${val(p, 'antes') ? `<s>${money(p, 'antes')}</s><span class="off">-${Math.round((1 - val(p, 'precio') / val(p, 'antes')) * 100)}%</span>` : ''}</div>`;
const waLink = text => C.whatsapp ? `https://wa.me/${encodeURIComponent(C.whatsapp)}?text=${encodeURIComponent(text)}` : '';

const renderStatic = () => {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(n => n.textContent = t(n.dataset.t));
  document.querySelectorAll('[data-name]').forEach(n => n.textContent = C.nombre);
  $('#h1').textContent = C.lema[lang]; document.title = C.nombre;
  $('#shipline').textContent = envio(); $('#a1').textContent = envio();
  $('#region').value = region; $('#lang').value = lang;
  $('#legales-list').innerHTML = LEGAL[lang].map(([h, b]) => `<details><summary>${esc(h)}</summary><p>${esc(b)}</p></details>`).join('');
  const contact = [C.whatsapp && `WhatsApp: +${esc(C.whatsapp)}`, C.email && `Email: ${esc(C.email)}`].filter(Boolean).join(' · ');
  const regret = waLink(lang === 'en' ? 'Hi! I want to cancel my purchase. Order number: ' : 'Hola, quiero arrepentirme de mi compra. Número de pedido: ');
  $('#foot').innerHTML = `<p><strong>${esc(C.nombre)}</strong> · ${esc(C.lema[lang])}</p>
    ${contact ? `<p>${t('contact')}: ${contact}</p>` : ''}
    <div class="regret"><strong>${t('regret')}</strong><p>${t('regretp')}</p>${regret ? `<a class="rbtn" href="${esc(regret)}" target="_blank" rel="noopener">${t('regretbtn')}</a>` : ''}</div>
    <p><a href="#legales">${t('legal')}</a> · <a href="https://www.argentina.gob.ar/produccion/defensadelconsumidor" target="_blank" rel="noopener">${t('consumer')}</a></p>
    <p>© ${new Date().getFullYear()} ${esc(C.nombre)}. ${t('rights')}</p>`;
};
const renderFilters = () => {
  const cats = ['all', ...new Set(P().map(p => p.categoria))];
  if (!cats.includes(filter)) filter = 'all';
  $('#filters').innerHTML = cats.map(c => `<button class="chip" data-f="${esc(c)}" aria-pressed="${c === filter}">${esc(t(c))}</button>`).join('');
};
const renderGrid = () => {
  $('#grid').innerHTML = P().filter(p => filter === 'all' || p.categoria === filter).map(p => `
    <article class="card">
      <button class="pic" data-open="${esc(p.id)}" aria-label="${name(p)}">${img(p)}</button>
      <div class="body">
        <h3>${name(p)}</h3>
        ${priceRow(p)}
        ${sizeSel(p)}<button class="add" data-add="${esc(p.id)}">${t('add')}</button>
      </div>
    </article>`).join('');
};
const lines = () => Object.entries(cart).map(([k, q]) => { const [id, variante] = k.split('::'); return { k, variante, p: P().find(x => x.id === id), q }; }).filter(l => l.p);
const total = () => lines().reduce((s, l) => s + val(l.p, 'precio') * l.q, 0);
const renderCart = () => {
  const L = lines();
  $('#count').textContent = L.reduce((s, l) => s + l.q, 0);
  $('#items').innerHTML = L.length ? L.map(l => `
    <div class="item"><div class="mini">${img(l.p)}</div>
      <div><strong>${name(l.p)}</strong>${l.variante ? `<br><small>${esc(varLabel(l.variante))}</small>` : ''}<br><span style="white-space:nowrap">${money(l.p)}</span></div>
      <div class="qty"><button data-q="${esc(l.k)}" data-d="-1" aria-label="-">−</button><span>${l.q}</span><button data-q="${esc(l.k)}" data-d="1" aria-label="+">+</button></div>
    </div>`).join('') : `<p class="empty">${t('empty')}</p>`;
  $('#total').textContent = $('#total2').textContent = fmt(total());
  $('#tocheck').disabled = !L.length;
  store.set('cart2', cart);
};
const renderPay = () => {
  const opts = region === 'AR' ? [C.cvu && 'cvu', 'mp', 'wa'].filter(Boolean) : ['pp', 'wa'];
  $('#pay').innerHTML = opts.map((o, i) => `<label><input type="radio" name="pay" value="${o}" ${i ? '' : 'checked'}>${t(o)}</label>`).join('');
};
const renderAll = () => { renderStatic(); renderFilters(); renderGrid(); renderCart(); renderPay(); };

// ---------- acciones ----------
const toast = m => { const n = $('#toast'); n.textContent = m; n.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => n.classList.remove('on'), 1400); };
const open = id => { ['#cart', '#check', '#detail'].forEach(s => $(s).classList.toggle('on', s === id)); $('#shade').classList.toggle('on', !!id); };
const add = (id, variante) => { const k = variante ? id + '::' + variante : id; cart[k] = (cart[k] || 0) + 1; renderCart(); toast(t('added')); };
const showDetail = id => {
  const p = P().find(x => x.id === id); if (!p) return;
  const fotos = p.fotos || [];
  $('#detail').innerHTML = `${fotos.length > 1 ? `<div class="gal">${fotos.map((f, i) => `<img src="${esc(f)}" alt="${name(p)} ${i + 1}">`).join('')}</div>` : `<div class="pic">${img(p)}</div>`}<div class="in">
    <h2>${name(p)}</h2>${priceRow(p)}
    <p style="margin:0">${esc(p.desc[lang])}</p><p class="note" style="margin:0">${esc(envio())}</p>
    ${sizeSel(p)}<button class="add" data-add="${esc(p.id)}">${t('add')}</button>
    <button class="big" data-close>×</button></div>`;
  open('#detail');
};

document.addEventListener('click', e => {
  const b = e.target.closest('button,#shade'); if (!b) return;
  if (b.id === 'shade' || b.hasAttribute('data-close')) return open(null);
  if (b.dataset.add) { const p = P().find(x => x.id === b.dataset.add); if (!p) return; const v = chosen(b.parentNode, p); if (v && !p.variantes[v]) return toast(t('nostock')); return add(p.id, v); }
  if (b.dataset.open) return showDetail(b.dataset.open);
  if (b.dataset.f) { filter = b.dataset.f; renderFilters(); renderGrid(); return; }
  if (b.dataset.q) { const k = b.dataset.q; cart[k] = (cart[k] || 0) + Number(b.dataset.d); if (cart[k] <= 0) delete cart[k]; renderCart(); return; }
  if (b.id === 'opencart') return open('#cart');
  if (b.id === 'tocheck') { $('#result').innerHTML = ''; return open('#check'); }
  if (b.dataset.copy != null) { navigator.clipboard.writeText(b.dataset.copy).then(() => toast(t('copied')), () => {}); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') open(null); });
$('#region').addEventListener('change', e => { region = e.target.value; store.set('region', region); renderAll(); });
$('#lang').addEventListener('change', e => { lang = e.target.value; store.set('lang', lang); renderAll(); });

$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const f = { nombre: $('#f-nombre').value.trim(), email: $('#f-email').value.trim(), tel: $('#f-tel').value.trim(), dir: $('#f-dir').value.trim() };
  if (!f.nombre || !/\S+@\S+\.\S+/.test(f.email) || !f.dir) { $('#result').innerHTML = `<p class="msg">${t('missing')}</p>`; return; }
  const pay = (document.querySelector('[name=pay]:checked') || {}).value;
  const pedido = 'BC-' + Date.now().toString(36).toUpperCase().slice(-6);
  const resumen = [`${C.nombre} · ${lang === 'en' ? 'Order' : 'Pedido'} ${pedido}`,
    ...lines().map(l => `${l.q} x ${l.p.nombre[lang]}${l.variante ? ' (' + varLabel(l.variante) + ')' : ''} (${money(l.p)})`),
    `Total: ${fmt(total())}`, '', `${f.nombre} · ${f.email}${f.tel ? ' · ' + f.tel : ''}`, f.dir, `${lang === 'en' ? 'Payment' : 'Pago'}: ${t(pay)}`].join('\n');
  const wa = waLink(resumen);
  let payUrl = '';
  if (pay === 'mp' && C.mercadoPagoLink) payUrl = C.mercadoPagoLink;
  if (pay === 'pp' && C.paypalUsuario) payUrl = `https://www.paypal.me/${encodeURIComponent(C.paypalUsuario)}/${total().toFixed(2)}${CUR[region]}`;
  const btn = (href, txt, cls) => `<a class="big ${cls}" style="display:grid;place-items:center;text-decoration:none" href="${esc(href)}" target="_blank" rel="noopener">${txt}</a>`;
  let info = '';
  if (pay === 'cvu') info = `<p class="note">${t('paycvu')}</p><div class="msg"><strong>CVU:</strong> ${esc(C.cvu)}${C.alias ? `<br><strong>Alias:</strong> ${esc(C.alias)}` : ''}<br><strong>Total:</strong> ${fmt(total())}</div>`;
  else if (!payUrl) info = `<p class="note">${t('nopay')}</p>`;
  $('#result').innerHTML = `<p><strong>${t('sent')}</strong></p><div class="msg">${esc(resumen)}</div>${info}
    <div style="display:grid;gap:8px">${pay === 'cvu' ? `<button type="button" class="big" data-copy="${esc(C.cvu)}">${lang === 'en' ? 'Copy CVU' : 'Copiar CVU'}</button>` : ''}${payUrl ? btn(payUrl, t('open'), 'alt') : ''}${wa ? btn(wa, t('openwa'), payUrl ? '' : 'alt') : ''}
    <button type="button" class="big" data-copy="${esc(resumen)}">${t('copy')}</button></div>`;
  $('#result').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

renderAll();
}
