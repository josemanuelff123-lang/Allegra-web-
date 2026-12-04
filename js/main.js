/* =====================================================================
   ALLEGRA BOLIVIA · Lógica de la web
   - Menú móvil y header al hacer scroll
   - Vídeo del hero (versión móvil/escritorio)
   - Animaciones al hacer scroll y contadores
   - Calendario de eventos (lee window.ALLEGRA_EVENTS de data/events.js)
   - Galería de fotos (lightbox)
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- Configuración ---------- */
  var WHATSAPP_NUMBER = "34673513209";           // número de WhatsApp sin "+"
  var CITY_DEFAULT = "Santa Cruz de la Sierra";
  var MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  var MONTHS_LONG = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Año del footer ---------- */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Todos los enlaces externos en pestaña nueva ---------- */
  $$('a[href^="http"]').forEach(function (a) {
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener");
  });

  /* ---------- Si Netlify muestra su etiqueta "Powered by Netlify" abajo a la
     derecha, subimos el botón de WhatsApp para que no se tapen ---------- */
  function checkNetlifyBadge() {
    document.body.classList.toggle("has-host-badge", !!document.getElementById("nl-badge-frame"));
  }
  checkNetlifyBadge();
  window.addEventListener("load", checkNetlifyBadge);
  setTimeout(checkNetlifyBadge, 2500);

  /* ---------- Header + menú móvil ---------- */
  var header = $(".site-header");
  var toggle = $(".nav-toggle");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    document.body.classList.toggle("no-scroll", open);
  }
  toggle.addEventListener("click", function () { setMenu(!header.classList.contains("menu-open")); });
  $$(".main-nav a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && header.classList.contains("menu-open")) setMenu(false); });

  /* Resalta en el menú la sección visible */
  var navLinks = $$('.main-nav a[href^="#"]');
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id === "mision" ? "vision" : en.target.id;
        navLinks.forEach(function (l) { l.classList.toggle("is-current", l.getAttribute("href") === "#" + id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["nosotros", "vision", "mision", "eventos", "djs", "playlist", "contacto"].forEach(function (id) {
      var s = document.getElementById(id); if (s) spy.observe(s);
    });
  }

  /* ---------- Vídeo del hero ---------- */
  var heroVideo = $(".hero-video");
  if (heroVideo) {
    var isMobile = window.matchMedia("(max-width: 700px) and (orientation: portrait)").matches;
    var saveData = navigator.connection && navigator.connection.saveData;
    if (!reduceMotion && !saveData) {
      if (isMobile && heroVideo.dataset.posterMobile) heroVideo.poster = heroVideo.dataset.posterMobile;
      heroVideo.src = isMobile ? heroVideo.dataset.srcMobile : heroVideo.dataset.srcDesktop;
      heroVideo.addEventListener("playing", function () { heroVideo.classList.add("is-ready"); }, { once: true });
      var p = heroVideo.play(); if (p && p.catch) p.catch(function () {});
    } else {
      heroVideo.remove();
    }
    if (isMobile) { var fb = $(".hero-fallback"); if (fb) fb.src = heroVideo.dataset.posterMobile || fb.src; }
  }

  /* ---------- Animaciones al hacer scroll ---------- */
  var revealObserver = null;
  if ("IntersectionObserver" in window && !reduceMotion) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); revealObserver.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  }
  function reveal(el) {
    if (revealObserver) revealObserver.observe(el); else el.classList.add("is-visible");
  }
  $$("[data-reveal]").forEach(reveal);

  /* Parallax suave en Visión/Misión */
  var parallaxImgs = $$(".statement-bg img");
  if (parallaxImgs.length && !reduceMotion) {
    var ticking = false;
    var updateParallax = function () {
      var vh = window.innerHeight;
      parallaxImgs.forEach(function (img) {
        var r = img.parentElement.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var progress = (r.top + r.height / 2 - vh / 2) / vh; // -1..1
        img.style.transform = "translate3d(0," + (progress * -6).toFixed(2) + "%,0)";
      });
      ticking = false;
    };
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(updateParallax); } }, { passive: true });
    updateParallax();
  }

  /* ---------- Contadores animados ---------- */
  function animateCount(el) {
    var target = parseInt(el.dataset.count, 10) || 0;
    if (reduceMotion) { el.textContent = target; return; }
    var start = null, dur = 1800;
    function step(ts) {
      if (!start) start = ts;
      var t = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - t, 4);
      el.textContent = Math.round(target * eased);
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = $$("[data-count]");
  if ("IntersectionObserver" in window) {
    var countObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); countObs.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { countObs.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.dataset.count; });
  }

  /* =====================================================================
     CALENDARIO DE EVENTOS
     ===================================================================== */
  var events = Array.isArray(window.ALLEGRA_EVENTS) ? window.ALLEGRA_EVENTS.slice() : [];
  var listEl = $("#events-list");
  var tabs = $$(".tab");

  function parseDate(str) {
    var p = String(str).split("-").map(Number);
    return new Date(p[0], (p[1] || 1) - 1, p[2] || 1);
  }
  /* Un evento cuenta como "próximo" hasta las 06:00 del día siguiente (las fiestas terminan de madrugada) */
  function isUpcoming(ev) {
    var end = parseDate(ev.fecha);
    end.setDate(end.getDate() + 1);
    end.setHours(6, 0, 0, 0);
    return end.getTime() > Date.now();
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function longDate(ev) {
    var d = parseDate(ev.fecha);
    return d.getDate() + " de " + MONTHS_LONG[d.getMonth()] + " de " + d.getFullYear();
  }
  /* "Lugar, Ciudad" sin repetir la ciudad si ya está en el nombre del lugar */
  function placeText(ev) {
    var lugar = ev.lugar || "Por anunciar";
    var ciudad = ev.ciudad || CITY_DEFAULT;
    return lugar.toLowerCase().indexOf(ciudad.toLowerCase()) > -1 ? lugar : lugar + ", " + ciudad;
  }
  /* 1500 → "1.500" */
  function formatBs(n) { return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function waLink(ev, mesa) {
    var msg = mesa
      ? "Hola Allegra, quiero reservar una mesa " + mesa.tipo + " (Bs " + formatBs(mesa.precio) + ") para " + ev.nombre + " (" + longDate(ev) + ")."
      : "Hola Allegra, quiero comprar entradas o reservar una mesa para " + ev.nombre + " (" + longDate(ev) + ").";
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
  }

  var upcoming = events.filter(isUpcoming).sort(function (a, b) { return parseDate(a.fecha) - parseDate(b.fecha); });
  var past = events.filter(function (e) { return !isUpcoming(e); }).sort(function (a, b) { return parseDate(b.fecha) - parseDate(a.fecha); });

  $$("[data-count-for]").forEach(function (el) {
    var n = el.dataset.countFor === "upcoming" ? upcoming.length : past.length;
    el.textContent = "(" + n + ")";
  });

  function badgeFor(ev, upcomingEv) {
    if (upcomingEv) {
      if (ev.estado === "sold-out") return '<span class="badge badge--soldout">Sold out</span>';
      if (ev.estado === "ultimas") return '<span class="badge badge--hot">Últimas entradas</span>';
      return '<span class="badge badge--live">A la venta</span>';
    }
    if (ev.estado === "sold-out") return '<span class="badge badge--soldout">Sold out</span>';
    return '<span class="badge badge--done">Realizado</span>';
  }

  var ICON = function (id) { return '<svg class="icon" aria-hidden="true"><use href="#' + id + '"/></svg>'; };

  function cardHTML(ev, upcomingEv) {
    var d = parseDate(ev.fecha);
    var time = ev.hora ? ev.hora + (ev.horaFin ? " – " + ev.horaFin : "") : "";
    var lineup = (ev.lineup || []).map(function (dj) { return "<li>" + esc(dj) + "</li>"; }).join("");
    var hasGallery = ev.galeria && ev.galeria.fotos > 0;
    var actions;
    if (upcomingEv) {
      actions = ev.estado === "sold-out"
        ? '<a class="btn btn--ghost" href="' + waLink(ev) + '" target="_blank" rel="noopener">' + ICON("i-whatsapp") + " Lista de espera</a>"
        : ev.entradas
          ? '<a class="btn btn--solid" href="' + esc(ev.entradas) + '" target="_blank" rel="noopener">' + ICON("i-ticket") + " Comprar entradas</a>" +
            '<a class="btn btn--ghost" href="' + waLink(ev) + '" target="_blank" rel="noopener">' + ICON("i-whatsapp") + " Reservar mesa</a>"
          : '<a class="btn btn--solid" href="' + waLink(ev) + '" target="_blank" rel="noopener">' + ICON("i-whatsapp") + " Comprar entradas / Reservar mesa</a>";
    } else {
      actions = hasGallery
        ? '<button class="btn btn--ghost" type="button" data-gallery="' + esc(ev.id) + '">' + ICON("i-camera") + " Ver galería · " + ev.galeria.fotos + " fotos</button>"
        : '<span class="btn btn--ghost" aria-disabled="true">Galería próximamente</span>';
    }

    var tables = "";
    if (upcomingEv && ev.mesas && ev.mesas.opciones && ev.mesas.opciones.length && ev.estado !== "sold-out") {
      tables =
        '<div class="event-tables">' +
          '<p class="event-tables-title">Mesas</p>' +
          '<ul>' + ev.mesas.opciones.map(function (m) {
            return '<li><span class="table-name">' + esc(m.tipo) + '</span>' +
              '<span class="table-price">Bs ' + formatBs(m.precio) + '</span>' +
              '<a class="table-book" href="' + waLink(ev, m) + '" target="_blank" rel="noopener" aria-label="Reservar mesa ' + esc(m.tipo) + '">Reservar</a></li>';
          }).join("") + "</ul>" +
          (ev.mesas.nota ? '<p class="event-tables-note">' + esc(ev.mesas.nota) + "</p>" : "") +
        "</div>";
    }

    var artists = (ev.artistas || []).map(function (a, i) {
      return (
        '<div class="event-artist">' +
          (a.foto ? '<img src="' + esc(a.foto) + '" alt="" loading="lazy" width="52" height="52">' : "") +
          '<div class="event-artist-text"><span class="event-artist-label">Artista invitado</span>' +
          '<strong>' + esc(a.nombre) + "</strong>" + (a.origen ? ' <span class="event-artist-origin">· ' + esc(a.origen) + "</span>" : "") + "</div>" +
          '<button type="button" class="link-arrow event-artist-btn" data-artist="' + esc(ev.id) + '" data-artist-i="' + i + '">Conoce a ' + esc(a.nombre) + ' <span aria-hidden="true">→</span></button>' +
        "</div>"
      );
    }).join("");

    return (
      '<article class="event-card' + (upcomingEv ? "" : " is-past") + '" data-reveal>' +
        /* ruta absoluta: si no, el CSS la buscaría dentro de /css */
        '<div class="event-media" style="--flyer:url(\'' + esc(new URL(ev.flyer || "assets/img/events/placeholder-flyer.svg", document.baseURI).href) + '\')">' +
          '<img src="' + esc(ev.flyer || "assets/img/events/placeholder-flyer.svg") + '" alt="Flyer de ' + esc(ev.nombre) + '" loading="lazy" width="864" height="1080">' +
          '<div class="event-date" aria-hidden="true"><span class="d">' + String(d.getDate()).padStart(2, "0") + '</span><span class="m">' + MONTHS[d.getMonth()] + '</span><span class="y">' + d.getFullYear() + "</span></div>" +
          (ev.placeholder ? '<span class="badge badge--example">Ejemplo</span>' : "") +
        "</div>" +
        '<div class="event-body">' +
          /* la etiqueta va aquí y no sobre el flyer, para no tapar textos del diseño */
          '<div class="event-top">' +
            (ev.colaboracion ? '<p class="event-collab">' + esc(ev.colaboracion) + "</p>" : "<span></span>") +
            badgeFor(ev, upcomingEv) +
          "</div>" +
          '<h3 class="event-name">' + esc(ev.nombre) + "</h3>" +
          '<div class="event-meta">' +
            "<span>" + ICON("i-calendar") + '<time datetime="' + esc(ev.fecha) + '">' + longDate(ev) + "</time>" + (time ? " · " + esc(time) : "") + "</span>" +
            "<span>" + ICON("i-pin") + esc(placeText(ev)) + "</span>" +
          "</div>" +
          (lineup ? '<ul class="lineup" aria-label="Line-up">' + lineup + "</ul>" : "") +
          (ev.descripcion ? '<p class="event-desc">' + esc(ev.descripcion) + "</p>" : "") +
          tables +
          artists +
          '<div class="event-actions">' + actions + "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function emptyHTML(kind) {
    if (kind === "upcoming") {
      return '<div class="events-empty"><h3>Muy pronto</h3><p>Estamos preparando la próxima noche. Escríbenos y te avisamos primero.</p>' +
        '<a class="btn btn--solid" href="https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent("Hola Allegra, quiero enterarme del próximo evento.") + '" target="_blank" rel="noopener">' + ICON("i-whatsapp") + " Avísame</a></div>";
    }
    return '<div class="events-empty"><h3>Sin eventos anteriores</h3></div>';
  }

  /* Botones generales de entradas (menú y portada): si el próximo evento tiene link
     de venta (campo "entradas"), llevan directo ahí; si no, siguen yendo a WhatsApp. */
  (function () {
    var next = events.filter(function (e) { return isUpcoming(e) && e.entradas && e.estado !== "sold-out"; })
      .sort(function (a, b) { return parseDate(a.fecha) - parseDate(b.fecha); })[0];
    if (!next) return;
    document.querySelectorAll("[data-tickets]").forEach(function (a) {
      a.href = next.entradas;
      var label = a.getAttribute("data-tickets-label");
      var span = a.querySelector("span");
      if (span) span.textContent = label; else a.textContent = label;
      var use = a.querySelector("use");
      if (use) use.setAttribute("href", "#i-ticket");
    });
  })();

  function render(kind, animate) {
    var data = kind === "upcoming" ? upcoming : past;
    var draw = function () {
      listEl.innerHTML = data.length
        ? data.map(function (ev) { return cardHTML(ev, kind === "upcoming"); }).join("")
        : emptyHTML(kind);
      $$(".event-card", listEl).forEach(function (c, i) {
        c.style.setProperty("--delay", (Math.min(i, 5) * 0.08) + "s");
        reveal(c);
      });
      listEl.classList.remove("is-switching");
    };
    if (animate && !reduceMotion) { listEl.classList.add("is-switching"); setTimeout(draw, 250); }
    else draw();
  }

  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    listEl.setAttribute("aria-labelledby", tab.id);
    if (focus) tab.focus();
    render(tab.dataset.filter, true);
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { if (!tab.classList.contains("is-active")) selectTab(tab); });
    tab.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        selectTab(tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length], true);
      }
    });
  });

  if (listEl) {
    // Si no hay próximos eventos, abre directamente "Anteriores"
    if (!upcoming.length && past.length) {
      tabs.forEach(function (t) { var on = t.dataset.filter === "past"; t.classList.toggle("is-active", on); t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
      render("past");
    } else {
      render("upcoming");
    }
  }

  /* Datos estructurados (Google) para próximos eventos reales */
  var realUpcoming = upcoming.filter(function (e) { return !e.placeholder; });
  if (realUpcoming.length) {
    var ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify(realUpcoming.map(function (ev) {
      return {
        "@context": "https://schema.org", "@type": "MusicEvent",
        name: ev.nombre, startDate: ev.fecha + (ev.hora ? "T" + ev.hora : ""),
        eventStatus: "https://schema.org/EventScheduled",
        location: { "@type": "Place", name: ev.lugar, address: ev.ciudad || CITY_DEFAULT },
        performer: (ev.lineup || []).map(function (n) { return { "@type": "MusicGroup", name: n }; }),
        organizer: { "@type": "Organization", name: "Allegra Bolivia", url: location.origin }
      };
    }));
    document.head.appendChild(ld);
  }

  /* =====================================================================
     GALERÍA (LIGHTBOX)
     ===================================================================== */
  var lb = $("#lightbox");
  var lbImg = $("#lightbox-img");
  var lbTitle = $("#lightbox-title");
  var lbCounter = $("#lightbox-counter");
  var lbThumbs = $("#lightbox-thumbs");
  var gallery = [], index = 0, lastFocus = null;

  function pad(n) { return String(n).padStart(2, "0"); }

  function openGallery(ev) {
    var g = ev.galeria;
    gallery = [];
    for (var i = 1; i <= g.fotos; i++) {
      gallery.push({ full: g.carpeta + "/" + pad(i) + ".jpg", thumb: g.carpeta + "/thumb/" + pad(i) + ".jpg" });
    }
    lbTitle.textContent = ev.nombre;
    lbThumbs.innerHTML = gallery.map(function (p, i) {
      return '<button type="button" data-i="' + i + '" aria-label="Foto ' + (i + 1) + '"><img src="' + p.thumb + '" alt="" loading="lazy"></button>';
    }).join("");
    lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.classList.add("no-scroll");
    show(0);
    $(".lightbox-close", lb).focus();
  }
  function closeGallery() {
    lb.hidden = true;
    document.body.classList.remove("no-scroll");
    lbImg.removeAttribute("src");
    if (lastFocus) lastFocus.focus();
  }
  function show(i) {
    index = (i + gallery.length) % gallery.length;
    lbImg.classList.add("is-loading");
    lbImg.onload = function () { lbImg.classList.remove("is-loading"); };
    lbImg.src = gallery[index].full;
    lbImg.alt = lbTitle.textContent + ", foto " + (index + 1) + " de " + gallery.length;
    lbCounter.textContent = (index + 1) + " / " + gallery.length;
    $$("button", lbThumbs).forEach(function (b, k) { b.classList.toggle("is-active", k === index); });
    var active = lbThumbs.children[index];
    if (active && active.scrollIntoView) active.scrollIntoView({ block: "nearest", inline: "center", behavior: reduceMotion ? "auto" : "smooth" });
    // precarga la siguiente
    var next = new Image(); next.src = gallery[(index + 1) % gallery.length].full;
  }

  if (listEl) {
    listEl.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-gallery]");
      if (btn) {
        var ev = events.filter(function (x) { return x.id === btn.dataset.gallery; })[0];
        if (ev && ev.galeria) openGallery(ev);
        return;
      }
      var ab = e.target.closest("[data-artist]");
      if (ab) {
        var evA = events.filter(function (x) { return x.id === ab.dataset.artist; })[0];
        if (evA && evA.artistas) openArtist(evA, evA.artistas[+ab.dataset.artistI || 0]);
      }
    });
  }

  /* =====================================================================
     FICHA DEL ARTISTA INVITADO
     ===================================================================== */
  var am = $("#artist-modal");
  var amContent = $("#artist-content");
  var amLastFocus = null;

  function openArtist(ev, a) {
    if (!a || !am) return;
    var bio = (Array.isArray(a.bio) ? a.bio : [a.bio || ""]).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    var stats = (a.destacados || []).map(function (s) {
      return '<li><span class="artist-stat-num">' + esc(s.valor) + '</span><span class="artist-stat-label">' + esc(s.texto) + "</span></li>";
    }).join("");
    var venueList = a.escenarios || a.eventos || [];
    var venuesTitle = a.escenarios ? "Ha tocado en" : "Eventos con Allegra";
    var venues = venueList.map(function (v) { return "<li>" + esc(v) + "</li>"; }).join("");
    var origen = a.origen || a.pais;
    var links = "";
    if (a.spotify) links += '<a class="btn btn--spotify" href="' + esc(a.spotify) + '" target="_blank" rel="noopener">' + ICON("i-spotify") + " Escuchar en Spotify</a>";
    if (a.instagram) links += '<a class="btn btn--ghost" href="' + esc(a.instagram) + '" target="_blank" rel="noopener">' + ICON("i-instagram") + " Instagram</a>";
    var buy = ev && isUpcoming(ev) && ev.estado !== "sold-out"
      ? (ev.entradas
          ? '<a class="btn btn--solid" href="' + esc(ev.entradas) + '" target="_blank" rel="noopener">' + ICON("i-ticket") + " Entradas para " + esc(ev.nombre) + "</a>"
          : '<a class="btn btn--solid" href="' + waLink(ev) + '" target="_blank" rel="noopener">' + ICON("i-whatsapp") + " Entradas para " + esc(ev.nombre) + "</a>")
      : "";

    amContent.innerHTML =
      '<div class="artist-grid">' +
        (a.foto
          ? '<figure class="artist-photo"><img src="' + esc(a.foto) + '" alt="' + esc(a.nombre) + '"></figure>'
          : a.logo ? '<figure class="artist-photo artist-photo--logo"><img src="' + esc(a.logo) + '" alt="' + esc(a.nombre) + '"></figure>' : "") +
        '<div class="artist-info">' +
          '<p class="eyebrow">' + esc(a.rol || "DJ") + (origen ? " · " + esc(origen) : "") + "</p>" +
          '<h3 class="artist-name" id="artist-name">' + esc(a.nombre) + "</h3>" +
          (ev ? '<p class="artist-event">' + ICON("i-calendar") + esc(ev.nombre) + " · " + longDate(ev) + " · " + esc(placeText(ev)) + "</p>" : "") +
          (stats ? '<ul class="artist-stats">' + stats + "</ul>" : "") +
          '<div class="artist-bio">' + bio + "</div>" +
          (venues ? '<p class="artist-venues-title">' + venuesTitle + '</p><ul class="lineup artist-venues">' + venues + "</ul>" : "") +
          '<div class="artist-links">' + buy + links + "</div>" +
        "</div>" +
      "</div>";
    amLastFocus = document.activeElement;
    am.hidden = false;
    document.body.classList.add("no-scroll");
    $(".artist-panel", am).scrollTop = 0;
    $(".artist-close", am).focus();
  }
  function closeArtist() {
    am.hidden = true;
    document.body.classList.remove("no-scroll");
    if (amLastFocus) amLastFocus.focus();
  }
  /* =====================================================================
     DJs PARTNERS (lee window.ALLEGRA_DJS de data/djs.js)
     ===================================================================== */
  var djs = Array.isArray(window.ALLEGRA_DJS) ? window.ALLEGRA_DJS : [];
  var djsEl = $("#djs-list");
  if (djsEl) {
    djsEl.innerHTML = djs.map(function (d, i) {
      var n = (d.eventos || []).length;
      return (
        '<button type="button" class="dj-card' + (d.foto ? " has-photo" : "") + '" data-dj="' + i + '" data-reveal style="--delay:' + (Math.min(i, 6) * 0.06) + 's" aria-label="Ver ficha de ' + esc(d.nombre) + '">' +
          '<span class="dj-media">' +
            (d.foto ? '<img class="dj-photo" src="' + esc(d.foto) + '" alt="" loading="lazy">' : "") +
            (d.logo
              ? '<img class="dj-logo" src="' + esc(d.logo) + '" alt="' + esc(d.nombre) + '" loading="lazy">'
              : '<span class="dj-logo-text">' + esc(d.nombre) + "</span>") +
          "</span>" +
          '<span class="dj-info">' +
            '<span class="dj-name">' + esc(d.nombre) + "</span>" +
            '<span class="dj-country">' + esc(d.pais || "") + (d.rol ? " · " + esc(d.rol) : "") + "</span>" +
            '<span class="dj-count">' + (n ? n + (n === 1 ? " evento" : " eventos") + " con Allegra" : "Partner de Allegra") + ' <span aria-hidden="true">→</span></span>' +
          "</span>" +
        "</button>"
      );
    }).join("");
    $$(".dj-card", djsEl).forEach(reveal);
    djsEl.addEventListener("click", function (e) {
      var c = e.target.closest("[data-dj]");
      if (c) openArtist(null, djs[+c.dataset.dj]);
    });
  }

  if (am) {
    am.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeArtist(); });
    document.addEventListener("keydown", function (e) {
      if (am.hidden) return;
      if (e.key === "Escape") closeArtist();
      else if (e.key === "Tab") {
        var f = $$("a, button", am); var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }
  if (lb) {
    $(".lightbox-close", lb).addEventListener("click", closeGallery);
    $(".lightbox-nav.prev", lb).addEventListener("click", function () { show(index - 1); });
    $(".lightbox-nav.next", lb).addEventListener("click", function () { show(index + 1); });
    lbThumbs.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-i]"); if (b) show(+b.dataset.i);
    });
    $(".lightbox-stage", lb).addEventListener("click", function (e) { if (e.target === e.currentTarget) closeGallery(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") closeGallery();
      else if (e.key === "ArrowRight") show(index + 1);
      else if (e.key === "ArrowLeft") show(index - 1);
      else if (e.key === "Tab") {
        // mantiene el foco dentro de la galería
        var f = $$("button", lb); var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    // Deslizar con el dedo en móvil
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 45) show(index + (dx < 0 ? 1 : -1));
      sx = null;
    });
  }
})();
