/* Invitación Yeison & Natalia — lógica */
(function () {
  "use strict";
  var C = window.CONFIG || {};
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  document.documentElement.classList.add("js");
  var reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- datos del invitado (vienen en el enlace) ---------- */
  var q = new URLSearchParams(location.search);
  var invitado = (q.get("para") || "").trim().slice(0, 80);
  var cupos = parseInt(q.get("cupos"), 10);
  if (!(cupos >= 1 && cupos <= 20)) cupos = C.CUPOS_POR_DEFECTO || 2;
  var idInvitado = (q.get("id") || "").replace(/[^\w-]/g, "").slice(0, 40);
  var claveLocal = "rsvp-yn-" + (idInvitado || invitado || "general");

  /* ---------- textos desde config.js ---------- */
  $$("[data-cfg]").forEach(function (el) {
    var v = C[el.getAttribute("data-cfg")];
    if (v != null && v !== "") el.textContent = v;
  });
  $("#destinatario").textContent = invitado ? invitado : "Para ti";
  $("#saludo").textContent = invitado ? "Hola, " + invitado : "Hola";
  $("#cupos-texto").textContent = cupos === 1 ? "1 puesto" : cupos + " puestos";
  $("#rsvp-nombre").value = invitado;
  var sel = $("#rsvp-asistentes");
  for (var i = cupos; i >= 1; i--) {
    var o = document.createElement("option");
    o.value = String(i); o.textContent = i === 1 ? "1 persona" : i + " personas";
    sel.appendChild(o);
  }

  /* ---------- sello de cera (borde irregular) ---------- */
  (function () {
    var s = 3, pts = [];
    function rnd() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    for (var k = 0; k < 40; k++) {
      var a = 2 * Math.PI * k / 40, r = 46 + (rnd() * 5.6 - 2.8);
      pts.push((50 + r * Math.cos(a)).toFixed(1) + " " + (50 + r * Math.sin(a)).toFixed(1));
    }
    var d = "M" + pts.join(" L") + " Z";
    $("#sello-borde").setAttribute("d", d);
    $$(".borde-sello").forEach(function (p) { p.setAttribute("d", d); });
  })();

  /* ---------- pétalos ---------- */
  function petalos(contenedor, n) {
    if (reducido || !contenedor) return;
    for (var k = 0; k < n; k++) {
      var p = document.createElement("i");
      p.className = "petalo" + (k % 4 === 0 ? " oro" : "");
      p.style.left = (Math.random() * 100) + "%";
      p.style.animationDuration = (9 + Math.random() * 9) + "s";
      p.style.animationDelay = (-Math.random() * 18) + "s";
      p.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
      p.style.transform = "scale(" + (0.7 + Math.random() * 0.7) + ")";
      contenedor.appendChild(p);
    }
  }
  petalos($("#sobre .petalos"), 16);
  petalos($("#historia .petalos"), 10);

  /* ---------- música opcional ---------- */
  var audio = $("#musica"), btnMusica = $("#btn-musica");
  if (C.MUSICA) {
    audio.src = C.MUSICA;
    btnMusica.addEventListener("click", function () {
      if (audio.paused) { audio.play().catch(function () {}); } else { audio.pause(); }
    });
    audio.addEventListener("play", function () { btnMusica.classList.remove("pausa"); btnMusica.setAttribute("aria-label", "Pausar la música"); });
    audio.addEventListener("pause", function () { btnMusica.classList.add("pausa"); btnMusica.setAttribute("aria-label", "Reproducir la música"); });
  }

  /* ---------- abrir el sobre ---------- */
  var sobre = $("#sobre"), carta = $("#carta");
  $("#sello").addEventListener("click", function () {
    sobre.classList.add("abierto");
    carta.setAttribute("aria-hidden", "false");
    setTimeout(function () { $("#descubrir").focus({ preventScroll: true }); }, reducido ? 0 : 1400);
    if (C.MUSICA) { btnMusica.hidden = false; audio.play().catch(function () {}); }
  });
  $("#descubrir").addEventListener("click", function () {
    sobre.classList.add("fuera");
    document.body.classList.remove("sobre-activo");
    Visor.iniciar();
  });
  $("#volver-sobre").addEventListener("click", function () {
    Visor.detener();
    sobre.classList.remove("fuera", "abierto");
    carta.setAttribute("aria-hidden", "true");
    document.body.classList.add("sobre-activo");
    $("#sello").focus({ preventScroll: true });
  });

  /* ---------- VISOR: la historia capítulo por capítulo ---------- */
  var Visor = (function () {
    var carrusel = $("#carrusel"), diapos = $$(".diapo", carrusel), n = diapos.length;
    var barras = [], actual = 0, auto = true, sujetando = false, activo = false;
    var transcurrido = 0, ultimoT = 0, programatico = 0, tScroll = null;
    var btnAuto = $("#btn-auto"), ant = $("#ant"), sig = $("#sig"), pista = $("#visor-pista");
    var narr = $("#narracion");
    var tiempos = (C.TIEMPOS || []).map(Number);
    var conNarracion = !!(C.NARRACION && tiempos.length >= n - 1);
    if (conNarracion) narr.src = C.NARRACION;

    diapos.forEach(function () {
      var seg = document.createElement("span"); seg.className = "seg";
      var i = document.createElement("i"); seg.appendChild(i);
      $("#progreso").appendChild(seg); barras.push(i);
    });

    // duración de cada capítulo: data-duracion, o calculada según la cantidad de texto
    var duraciones = diapos.map(function (d) {
      var fija = parseFloat(d.getAttribute("data-duracion"));
      if (fija > 0) return fija * 1000;
      var palabras = (d.textContent || "").trim().split(/\s+/).length;
      var base = Number(C.SEGUNDOS_POR_CAPITULO) || 0;
      var seg = base > 0 ? base : Math.min(16, Math.max(8, 4 + palabras * 0.28));
      return seg * 1000;
    });

    function pintarBarras(progreso) {
      barras.forEach(function (b, k) { b.style.width = k < actual ? "100%" : k > actual ? "0%" : Math.round(progreso * 1000) / 10 + "%"; });
    }
    function marcar(i) {
      diapos.forEach(function (d, k) {
        var es = k === i;
        d.classList.toggle("activa", es);
        d.setAttribute("aria-hidden", es ? "false" : "true");
        if ("inert" in d) d.inert = !es;
      });
      $("#visor-titulo").textContent = diapos[i].getAttribute("data-titulo") || "";
      ant.disabled = i === 0; sig.disabled = i === n - 1;
      transcurrido = 0; pintarBarras(i === n - 1 ? 1 : 0);
    }
    function irA(i, origen) {
      i = Math.max(0, Math.min(n - 1, i));
      var cambio = i !== actual;
      actual = i;
      diapos[i].scrollTop = 0;
      programatico = Date.now();
      carrusel.scrollTo({ left: i * carrusel.clientWidth, behavior: reducido || origen === "inicio" ? "auto" : "smooth" });
      marcar(i);
      if (conNarracion && origen !== "audio" && (cambio || origen === "inicio")) {
        try { narr.currentTime = tiempos[i] || 0; } catch (e) {}
      }
      if (origen === "manual") ocultarPista();
    }
    function ocultarPista() { pista.classList.add("oculta"); }
    function ponerAuto(v) {
      auto = v;
      btnAuto.setAttribute("aria-pressed", v ? "true" : "false");
      btnAuto.querySelector(".txt").textContent = v ? "Pausar" : "Reproducir";
      if (conNarracion) { if (v && actual < n - 1) narr.play().catch(function () {}); else narr.pause(); }
      ultimoT = performance.now();
    }

    // bucle de reproducción automática
    function tic(t) {
      if (!activo) return;
      var dt = Math.min(250, t - (ultimoT || t)); ultimoT = t;
      if (auto && !sujetando && !document.hidden && actual < n - 1) {
        if (conNarracion) {
          var ct = narr.currentTime, k = 0;
          for (var j = 0; j < n; j++) if (tiempos[j] != null && ct >= tiempos[j]) k = j;
          if (k !== actual && Date.now() - programatico > 900) irA(k, "audio");
          var ini = tiempos[actual] || 0, fin = tiempos[actual + 1] || (narr.duration || ini + 10);
          pintarBarras(Math.max(0, Math.min(1, (ct - ini) / Math.max(0.1, fin - ini))));
        } else {
          transcurrido += dt;
          var p = transcurrido / duraciones[actual];
          if (p >= 1) irA(actual + 1, "auto"); else pintarBarras(p);
        }
      }
      requestAnimationFrame(tic);
    }

    // desplazamiento manual (deslizar con el dedo o la rueda)
    carrusel.addEventListener("scroll", function () {
      clearTimeout(tScroll);
      tScroll = setTimeout(function () {
        var i = Math.round(carrusel.scrollLeft / carrusel.clientWidth);
        if (i !== actual && Date.now() - programatico > 700) irA(i, "manual");
      }, 120);
    }, { passive: true });
    // mantener presionado pausa el avance (como las historias de Instagram)
    carrusel.addEventListener("pointerdown", function () { sujetando = true; });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) { carrusel.addEventListener(ev, function () { sujetando = false; }); });
    // al leer bajando dentro de un capítulo largo, se reinicia el tiempo de ese capítulo
    diapos.forEach(function (d) { d.addEventListener("scroll", function () { if (d.scrollTop > 10 && !conNarracion) transcurrido = Math.min(transcurrido, duraciones[actual] * 0.5); }, { passive: true }); });

    ant.addEventListener("click", function () { irA(actual - 1, "manual"); });
    sig.addEventListener("click", function () { irA(actual + 1, "manual"); });
    btnAuto.addEventListener("click", function () { ponerAuto(!auto); });
    document.addEventListener("keydown", function (e) {
      if (!activo || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "")) return;
      if (e.key === "ArrowRight") { irA(actual + 1, "manual"); e.preventDefault(); }
      else if (e.key === "ArrowLeft") { irA(actual - 1, "manual"); e.preventDefault(); }
      else if (e.key === " " && e.target === document.body) { ponerAuto(!auto); e.preventDefault(); }
    });
    window.addEventListener("resize", function () { carrusel.scrollTo({ left: actual * carrusel.clientWidth }); });
    if (conNarracion) narr.addEventListener("ended", function () { irA(n - 1, "audio"); });
    $("#ver-otra-vez").addEventListener("click", function () { irA(0, "inicio"); ponerAuto(true); });

    return {
      iniciar: function () {
        activo = true; irA(0, "inicio"); ponerAuto(true);
        $("#historia").focus && carrusel.focus({ preventScroll: true });
        ultimoT = performance.now(); requestAnimationFrame(tic);
        setTimeout(ocultarPista, 6000);
      },
      detener: function () { activo = false; if (conNarracion) narr.pause(); },
      ir: function (i) { irA(i, "manual"); }
    };
  })();

  /* ---------- cuenta regresiva ---------- */
  function cuenta() {
    var dias = Math.ceil((new Date(C.FECHA_ISO).getTime() - Date.now()) / 86400000);
    var t = dias > 1 ? "Faltan " + dias + " días" : dias === 1 ? "¡Es mañana!" : dias === 0 ? "¡Hoy es el día!" : "¡Gracias por acompañarnos!";
    $("#cuenta").textContent = "♥ " + t;
  }
  cuenta(); setInterval(cuenta, 3600000);

  /* ---------- mapa y calendario ---------- */
  $("#btn-mapa").href = C.SALON_MAPA || "#";
  (function () {
    var d = new Date(C.FECHA_ISO), sig = new Date(d.getTime() + 86400000);
    function f(x) { return x.getFullYear() + String(x.getMonth() + 1).padStart(2, "0") + String(x.getDate()).padStart(2, "0"); }
    var p = new URLSearchParams({
      action: "TEMPLATE",
      text: "Boda " + (C.NOMBRES || "Yeison & Natalia"),
      dates: f(d) + "/" + f(sig),
      details: "¡Nos casamos! " + (C.FECHA_NOTA || ""),
      location: (C.SALON_NOMBRE || "") + ", " + (C.SALON_DIRECCION || "")
    });
    $("#btn-agenda").href = "https://calendar.google.com/calendar/render?" + p.toString();
  })();

  /* ---------- confirmación ---------- */
  var form = $("#rsvp"), campos = $("#rsvp-campos"), hecho = $("#rsvp-hecho"), error = $("#rsvp-error");
  var botonPulsado = null;
  $$("button[type=submit]", form).forEach(function (b) { b.addEventListener("click", function () { botonPulsado = b; }); });

  function mensajeWhatsApp(r) {
    var txt = r.respuesta === "si"
      ? "¡Hola Yeison y Natalia! 💌 Confirmo asistencia a su boda: " + r.nombre + " (" + r.asistentes + (r.asistentes === "1" ? " persona" : " personas") + ")."
      : "¡Hola Yeison y Natalia! 💌 Soy " + r.nombre + ". Lamentablemente no podremos acompañarlos en la boda.";
    if (r.mensaje) txt += "\n\nMensaje: " + r.mensaje;
    return "https://wa.me/" + String(C.WHATSAPP_NOVIOS).replace(/\D/g, "") + "?text=" + encodeURIComponent(txt);
  }
  function mostrarHecho(r) {
    campos.hidden = true; hecho.hidden = false;
    $("#rsvp-gracias").textContent = r.respuesta === "si" ? "¡Gracias, " + r.nombre + "!" : "Te vamos a extrañar";
    $("#rsvp-detalle").textContent = r.respuesta === "si"
      ? "Ya eres parte del capítulo 7. Confirmaste " + (r.asistentes === "1" ? "1 persona." : r.asistentes + " personas.")
      : "Gracias por avisarnos con cariño.";
    var w = $("#rsvp-whatsapp");
    if (C.WHATSAPP_NOVIOS) { w.href = mensajeWhatsApp(r); w.hidden = false; } else { w.hidden = true; }
    hecho.querySelector(".sello-final").style.display = r.respuesta === "si" ? "" : "none";
  }
  try {
    var previa = JSON.parse(localStorage.getItem(claveLocal) || "null");
    if (previa) mostrarHecho(previa);
  } catch (e) {}

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var respuesta = (botonPulsado && botonPulsado.getAttribute("data-respuesta")) || "si";
    var nombre = $("#rsvp-nombre").value.trim();
    if (!nombre) { error.textContent = "Escribe tu nombre, por favor."; error.hidden = false; $("#rsvp-nombre").focus(); return; }
    error.hidden = true;
    var r = {
      id: idInvitado, invitado: invitado, nombre: nombre, respuesta: respuesta,
      asistentes: respuesta === "si" ? sel.value : "0", cupos: String(cupos),
      mensaje: $("#rsvp-mensaje").value.trim().slice(0, 500), fecha: new Date().toISOString()
    };
    var listo = function () {
      try { localStorage.setItem(claveLocal, JSON.stringify(r)); } catch (e) {}
      mostrarHecho(r);
    };
    if (C.SHEETS_URL) {
      $$("button", campos).forEach(function (b) { b.disabled = true; });
      fetch(C.SHEETS_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(r) })
        .then(listo)
        .catch(function () {
          error.textContent = "No pudimos guardar tu respuesta. Revisa tu conexión e inténtalo de nuevo" + (C.WHATSAPP_NOVIOS ? ", o avísanos por WhatsApp." : ".");
          error.hidden = false;
        })
        .then(function () { $$("button", campos).forEach(function (b) { b.disabled = false; }); });
    } else if (C.WHATSAPP_NOVIOS) {
      window.open(mensajeWhatsApp(r), "_blank", "noopener");
      listo();
    } else {
      listo();
    }
  });
  $("#rsvp-cambiar").addEventListener("click", function () {
    try { localStorage.removeItem(claveLocal); } catch (e) {}
    hecho.hidden = true; campos.hidden = false; $("#rsvp-nombre").focus();
  });
})();
