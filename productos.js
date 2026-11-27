// ===== CATÁLOGO =====
// precio / antes: dólares (EE.UU.; Europa se convierte con el tipo de cambio de config.js)
// precioArs / antesArs: pesos para Argentina (si falta, se convierte desde dólares)
// regiones: dónde se muestra el producto (AR, US, EU)
// proveedor: de dónde sale (solo para vos, no se muestra en la tienda)
// fotos: lista de fotos en la carpeta fotos/, ej: fotos: ["fotos/yara-1.jpg", "fotos/yara-2.jpg"]. Sin fotos se muestra el dibujo.
window.PRODUCTOS = [
  // ---------- ROPA (AR: Dropi, a confirmar · EE.UU./Europa: CJ Dropshipping, depósito local) ----------
  {
    id: "remera-oversize", dibujo: "remera", color: "#f4f1ea", categoria: "ropa", regiones: ["AR", "US", "EU"],
    nombre: { es: "Remera oversize de algodón", en: "Oversized Cotton T-shirt" },
    desc: { es: "100% algodón peinado, corte amplio y cuello reforzado. Unisex.",
            en: "100% combed cotton, relaxed fit and reinforced collar. Unisex." },
    precioArs: 17900, antesArs: 23900, precio: 19.9, antes: 29, talles: ["S", "M", "L", "XL", "XXL"],
    proveedor: "AR: Dropi (a confirmar) · US/EU: CJ Dropshipping"
  },
  {
    id: "buzo-capucha", dibujo: "buzo", color: "#5a6b8c", categoria: "ropa", regiones: ["AR", "US", "EU"],
    nombre: { es: "Buzo oversize con capucha", en: "Oversized Hoodie" },
    desc: { es: "Frisa de algodón por dentro, bolsillo canguro y puños elastizados. Unisex.",
            en: "Brushed cotton fleece inside, kangaroo pocket and ribbed cuffs. Unisex." },
    precioArs: 34900, antesArs: 44900, precio: 36.9, antes: 52, talles: ["S", "M", "L", "XL"],
    proveedor: "AR: Dropi (a confirmar) · US/EU: CJ Dropshipping"
  },
  {
    id: "jogger-cargo", dibujo: "pantalon", color: "#7d7a5c", categoria: "ropa", regiones: ["AR", "US", "EU"],
    nombre: { es: "Jogger cargo", en: "Cargo Joggers" },
    desc: { es: "Tela liviana con bolsillos laterales, cintura elástica y puño en el tobillo.",
            en: "Lightweight fabric with side pockets, elastic waist and ankle cuffs." },
    precioArs: 29900, antesArs: 38900, precio: 29.9, antes: 44, talles: ["S", "M", "L", "XL"],
    proveedor: "AR: Dropi (a confirmar) · US/EU: CJ Dropshipping"
  },

  // ---------- OTROS (AR: Dropi, a confirmar · EE.UU./Europa: CJ Dropshipping) ----------
  {
    id: "auriculares-pro", dibujo: "auriculares", color: "#ff8a7a", categoria: "tecnologia", regiones: ["AR", "US", "EU"],
    nombre: { es: "Auriculares inalámbricos", en: "Wireless Earbuds" },
    desc: { es: "Bluetooth 5.3, estuche de carga, 30 horas de batería y resistentes al sudor.",
            en: "Bluetooth 5.3, charging case, 30-hour battery, sweat resistant." },
    precioArs: 24900, antesArs: 34900, precio: 29.9, antes: 49,
    proveedor: "AR: Dropi (a confirmar) · US/EU: CJ Dropshipping"
  },
  {
    id: "reloj-fit", dibujo: "reloj", color: "#9be3c2", categoria: "tecnologia", regiones: ["AR", "US", "EU"],
    nombre: { es: "Reloj inteligente Fit", en: "Fit Smartwatch" },
    desc: { es: "Mide pasos, ritmo cardíaco y sueño. Avisos del celular y 7 días de batería.",
            en: "Tracks steps, heart rate and sleep. Phone alerts and 7-day battery." },
    precioArs: 32900, antesArs: 45900, precio: 34.9, antes: 59,
    proveedor: "AR: Dropi (a confirmar) · US/EU: CJ Dropshipping"
  },
  {
    id: "botella-termica", dibujo: "botella", color: "#7fc8ff", categoria: "hogar", regiones: ["AR", "US", "EU"],
    nombre: { es: "Botella térmica 750 ml", en: "Insulated Bottle 750 ml" },
    desc: { es: "Acero inoxidable de doble pared. Mantiene frío 24 h y caliente 12 h. Sin BPA.",
            en: "Double-wall stainless steel. Keeps cold 24 h and hot 12 h. BPA free." },
    precioArs: 16900, antesArs: 22900, precio: 18.5, antes: 29,
    proveedor: "AR: Dropi (a confirmar) · US/EU: CJ Dropshipping"
  },
  {
    id: "lampara-luna", dibujo: "lampara", color: "#ffd36b", categoria: "hogar", regiones: ["AR", "US", "EU"],
    nombre: { es: "Lámpara Luna 3D", en: "3D Moon Lamp" },
    desc: { es: "Luz cálida regulable con 16 colores y control remoto. Recargable por USB.",
            en: "Dimmable warm light with 16 colors and remote. USB rechargeable." },
    precioArs: 21900, antesArs: 29900, precio: 24.9, antes: 39,
    proveedor: "AR: Dropi (a confirmar) · US/EU: CJ Dropshipping"
  },
  {
    id: "mochila-antirrobo", dibujo: "mochila", color: "#b9b2ff", categoria: "viaje", regiones: ["AR", "US", "EU"],
    nombre: { es: "Mochila antirrobo", en: "Anti-theft Backpack" },
    desc: { es: "Cierre oculto, puerto USB y lugar para notebook de 15,6\". Tela impermeable.",
            en: "Hidden zipper, USB port and room for a 15.6\" laptop. Water-resistant fabric." },
    precioArs: 29900, antesArs: 41900, precio: 32.0, antes: 52,
    proveedor: "AR: Dropi (a confirmar) · US/EU: CJ Dropshipping"
  }
];
