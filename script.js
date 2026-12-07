/* La Criolla · lógica del sitio
   Todo lo editable (precios, WhatsApp, descuentos, fotos) está en esta sección. */
const CONFIG = {
  whatsapp: "573022574270",           // +57 302 257 4270
  discounts: [                         // descuento por volumen (unidades totales)
    { min: 100, pct: 15 },
    { min: 50,  pct: 10 },
    { min: 24,  pct: 5  }
  ]
};

/* Precios estimativos en COP. Cámbialos aquí y toda la web se actualiza.
   Fotos: Wikimedia Commons (carne) y archivos locales en /img (caprese, vegetarianas). */
const PRODUCTS = [
  { id: "carne", cat: "empanadas", name: "Empanada de carne", tag: "Clásica",
    desc: "Carne cortada a cuchillo con cebolla, huevo, aceituna y comino. La criolla de siempre.",
    price: 7500,
    img: "https://images.unsplash.com/photo-1769254870299-338bfd99aabd?auto=format&fit=crop&w=900&q=80" },
  { id: "caprese", cat: "empanadas", name: "Empanada caprese", tag: "Vegetariana", green: true,
    desc: "Tomate, mozzarella y albahaca fresca. Cremosa, aromática y 100% vegetariana.",
    price: 7500,
    img: "https://images.unsplash.com/photo-1751022910690-b7702d897e15?auto=format&fit=crop&w=900&q=80" },
  { id: "verdura", cat: "empanadas", name: "Empanada vegetariana", tag: "Vegetariana", green: true,
    desc: "Verdura salteada con espinaca, cebolla y queso. Ligera y llena de sabor.",
    price: 7000,
    img: "https://images.unsplash.com/photo-1767065625953-e45e73416f37?auto=format&fit=crop&w=900&q=80" },

  { id: "canoncito", cat: "facturas", name: "Cañoncito de dulce de leche",
    desc: "Cono de hojaldre crocante relleno de dulce de leche.", price: 5500 },
  { id: "bola", cat: "facturas", name: "Bola de fraile",
    desc: "Bollo frito cubierto de azúcar y relleno de dulce de leche o crema pastelera.", price: 5500 },
  { id: "vigilante", cat: "facturas", name: "Vigilante",
    desc: "Palito de hojaldre glaseado, ideal con café o mate.", price: 4500 },
  { id: "sacramento", cat: "facturas", name: "Sacramento",
    desc: "Hojaldre en espiral con dulce de membrillo.", price: 4500 },
  { id: "tortita", cat: "facturas", name: "Tortita negra",
    desc: "Clásica tortita con azúcar negra caramelizada.", price: 4000 }
];

const PRESETS = {
  docena:   { carne: 6, caprese: 3, verdura: 3 },
  media:    { carne: 6 },
  merienda: { canoncito: 3, bola: 3, vigilante: 2, sacramento: 2, tortita: 2 },
  oficina:  { carne: 14, caprese: 11, verdura: 11 }
};

/* ---------- utilidades ---------- */
const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const fmt = n => new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);
const byId = id => PRODUCTS.find(p => p.id === id);
const waLink = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const discountFor = units => (CONFIG.discounts.find(d => units >= d.min) || { pct: 0 }).pct;

let cart = {};
try { cart = JSON.parse(localStorage.getItem("laCriollaCart")) || {}; } catch (e) { cart = {}; }
const save = () => { try { localStorage.setItem("laCriollaCart", JSON.stringify(cart)); } catch (e) {} };

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

/* ---------- carta ---------- */
function stepperHTML(id) {
  return `<div class="stepper" data-id="${id}">
    <button type="button" data-act="minus" aria-label="Quitar uno">−</button>
    <output aria-live="polite">${cart[id] || 0}</output>
    <button type="button" data-act="plus" aria-label="Agregar uno">+</button>
  </div>`;
}

function renderMenu() {
  $("#gridEmpanadas").innerHTML = PRODUCTS.filter(p => p.cat === "empanadas").map(p => `
    <article class="card reveal">
      <div class="card-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="imgFail(this,'${p.name}')">
        <span class="tag ${p.green ? "green" : ""}">${p.tag}</span>
      </div>
      <div class="card-body">
        <h4>${p.name}</h4>
        <p>${p.desc}</p>
        <div class="card-foot">
          <div class="price">${fmt(p.price)}<small>por unidad · docena ${fmt(p.price * 12)}</small></div>
          ${stepperHTML(p.id)}
        </div>
      </div>
    </article>`).join("");

  $("#gridFacturas").innerHTML = PRODUCTS.filter(p => p.cat === "facturas").map(p => `
    <div class="row reveal">
      <div><h4>${p.name}</h4><p>${p.desc}</p></div>
      <div class="price">${fmt(p.price)}<small>por unidad</small></div>
      ${stepperHTML(p.id)}
    </div>`).join("");

  $$(".reveal").forEach(el => observer.observe(el));
}

