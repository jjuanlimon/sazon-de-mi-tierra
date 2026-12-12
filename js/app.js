/* Sazón de Mi Tierra — lógica de la página. Los datos están en menu.js */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = new Intl.NumberFormat("es-DO", { maximumFractionDigits: 0 });
  const rd = (n) => `<small>RD$</small>${num.format(n)}`;
  const PLACEHOLDER = "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#f4ead8"/><text x="200" y="158" fill="#a08f80" font-family="sans-serif" font-size="20" text-anchor="middle">Foto próximamente</text></svg>');

  const waLink = (msg) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  // Las fotos de Unsplash se piden al tamaño justo; las propias se usan tal cual.
  const foto = (url, w, h) => (url.startsWith("https://images.unsplash.com/") ? `${url}?auto=format&fit=crop&w=${w}&h=${h}&q=70` : url);
  document.addEventListener("error", (e) => {
    if (e.target.tagName === "IMG" && e.target.src !== PLACEHOLDER) { e.target.srcset = ""; e.target.src = PLACEHOLDER; }
  }, true);

  /* ---------- Datos de contacto ---------- */
  const abrirAfuera = (a) => { a.target = "_blank"; a.rel = "noopener"; };
  const enlazarWa = (root = document) => $$("[data-wa]", root).forEach((a) => {
    a.href = waLink(a.dataset.wa || "Hola, quiero hacer un pedido.");
    abrirAfuera(a);
  });
  enlazarWa();
  $$("[data-cfg-href]").forEach((a) => { a.href = CONFIG[a.dataset.cfgHref]; abrirAfuera(a); });
  $$("[data-tel], [data-tel-btn]").forEach((a) => (a.href = "tel:+" + CONFIG.whatsapp));
  $$("[data-tel]").forEach((a) => (a.textContent = CONFIG.telefono));
  $$("[data-cfg]").forEach((el) => (el.textContent = CONFIG[el.dataset.cfg]));
  $("#anio").textContent = new Date().getFullYear();

  /* ---------- Menú móvil ---------- */
  const toggle = $(".nav-toggle"), nav = $("#nav");
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Cerrar menú de navegación" : "Abrir menú de navegación");
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  /* ---------- Plato del día ---------- */
  const hoy = new Date();
  const delDia = platoDelDia(PLATOS, PLATO_DEL_DIA, hoy);
  if (delDia) {
    const precio = precioConDescuento(delDia.precio, DESCUENTO_PLATO_DEL_DIA);
    const nombreDia = hoy.toLocaleDateString("es-DO", { weekday: "long" });
    $("#dia-eyebrow").textContent = `Plato del día · ${nombreDia}`;
    $("#dia-nombre").textContent = delDia.nombre;
    $("#dia-desc").textContent = delDia.descripcion;
    $("#dia-precio").innerHTML = rd(precio);
    $("#dia-antes").innerHTML = precio < delDia.precio ? rd(delDia.precio) : "";
    $("#dia-badge").innerHTML = precio < delDia.precio ? `-${DESCUENTO_PLATO_DEL_DIA}%<small>solo hoy</small>` : "Hoy";
    const img = $("#dia-foto");
    img.srcset = `${foto(delDia.foto, 480, 360)} 480w, ${foto(delDia.foto, 720, 540)} 720w, ${foto(delDia.foto, 1000, 750)} 1000w`;
    img.sizes = "(min-width: 900px) 55vw, (min-width: 640px) 50vw, 100vw";
    img.src = foto(delDia.foto, 720, 540);
    img.alt = delDia.nombre;
    const pedir = $("#dia-pedir");
    pedir.href = waLink(`${mensajePedido(delDia)} (plato del día)`);
    abrirAfuera(pedir);
    $("#plato-del-dia").hidden = false;
  }

  /* ---------- Menú por categorías ---------- */
  const panel = $("#platos"), tabs = $$(".tab");
  const tarjeta = (p) => `
    <article class="dish${p.agotado ? " is-out" : ""}">
      <img class="dish__img" src="${esc(foto(p.foto, 264, 264))}" width="132" height="132" loading="lazy" decoding="async" alt="${esc(p.nombre)}">
      <div class="dish__body">
        <div class="dish__top">
          <h3>${esc(p.nombre)}</h3>
          <span class="dish__price">${rd(p.precio)}</span>
        </div>
        <p class="dish__desc">${esc(p.descripcion)}</p>
        <div class="dish__foot">
          ${p.agotado
            ? '<button class="btn btn--sm" type="button" disabled>Agotado por hoy</button>'
            : `<a class="btn btn--red btn--sm" data-wa="${esc(mensajePedido(p))}" href="#" aria-label="Pedir ${esc(p.nombre)} por WhatsApp"><svg class="icon" aria-hidden="true"><use href="#i-wa"/></svg> Pedir</a>`}
          ${delDia && delDia.id === p.id ? '<span class="dish__tag">Plato del día</span>' : ""}
        </div>
      </div>
    </article>`;

  function mostrar(cat, enfocar) {
    tabs.forEach((t) => {
      const activa = t.dataset.cat === cat;
      t.setAttribute("aria-selected", activa);
      t.tabIndex = activa ? 0 : -1;
      if (activa) {
        panel.setAttribute("aria-labelledby", t.id);
        if (enfocar) { t.focus(); t.scrollIntoView({ block: "nearest", inline: "nearest" }); }
      }
    });
    panel.innerHTML = platosDe(PLATOS, cat).map(tarjeta).join("") || "<p>Pronto tendremos platos aquí.</p>";
    enlazarWa(panel);
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => mostrar(t.dataset.cat));
    t.addEventListener("keydown", (e) => {
      const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (paso) mostrar(tabs[(i + paso + tabs.length) % tabs.length].dataset.cat, true);
    });
  });
  // Antes de las 11 de la mañana abre en Desayunos; después, en Almuerzos.
  const inicial = hoy.getHours() < 11 ? "desayunos" : "almuerzos";
  mostrar(inicial);

  /* ---------- Delivery ---------- */
  $("#zonas").innerHTML = ZONAS.map((z) => `
    <li class="zone">
      <svg class="icon" aria-hidden="true"><use href="#i-moto"/></svg>
      <div><b>${esc(z.zona)}</b><small>${esc(z.tiempo)}</small></div>
      <span class="zone__cost">${z.costo ? "RD$" + num.format(z.costo) : "Gratis"}</span>
    </li>`).join("");

  /* ---------- Testimonios ---------- */
  const estrellas = '<svg class="icon" aria-hidden="true"><use href="#i-star"/></svg>'.repeat(5);
  $("#testimonios").innerHTML = TESTIMONIOS.map((t) => `
    <figure class="quote reveal">
      <div class="quote__stars" role="img" aria-label="5 de 5 estrellas">${estrellas}</div>
      <blockquote>${esc(t.texto)}</blockquote>
      <figcaption>${esc(t.nombre)} <span>· ${esc(t.lugar)}</span></figcaption>
    </figure>`).join("");

  /* ---------- Animaciones al hacer scroll ---------- */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach((el) => io.observe(el));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("is-visible"));
  }
})();
