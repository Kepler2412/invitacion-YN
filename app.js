/* Invitación Yeison & Natalia — lógica */
(function () {
  "use strict";
  var C = window.CONFIG || {};
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  document.documentElement.classList.add("js");
  var reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- datos del invitado (vienen en el enlace, no se pueden cambiar) ---------- */
  var q = new URLSearchParams(location.search);
  var invitado = (q.get("para") || "").trim().slice(0, 80);
  var cupos = parseInt(q.get("cupos"), 10);
  if (!(cupos >= 1 && cupos <= 20)) cupos = C.CUPOS_POR_DEFECTO || 2;
  var idInvitado = (q.get("id") || "").replace(/[^\w-]/g, "").slice(0, 40);
  var enlacePersonal = !!invitado;
  var claveLocal = "rsvp-yn-" + (idInvitado || invitado || "general");

  /* ---------- idioma ----------
     El enlace trae &lang=en para invitados en inglés (lo elige el panel),
     y el invitado puede cambiarlo cuando quiera con el botón ES | EN. */
  var EN = (q.get("lang") || "").toLowerCase() === "en";
  var t = function (es, en) { return EN ? en : es; };
  var filasEN = window.TEXTOS_EN || [], originales = null;
  function elDe(fila) { return fila[0] === "title" ? document.querySelector("title") : $(fila[0]); }
  function nodoTexto(el) { return Array.prototype.filter.call(el.childNodes, function (x) { return x.nodeType === 3 && x.nodeValue.trim(); })[0]; }
  function leer(el, modo) {
    if (modo.charAt(0) === "@") return el.getAttribute(modo.slice(1));
    if (modo === "html") return el.innerHTML;
    if (modo === "t0") { var n = nodoTexto(el); return n ? n.nodeValue : ""; }
    return el.textContent;
  }
  function escribir(el, modo, v) {
    if (modo.charAt(0) === "@") el.setAttribute(modo.slice(1), v);
    else if (modo === "html") el.innerHTML = v;
    else if (modo === "t0") { var n = nodoTexto(el); if (n) n.nodeValue = v; else el.insertBefore(document.createTextNode(v), el.firstChild); }
    else el.textContent = v;
  }
  function aplicarTextos() {
    if (!originales) originales = filasEN.map(function (f) { var el = elDe(f); return el ? leer(el, f[1]) : null; });   // el español original
    filasEN.forEach(function (f, k) {
      var el = elDe(f);
      if (el && originales[k] != null) escribir(el, f[1], EN ? f[2] : originales[k]);
    });
    document.documentElement.lang = EN ? "en" : "es";
    $$(".idioma button").forEach(function (b) {
      var on = (b.getAttribute("data-lang") === "en") === EN;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  var txtPuestos = function (n) { return n === 1 ? t("1 puesto", "1 seat") : n + t(" puestos", " seats"); };
  var txtPersonas = function (n) { return n === 1 ? t("1 persona", "1 person") : n + t(" personas", " people"); };

  /* ---------- textos desde config.js y datos del invitado ---------- */
  function cfg(clave) {
    var v = C[clave];
    if (!EN) return v;
    var en = (C.EN || {})[clave];
    if (en != null && en !== "") return en;
    if (typeof v === "string" && /^\s*\[.*\]\s*$/.test(v)) return "[to be confirmed]";
    return v;
  }
  function rellenar() {
    $$("[data-cfg]").forEach(function (el) {
      var v = cfg(el.getAttribute("data-cfg"));
      if (v != null && v !== "") el.textContent = v;
    });
    $$(".polaroid").forEach(function (b) { b.setAttribute("aria-label", t("Ver foto: ", "See photo: ") + b.getAttribute("data-lugar")); });
    $("#destinatario").textContent = invitado || t("Para ti", "For you");
    $("#saludo").textContent = invitado ? t("Hola, ", "Hi, ") + invitado : t("Hola", "Hi");
    $("#ti-nombre").textContent = invitado || t("Invitado especial", "Special guest");
    $("#ti-cupos").textContent = txtPuestos(cupos);
    $("#rsvp-resumen").textContent = enlacePersonal
      ? t("Confirmación para ", "RSVP for ") + invitado + " · " + txtPuestos(cupos) + "."
      : "";
  }
  aplicarTextos();
  rellenar();
  if (!enlacePersonal) { $("#rsvp-campos").hidden = true; $("#rsvp-sin-enlace").hidden = false; }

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

  /* ---------- música de fondo ----------
     El volumen se controla con MUSICA_VOLUMEN en config.js (0 a 100).
     Se aplica con Web Audio porque en iPhone el volumen normal del
     reproductor no se puede cambiar desde la página. */
  var musica = $("#musica"), btnMusica = $("#btn-musica");
  function nivel(v, def) {                    // acepta 60 o 0.6
    v = Number(v);
    if (v === "" || !isFinite(v)) v = def;
    if (v > 1) v = v / 100;
    return Math.max(0, Math.min(1, v));
  }
  var volumen = nivel(C.MUSICA_VOLUMEN, 60);
  var volumenConVoz = nivel(C.MUSICA_VOLUMEN_CON_VOZ, 20);
  var volumenVoz = nivel(C.NARRACION_VOLUMEN, 80);
  var objetivoMusica = volumen;
  var ganancia = null, ctxAudio = null, gananciaVoz = null;
  function etiquetaMusica() { btnMusica.setAttribute("aria-label", musica.paused ? t("Reproducir la música", "Play the music") : t("Pausar la música", "Pause the music")); }
  // ¿El navegador deja cambiar el volumen del reproductor? (en iPhone no: siempre suena al 100%)
  var volumenNativo = (function () { try { var a = document.createElement("audio"); a.volume = 0.5; return Math.abs(a.volume - 0.5) < 0.01; } catch (e) { return true; } })();
  function prepararVolumen() {                 // se llama dentro de un toque del usuario
    if (ganancia || ctxAudio === false) return;
    // Donde el volumen normal funciona no se usa Web Audio: así el sonido no se
    // entrecorta cuando el celular está ocupado (por ejemplo al cambiar de capítulo).
    if (volumenNativo) { ctxAudio = false; musica.volume = 0; return; }
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      ctxAudio = new AC();
      var fuente = ctxAudio.createMediaElementSource(musica);
      ganancia = ctxAudio.createGain();
      ganancia.gain.value = 0;
      fuente.connect(ganancia); ganancia.connect(ctxAudio.destination);
      musica.volume = 1;
    } catch (e) { ctxAudio = false; ganancia = null; musica.volume = volumen; }
  }
  function rampaMusica(seg) {                 // lleva la música suave hasta objetivoMusica
    if (ganancia) {
      var ahora = ctxAudio.currentTime;
      ganancia.gain.cancelScheduledValues(ahora);
      ganancia.gain.setValueAtTime(ganancia.gain.value, ahora);
      ganancia.gain.linearRampToValueAtTime(objetivoMusica, ahora + seg);
    } else if (ctxAudio === false) {           // rampa suave con el volumen normal
      clearInterval(rampaMusica.t);
      var desde = musica.volume, pasos = Math.max(1, Math.round(seg * 20)), k = 0;
      rampaMusica.t = setInterval(function () {
        k++; musica.volume = Math.max(0, Math.min(1, desde + (objetivoMusica - desde) * (k / pasos)));
        if (k >= pasos) clearInterval(rampaMusica.t);
      }, 50);
    }
  }
  function sonarMusica() {
    prepararVolumen();
    if (ctxAudio && ctxAudio.state === "suspended") ctxAudio.resume();
    rampaMusica(2.5);                          // entrada suave hasta el volumen elegido
    musica.play().catch(function () {});
  }
  // mientras hablan en la narración la música baja, y vuelve a subir cuando paran
  function musicaBajoVoz(hablando) {
    objetivoMusica = hablando ? Math.min(volumen, volumenConVoz) : volumen;
    if (C.MUSICA && !musica.paused) rampaMusica(hablando ? 0.8 : 1.5);
  }
  function prepararVoz(el) {                   // volumen de la narración
    // La voz se reproduce directa (sin Web Audio) para que suene igual que el archivo.
    // En iPhone el navegador no deja bajarla y suena al 100%.
    if (el) el.volume = volumenVoz;
  }
  if (C.MUSICA) {
    musica.src = C.MUSICA;
    musica.volume = volumen;
    btnMusica.addEventListener("click", function () { if (musica.paused) { musicaPausadaPorUsuario = false; sonarMusica(); } else { musicaPausadaPorUsuario = true; musica.pause(); } });
    musica.addEventListener("play", function () { btnMusica.classList.remove("pausa"); etiquetaMusica(); });
    musica.addEventListener("pause", function () { btnMusica.classList.add("pausa"); etiquetaMusica(); });
    // si el invitado sale de la página (cambia de app o de pestaña) la música se pausa y vuelve al regresar
    var musicaPausadaPorUsuario = false, pausadaPorSalir = false;
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { if (!musica.paused) { pausadaPorSalir = true; musica.pause(); } }
      else if (pausadaPorSalir && !musicaPausadaPorUsuario) { pausadaPorSalir = false; sonarMusica(); }
    });
  }

  /* ---------- abrir el sobre ---------- */
  var sobre = $("#sobre"), carta = $("#carta");
  $("#sello").addEventListener("click", function () {
    sobre.classList.add("abierto");
    carta.setAttribute("aria-hidden", "false");
    setTimeout(function () { $("#descubrir").focus({ preventScroll: true }); }, reducido ? 0 : 1400);
    if (C.MUSICA) { btnMusica.hidden = false; if (musica.paused) sonarMusica(); }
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

  /* =========================================================
     VISOR: la historia capítulo por capítulo con reproductor
     - Reproduce automáticamente (con narración si existe,
       si no con un reloj interno).
     - AUTO encendido: los capítulos siguen la línea de tiempo;
       si el invitado avanza o retrocede, la reproducción salta
       a ese capítulo y continúa.
     - AUTO apagado: la línea de tiempo sigue, pero el invitado
       pasa los capítulos a su ritmo.
     ========================================================= */
  var Visor = (function () {
    var carrusel = $("#carrusel"), diapos = $$(".diapo", carrusel), n = diapos.length;
    var iCap7 = diapos.indexOf($("#cierre"));               // fin de la línea de tiempo (cierre)
    var narr = $("#narracion");
    var tiempos = (C.TIEMPOS || []).map(Number);
    var hayNarracion = !!(C.NARRACION && tiempos.length >= iCap7 + 1);
    var conNarracion = false, inicios = [], total = 0;

    // inicio de cada capítulo en la línea de tiempo (segundos).
    // Con narración (solo en español) sigue el audio; sin ella, un tiempo según el texto.
    function configurar() {
      conNarracion = hayNarracion && !EN;
      inicios = [];
      if (conNarracion) {
        if (!narr.getAttribute("src")) { narr.src = C.NARRACION; narr.preload = "auto"; }
        inicios = tiempos.slice(0, iCap7 + 1);
        total = narr.duration ? Math.max(inicios[iCap7] + 1, narr.duration) : inicios[iCap7] + 8;
      } else {
        var acum = 0;
        for (var k = 0; k <= iCap7; k++) {
          inicios.push(acum);
          if (k < iCap7) {
            var fija = parseFloat(diapos[k].getAttribute("data-duracion"));
            var palabras = (diapos[k].textContent || "").trim().split(/\s+/).length;
            var base = Number(C.SEGUNDOS_POR_CAPITULO) || 0;
            acum += fija > 0 ? fija : base > 0 ? base : Math.min(16, Math.max(8, 4 + palabras * 0.28));
          }
        }
        total = acum;
      }
    }
    configurar();
    if (hayNarracion) {
      narr.addEventListener("loadedmetadata", function () { if (conNarracion && narr.duration) { total = Math.max(inicios[iCap7] + 1, narr.duration); pintarMarcas(); pintarTiempo(); } });
      narr.addEventListener("play", function () { musicaBajoVoz(true); });
      narr.addEventListener("pause", function () { musicaBajoVoz(false); });
      narr.addEventListener("ended", function () { musicaBajoVoz(false); });
    }

    var actual = 0, auto = true, reproduciendo = false, activo = false, sujetando = false, viendoFoto = false;
    var tiempo = 0, ultimoT = 0, programatico = 0, tScroll = null;
    var btnPlay = $("#btn-play"), btnAuto = $("#btn-auto"), track = $("#track"), fill = $("#fill"), lblTiempo = $("#time");
    var ant = $("#ant"), sig = $("#sig"), puntos = [];

    diapos.forEach(function () { var p = document.createElement("i"); $("#puntos").appendChild(p); puntos.push(p); });
    function pintarMarcas() {
      var t = $("#ticks"); t.textContent = "";
      inicios.slice(1).forEach(function (s) { var m = document.createElement("i"); m.style.left = (s / total * 100) + "%"; t.appendChild(m); });
    }
    pintarMarcas();

    function mmss(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
    function capituloEn(t) { var c = 0; for (var j = 0; j < inicios.length; j++) if (t >= inicios[j] - 0.05) c = j; return c; }
    function pintarTiempo() {
      var p = Math.max(0, Math.min(1, tiempo / total));
      fill.style.width = (p * 100) + "%";
      lblTiempo.textContent = mmss(tiempo);
      track.setAttribute("aria-valuenow", String(Math.round(p * 100)));
      track.setAttribute("aria-valuetext", mmss(tiempo) + t(" de ", " of ") + mmss(total));
    }
    function marcar(i) {
      diapos.forEach(function (d, k) {
        var es = k === i;
        d.classList.toggle("activa", es);
        d.setAttribute("aria-hidden", es ? "false" : "true");
        if ("inert" in d) d.inert = !es;
      });
      puntos.forEach(function (p, k) { p.classList.toggle("on", k === i); });
      $("#visor-titulo").textContent = diapos[i].getAttribute("data-titulo") || "";
      ant.disabled = i === 0; sig.disabled = i === n - 1;
    }
    function mostrar(i) {
      i = Math.max(0, Math.min(n - 1, i));
      if (i !== actual) diapos[i].scrollTop = 0;
      actual = i;
      programatico = Date.now();
      carrusel.scrollTo({ left: i * carrusel.clientWidth, behavior: reducido ? "auto" : "smooth" });
      marcar(i);
      if (diapos[i].id === "tu-invitacion") cargarMapa();
      var imgSig = diapos[i + 1] && diapos[i + 1].querySelector(".vineta img");   // deja lista la imagen del siguiente
      if (imgSig && imgSig.decode) { imgSig.loading = "eager"; imgSig.decode().catch(function () {}); }
      // en el cierre, bajar suave hasta el botón "Confirmar asistencia"
      clearTimeout(mostrar.t);
      if (i === iCap7) mostrar.t = setTimeout(function () {
        if (actual === iCap7) diapos[iCap7].scrollTo({ top: diapos[iCap7].scrollHeight, behavior: reducido ? "auto" : "smooth" });
      }, 2600);
    }
    function buscar(t) {                       // mover la línea de tiempo
      tiempo = Math.max(0, Math.min(total, t));
      if (conNarracion) { try { narr.currentTime = tiempo; } catch (e) {} }
      pintarTiempo();
    }
    function reproducir(v) {
      reproduciendo = v;
      btnPlay.classList.toggle("pausado", !v);
      btnPlay.setAttribute("aria-label", v ? t("Pausar", "Pause") : t("Reproducir", "Play"));
      if (conNarracion) { if (v) narr.play().catch(function () { reproducir(false); }); else narr.pause(); }
      ultimoT = performance.now();
    }
    function ponerAuto(v) {
      auto = v;
      btnAuto.classList.toggle("on", v);
      btnAuto.setAttribute("aria-pressed", v ? "true" : "false");
      if (v && actual <= iCap7) mostrar(capituloEn(tiempo));
    }
    // navegación del invitado (flechas, deslizar, teclado)
    function irManual(i) {
      i = Math.max(0, Math.min(n - 1, i));
      mostrar(i);
      if (i <= iCap7) {
        if (auto) {
          var dentro = tiempo >= inicios[i] - 0.05 && (i === iCap7 || tiempo < inicios[i + 1]);
          if (!dentro) buscar(inicios[i]);       // si la voz ya va en ese capítulo, no la regresa
          if (i < iCap7 && !reproduciendo) reproducir(true);
        }
        if (i === iCap7) reproducir(false);
      } else {
        reproducir(false);                     // en "Tu invitación" no se mueve solo
      }
    }

    function tic(t) {
      if (!activo) return;
      var dt = Math.min(250, t - (ultimoT || t)) / 1000; ultimoT = t;
      if (reproduciendo && !document.hidden) {
        if (conNarracion) tiempo = narr.currentTime || 0;
        else if (!sujetando && !viendoFoto) tiempo += dt;
        if (tiempo >= total) { tiempo = total; reproducir(false); if (auto && actual <= iCap7) mostrar(iCap7); }
        pintarTiempo();
        if (auto && actual <= iCap7 && Date.now() - programatico > 900) {
          var c = capituloEn(tiempo);
          if (c !== actual) mostrar(c);
        }
      }
      requestAnimationFrame(tic);
    }

    // deslizar con el dedo
    carrusel.addEventListener("scroll", function () {
      clearTimeout(tScroll);
      tScroll = setTimeout(function () {
        var i = Math.round(carrusel.scrollLeft / carrusel.clientWidth);
        if (i !== actual && Date.now() - programatico > 1500) irManual(i);
      }, 150);
    }, { passive: true });
    // mantener el dedo presionado pausa el avance mientras lee
    carrusel.addEventListener("pointerdown", function () { sujetando = true; });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) { carrusel.addEventListener(ev, function () { sujetando = false; }); });

    // barra de avance: tocar o arrastrar
    function tiempoDesde(ev) { var r = track.getBoundingClientRect(); return (ev.clientX - r.left) / r.width * total; }
    var arrastrando = false;
    track.addEventListener("pointerdown", function (ev) { arrastrando = true; track.setPointerCapture(ev.pointerId); buscar(tiempoDesde(ev)); if (auto) mostrar(capituloEn(tiempo)); });
    track.addEventListener("pointermove", function (ev) { if (!arrastrando) return; buscar(tiempoDesde(ev)); if (auto) mostrar(capituloEn(tiempo)); });
    track.addEventListener("pointerup", function () { arrastrando = false; if (tiempo < total && !reproduciendo) reproducir(true); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        buscar(tiempo + (e.key === "ArrowRight" ? 5 : -5)); if (auto) mostrar(capituloEn(tiempo)); e.preventDefault(); e.stopPropagation();
      }
    });

    btnPlay.addEventListener("click", function () {
      if (!reproduciendo && tiempo >= total) { buscar(0); if (auto) mostrar(0); }
      reproducir(!reproduciendo);
    });
    btnAuto.addEventListener("click", function () { ponerAuto(!auto); });
    ant.addEventListener("click", function () { irManual(actual - 1); });
    sig.addEventListener("click", function () { irManual(actual + 1); });
    $("#ir-confirmar").addEventListener("click", function () { irManual(diapos.indexOf($("#tu-invitacion"))); });
    $("#ver-otra-vez").addEventListener("click", function () { ponerAuto(true); irManual(0); reproducir(true); });
    // fotos del capítulo 3: tocar para ver la postal en grande (pausa el avance mientras la mira)
    var fotos = Array.prototype.slice.call(document.querySelectorAll(".polaroid"));
    var visorFoto = $("#foto-grande"), imgFoto = $("#fg-img"), iFoto = 0, focoAntes = null;
    function verFoto(k) {
      iFoto = (k + fotos.length) % fotos.length;
      imgFoto.src = fotos[iFoto].getAttribute("data-postal");
      imgFoto.alt = fotos[iFoto].getAttribute("data-lugar");
    }
    function abrirFoto(k) {
      focoAntes = document.activeElement; viendoFoto = true;
      if (conNarracion && reproduciendo) narr.pause();
      verFoto(k); visorFoto.hidden = false; $("#fg-cerrar").focus();
    }
    function cerrarFoto() {
      if (visorFoto.hidden) return;
      visorFoto.hidden = true; viendoFoto = false; ultimoT = performance.now();
      if (conNarracion && reproduciendo) narr.play().catch(function () {});
      if (focoAntes && focoAntes.focus) focoAntes.focus();
    }
    fotos.forEach(function (f, k) { f.addEventListener("click", function () { abrirFoto(k); }); });
    $("#fg-cerrar").addEventListener("click", cerrarFoto);
    $("#fg-ant").addEventListener("click", function () { verFoto(iFoto - 1); });
    $("#fg-sig").addEventListener("click", function () { verFoto(iFoto + 1); });
    visorFoto.addEventListener("click", function (e) { if (e.target === visorFoto || e.target === imgFoto) cerrarFoto(); });

    document.addEventListener("keydown", function (e) {
      if (viendoFoto) {
        if (e.key === "Escape") cerrarFoto();
        else if (e.key === "ArrowRight") verFoto(iFoto + 1);
        else if (e.key === "ArrowLeft") verFoto(iFoto - 1);
        e.preventDefault(); return;
      }
      if (!activo || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "") || e.target === track) return;
      if (e.key === "ArrowRight") { irManual(actual + 1); e.preventDefault(); }
      else if (e.key === "ArrowLeft") { irManual(actual - 1); e.preventDefault(); }
    });
    // si el invitado sale de la página, la narración se pausa y sigue al volver
    var vozPausadaPorSalir = false;
    document.addEventListener("visibilitychange", function () {
      if (!conNarracion) return;
      if (document.hidden) { if (reproduciendo && !narr.paused) { vozPausadaPorSalir = true; narr.pause(); } }
      else if (vozPausadaPorSalir) { vozPausadaPorSalir = false; if (reproduciendo) narr.play().catch(function () {}); }
    });
    window.addEventListener("resize", function () { carrusel.scrollTo({ left: actual * carrusel.clientWidth }); });
    if (hayNarracion) narr.addEventListener("ended", function () { if (!conNarracion) return; tiempo = total; pintarTiempo(); reproducir(false); if (auto && actual <= iCap7) mostrar(iCap7); });

    return {
      iniciar: function () {
        if (!activo || !reproduciendo) { if (conNarracion) narr.pause(); configurar(); pintarMarcas(); }
        if (conNarracion) prepararVoz(narr);
        activo = true;
        actual = -1; mostrar(0); buscar(0); ponerAuto(true); reproducir(true);
        ultimoT = performance.now(); requestAnimationFrame(tic);
      },
      detener: function () { activo = false; reproducir(false); },
      refrescar: function () {                 // tras cambiar de idioma
        if (hayNarracion && conNarracion !== !EN) {   // la narración es solo en español
          var era = reproduciendo, cap = Math.max(0, actual);
          if (conNarracion) narr.pause();
          configurar(); pintarMarcas();
          if (activo && cap <= iCap7) buscar(inicios[cap]);
          if (conNarracion) prepararVoz(narr);
          if (activo && era) reproducir(true);
        }
        if (actual >= 0) $("#visor-titulo").textContent = diapos[actual].getAttribute("data-titulo") || "";
        btnPlay.setAttribute("aria-label", reproduciendo ? t("Pausar", "Pause") : t("Reproducir", "Play"));
        pintarTiempo();
      }
    };
  })();

  /* ---------- cuenta regresiva ---------- */
  function cuenta() {
    var dias = Math.ceil((new Date(C.FECHA_ISO).getTime() - Date.now()) / 86400000);
    var txt = dias > 1 ? t("Faltan " + dias + " días", dias + " days to go") : dias === 1 ? t("¡Es mañana!", "It's tomorrow!") : dias === 0 ? t("¡Hoy es el día!", "Today is the day!") : t("¡Gracias por acompañarnos!", "Thank you for celebrating with us!");
    $("#cuenta").textContent = "♥ " + txt;
  }
  cuenta(); setInterval(cuenta, 3600000);

  /* ---------- mapa y calendario ---------- */
  $("#btn-mapa").href = C.SALON_MAPA || "#";
  if (C.SALON_WAZE) $("#btn-waze").href = C.SALON_WAZE; else $("#btn-waze").hidden = true;
  // mapa con el pin exacto: se carga solo cuando el invitado llega a "Tu invitación"
  var mapaListo = false;
  function cargarMapa() {
    if (mapaListo || !C.SALON_LAT) return; mapaListo = true;
    $("#mapa").src = "https://maps.google.com/maps?q=" + C.SALON_LAT + "," + C.SALON_LNG + "&z=15&hl=" + (EN ? "en" : "es") + "&output=embed";
  }
  if (!C.SALON_LAT) $(".mapa-marco").hidden = true;
  function agenda() {
    function utc(x) { return x.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
    function dia(x) { return x.getFullYear() + String(x.getMonth() + 1).padStart(2, "0") + String(x.getDate()).padStart(2, "0"); }
    var fechas;
    if (C.EVENTO_INICIO) fechas = utc(new Date(C.EVENTO_INICIO)) + "/" + utc(new Date(C.EVENTO_FIN || C.EVENTO_INICIO));
    else { var d = new Date(C.FECHA_ISO); fechas = dia(d) + "/" + dia(new Date(d.getTime() + 86400000)); }
    var p = new URLSearchParams({
      action: "TEMPLATE",
      text: t("Boda ", "Wedding of ") + (C.NOMBRES || "Yeison & Natalia"),
      dates: fechas,
      details: t("¡Nos casamos! ", "We're getting married! ") + (cfg("FECHA_NOTA") || "") + "\n" +
        t("Llegada: ", "Arrival: ") + (cfg("SALON_HORA") || "") + " · " + t("Ceremonia: ", "Ceremony: ") + (cfg("CEREMONIA_HORA") || "") +
        (C.SALON_MAPA ? "\n" + t("Cómo llegar: ", "Directions: ") + C.SALON_MAPA : ""),
      location: C.SALON_LAT ? (C.SALON_NOMBRE || "") + " (" + C.SALON_LAT + ", " + C.SALON_LNG + ")" : (C.SALON_NOMBRE || "") + ", " + (cfg("SALON_DIRECCION") || "")
    });
    $("#btn-agenda").href = "https://calendar.google.com/calendar/render?" + p.toString();
  }
  agenda();

  /* ---------- confirmación (nombre y puestos fijos desde el enlace) ---------- */
  var form = $("#rsvp"), campos = $("#rsvp-campos"), hecho = $("#rsvp-hecho"), error = $("#rsvp-error");
  var botonPulsado = null;
  $$("button[type=submit]", form).forEach(function (b) { b.addEventListener("click", function () { botonPulsado = b; }); });

  function mensajeWhatsApp(r) {
    var txt = r.respuesta === "si"
      ? t("¡Hola Yeison y Natalia! Confirmamos asistencia a su boda: ", "Hi Yeison and Natalia! We're confirming our attendance at your wedding: ") + r.nombre + " (" + txtPersonas(Number(r.asistentes)) + ")."
      : t("¡Hola Yeison y Natalia! Somos ", "Hi Yeison and Natalia! This is ") + r.nombre + t(". Lamentablemente no podremos acompañarlos en la boda.", ". Unfortunately, we won't be able to join you at the wedding.");
    if (r.mensaje) txt += t("\n\nMensaje: ", "\n\nMessage: ") + r.mensaje;
    return "https://wa.me/" + String(C.WHATSAPP_NOVIOS).replace(/\D/g, "") + "?text=" + encodeURIComponent(txt);
  }
  var ultimaRespuesta = null;
  function mostrarHecho(r) {
    ultimaRespuesta = r;
    campos.hidden = true; hecho.hidden = false;
    $("#rsvp-gracias").textContent = r.respuesta === "si" ? t("¡Gracias, ", "Thank you, ") + r.nombre + "!" : t("Te vamos a extrañar", "We'll miss you");
    $("#rsvp-detalle").textContent = r.respuesta === "si"
      ? t("Ya son parte de nuestra historia. Confirmaron ", "You're now part of our story. Confirmed: ") + txtPersonas(Number(r.asistentes)) + "."
      : t("Gracias por avisarnos con cariño.", "Thank you for letting us know.");
    var w = $("#rsvp-whatsapp");
    if (C.WHATSAPP_NOVIOS) { w.href = mensajeWhatsApp(r); w.hidden = false; } else { w.hidden = true; }
    hecho.querySelector(".sello-final").style.display = r.respuesta === "si" ? "" : "none";
  }
  if (enlacePersonal) {
    try {
      var previa = JSON.parse(localStorage.getItem(claveLocal) || "null");
      if (previa) mostrarHecho(previa);
    } catch (e) {}
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (!enlacePersonal) return;
    var respuesta = (botonPulsado && botonPulsado.getAttribute("data-respuesta")) || "si";
    error.hidden = true;
    var r = {
      id: idInvitado, invitado: invitado, nombre: invitado, respuesta: respuesta,
      asistentes: respuesta === "si" ? String(cupos) : "0", cupos: String(cupos),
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
          error.textContent = t("No pudimos guardar tu respuesta. Revisa tu conexión e inténtalo de nuevo", "We couldn't save your answer. Check your connection and try again") + (C.WHATSAPP_NOVIOS ? t(", o avísanos por WhatsApp.", ", or let us know on WhatsApp.") : ".");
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
  /* ---------- cambiar de idioma (botón ES | EN) ---------- */
  function cambiarIdioma(lang) {
    var nuevo = lang === "en";
    if (nuevo === EN) return;
    EN = nuevo;
    aplicarTextos(); rellenar(); cuenta(); agenda();
    if (C.MUSICA) etiquetaMusica();
    if (Visor.refrescar) Visor.refrescar();
    if (!hecho.hidden && ultimaRespuesta) mostrarHecho(ultimaRespuesta);
    try {                                      // que al recargar siga en el idioma elegido
      var u = new URL(location.href);
      if (EN) u.searchParams.set("lang", "en"); else u.searchParams.delete("lang");
      history.replaceState(null, "", u.toString());
    } catch (e) {}
  }
  $$(".idioma button").forEach(function (b) {
    b.addEventListener("click", function () { cambiarIdioma(b.getAttribute("data-lang")); });
  });

  $("#rsvp-cambiar").addEventListener("click", function () {
    try { localStorage.removeItem(claveLocal); } catch (e) {}
    hecho.hidden = true; campos.hidden = false;
  });
})();