/* ---------- carrito ---------- */
function totals() {
  let units = 0, sub = 0;
  for (const [id, q] of Object.entries(cart)) {
    const p = byId(id);
    if (!p || !q) continue;
    units += q; sub += q * p.price;
  }
  const pct = discountFor(units);
  const disc = Math.round(sub * pct / 100);
  return { units, sub, pct, disc, total: sub - disc };
}

function setQty(id, q) {
  q = Math.max(0, Math.min(999, q));
  if (q === 0) delete cart[id]; else cart[id] = q;
  save(); renderCart();
}

function renderCart() {
  const t = totals();

  // steppers de la carta
  $$(".stepper[data-id]").forEach(s => { $("output", s).textContent = cart[s.dataset.id] || 0; });

  // lista del pedido
  const items = Object.entries(cart).filter(([, q]) => q > 0);
  $("#cartEmpty").style.display = items.length ? "none" : "block";
  $("#cartList").innerHTML = items.map(([id, q]) => {
    const p = byId(id);
    return `<div class="cart-item">
      <div><b>${p.name}</b><small>${fmt(p.price)} c/u</small></div>
      ${stepperHTML(id)}
      <div class="line-total">${fmt(p.price * q)}</div>
    </div>`;
  }).join("");

  // totales
  $("#tUnits").textContent = t.units;
  $("#tSub").textContent = fmt(t.sub);
  $("#tPct").textContent = t.pct + "%";
  $("#tDisc").textContent = "−" + fmt(t.disc);
  $("#tTotal").textContent = fmt(t.total);

  // barra de descuento
  const tiers = [...CONFIG.discounts].sort((a, b) => a.min - b.min);
  const next = tiers.find(d => t.units < d.min);
  const top = tiers[tiers.length - 1].min;
  $("#tierFill").style.width = Math.min(100, t.units / top * 100) + "%";
  $("#tierMsg").textContent = next
    ? `Agrega ${next.min - t.units} unidad${next.min - t.units === 1 ? "" : "es"} más y obtén ${next.pct}% de descuento.`
    : `¡Tienes el máximo descuento del ${t.pct}%!`;
  $$(".tier-list li").forEach(li => li.classList.toggle("on", t.units >= +li.dataset.t));

  // mini carrito flotante
  const mc = $("#miniCart");
  mc.hidden = t.units === 0;
  $("#miniUnits").textContent = t.units;
  $("#miniTotal").textContent = fmt(t.total);
}

document.addEventListener("click", e => {
  const btn = e.target.closest(".stepper button");
  if (!btn) return;
  const id = btn.closest(".stepper").dataset.id;
  const q = (cart[id] || 0) + (btn.dataset.act === "plus" ? 1 : -1);
  setQty(id, q);
  if (btn.dataset.act === "plus") toast(`+1 ${byId(id).name}`);
});

$$(".preset").forEach(b => b.addEventListener("click", () => {
  const preset = PRESETS[b.dataset.preset];
  for (const [id, q] of Object.entries(preset)) cart[id] = (cart[id] || 0) + q;
  save(); renderCart();
  toast("Atajo agregado a tu pedido");
}));

$("#clearCart").addEventListener("click", () => { cart = {}; save(); renderCart(); });

/* ---------- enviar pedido por WhatsApp ---------- */
$("#orderForm").addEventListener("submit", e => {
  e.preventDefault();
  const t = totals();
  if (!t.units) { toast("Agrega al menos un producto"); $("#carta").scrollIntoView(); return; }

  const lines = Object.entries(cart).filter(([, q]) => q > 0).map(([id, q]) => {
    const p = byId(id);
    return `• ${q} × ${p.name} — ${fmt(p.price * q)}`;
  });
  const fecha = $("#oFecha").value, hora = $("#oHora").value;
  const msg = [
    "¡Hola La Criolla! Quiero hacer este pedido:",
    "",
    ...lines,
    "",
    `Unidades: ${t.units}`,
    `Subtotal: ${fmt(t.sub)}`,
    t.pct ? `Descuento ${t.pct}%: −${fmt(t.disc)}` : null,
    `Total estimado: ${fmt(t.total)}`,
    "",
    `Nombre: ${$("#oNombre").value}`,
    `Ciudad: ${$("#oCiudad").value}`,
    $("#oZona").value ? `Zona: ${$("#oZona").value}` : null,
    fecha ? `Fecha deseada: ${fecha}${hora ? " · " + hora : ""}` : null,
    $("#oNotas").value ? `Notas: ${$("#oNotas").value}` : null
  ].filter(l => l !== null).join("\n");

  window.open(waLink(msg), "_blank", "noopener");
});

/* ---------- eventos ---------- */
function eventCalc() {
  const guests = +$("#eGuests").value;
  const sel = $("#eType");
  const perPerson = +sel.value;
  const isMerienda = sel.selectedOptions[0].dataset.label === "Merienda";
  const emp = guests * perPerson;
  const fac = isMerienda ? guests * 2 : 0;
  const avgEmp = 0.4 * byId("carne").price + 0.3 * byId("caprese").price + 0.3 * byId("verdura").price;
  const facs = PRODUCTS.filter(p => p.cat === "facturas");
  const avgFac = facs.reduce((s, p) => s + p.price, 0) / facs.length;
  const units = emp + fac;
  const sub = emp * avgEmp + fac * avgFac;
  const total = Math.round(sub * (1 - discountFor(units) / 100) / 1000) * 1000;
  $("#eGuestsVal").textContent = guests;
  $("#eEmp").textContent = emp;
  $("#eFac").textContent = fac;
  $("#eTotal").textContent = fmt(total);
  return { guests, emp, fac, total, label: sel.selectedOptions[0].dataset.label };
}
["eGuests", "eType"].forEach(id => $("#" + id).addEventListener("input", eventCalc));

