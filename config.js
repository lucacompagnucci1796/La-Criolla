/* =====================================================================
   LA CRIOLLA · CONFIGURACIÓN EDITABLE
   Aquí se cambian productos, mínimos, plazos, ciudades y números de
   WhatsApp, sin tocar el diseño (styles.css) ni la lógica (script.js).

   Regla del proyecto: lo que está "por definir" NO se inventa.
   Queda como null / marcado como pendiente hasta que se confirme.
   ===================================================================== */
window.LC_CONFIG = {

  /* ---------- Ciudades y números de WhatsApp ----------
     whatsapp: solo dígitos, con código de país (formato wa.me).
     phone: cómo se muestra en la web. */
  defaultCity: "bogota",
  cities: {
    bogota: {
      name: "Bogotá",
      phone: "+57 302 257 4270",
      whatsapp: "573022574270"
    },
    medellin: {
      name: "Medellín",
      phone: "+57 301 806 2703",
      whatsapp: "573018062703"
    }
  },

  /* ---------- Reglas de pedido ----------
     Confirmadas: 3 días de anticipación (pedidos pequeños) y
     1 semana (pedidos grandes). */
  rules: {
    leadDaysSmall: 3,
    leadDaysLarge: 7,

    /* POR DEFINIR: desde cuántas unidades un pedido se considera "grande".
       Mientras sea null, solo se trata como grande si el cliente marca
       "es un pedido para un evento". Ejemplo cuando se defina: 48 */
    largeOrderUnits: null,

    /* Hasta cuántos días hacia adelante se puede elegir fecha. */
    maxAdvanceDays: 120,

    /* Fechas bloqueadas (feriados, descanso, etc.). Formato AAAA-MM-DD.
       Ejemplo: ["2026-12-25", "2027-01-01"] */
    blockedDates: [],

    /* POR DEFINIR: capacidad máxima por fecha (en unidades). Opcional.
       Si una fecha aparece aquí y el pedido la supera, no se puede elegir.
       Ejemplo: { "2026-12-20": 60 }
       Si una fecha no aparece, la web NO afirma que haya cupo: solo muestra
       que cumple el plazo, y la disponibilidad se confirma por WhatsApp. */
    capacityByDate: {}
  },

  /* ---------- Categorías del catálogo ----------
     min: unidades mínimas en TOTAL de la categoría (se pueden combinar
          variedades). minPending: true = mínimo por definir (se puede
          pedir desde 1 y se confirma por WhatsApp). */
  categories: [
    {
      id: "empanadas",
      group: "empanadas",
      kicker: "Saladas · Horneadas",
      name: "Empanadas argentinas horneadas",
      description: "Horneadas, con repulgue argentino. Combina las variedades que quieras dentro de tu pedido.",
      image: "public/images/empanadas-carne-criolla.jpg",
      alt: "Empanadas argentinas horneadas con repulgue, sobre una tabla de madera",
      min: 6,
      minPending: false
    },
    {
      id: "choripan",
      group: "choripan",
      kicker: "Salado · Clásico argentino",
      name: "Choripán con chimichurri",
      description: "El clásico argentino: chorizo en pan crujiente, con chimichurri. Formato de venta y pedido mínimo por confirmar.",
      image: "public/images/choripan-chimichurri.jpg",
      alt: "Choripán en pan crujiente con chimichurri y cebolla morada sobre un plato negro",
      min: null,
      minPending: true
    },
    {
      id: "alfajorcitos",
      group: "panaderia",
      kicker: "Panadería",
      name: "Alfajorcitos de maicena",
      description: "Rellenos de dulce de leche, con terminación tradicional de coco.",
      image: "public/images/alfajorcitos-maicena.jpg",
      alt: "Alfajorcitos de maicena rellenos de dulce de leche y cubiertos de coco rallado",
      min: 6,
      minPending: false
    },
    {
      id: "facturas",
      group: "panaderia",
      kicker: "Panadería argentina",
      name: "Facturas argentinas",
      description: "Facturas con crema pastelera. Las variedades exactas se confirman con cada pedido.",
      image: "public/images/facturas-crema-pastelera.jpg",
      alt: "Facturas argentinas de hojaldre con crema pastelera",
      min: 6,
      minPending: false
    },
    {
      id: "cookies",
      group: "panaderia",
      kicker: "Panadería",
      name: "Cookies artesanales",
      description: "Cookies de estilo artesanal. Los sabores se confirman con cada pedido.",
      image: "public/images/cookies-artesanales.jpg",
      alt: "Cookies artesanales con chips de chocolate, recién horneadas",
      min: 6,
      minPending: false
    },
    {
      id: "torta-caprese",
      group: "panaderia",
      kicker: "Tartas · Sin gluten",
      name: "Tarta caprese",
      description: "Con harina de almendras y chocolate amargo, endulzada con panela. Rinde 8 porciones.",
      image: "public/images/torta-caprese.jpg",
      alt: "Porción de tarta caprese con azúcar impalpable, sobre una mesa de madera",
      min: null,
      minPending: true
    },
    {
      id: "pasta-frola",
      group: "panaderia",
      kicker: "Tartas · Postre tradicional argentino",
      name: "Pasta frola con dulce de guayaba",
      description: "Postre tradicional argentino, relleno de dulce de guayaba.",
      image: "public/images/pasta-frola.jpg",
      alt: "Pasta frola con enrejado de masa y relleno de dulce",
      min: null,
      minPending: true
    },
    {
      id: "torta-cerezas",
      group: "panaderia",
      kicker: "Tortas",
      name: "Torta Selva Negra",
      description: "Bizcochuelo de chocolate, crema chantilly, fresas y cerezas.",
      image: "public/images/torta-chocolate-cerezas.jpg",
      alt: "Torta Selva Negra con crema y cerezas por encima",
      min: null,
      minPending: true
    },
    {
      id: "tarta-chocolate",
      group: "panaderia",
      kicker: "Tortas",
      name: "Torta Cabsha",
      description: "Con arequipe y ganache de chocolate semiamargo.",
      image: "public/images/tarta-chocolate-dulce-de-leche.jpg",
      alt: "Torta Cabsha con ganache de chocolate y arequipe, cortada",
      min: null,
      minPending: true
    },
    {
      id: "pan",
      group: "panaderia",
      kicker: "Panadería",
      name: "Pan integral de masa madre",
      description: "Pan integral de masa madre.",
      image: "public/images/pan-artesanal.jpg",
      alt: "Panes integrales de masa madre sobre una tabla de madera",
      min: null,
      minPending: true
    },
    {
      id: "cocadas",
      group: "panaderia",
      kicker: "Dulces",
      name: "Coquitos",
      description: "Coco rallado, huevos y panela.",
      image: "public/images/cocadas-coco.jpg",
      alt: "Coquitos dorados de coco en un plato de vidrio",
      min: null,
      minPending: true
    },
    {
      id: "tartines",
      group: "compartir",
      kicker: "Saladas · Para reuniones",
      name: "Tartines",
      description: "Tartines de jamón y queso, y de espinaca y queso. Pedido mínimo por confirmar.",
      image: "public/images/tartines-reales.jpg",
      alt: "Tartines gratinados de jamón y queso y de espinaca y queso, servidos en platos blancos",
      min: null,
      minPending: true
    },
    {
      id: "focaccia",
      group: "compartir",
      kicker: "Para compartir",
      name: "Focaccia artesanal",
      description: "Focaccia para compartir. Formato de venta y pedido mínimo por confirmar.",
      image: "public/images/focaccia-artesanal.jpg",
      alt: "Focaccia artesanal con romero sobre una tabla de madera",
      min: null,
      minPending: true
    },
    {
      id: "sandwiches",
      group: "compartir",
      kicker: "Saladas · Para reuniones",
      name: "Sándwiches de focaccia",
      description: "Focaccia rellena, una opción salada para reuniones y eventos. Pedido mínimo por confirmar.",
      image: "public/images/sandwiches-focaccia-jamon-queso.jpg",
      alt: "Sándwiches de focaccia rellenos de jamón y queso",
      min: null,
      minPending: true
    },
    {
      id: "raspaditas",
      group: "compartir",
      kicker: "Tradicional mendocino",
      name: "Raspaditas mendocinas",
      description: "Producto tradicional mendocino. Formato de venta y pedido mínimo por confirmar.",
      image: "public/images/raspaditas-mendocinas.jpg",
      alt: "Raspaditas mendocinas, panes planos y redondos dorados",
      min: null,
      minPending: true
    }
  ],

  /* ---------- Grupos (pestañas del catálogo) ---------- */
  groups: [
    { id: "all", label: "Todo" },
    { id: "empanadas", label: "Empanadas" },
    { id: "choripan", label: "Choripán" },
    { id: "panaderia", label: "Panadería y tortas" },
    { id: "compartir", label: "Para compartir" }
  ],

  /* ---------- Productos ----------
     price: null = "por confirmar" (no se muestra precio).
            Cuando se confirmen, escribe el número en COP (ej. 7500) y
            la web lo mostrará automáticamente.
     available: false lo oculta del pedido sin borrarlo. */
  products: [
    { id: "empanada-carne-criolla", category: "empanadas", name: "Carne", description: "Con especias, cebolla y huevo.", price: 8000, available: true },
    { id: "empanada-espinaca",      category: "empanadas", name: "Espinaca",      description: "Con dos variedades de queso y salsa bechamel.", price: 8000, available: true },
    { id: "empanada-vegetariana",   category: "empanadas", name: "Vegetariana",   description: "", price: null, available: true },
    { id: "empanada-caprese",       category: "empanadas", name: "Caprese",       description: "", price: null, available: true },
    { id: "empanada-queso-cebolla", category: "empanadas", name: "Queso y cebolla", description: "", price: null, available: true },

    { id: "choripan-chimichurri", category: "choripan", name: "Choripán con chimichurri", description: "", price: null, available: true },

    { id: "alfajorcitos-maicena",   category: "alfajorcitos", name: "Alfajorcitos de maicena", description: "Dulce de leche y coco.", price: null, available: true },
    { id: "facturas-crema",         category: "facturas",     name: "Facturas con crema pastelera", description: "", price: null, available: true },
    { id: "cookies-artesanales",    category: "cookies",      name: "Cookies artesanales", description: "", price: null, available: true },

    { id: "torta-caprese",     category: "torta-caprese",   name: "Tarta caprese", description: "", price: null, available: true },
    { id: "pasta-frola",       category: "pasta-frola",     name: "Pasta frola con dulce de guayaba", description: "", price: null, available: true },
    { id: "torta-cerezas",     category: "torta-cerezas",   name: "Torta Selva Negra", description: "", price: null, available: true },
    { id: "tarta-chocolate",   category: "tarta-chocolate", name: "Torta Cabsha", description: "", price: null, available: true },
    { id: "pan-artesanal",     category: "pan",             name: "Pan integral de masa madre", description: "", price: null, available: true },
    { id: "cocadas",           category: "cocadas",         name: "Coquitos", description: "", price: null, available: true },

    { id: "tartin-jamon-queso", category: "tartines", name: "Tartín de jamón y queso", description: "", price: null, available: true },
    { id: "tartin-espinaca-queso", category: "tartines", name: "Tartín de espinaca y queso", description: "", price: null, available: true },

    { id: "focaccia-artesanal",     category: "focaccia",   name: "Focaccia artesanal", description: "", price: null, available: true },
    { id: "sandwich-focaccia",      category: "sandwiches", name: "Sándwich de focaccia", description: "Ejemplo: jamón y queso.", price: null, available: true },
    { id: "raspaditas-mendocinas",  category: "raspaditas", name: "Raspaditas mendocinas", description: "", price: null, available: true }
  ],

  /* ---------- Tipos de ocasión para el formulario de eventos ---------- */
  occasions: [
    "Reunión empresarial",
    "Cumpleaños",
    "Celebración",
    "Encuentro privado",
    "Otro"
  ]
};
