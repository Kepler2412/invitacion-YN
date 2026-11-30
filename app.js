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
  petalos($("#historia .petalos"), 12);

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
    window.scrollTo(0, 0);
    $("#historia").focus({ preventScroll: true });
  });
  $("#volver-sobre").addEventListener("click", function () {
    sobre.classList.remove("fuera", "abierto");
    carta.setAttribute("aria-hidden", "true");
    document.body.classList.add("sobre-activo");
    $("#sello").focus({ preventScroll: true });
  });

  /* ---------- aparición al hacer scroll ---------- */
  var revelables = $$(".revelar");
  if ("IntersectionObserver" in window && !reducido) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    revelables.forEach(function (el) { io.observe(el); });
  } else {
    revelables.forEach(function (el) { el.classList.add("visible"); });
  }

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