$("#eventForm").addEventListener("submit", e => {
  e.preventDefault();
  const c = eventCalc();
  const date = $("#eDate").value;
  const msg = [
    "¡Hola La Criolla! Quiero cotizar un evento:",
    "",
    `Tipo: ${c.label}`,
    `Invitados: ${c.guests}`,
    `Ciudad: ${$("#eCity").value}`,
    date ? `Fecha: ${date}` : null,
    `Empanadas sugeridas: ${c.emp}`,
    c.fac ? `Facturas sugeridas: ${c.fac}` : null,
    `Presupuesto estimado: ${fmt(c.total)}`,
    $("#eName").value ? `Nombre: ${$("#eName").value}` : null
  ].filter(l => l !== null).join("\n");
  window.open(waLink(msg), "_blank", "noopener");
});

/* ---------- cobertura ---------- */
const CITY_TEXT = {
  "Bogotá":   "Atendemos pedidos por cantidades y eventos en Bogotá. Escríbenos tu barrio y fecha para confirmar disponibilidad y valor del domicilio.",
  "Medellín": "Atendemos pedidos por cantidades y eventos en Medellín. Escríbenos tu barrio y fecha para confirmar disponibilidad y valor del domicilio."
};
function setCity(city) {
  $$(".city").forEach(c => c.classList.toggle("active", c.dataset.city === city));
  $("#cityName").textContent = city;
  $("#cityText").textContent = CITY_TEXT[city];
  $("#cityWa").href = waLink(`Hola La Criolla, quiero consultar si llegan a mi zona en ${city}.`);
  const sel = $("#oCiudad"); if (sel) sel.value = city;
  const es = $("#eCity"); if (es) es.value = city;
}
$$(".city").forEach(c => c.addEventListener("click", () => setCity(c.dataset.city)));

/* ---------- tabs ---------- */
function setTab(cat) {
  $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.cat === cat));
  $("#empanadasBlock").classList.toggle("hidden", cat === "facturas");
  $("#facturasBlock").classList.toggle("hidden", cat === "empanadas");
}
$$(".tab").forEach(tab => tab.addEventListener("click", () => setTab(tab.dataset.cat)));
$$(".tile[data-go]").forEach(t => t.addEventListener("click", () => setTab(t.dataset.go)));

/* ---------- contacto ---------- */
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const msg = [
    "¡Hola La Criolla!",
    $("#cMsg").value || "Quisiera más información.",
    "",
    `Nombre: ${$("#cName").value}`,
    `Ciudad: ${$("#cCity").value}`
  ].join("\n");
  window.open(waLink(msg), "_blank", "noopener");
});

/* ---------- navegación ---------- */
const burger = $("#burger"), drawer = $("#drawer");
function closeDrawer() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  burger.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}
burger.addEventListener("click", () => {
  const open = !drawer.classList.contains("open");
  drawer.classList.toggle("open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  burger.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
});
$$("#drawer a").forEach(a => a.addEventListener("click", closeDrawer));
window.addEventListener("resize", () => { if (innerWidth >= 980) closeDrawer(); });
window.addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", scrollY > 10), { passive: true });

const sections = $$("main section[id]");
const navObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      $$(".menu a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => navObs.observe(s));

/* ---------- el botón de WhatsApp siempre debe estar visible ---------- */
function ensureWhatsApp() {
  let wa = document.getElementById("waFloat");
  if (!wa) {
    wa = document.createElement("a");
    wa.id = "waFloat";
    wa.className = "wa-float";
    wa.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Hola La Criolla, quiero hacer un pedido")}`;
    wa.target = "_blank"; wa.rel = "noopener";
    wa.setAttribute("aria-label", "Escribir por WhatsApp");
    wa.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>';
  }
  if (!document.body.contains(wa)) document.body.appendChild(wa);
  wa.style.removeProperty("display");
  wa.hidden = false;
}
["load", "resize", "orientationchange", "pageshow", "visibilitychange"].forEach(ev => window.addEventListener(ev, ensureWhatsApp));
setInterval(ensureWhatsApp, 5000);

/* ---------- reveal al hacer scroll ---------- */
const observer = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); observer.unobserve(en.target); } });
}, { threshold: .12 });

/* ---------- inicio ---------- */
const today = new Date().toISOString().split("T")[0];
["oFecha", "eDate"].forEach(id => { const el = $("#" + id); if (el) el.min = today; });

renderMenu();
renderCart();
eventCalc();
setCity("Bogotá");
$$(".reveal").forEach(el => observer.observe(el));
