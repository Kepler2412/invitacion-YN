/* =========================================================
   CONFIGURACIÓN DE LA INVITACIÓN — Yeison & Natalia
   Todo lo que hay que editar está aquí. Los textos entre
   corchetes [ ] son pendientes por definir.
   ========================================================= */
window.CONFIG = {
  // Novios
  MONOGRAMA: "Y & N",
  NOMBRES: "Yeison & Natalia",

  // Fecha (FECHA_ISO se usa para la cuenta regresiva y el calendario)
  FECHA_ISO: "2027-02-13T00:00:00-05:00",
  FECHA_CORTA: "13 · 02 · 2027",
  FECHA_LARGA: "Sábado 13 de febrero de 2027",
  FECHA_NOTA: "un día antes de San Valentín",
  CIUDAD: "Copacabana",

  // Ceremonia
  CEREMONIA_HORA: "5:00 p. m.",
  CEREMONIA_LUGAR: "En el mismo lugar de la celebración",

  // Celebración (datos del contrato con el salón)
  SALON_NOMBRE: "Salón Campestre Villa VIP",
  SALON_DIRECCION: "Vereda El Llano, Copacabana (Antioquia) · vía autopista Medellín – Bogotá",
  SALON_HORA: "entre 4:00 y 4:30 p. m.",
  // Si el salón les comparte la ubicación exacta de Google Maps, pongan aquí ese enlace
  // Ubicación exacta de la entrada (el pin que enviaron los novios)
  SALON_LAT: 6.3301119,
  SALON_LNG: -75.5198988,
  SALON_MAPA: "https://www.google.com/maps/dir/?api=1&destination=6.3301119,-75.5198988",
  SALON_WAZE: "https://waze.com/ul?ll=6.3301119,-75.5198988&navigate=yes",
  SALON_INDICACIONES: "Sobre la Autopista Medellín – Bogotá, en Copacabana (vereda El Llano). El punto del mapa marca la entrada exacta. Hay parqueadero en el lugar.",
  // Para el calendario: desde la llegada hasta el final de la fiesta
  EVENTO_INICIO: "2027-02-13T16:00:00-05:00",
  EVENTO_FIN: "2027-02-13T23:59:00-05:00",

  // Detalles
  VESTIMENTA: "Elegante, de negro",
  VESTIMENTA_NOTA: "con un accesorio rojo",
  REGALOS: "Lluvia de sobres",
  REGALOS_NOTA: "Tu compañía es el mejor regalo; si quieres darnos algo más, habrá un cofre para sobres.",

  // Confirmación
  FECHA_LIMITE: "[fecha límite]",
  CUPOS_POR_DEFECTO: 2,
  CAPACIDAD_SALON: 60,

  // WhatsApp de los novios, solo números con indicativo. Ej: "573001234567"
  // Si no hay Google Sheets, el botón de confirmar abre WhatsApp con este número.
  WHATSAPP_NOVIOS: "573176974071",

  // URL de la aplicación web de Google Apps Script (ver README). Déjalo vacío si no la usan.
  SHEETS_URL: "https://script.google.com/macros/s/AKfycbwYTKKvJ3ZIMB3S-0cJV5iIUR_gyISM-tFteVwi2gBzsemr7Q0yG-5plSDaQzgwqi_E/exec",

  // Dirección pública de la invitación (GitHub Pages). Ej: "https://kepler2412.github.io/invitacion-YN/"
  URL_PUBLICA: "https://kepler2412.github.io/invitacion-YN/",

  // Música de fondo opcional (ej: "assets/audio/cancion.mp3"). Suena al abrir el sobre.
  MUSICA: "assets/musica/a-thousand-years-violin.mp3",
  MUSICA_VOLUMEN: 60,          // volumen de la música de fondo, de 0 (muda) a 100 (máximo)

  // ===== Recorrido de la historia (capítulo por capítulo) =====
  // Segundos que dura cada capítulo en la reproducción automática.
  // 0 = automático según la cantidad de texto (entre 8 y 16 segundos).
  SEGUNDOS_POR_CAPITULO: 0,

  // Narración opcional con sus voces (ej: "assets/audio/narracion.mp3").
  // Si la usan, TIEMPOS dice en qué segundo del audio empieza cada pantalla:
  // [Había una vez, Cap 1, Cap 2, Cap 3, Cap 4, Cap 5, Cap 6, Cierre]
  // Las pantallas pasan solas siguiendo el audio.
  NARRACION: "assets/audio/narracion.mp3?v=5",
  TIEMPOS: [0, 12.6, 36.1, 61.9, 95.8, 117.8, 140.1, 157.5],
  NARRACION_VOLUMEN: 100,      // volumen de sus voces, de 0 a 100 (el audio ya viene al 20% de su volumen original)
  MUSICA_VOLUMEN_CON_VOZ: 5,   // la música baja a este volumen mientras suena la narración
  // La narración es en español: con la invitación en inglés la historia avanza sola sin voces.

  // Mensajes que envía el panel por WhatsApp, según el idioma de cada invitado.
  // {nombre} y {enlace} se reemplazan solos. Sin emojis: WhatsApp de computador
  // los daña cuando llegan desde un enlace y se ven como «�».
  MENSAJE_WHATSAPP:
    "Hola {nombre}\n\nTenemos algo muy especial que contarte. Te llegó una invitación hecha con todo nuestro amor:\n\n{enlace}\n\nCon cariño,\nYeison & Natalia",
  MENSAJE_WHATSAPP_EN:
    "Hi {nombre}!\n\nWe have something very special to tell you. You've received an invitation made with all our love:\n\n{enlace}\n\nWith love,\nYeison & Natalia",

  // ===== Versión en inglés (enlaces con &lang=en) =====
  // Solo los textos que cambian. Lo que no esté aquí se toma del español
  // (por ejemplo las horas). Los pendientes [ ] salen como "[to be confirmed]".
  // Cuando definan FECHA_LIMITE, escríbanla también aquí en inglés.
  EN: {
    FECHA_LARGA: "Saturday, February 13, 2027",
    FECHA_NOTA: "the day before Valentine's Day",
    CEREMONIA_LUGAR: "At the same venue as the celebration",
    CEREMONIA_HORA: "5:00 p.m.",
    SALON_HORA: "between 4:00 and 4:30 p.m.",
    SALON_INDICACIONES: "On the Medellín – Bogotá highway, in Copacabana (vereda El Llano). The pin on the map marks the exact entrance. There is parking on site.",
    SALON_DIRECCION: "Vereda El Llano, Copacabana (Antioquia) · Medellín – Bogotá highway",
    VESTIMENTA: "Formal, in black",
    VESTIMENTA_NOTA: "with a red accessory",
    REGALOS: "Envelope shower (cash gifts)",
    REGALOS_NOTA: "Your presence is the best gift; if you'd like to give us something more, there will be a box for envelopes.",
    FECHA_LIMITE: ""
  }
};
