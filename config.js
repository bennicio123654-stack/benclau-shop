// ===== CONFIGURACIÓN DE LA TIENDA =====
// Este es el único archivo que hace falta tocar para personalizarla.
window.CONFIG = {
  nombre: "Benclau Shop",
  lema: { es: "Perfumes, ropa y más, directo a tu puerta", en: "Fragrances, clothing and more, straight to your door" },

  // WhatsApp con código de país, sin + ni espacios
  whatsapp: "5493814629175",
  email: "",

  // ---- Cobros ----
  // Argentina: transferencia al CVU de Mercado Pago
  cvu: "0000003100107887024995",
  alias: "",                 // opcional: tu alias de Mercado Pago
  // Argentina: link de pago de Mercado Pago para pagar con tarjeta (opcional)
  mercadoPagoLink: "",
  // EE.UU. y Europa: tu usuario de PayPal.me (solo el usuario, ej: "benclaushop")
  paypalUsuario: "",

  // Para Europa: 1 dólar = X euros. Para productos sin precio en pesos: 1 dólar = X pesos.
  tipoCambio: { ARS: 1450, EUR: 0.93 },

  envio: {
    AR: { es: "Envío gratis a todo el país por OCA, Andreani o Correo Argentino. Llega en 3 a 7 días hábiles con seguimiento.",
          en: "Free shipping nationwide. Arrives in 3–7 business days with tracking." },
    US: { es: "Envío gratis desde depósitos en EE.UU. Llega en 3 a 8 días hábiles con seguimiento.",
          en: "Free shipping from US warehouses. Arrives in 3–8 business days with tracking." },
    EU: { es: "Envío gratis desde depósitos en Europa. Llega en 4 a 10 días hábiles con seguimiento.",
          en: "Free shipping from European warehouses. Arrives in 4–10 business days with tracking." }
  }
};
