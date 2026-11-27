// ===== CONFIGURACIÓN DE LA TIENDA =====
// Este es el único archivo que hace falta tocar para personalizarla.
window.CONFIG = {
  nombre: "Benclau Shop",
  lema: { es: "Ropa, tecnología y más, directo a tu puerta", en: "Clothing, tech and more, straight to your door" },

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
    AR: { es: "Envío internacional gratis con seguimiento. Llega en 15 a 45 días hábiles.",
          en: "Free international shipping with tracking. Arrives in 15–45 business days." },
    US: { es: "Envío gratis con seguimiento. Llega en 7 a 13 días hábiles.",
          en: "Free tracked shipping. Arrives in 7–13 business days." },
    EU: { es: "Envío gratis con seguimiento. Llega en 7 a 15 días hábiles.",
          en: "Free tracked shipping. Arrives in 7–15 business days." }
  }
};
