/* =========================================================
   TEXTOS EN INGLÉS de la invitación
   El español está escrito directamente en index.html.
   Si el enlace trae &lang=en, app.js cambia cada texto por
   su versión en inglés usando esta lista.
   Formato: [selector, qué cambiar, texto en inglés]
     "text"       → todo el texto del elemento
     "html"       → contenido con etiquetas (negritas, spans)
     "t0"         → solo el texto inicial (botones con ícono)
     "@atributo"  → un atributo (aria-label, alt, data-titulo…)
   ========================================================= */
window.TEXTOS_EN = [
  // Pestaña del navegador
  ["title", "text", "Yeison & Natalia · We're getting married! · 02.13.2027"],

  // Sobre
  ["#sobre", "@aria-label", "Invitation envelope"],
  [".sobre-encabezado .nos-casamos", "text", "We're getting married!"],
  ["#sello", "@aria-label", "Open the envelope"],
  [".pista-titulo", "text", "You have an invitation made with all our love"],
  [".pista-texto", "text", "Tap the seal to open it"],

  // Carta
  [".carta > p:nth-of-type(1)", "text", "We are honored to invite you to discover our story and a very special moment in it:"],
  [".carta-destacado", "text", "Our Wedding"],
  [".carta-cursiva", "text", "That's why we want to share it with you and take you through it, chapter by chapter."],
  ["#descubrir", "t0", "Discover our story "],

  // Visor
  ["#historia", "@aria-label", "Our story"],
  [".diapo:nth-child(1)", "@data-titulo", "Once upon a time"],
  [".diapo:nth-child(2)", "@data-titulo", "Chapter 1"],
  [".diapo:nth-child(3)", "@data-titulo", "Chapter 2"],
  [".diapo:nth-child(4)", "@data-titulo", "Chapter 3"],
  [".diapo:nth-child(5)", "@data-titulo", "Chapter 4"],
  [".diapo:nth-child(6)", "@data-titulo", "Chapter 5"],
  [".diapo:nth-child(7)", "@data-titulo", "Chapter 6"],
  ["#cierre", "@data-titulo", "We're getting married!"],
  ["#tu-invitacion", "@data-titulo", "Your invitation"],

  // Había una vez
  [".vineta-portada img", "@alt", "Illustration of Yeison and Natalia embracing among red roses and golden lights"],
  [".habia-una-vez .titulo-vibes", "text", "Once upon a time…"],
  [".habia-una-vez p:nth-of-type(1)", "text", "Two people with different lives, separate paths and many plans to fulfill…"],
  [".habia-una-vez p:nth-of-type(2)", "text", "Until destiny decided to bring them together."],
  [".presentan", "text", "present:"],
  [".pergamino .titulo-kaushan", "text", "Our favorite adventure"],

  // Capítulo 1
  [".diapo:nth-child(2) .rotulo span", "text", "Chapter 1."],
  ["#cap1", "text", "A work meeting… with overtime for love"],
  [".diapo:nth-child(2) .vineta img", "@alt", "Illustration of Yeison and Natalia smiling at the office with their laptops and mugs that read «Coworkers… and life partners»"],
  [".diapo:nth-child(2) .globo p:nth-of-type(1)", "text", "Between glances and conversations, an unexpected connection was born. What started as a work meeting became the beginning of our greatest love story…"],
  [".diapo:nth-child(2) .aparte", "text", "and, without a doubt, the most productive meeting of our lives."],

  // Capítulo 2
  [".diapo:nth-child(3) .rotulo span", "text", "Chapter 2."],
  ["#cap2", "text", "Paisa + Costeña: an explosive mix!"],
  [".diapo:nth-child(3) .vineta img", "@alt", "Illustration of Yeison with a poncho and vueltiao hat and Natalia in a cumbia dress, with signs that read «A paisa and a costeña… a love story»"],
  [".diapo:nth-child(3) .globo p:nth-of-type(1)", "text", "Two accents, two personalities and amazing chemistry. Between a «pues» and an «ajá» we discovered we were different, but together we made the perfect team."],
  [".diapo:nth-child(3) .aparte", "text", "And no translator needed."],

  // Capítulo 3
  [".diapo:nth-child(4) .rotulo span", "text", "Chapter 3."],
  ["#cap3", "text", "Favorite destination: wherever you are"],
  [".diapo:nth-child(4) .vineta img", "@alt", "Illustration of Yeison and Natalia taking a selfie with backpacks by the sea and the mountains, next to a «Travels and adventures together» sign"],
  [".diapo:nth-child(4) .globo p:nth-of-type(1)", "text", "Then came the suitcases, the trips, new destinations and unforgettable experiences. We discovered that any place is wonderful when we're together…"],
  [".diapo:nth-child(4) .aparte", "text", "and that phone storage is never enough for so many photos."],
  [".polaroids", "@aria-label", "Some of the places we have visited"],
  [".polaroid:nth-child(1)", "@data-lugar", "Chichén Itzá, Mexico"],
  [".polaroid:nth-child(2)", "@data-lugar", "Playa del Carmen, Mexico"],
  [".polaroid:nth-child(3)", "@data-lugar", "Las Lajas Sanctuary, Nariño"],
  [".polaroid:nth-child(3) span", "text", "Las Lajas"],
  [".polaroid:nth-child(4)", "@data-lugar", "Salt Cathedral, Zipaquirá"],
  [".polaroid:nth-child(4) span", "text", "Salt Cathedral"],
  [".polaroid:nth-child(5)", "@data-lugar", "Santa Marta and Gaira, Magdalena"],
  [".polaroid:nth-child(6)", "@data-lugar", "Hacienda Nápoles, Antioquia"],
  [".polaroids-pista", "text", "Tap a photo to see it bigger"],

  // Capítulo 4
  [".diapo:nth-child(5) .rotulo span", "text", "Chapter 4."],
  ["#cap4", "text", "The real owners of the house have arrived!"],
  [".diapo:nth-child(5) .vineta img", "@alt", "Illustration of Yeison and Natalia on the couch with their dog and cats, with «Our family… our greatest treasure» signs"],
  [".diapo:nth-child(5) .globo p:nth-of-type(1)", "text", "Isis, Apolo, Loki and Dante came to complete our family. Four furry babies, lots of mischief, endless love…"],
  [".diapo:nth-child(5) .aparte", "text", "and two humans who, little by little, lost control of their own couch."],

  // Capítulo 5
  [".diapo:nth-child(6) .rotulo span", "text", "Chapter 5."],
  ["#cap5", "text", "Five years, zero regrets"],
  [".diapo:nth-child(6) .vineta img", "@alt", "Illustration of Yeison on one knee with a ring proposing to Natalia at night among roses and lights"],
  [".sello-anios", "html", "5 years <i>♥</i>"],
  [".diapo:nth-child(6) .globo p:nth-of-type(1)", "text", "Laughter, adventures, lessons and lots of love confirmed that we are the best team. Then came a very special question… and an answer full of emotion:"],
  [".diapo:nth-child(6) .aparte", "text", "YES!"],

  // Capítulo 6
  [".diapo:nth-child(7) .rotulo span", "text", "Chapter 6."],
  ["#cap6", "text", "We're getting married and we want to celebrate with you!"],
  [".diapo:nth-child(7) .vineta img", "@alt", "Illustration of Yeison and Natalia dressed as bride and groom with a bouquet of red roses"],
  [".diapo:nth-child(7) .globo p:nth-of-type(1)", "text", "We want to share this unforgettable day with you and celebrate love, family and everything that lies ahead."],
  [".diapo:nth-child(7) .aparte", "text", "Because the best part is that we still have so many adventures left to live."],

  // Cierre
  ["#cierre .vineta img", "@alt", "Illustration of Yeison and Natalia embracing on a bench watching the sunset over the mountains, with their dog and cats"],
  ["#t-cierre", "html", "We met by chance, we chose each other out of love, and today we want to keep writing our story… <strong>for the rest of our lives!</strong>"],
  ["#ir-confirmar", "t0", "RSVP "],

  // Tu invitación
  ["#t-invitacion", "text", "Your invitation"],
  [".tarjeta-invitado .ti-etiqueta:nth-of-type(1)", "text", "This invitation is for"],
  [".tarjeta-invitado .ti-etiqueta:nth-of-type(3)", "text", "Reserved seats"],
  [".detalle:nth-child(1) dt", "text", "Ceremony"],
  [".detalle:nth-child(1) dd:nth-of-type(1)", "t0", "Time: "],
  [".detalle:nth-child(2) dt", "text", "Celebration"],
  [".detalle:nth-child(2) dd:nth-of-type(3)", "t0", "Arrival time: "],
  [".cl-titulo", "text", "Getting there"],
  ["#mapa", "@title", "Map of the venue location"],
  ["#btn-agenda", "text", "Calendar"],
  [".detalle:nth-child(4) dt", "text", "Dress code"],
  [".detalle:nth-child(5) dt", "text", "Gifts"],

  // Confirmación
  ["#rsvp h2", "text", "Please RSVP"],
  ["#rsvp > p:nth-of-type(1)", "html", "Please let us know by <span data-cfg=\"FECHA_LIMITE\"></span>."],
  ["#rsvp-sin-enlace", "text", "To RSVP, open the personal link we sent you on WhatsApp."],
  ["label[for=rsvp-mensaje]", "text", "A message for us (optional)"],
  ["button[data-respuesta=si]", "text", "Yes, we'll be there!"],
  ["button[data-respuesta=no]", "text", "Unfortunately, we can't make it"],
  ["#rsvp-whatsapp", "text", "Let us know on WhatsApp too"],
  ["#rsvp-cambiar", "text", "Change my answer"],
  [".te-esperamos", "html", "We can't wait to see you! <span aria-hidden=\"true\">♡</span>"],
  ["#ver-otra-vez", "text", "Watch the story again"],
  ["#volver-sobre", "text", "Back to the envelope"],

  // Reproductor y visor de fotos
  ["#track", "@aria-label", "Story progress"],
  ["#btn-auto", "@title", "Move through the chapters automatically"],
  [".controles", "@aria-label", "Change chapter"],
  ["#ant", "@aria-label", "Previous chapter"],
  ["#sig", "@aria-label", "Next chapter"],
  ["#foto-grande", "@aria-label", "Trip photo"],
  ["#fg-ant", "@aria-label", "Previous photo"],
  ["#fg-sig", "@aria-label", "Next photo"],
  ["#fg-cerrar", "@aria-label", "Close"],
  ["#btn-musica", "@aria-label", "Pause the music"]
];
