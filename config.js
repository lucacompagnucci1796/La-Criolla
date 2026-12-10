/* =====================================================================
   LA CRIOLLA · CONFIGURACIÓN EDITABLE
   Aquí se cambian productos, PRECIOS, mínimos, plazos, ciudades, números
   de WhatsApp y fechas bloqueadas, sin tocar el diseño (styles.css) ni la
   lógica (script.js).

   Regla del proyecto: lo que no esté confirmado NO se inventa.
   Un precio en null se muestra como "Valor por confirmar".
   ===================================================================== */
window.LC_CONFIG = {

  /* ---------- Ciudades y números de WhatsApp ----------
     whatsapp: solo dígitos, con código de país (formato wa.me).
     phone: cómo se muestra en la web.
     Cada ciudad tiene su propio número: no se mezclan. */
  defaultCity: "bogota",
  cities: {
    bogota: {
      name: "Bogotá",
      phone: "+57 302 257 4270",
      whatsapp: "573022574270"
    },
    medellin: {
      name: "Medellín",
      phone: "+57 350 464 5346",
      whatsapp: "573504645346"
    }
  },

  /* ---------- Reglas de pedido ---------- */
  rules: {
    /* Anticipación mínima (días). Configurable. */
    leadDaysSmall: 3,   // pedidos pequeños
    leadDaysLarge: 7,   // eventos y pedidos grandes

    /* Un pedido de MÁS de estas unidades se considera "grande": el plazo
       de 7 días es la referencia y las condiciones se acuerdan con el
       cliente según la cantidad (puede ser menos o más tiempo). */
    largeOrderUnits: 50,

    /* Hasta cuántos días hacia adelante se puede elegir fecha. */
    maxAdvanceDays: 120,

    /* FECHAS BLOQUEADAS (descanso, no se puede producir, capacidad completa,
       fechas especiales). Formato AAAA-MM-DD.
       Ejemplo: ["2026-12-25", "2027-01-01"] */
    blockedDates: [],

    /* Capacidad máxima por fecha (en unidades). Opcional.
       Ejemplo: { "2026-12-20": 60 }
       Si una fecha no aparece, la web NO afirma que haya cupo: solo muestra
       que cumple el plazo; la disponibilidad se confirma por WhatsApp. */
    capacityByDate: {}
  },

  /* ---------- Textos informativos (editables) ---------- */
  texts: {
    minimosCatalogo: "Nuestros productos se elaboran artesanalmente y por encargo. La mayoría de nuestras preparaciones tienen una cantidad mínima de 6 unidades. Sin embargo, si combinas varios productos en un mismo pedido, podemos ofrecerte cantidades menores de algunos artículos adicionales. ¡Consúltanos!",
    produccionLimitada: "Trabajamos por encargo para ofrecerte preparaciones frescas y artesanales. Como nuestra producción es limitada, recomendamos realizar los pedidos con anticipación. Para eventos o pedidos especiales, escríbenos y evaluamos juntos la disponibilidad.",
    pedidoGrande: "Pedido grande (más de 50 unidades): el plazo de referencia es de 1 semana, pero lo acordamos contigo según la cantidad; puede ser menos o más tiempo.",
    preciosNota: "Precios en pesos colombianos (COP). Son valores de referencia: se confirman al revisar tu solicitud."
  },

  /* ---------- Grupos (pestañas del catálogo) ---------- */
  groups: [
    { id: "all",        label: "Todo" },
    { id: "empanadas",  label: "Empanadas y sabores argentinos" },
    { id: "panaderia",  label: "Panadería argentina" },
    { id: "pasteleria", label: "Pastelería artesanal" },
    { id: "salados",    label: "Salados para compartir" }
  ],

  /* ---------- Categorías (una ficha por producto principal) ----------
     price:   precio de 1 unidad (o de la preparación completa), en COP.
     packs:   presentaciones con precio especial. Se combinan automáticamente
              para el total estimado (p. ej. 12 = $84.000, 6 = $45.000).
     unit:    "unidad" | "completa" (cómo se vende).
     min:     mínimo ORIENTATIVO de unidades por categoría (no bloquea el
              pedido). null = se pide por unidad o completa, sin mínimo.
     photo:   "real" = foto propia del producto.
              "ilustrativa" = imagen de referencia (se marca en la web con
              la etiqueta "Foto ilustrativa" hasta reemplazarla por una real).
     Para cambiar una foto: reemplaza el archivo en public/images/ (mismo
     nombre) o cambia "image" y pon photo: "real". */
  categories: [
    {
      id: "empanadas", group: "empanadas",
      kicker: "Saladas · Horneadas",
      name: "Empanadas argentinas",
      description: "Horneadas, con repulgue argentino. Combina las variedades que quieras dentro de tu pedido.",
      image: "public/images/empanadas-carne-criolla.jpg",
      alt: "Empanadas argentinas horneadas con repulgue, sobre una tabla de madera",
      photo: "ilustrativa",
      unit: "unidad", min: 6,
      price: 8000,
      packs: [ { qty: 6, price: 42000 }, { qty: 12, price: 78000 } ]
    },
    {
      id: "choripan", group: "empanadas",
      kicker: "Clásico argentino",
      name: "Choripán con chimichurri",
      description: "Chorizo en pan crujiente, con chimichurri. Sujeto a la organización de producción.",
      image: "public/images/choripan-chimichurri.jpg",
      alt: "Choripán en pan crujiente con chimichurri y cebolla morada sobre un plato negro",
      photo: "real",
      unit: "unidad", min: 6,
      price: 17000, packs: []
    },

    {
      id: "alfajorcitos", group: "panaderia",
      kicker: "Panadería argentina",
      name: "Alfajorcitos de maicena",
      description: "Rellenos de dulce de leche.",
      image: "public/images/alfajorcitos-maicena.jpg",
      alt: "Alfajorcitos de maicena rellenos de dulce de leche y cubiertos de coco rallado",
      photo: "ilustrativa",
      unit: "unidad", min: 6,
      price: 5000,
      packs: [ { qty: 6, price: 27000 }, { qty: 12, price: 50000 } ]
    },
    {
      id: "facturas", group: "panaderia",
      kicker: "Panadería argentina",
      name: "Facturas",
      description: "Facturas argentinas para desayunos y meriendas.",
      image: "public/images/facturas-crema-pastelera.jpg",
      alt: "Facturas argentinas de hojaldre con crema pastelera",
      photo: "ilustrativa",
      unit: "unidad", min: 6,
      price: 6000, packs: []
    },
    {
      id: "raspaditas", group: "panaderia",
      kicker: "Tradicional mendocino",
      name: "Raspaditas mendocinas",
      description: "Una preparación tradicional de nuestra identidad mendocina.",
      image: "public/images/raspaditas-mendocinas.jpg",
      alt: "Raspaditas mendocinas, panes planos y redondos dorados",
      photo: "real",
      unit: "unidad", min: 6,
      price: 3000, packs: []
    },
    {
      id: "pan", group: "panaderia",
      kicker: "Panadería argentina",
      name: "Pan integral de masa madre",
      description: "Pan integral de masa madre.",
      image: "public/images/pan-artesanal.jpg",
      alt: "Panes integrales de masa madre sobre una tabla de madera",
      photo: "ilustrativa",
      unit: "unidad", min: null,
      price: 15000, packs: []
    },
    {
      id: "focaccia", group: "panaderia",
      kicker: "Panadería argentina",
      name: "Focaccia artesanal",
      description: "Focaccia artesanal.",
      image: "public/images/focaccia-artesanal.jpg",
      alt: "Focaccia artesanal con romero sobre una tabla de madera",
      photo: "ilustrativa",
      unit: "unidad", min: null,
      price: 23000, packs: []
    },

    {
      id: "torta-caprese", group: "pasteleria",
      kicker: "Pastelería · Opción sin gluten",
      name: "Tarta caprese",
      description: "Con harina de almendras y chocolate amargo, endulzada con panela. Rinde 8 porciones.",
      image: "public/images/torta-caprese.jpg",
      alt: "Tarta caprese con azúcar impalpable y cacao, dentro de su caja",
      photo: "real",
      unit: "completa", min: null,
      price: 58000, packs: []
    },
    {
      id: "pasta-frola", group: "pasteleria",
      kicker: "Pastelería · Postre tradicional argentino",
      name: "Pasta frola con dulce de guayaba",
      description: "Postre tradicional argentino, relleno de dulce de guayaba.",
      image: "public/images/pasta-frola.jpg",
      alt: "Pasta frola con enrejado de masa y relleno de dulce",
      photo: "ilustrativa",
      unit: "completa", min: null,
      price: 38000, packs: []
    },
    {
      id: "torta-cerezas", group: "pasteleria",
      kicker: "Pastelería · Tortas",
      name: "Torta Selva Negra",
      description: "Bizcochuelo de chocolate, crema chantilly, fresas y cerezas.",
      image: "public/images/torta-chocolate-cerezas.jpg",
      alt: "Torta Selva Negra con crema y cerezas por encima",
      photo: "real",
      unit: "completa", min: null,
      price: 75000, packs: []
    },
    {
      id: "tarta-chocolate", group: "pasteleria",
      kicker: "Pastelería · Tortas",
      name: "Torta Cabsha",
      description: "Con arequipe y ganache de chocolate semiamargo.",
      image: "public/images/tarta-chocolate-dulce-de-leche.jpg",
      alt: "Torta de chocolate con ganache y arequipe, cortada",
      photo: "ilustrativa",
      unit: "completa", min: null,
      price: 70000, packs: []
    },
    {
      id: "cookies", group: "pasteleria",
      kicker: "Pastelería artesanal",
      name: "Cookies",
      description: "Cookies artesanales.",
      image: "public/images/cookies-artesanales.jpg",
      alt: "Cookies artesanales con chips de chocolate, recién horneadas",
      photo: "ilustrativa",
      unit: "unidad", min: 6,
      price: 6000, packs: []
    },
    {
      id: "cocadas", group: "pasteleria",
      kicker: "Pastelería artesanal",
      name: "Coquitos",
      description: "Coco rallado, huevos y panela.",
      image: "public/images/cocadas-coco.jpg",
      alt: "Coquitos dorados de coco en un plato de vidrio",
      photo: "ilustrativa",
      unit: "unidad", min: 6,
      price: 2000, packs: []
    },

    {
      id: "tartines", group: "salados",
      kicker: "Salados para compartir",
      name: "Tartines",
      description: "Tartines de jamón y queso, y de espinaca y queso.",
      image: "public/images/tartines-reales.jpg",
      alt: "Tartines gratinados de jamón y queso y de espinaca y queso, servidos en platos blancos",
      photo: "real",
      unit: "unidad", min: 6,
      price: 6000, packs: []
    },
    {
      id: "sandwiches", group: "salados",
      kicker: "Salados para compartir",
      name: "Sándwiches de focaccia",
      description: "Sándwiches de focaccia, una opción salada para compartir.",
      image: "public/images/sandwiches-focaccia-jamon-queso.jpg",
      alt: "Sándwiches de focaccia rellenos de jamón y queso",
      photo: "ilustrativa",
      unit: "unidad", min: 6,
      price: 14000, packs: []
    }
  ],

  /* ---------- Productos (variedades dentro de cada categoría) ----------
     El precio se define en la categoría. available:false oculta una
     variedad sin borrarla. */
  products: [
    { id: "empanada-carne-criolla", category: "empanadas", name: "Carne", description: "Con especias, cebolla y huevo." },
    { id: "empanada-espinaca",      category: "empanadas", name: "Espinaca", description: "Con dos variedades de queso y salsa bechamel." },
    { id: "empanada-vegetariana",   category: "empanadas", name: "Vegetariana", description: "" },
    { id: "empanada-caprese",       category: "empanadas", name: "Caprese", description: "" },
    { id: "empanada-queso-cebolla", category: "empanadas", name: "Queso y cebolla", description: "" },

    { id: "choripan-chimichurri", category: "choripan", name: "Choripán con chimichurri", description: "" },

    { id: "alfajorcitos-maicena", category: "alfajorcitos", name: "Alfajorcitos de maicena", description: "" },
    { id: "facturas",             category: "facturas",     name: "Facturas", description: "" },
    { id: "raspaditas-mendocinas",category: "raspaditas",   name: "Raspaditas mendocinas", description: "" },
    { id: "pan-artesanal",        category: "pan",          name: "Pan integral de masa madre", description: "" },
    { id: "focaccia-artesanal",   category: "focaccia",     name: "Focaccia artesanal", description: "" },

    { id: "torta-caprese",   category: "torta-caprese",   name: "Tarta caprese (completa)", description: "" },
    { id: "pasta-frola",     category: "pasta-frola",     name: "Pasta frola (completa)", description: "" },
    { id: "torta-cerezas",   category: "torta-cerezas",   name: "Torta Selva Negra (completa)", description: "" },
    { id: "tarta-chocolate", category: "tarta-chocolate", name: "Torta Cabsha (completa)", description: "" },
    { id: "cookies",         category: "cookies",         name: "Cookies", description: "" },
    { id: "cocadas",         category: "cocadas",         name: "Coquitos", description: "" },

    { id: "tartin-jamon-queso",    category: "tartines", name: "Tartín de jamón y queso", description: "" },
    { id: "tartin-espinaca-queso", category: "tartines", name: "Tartín de espinaca y queso", description: "" },
    { id: "sandwich-focaccia",     category: "sandwiches", name: "Sándwich de focaccia", description: "" }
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
