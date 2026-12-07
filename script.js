/* =====================================================================
   LA CRIOLLA · Lógica del sitio (sin dependencias)
   Todo lo editable (productos, mínimos, plazos, números) está en config.js
   ===================================================================== */
(function () {
  'use strict';
  var CFG = window.LC_CONFIG;
  if (!CFG) { return; }
  document.documentElement.classList.add('js');

  /* ---------- Helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function addDays(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); return x; }
  function parseISO(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  var STORE = 'laCriollaPedido.v2';
  var fmtLong = new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  var fmtMonth = new Intl.DateTimeFormat('es-CO', { month: 'long', year: 'numeric' });

  var cats = CFG.categories;
  var prods = CFG.products.filter(function (p) { return p.available !== false; });
  function catById(id) { return cats.filter(function (c) { return c.id === id; })[0]; }
  function prodById(id) { return prods.filter(function (p) { return p.id === id; })[0]; }

  /* ---------- Estado ---------- */
  var state = { cart: {}, city: CFG.defaultCity, isEvent: false, date: '', status: 'borrador', group: 'all' };
  var calView = null; // primer día del mes visible

  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify({ cart: state.cart, city: state.city, isEvent: state.isEvent, date: state.date }));
    } catch (e) { /* sin almacenamiento: la página funciona igual */ }
  }
  function load() {
    try {
      var raw = localStorage.getItem(STORE);
      if (!raw) return;
      var d = JSON.parse(raw);
      if (d && d.cart) {
        Object.keys(d.cart).forEach(function (id) {
          var n = parseInt(d.cart[id], 10);
          if (prodById(id) && n > 0) state.cart[id] = n;
        });
      }
      if (d && CFG.cities[d.city]) state.city = d.city;
      state.isEvent = !!(d && d.isEvent);
      state.date = (d && typeof d.date === 'string') ? d.date : '';
    } catch (e) { /* ignorar */ }
  }

  /* ---------- Cantidades ---------- */
  function catUnits(catId) {
    return prods.reduce(function (s, p) { return s + (p.category === catId ? (state.cart[p.id] || 0) : 0); }, 0);
  }
  function totalUnits() {
    return Object.keys(state.cart).reduce(function (s, k) { return s + state.cart[k]; }, 0);
  }
  // Primer "+" en una categoría vacía = salta al mínimo; después de a 1.
  // "−" cuando el producto tiene justo el mínimo y está solo: vacía a 0.
  function change(id, dir) {
    var p = prodById(id); if (!p) return;
    var c = catById(p.category);
    var cur = state.cart[id] || 0;
    var total = catUnits(c.id);
    var min = c.min || 0;
    var next = cur;
    if (dir > 0) {
      next = (total === 0 && min > 0) ? min : cur + 1;
    } else {
      if (min > 0 && total === min && cur === min) next = 0;
      else next = Math.max(0, cur - 1);
    }
    if (next <= 0) delete state.cart[id]; else state.cart[id] = Math.min(next, 999);
    state.status = 'borrador';
    $('#orderSent').hidden = true;
    save();
    renderAll(id);
  }

  /* ---------- Plazos ---------- */
  function isLarge() {
    var big = CFG.rules.largeOrderUnits;
    return state.isEvent || (big && totalUnits() >= big);
  }
  function leadDays() { return isLarge() ? CFG.rules.leadDaysLarge : CFG.rules.leadDaysSmall; }

  /* ---------- Catálogo ---------- */
  function money(n) { return '$' + Number(n).toLocaleString('es-CO') + ' COP'; }

  function renderTabs() {
    var el = $('#tabs');
    el.innerHTML = CFG.groups.map(function (g) {
      return '<button type="button" class="tab" data-group="' + esc(g.id) + '" aria-pressed="' + (state.group === g.id) + '">' + esc(g.label) + '</button>';
    }).join('');
  }

  function itemHTML(p) {
    var n = state.cart[p.id] || 0;
    return '<li class="item">' +
      '<span class="item-name">' + esc(p.name) + '</span>' +
      (p.description ? '<span class="item-desc">' + esc(p.description) + '</span>' : '') +
      '<span class="item-price">' + (p.price != null ? money(p.price) : 'Valor por confirmar') + '</span>' +
      '<div class="stepper" role="group" aria-label="Cantidad de ' + esc(p.name) + '">' +
      '<button type="button" data-act="minus" data-id="' + esc(p.id) + '" aria-label="Quitar una unidad de ' + esc(p.name) + '">−</button>' +
      '<output aria-live="off">' + n + '</output>' +
      '<button type="button" data-act="plus" data-id="' + esc(p.id) + '" aria-label="Agregar una unidad de ' + esc(p.name) + '">+</button>' +
      '</div></li>';
  }

  function minText(c) {
    return c.min ? 'Mínimo ' + c.min + ' unidades' : 'Mínimo por confirmar';
  }

  function renderCatalog() {
    var html = cats.filter(function (c) { return state.group === 'all' || c.group === state.group; }).map(function (c) {
      var items = prods.filter(function (p) { return p.category === c.id; });
      if (!items.length) return '';
      return '<article class="cat reveal in" data-cat="' + esc(c.id) + '">' +
        '<figure class="cat-media"><img src="' + esc(c.image) + '" alt="' + esc(c.alt) + '" width="500" height="500"></figure>' +
        '<div class="cat-body">' +
        '<p class="kicker">' + esc(c.kicker) + '</p>' +
        '<h3>' + esc(c.name) + '</h3>' +
        '<p class="cat-desc">' + esc(c.description) + '</p>' +
        '<ul class="facts"><li>' + esc(minText(c)) + '</li>' + (c.min ? '<li>Puedes combinar variedades</li>' : '') + '</ul>' +
        '<ul class="items">' + items.map(itemHTML).join('') + '</ul>' +
        '<p class="min-status" data-status-for="' + esc(c.id) + '"></p>' +
        '</div></article>';
    }).join('');
    $('#catalogList').innerHTML = html;
    updateMinStatus();
  }

  // Actualiza solo los números (sin reconstruir) para no perder el foco
  function syncCatalog() {
    $$('.item').forEach(function (li) {
      var btn = $('[data-id]', li); if (!btn) return;
      $('output', li).textContent = state.cart[btn.getAttribute('data-id')] || 0;
    });
    updateMinStatus();
  }
  function updateMinStatus() {
    cats.forEach(function (c) {
      var el = $('[data-status-for="' + c.id + '"]'); if (!el) return;
      var u = catUnits(c.id);
      el.className = 'min-status';
      if (!u) { el.textContent = ''; return; }
      if (c.min && u < c.min) { el.classList.add('warn'); el.textContent = 'Faltan ' + (c.min - u) + ' para el mínimo de ' + c.min + '.'; }
      else if (c.min) { el.classList.add('ok'); el.textContent = u + ' unidades · mínimo cumplido.'; }
      else { el.textContent = u + ' unidades · el mínimo se confirma por WhatsApp.'; }
    });
  }

  /* ---------- Resumen ---------- */
  function renderSummary() {
    var box = $('#orderSummary');
    var used = cats.filter(function (c) { return catUnits(c.id) > 0; });
    if (!used.length) {
      box.innerHTML = '<div class="sum-empty">Aún no has agregado productos. <a href="#catalogo">Ir al catálogo</a></div>';
    } else {
      box.innerHTML = used.map(function (c) {
        var u = catUnits(c.id), chip;
        if (c.min && u < c.min) chip = '<span class="chip warn">Faltan ' + (c.min - u) + ' para el mínimo de ' + c.min + '</span>';
        else if (c.min) chip = '<span class="chip ok">Mínimo cumplido</span>';
        else chip = '<span class="chip">Mínimo por confirmar</span>';
        var lines = prods.filter(function (p) { return p.category === c.id && state.cart[p.id]; }).map(function (p) {
          return '<li><span>' + esc(p.name) + '</span><div class="stepper" role="group" aria-label="Cantidad de ' + esc(p.name) + '">' +
            '<button type="button" data-act="minus" data-id="' + esc(p.id) + '" aria-label="Quitar una unidad de ' + esc(p.name) + '">−</button>' +
            '<output>' + state.cart[p.id] + '</output>' +
            '<button type="button" data-act="plus" data-id="' + esc(p.id) + '" aria-label="Agregar una unidad de ' + esc(p.name) + '">+</button></div></li>';
        }).join('');
        return '<div class="sum-cat"><div class="sum-head"><h4>' + esc(c.name) + '</h4>' + chip + '</div><ul>' + lines + '</ul></div>';
      }).join('');
    }
    var t = totalUnits();
    $('#sumTotal').textContent = t;
    $('#navCount').textContent = t;
    $('#navCount').setAttribute('data-zero', t === 0 ? 'true' : 'false');
    $('#miniUnits').textContent = t;
    $('#miniCart').hidden = t === 0;
    $('#clearCart').hidden = t === 0;
    var st = $('#orderStatus');
    st.setAttribute('data-s', state.status);
    st.textContent = state.status === 'enviada' ? 'Enviada · pendiente' : 'Borrador';
  }

  function renderAll(focusId, focusAct) {
    var active = document.activeElement;
    var fid = focusId || (active && active.getAttribute && active.getAttribute('data-id'));
    var fact = focusAct || (active && active.getAttribute && active.getAttribute('data-act'));
    var inSummary = active && active.closest && active.closest('#orderSummary');
    syncCatalog();
    renderSummary();
    renderCalendar();
    updateCalNote();
    if (fid && fact) {
      var scope = inSummary ? '#orderSummary' : '#catalogList';
      var target = $(scope + ' [data-id="' + fid + '"][data-act="' + fact + '"]') ||
        $('#catalogList [data-id="' + fid + '"][data-act="' + fact + '"]');
      if (target) target.focus({ preventScroll: true });
    }
  }

  /* ---------- Calendario ---------- */
  function dayStatus(d) {
    var today = startOfDay(new Date());
    var first = addDays(today, leadDays());
    var last = addDays(today, CFG.rules.maxAdvanceDays);
    var key = iso(d);
    if (d < first) return 'lead';
    if (d > last) return 'far';
    if (CFG.rules.blockedDates.indexOf(key) > -1) return 'blocked';
    var cap = CFG.rules.capacityByDate[key];
    if (cap != null && totalUnits() > cap) return 'full';
    return 'ok';
  }

  function renderCalendar() {
    var el = $('#calendar'); if (!el) return;
    var today = startOfDay(new Date());
    if (!calView) {
      var base = state.date ? parseISO(state.date) : addDays(today, leadDays());
      calView = new Date(base.getFullYear(), base.getMonth(), 1);
    }
    // Si la fecha elegida ya no cumple el plazo, se limpia
    if (state.date && dayStatus(parseISO(state.date)) !== 'ok') { state.date = ''; save(); }

    var firstDay = new Date(calView.getFullYear(), calView.getMonth(), 1);
    var daysIn = new Date(calView.getFullYear(), calView.getMonth() + 1, 0).getDate();
    var offset = (firstDay.getDay() + 6) % 7; // semana inicia en lunes
    var minMonth = new Date(addDays(today, leadDays()).getFullYear(), addDays(today, leadDays()).getMonth(), 1);
    var maxD = addDays(today, CFG.rules.maxAdvanceDays);
    var maxMonth = new Date(maxD.getFullYear(), maxD.getMonth(), 1);
    var h = '<div class="cal-head">' +
      '<button type="button" class="cal-nav prev" data-cal="-1" aria-label="Mes anterior"' + (calView <= minMonth ? ' disabled' : '') + '><svg class="ico" aria-hidden="true"><use href="#i-chev"/></svg></button>' +
      '<span class="cal-title" aria-live="polite">' + esc(fmtMonth.format(firstDay)) + '</span>' +
      '<button type="button" class="cal-nav next" data-cal="1" aria-label="Mes siguiente"' + (calView >= maxMonth ? ' disabled' : '') + '><svg class="ico" aria-hidden="true"><use href="#i-chev"/></svg></button></div>' +
      '<div class="cal-grid" role="group" aria-label="Días del mes">';
    ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach(function (l) { h += '<span class="cal-dow" aria-hidden="true">' + l + '</span>'; });
    for (var i = 0; i < offset; i++) h += '<span class="cal-blank"></span>';
    for (var day = 1; day <= daysIn; day++) {
      var d = new Date(calView.getFullYear(), calView.getMonth(), day);
      var ok = dayStatus(d) === 'ok';
      var key = iso(d);
      h += '<button type="button" class="cal-day" data-date="' + key + '"' + (ok ? '' : ' disabled') + ' aria-pressed="' + (state.date === key) + '" aria-label="' + esc(fmtLong.format(d)) + (ok ? '' : ' (no disponible para solicitar)') + '">' + day + '</button>';
    }
    h += '</div>';
    el.innerHTML = h;
    var pk = $('#calPicked');
    pk.textContent = state.date ? 'Fecha elegida: ' + fmtLong.format(parseISO(state.date)) : '';
  }

  function updateCalNote() {
    var n = leadDays();
    $('#calNote').textContent = 'Se muestran las fechas que cumplen el plazo (' + n + ' días de anticipación' + (isLarge() ? ' para pedidos grandes o eventos' : ' para pedidos pequeños') + '). La disponibilidad se confirma por WhatsApp.';
  }

  function calKeys(e) {
    var b = e.target.closest && e.target.closest('.cal-day'); if (!b) return;
    var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!step) return;
    e.preventDefault();
    var d = addDays(parseISO(b.getAttribute('data-date')), step);
    var t = $('#calendar [data-date="' + iso(d) + '"]');
    if (t && !t.disabled) { t.focus(); return; }
    if (t) { // deshabilitado: buscar el siguiente habilitado en esa dirección
      var all = $$('#calendar .cal-day:not([disabled])');
      var idx = all.indexOf(b); var nx = all[idx + (step > 0 ? 1 : -1)];
      if (nx) nx.focus();
    }
  }

  /* ---------- Ciudad ---------- */
  function setCity(id, silent) {
    if (!CFG.cities[id]) return;
    state.city = id;
    $$('[data-city-set]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-city-set') === id)); });
    $$('input[name="city"]').forEach(function (r) { r.checked = r.value === id; });
    var sel = $('#eCity'); if (sel) sel.value = id;
    $$('[data-city-card]').forEach(function (c) { c.classList.toggle('active', c.getAttribute('data-city-card') === id); });
    $$('.wa-pop a').forEach(function (a) { a.classList.toggle('pref', a.getAttribute('data-wa-city') === id); });
    save();
    if (!silent) toast('Ciudad: ' + CFG.cities[id].name + ' · ' + CFG.cities[id].phone);
  }

  function waLink(cityId, text) {
    var c = CFG.cities[cityId];
    return 'https://wa.me/' + c.whatsapp + (text ? '?text=' + encodeURIComponent(text) : '');
  }
  function fillContacts() {
    $$('[data-wa-city]').forEach(function (a) { a.href = waLink(a.getAttribute('data-wa-city')); });
  }

  /* ---------- Mensajes de WhatsApp ---------- */
  function buildOrderMessage() {
    var L = [];
    L.push('*Solicitud de pedido · La Criolla*');
    L.push('Ciudad: ' + CFG.cities[state.city].name);
    L.push('');
    cats.forEach(function (c) {
      var lines = prods.filter(function (p) { return p.category === c.id && state.cart[p.id]; });
      if (!lines.length) return;
      L.push('*' + c.name + '* (' + catUnits(c.id) + ' u.)');
      lines.forEach(function (p) { L.push('• ' + p.name + ': ' + state.cart[p.id]); });
      L.push('');
    });
    L.push('*Total de unidades:* ' + totalUnits());
    L.push('Tipo: ' + (isLarge() ? 'Pedido grande / evento (1 semana de anticipación)' : 'Pedido pequeño (3 días de anticipación)'));
    L.push('Fecha deseada: ' + fmtLong.format(parseISO(state.date)));
    var z = $('#oZone').value.trim(); if (z) L.push('Zona de entrega: ' + z);
    L.push('Nombre: ' + $('#oName').value.trim());
    var n = $('#oNotes').value.trim(); if (n) L.push('Notas: ' + n);
    L.push('');
    L.push('Entiendo que mi solicitud queda pendiente de confirmación.');
    return L.join('\n');
  }

  function buildEventMessage() {
    var L = [];
    var interest = $$('#eInterest input:checked').map(function (i) { return i.value; });
    L.push('*Consulta para evento · La Criolla*');
    L.push('Nombre: ' + $('#eName').value.trim());
    L.push('Ciudad: ' + CFG.cities[$('#eCity').value].name);
    L.push('Ocasión: ' + $('#eType').value);
    var d = $('#eDate').value; if (d) L.push('Fecha del evento: ' + fmtLong.format(parseISO(d)));
    var g = $('#eGuests').value; if (g) L.push('Personas (aprox.): ' + g);
    if (interest.length) L.push('Productos de interés: ' + interest.join(', '));
    var n = $('#eNotes').value.trim(); if (n) L.push('Detalles: ' + n);
    L.push('');
    L.push('Es una consulta; quedo atento a su propuesta.');
    return L.join('\n');
  }

  /* ---------- Validación y envío ---------- */
  function showErrors(box, errs) {
    if (!errs.length) { box.hidden = true; box.innerHTML = ''; return false; }
    box.hidden = false;
    box.innerHTML = '<ul>' + errs.map(function (e) { return '<li><a href="#' + e.target + '" data-focus="' + e.target + '">' + esc(e.msg) + '</a></li>'; }).join('') + '</ul>';
    box.scrollIntoView({ block: 'center', behavior: 'smooth' });
    return true;
  }

  function openWA(url) {
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (e) {} } else { location.href = url; }
  }

  function submitOrder(e) {
    e.preventDefault();
    var errs = [];
    if (!totalUnits()) errs.push({ msg: 'Agrega al menos un producto desde el catálogo.', target: 'catalogo' });
    cats.forEach(function (c) {
      var u = catUnits(c.id);
      if (c.min && u > 0 && u < c.min) errs.push({ msg: c.name + ': faltan ' + (c.min - u) + ' unidades para el mínimo de ' + c.min + '.', target: 'catalogo' });
    });
    if (!$('#oName').value.trim()) errs.push({ msg: 'Escribe tu nombre.', target: 'oName' });
    if (!state.date) errs.push({ msg: 'Elige una fecha que cumpla el plazo.', target: 'calendar' });
    $('#oName').classList.toggle('invalid', !$('#oName').value.trim());
    if (showErrors($('#orderErrors'), errs)) return;

    var url = waLink(state.city, buildOrderMessage());
    state.status = 'enviada';
    renderSummary();
    $('#resendLink').href = url;
    $('#orderSent').hidden = false;
    openWA(url);
  }

  function submitEvent(e) {
    e.preventDefault();
    var errs = [];
    if (!$('#eName').value.trim()) errs.push({ msg: 'Escribe tu nombre.', target: 'eName' });
    var d = $('#eDate').value;
    if (d) {
      var min = addDays(startOfDay(new Date()), CFG.rules.leadDaysLarge);
      if (parseISO(d) < min) errs.push({ msg: 'Para eventos pedimos al menos ' + CFG.rules.leadDaysLarge + ' días de anticipación.', target: 'eDate' });
    }
    if (showErrors($('#eventErrors'), errs)) return;
    var url = waLink($('#eCity').value, buildEventMessage());
    openWA(url);
  }


  /* ---------- Bandera ondulada con movimiento suave (franja superior) ----------
     Se dibuja "como tela": las franjas se desplazan con ondas y cada pliegue
     recibe luz/sombra según su pendiente. Con "reducir movimiento" queda quieta. */
  function initFlag() {
    var cv = $('#flagCanvas'); if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d'), sun = $('.sun');
    var W = 0, H = 0, img = null, t0 = performance.now(), last = 0;
    var CEL = [111, 168, 220], IVO = [245, 240, 231];
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function size() {
      var w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return false;
      W = Math.max(60, Math.round(w / 1.5)); H = Math.max(24, Math.round(h / 1.5));
      cv.width = W; cv.height = H; img = ctx.createImageData(W, H); return true;
    }
    function wave(x, y, t) {
      // tres ondas: dos grandes (forma de la tela) y una fina (arrugas pequeñas)
      var A1 = H * 0.17, A2 = H * 0.07, A3 = H * 0.018;
      var k1 = 2 * Math.PI / (W * 0.62), k2 = 2 * Math.PI / (W * 0.27), k3 = 2 * Math.PI / (W * 0.11);
      var p1 = k1 * x - t * 0.9 + y * 0.05, p2 = k2 * x - t * 1.6 + y * 0.07 + 1.3, p3 = k3 * x - t * 2.4 + y * 0.12 + 2.1;
      return {
        off: A1 * Math.sin(p1) + A2 * Math.sin(p2) + A3 * Math.sin(p3),
        sx: A1 * k1 * Math.cos(p1) + A2 * k2 * Math.cos(p2) + A3 * k3 * Math.cos(p3),
        sy: A1 * 0.05 * Math.cos(p1) + A2 * 0.07 * Math.cos(p2) + A3 * 0.12 * Math.cos(p3),
        curv: A1 * k1 * k1 * Math.sin(p1) + A2 * k2 * k2 * Math.sin(p2)   // >0 en valles (concavo)
      };
    }
    function smooth(e0, e1, v) { var u = Math.min(1, Math.max(0, (v - e0) / (e1 - e0))); return u * u * (3 - 2 * u); }
    // luz de arriba-izquierda; H = vector medio para el brillo satinado
    var LX = -0.45, LY = -0.55, LZ = 0.70, HX = -0.22, HY = -0.28, HZ = 0.93;
    function draw(now) {
      if (!img && !size()) return;
      var t = (now - t0) / 1000, d = img.data, i = 0, flat = LZ;
      // barrido de luz: un reflejo ancho que viaja por la tela
      var sweep = ((t * 0.07) % 1.4) - 0.2;
      for (var y = 0; y < H; y++) {
        for (var x = 0; x < W; x++) {
          var o = wave(x, y, t), yy = (y - o.off) / H;
          var m = smooth(0.333 - 0.012, 0.333 + 0.012, yy) * (1 - smooth(0.667 - 0.012, 0.667 + 0.012, yy));
          // normal de la superficie (pendiente aumentada para que el relieve se note)
          var nx = -o.sx * 0.9, ny = -o.sy * 0.9, nz = 1, inv = 1 / Math.sqrt(nx * nx + ny * ny + 1);
          nx *= inv; ny *= inv; nz *= inv;
          var dif = (nx * LX + ny * LY + nz * LZ) / flat;            // 1 = tela plana
          var spec = Math.pow(Math.max(0, nx * HX + ny * HY + nz * HZ), 40);
          var ao = Math.max(0, Math.min(1, o.curv * 0.5));            // sombra en el fondo de los pliegues
          var f = 0.70 + 0.30 * dif - 0.10 * ao;                      // luz difusa + oclusión
          var u = x / W, band = Math.max(0, 1 - Math.abs(u - sweep) * 3.2);   // reflejo que viaja
          var gl = spec * 0.20 + band * 0.07 * (0.4 + dif * 0.6);
          var edge = 1 - 0.10 * Math.pow(Math.abs(u - 0.5) * 2, 3);   // oscurece levemente los extremos
          f *= edge;
          var r = CEL[0] + (IVO[0] - CEL[0]) * m, g = CEL[1] + (IVO[1] - CEL[1]) * m, b = CEL[2] + (IVO[2] - CEL[2]) * m;
          d[i]     = Math.min(255, r * f + 255 * gl);
          d[i + 1] = Math.min(255, g * f + 255 * gl);
          d[i + 2] = Math.min(255, b * f + 255 * gl);
          d[i + 3] = 255; i += 4;
        }
      }
      ctx.putImageData(img, 0, 0);
      if (sun) {   // el sol acompaña el movimiento de la tela
        var sx = (sun.getBoundingClientRect().left + sun.clientWidth / 2) / cv.clientWidth * W;
        var w2 = wave(sx, H / 2, t);
        var dy = Math.max(-7, Math.min(7, w2.off * cv.clientHeight / H));
        sun.style.transform = 'translateY(' + dy.toFixed(1) + 'px) rotate(' + Math.max(-12, Math.min(12, -w2.sx * 9)).toFixed(1) + 'deg)';
      }
    }
    function loop(now) {
      if (now - last > 40) { last = now; draw(now); }   // ~25 cuadros por segundo
      requestAnimationFrame(loop);
    }
    window.addEventListener('resize', function () { img = null; if (still) draw(performance.now()); });
    if (still) draw(performance.now() + 1200); else requestAnimationFrame(loop);
  }

  /* ---------- UI general ---------- */
  var toastT;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  function setDrawer(open) {
    var d = $('#drawer'), b = $('#burger');
    d.classList.toggle('open', open);
    d.setAttribute('aria-hidden', String(!open));
    b.setAttribute('aria-expanded', String(open));
    b.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  function setWaPop(open) {
    $('#waPop').hidden = !open;
    $('#waBtn').setAttribute('aria-expanded', String(open));
  }

  function init() {
    load();
    initFlag();

    // Selects del formulario de eventos
    $('#eCity').innerHTML = Object.keys(CFG.cities).map(function (k) { return '<option value="' + k + '">' + esc(CFG.cities[k].name) + '</option>'; }).join('');
    $('#eType').innerHTML = CFG.occasions.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('');
    $('#eInterest').innerHTML = cats.map(function (c) {
      return '<label><input type="checkbox" value="' + esc(c.name) + '"><span>' + esc(c.name) + '</span></label>';
    }).join('');
    $('#eDate').min = iso(addDays(startOfDay(new Date()), CFG.rules.leadDaysLarge));

    $('#oEvent').checked = state.isEvent;
    renderTabs();
    renderCatalog();
    renderSummary();
    renderCalendar();
    updateCalNote();
    fillContacts();
    setCity(state.city, true);

    // Clics (delegación)
    document.addEventListener('click', function (e) {
      var t = e.target;
      var step = t.closest && t.closest('[data-act]');
      if (step) { change(step.getAttribute('data-id'), step.getAttribute('data-act') === 'plus' ? 1 : -1); return; }
      var tab = t.closest && t.closest('.tab');
      if (tab) { state.group = tab.getAttribute('data-group'); renderTabs(); renderCatalog(); return; }
      var cs = t.closest && t.closest('[data-city-set]');
      if (cs) { setCity(cs.getAttribute('data-city-set')); if ($('#drawer').classList.contains('open')) setDrawer(false); return; }
      var cn = t.closest && t.closest('[data-cal]');
      if (cn && !cn.disabled) { calView = new Date(calView.getFullYear(), calView.getMonth() + (+cn.getAttribute('data-cal')), 1); renderCalendar(); return; }
      var day = t.closest && t.closest('.cal-day');
      if (day && !day.disabled) {
        state.date = day.getAttribute('data-date'); state.status = 'borrador'; save(); renderCalendar();
        var again = $('#calendar [data-date="' + state.date + '"]'); if (again) again.focus();
        return;
      }
      var fl = t.closest && t.closest('[data-focus]');
      if (fl) {
        var id = fl.getAttribute('data-focus'), tg = document.getElementById(id);
        if (tg) { e.preventDefault(); tg.scrollIntoView({ behavior: 'smooth', block: 'center' }); if (/^(INPUT|SELECT|TEXTAREA)$/.test(tg.tagName)) tg.focus({ preventScroll: true }); }
        return;
      }
      if (t.closest && t.closest('#waBtn')) { setWaPop($('#waPop').hidden); return; }
      if (!(t.closest && t.closest('#wa'))) setWaPop(false);
      if (t.closest && t.closest('#drawer nav a')) setDrawer(false);
    });

    $('#calendar').addEventListener('keydown', calKeys);
    $('#burger').addEventListener('click', function () { setDrawer(!$('#drawer').classList.contains('open')); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!$('#waPop').hidden) { setWaPop(false); $('#waBtn').focus(); }
        if ($('#drawer').classList.contains('open')) { setDrawer(false); $('#burger').focus(); }
      }
    });

    $('#clearCart').addEventListener('click', function () {
      state.cart = {}; state.status = 'borrador'; $('#orderSent').hidden = true; save(); renderAll(); toast('Pedido vaciado');
    });

    $$('input[name="city"]').forEach(function (r) { r.addEventListener('change', function () { setCity(r.value); }); });
    $('#eCity').addEventListener('change', function () { setCity($('#eCity').value, true); });
    $('#oEvent').addEventListener('change', function () {
      state.isEvent = $('#oEvent').checked; state.status = 'borrador';
      calView = null; save(); renderCalendar(); updateCalNote();
      if (state.isEvent) toast('Para eventos: al menos ' + CFG.rules.leadDaysLarge + ' días de anticipación');
    });
    $('#oName').addEventListener('input', function () { this.classList.remove('invalid'); });

    $('#orderForm').addEventListener('submit', submitOrder);
    $('#eventForm').addEventListener('submit', submitEvent);

    // Logo mini del encabezado: aparece al pasar el logo grande
    var header = $('#siteHeader'), hero = $('#heroLogo');
    if ('IntersectionObserver' in window && hero) {
      new IntersectionObserver(function (en) {
        header.classList.toggle('show-logo', !en[0].isIntersecting);
      }, { rootMargin: '-' + 70 + 'px 0px 0px 0px' }).observe(hero);
    } else { header.classList.add('show-logo'); }

    // Resaltar enlace activo en el menú
    if ('IntersectionObserver' in window) {
      var links = $$('.nav a');
      var spy = new IntersectionObserver(function (en) {
        en.forEach(function (x) {
          if (x.isIntersecting) links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + x.target.id); });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      $$('main section[id]').forEach(function (s) { spy.observe(s); });

      var rv = new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); rv.unobserve(x.target); } });
      }, { threshold: 0.12 });
      $$('.reveal:not(.in)').forEach(function (r) { rv.observe(r); });
    } else { $$('.reveal').forEach(function (r) { r.classList.add('in'); }); }

    // Seguro: el botón de WhatsApp siempre debe existir y verse
    setInterval(function () {
      var w = $('#wa');
      if (!w) return;
      if (w.parentNode !== document.body) document.body.appendChild(w);
      if (getComputedStyle(w).display === 'none') w.style.display = 'flex';
    }, 3000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
