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
      phone: "+54 9 11 2703-4558",
      whatsapp: "5491127034558"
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
      group: "dulces",
      kicker: "Dulces",
      name: "Alfajorcitos de maicena",
      description: "Rellenos de dulce de leche, con terminación tradicional de coco.",
      image: "public/images/alfajorcitos-maicena.jpg",
      alt: "Alfajorcitos de maicena rellenos de dulce de leche y cubiertos de coco rallado",
      min: 6,
      minPending: false
    },
    {
      id: "facturas",
      group: "dulces",
      kicker: "Dulces · Panadería argentina",
      name: "Facturas argentinas",
      description: "Facturas con crema pastelera. Las variedades exactas se confirman con cada pedido.",
      image: "public/images/facturas-crema-pastelera.jpg",
      alt: "Facturas argentinas de hojaldre con crema pastelera",
      min: 6,
      minPending: false
    },
    {
      id: "cookies",
      group: "dulces",
      kicker: "Dulces",
      name: "Cookies artesanales",
      description: "Cookies de estilo artesanal. Los sabores se confirman con cada pedido.",
      image: "public/images/cookies-artesanales.jpg",
      alt: "Cookies artesanales con chips de chocolate, recién horneadas",
      min: 6,
      minPending: false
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
    { id: "dulces", label: "Dulces" },
    { id: "compartir", label: "Para compartir" }
  ],

  /* ---------- Productos ----------
     price: null = "por confirmar" (no se muestra precio).
            Cuando se confirmen, escribe el número en COP (ej. 7500) y
            la web lo mostrará automáticamente.
     available: false lo oculta del pedido sin borrarlo. */
  products: [
    { id: "empanada-carne-criolla", category: "empanadas", name: "Carne criolla", description: "La variedad protagonista.", price: null, available: true },
    { id: "empanada-vegetariana",   category: "empanadas", name: "Vegetariana",   description: "", price: null, available: true },
    { id: "empanada-caprese",       category: "empanadas", name: "Caprese",       description: "", price: null, available: true },
    { id: "empanada-queso-cebolla", category: "empanadas", name: "Queso y cebolla", description: "", price: null, available: true },

    { id: "choripan-chimichurri", category: "choripan", name: "Choripán con chimichurri", description: "", price: null, available: true },

    { id: "alfajorcitos-maicena",   category: "alfajorcitos", name: "Alfajorcitos de maicena", description: "Dulce de leche y coco.", price: null, available: true },
    { id: "facturas-crema",         category: "facturas",     name: "Facturas con crema pastelera", description: "", price: null, available: true },
    { id: "cookies-artesanales",    category: "cookies",      name: "Cookies artesanales", description: "", price: null, available: true },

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
