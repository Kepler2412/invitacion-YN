# Invitación digital · Yeison & Natalia · 13.02.2027

Una carta de amor que llega en un sobre rojo con sello dorado. Al abrirla, saluda al invitado por su nombre, cuenta nuestra historia («Nuestra aventura favorita») en 6 capítulos estilo cómic, cierra con la fecha y el botón **Confirmar asistencia**, y termina en **Tu invitación**: lugar, vestimenta, regalos y confirmación.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La invitación (sobre → carta → historia → cierre → tu invitación). Los textos de la historia se editan aquí. |
| `config.js` | **Todos los datos editables**: horas, lugares, WhatsApp, Google Sheets, mensaje de envío. |
| `estilos.css`, `app.js` | Diseño y funcionamiento. |
| `admin.html` | Panel para crear los enlaces de cada invitado, enviarlos por WhatsApp y ver quién confirmó. |
| `Code.gs` | Código para Google Sheets (guarda las confirmaciones). |
| `assets/ilustraciones/` | Ilustraciones de cada capítulo (`portada.jpg`, `cap1.jpg` … `cap6.jpg`, `cierre.jpg`). |
| `assets/fotos/` | Las 6 fotos de lugares del capítulo 3 (`nombre.jpg` recortada para la polaroid y `nombre-postal.jpg` completa, que se ve al tocarla). |
| `assets/og-image.jpg` | Imagen que muestra WhatsApp al compartir el enlace. |

## 1. Llenar los pendientes en `config.js`

Busca los textos entre corchetes `[ ]`:

- `CEREMONIA_HORA`, `CEREMONIA_LUGAR`
- `SALON_HORA` (hora de llegada de los invitados)
- `FECHA_LIMITE` (hasta cuándo pueden confirmar)
- `WHATSAPP_NOVIOS` (ej. `"573001234567"`)
- `URL_PUBLICA` cuando ya esté publicada en GitHub Pages
- `MUSICA`: la canción de fondo (`assets/musica/a-thousand-years-violin.mp3`); empieza al abrir el sobre con una entrada suave. `MUSICA_VOLUMEN`: su volumen de 0 a 100 (ahora 60). El botón ♪ arriba a la izquierda la pausa o la reanuda.

## 2. Publicar en GitHub Pages

```cmd
cd C:\Projects\invitacion-YN
git init -b main
git add -A
git commit -m "Invitación Yeison & Natalia"
git remote add origin https://Kepler2412@github.com/Kepler2412/invitacion-YN.git
git push -u origin main
```

(Primero crea el repo **público** `invitacion-YN` en github.com, vacío.)

En el repo: **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**. Queda en:

- Invitación: `https://kepler2412.github.io/invitacion-YN/`
- Panel: `https://kepler2412.github.io/invitacion-YN/admin.html`

Luego, en `index.html`, cambia `TU-USUARIO` y `TU-REPO` en las líneas `og:image` y `og:url` (vista previa de WhatsApp), y pon la misma dirección en `URL_PUBLICA` de `config.js`.

## 3. Conectar Google Sheets (obligatorio para el panel)

1. Crea una hoja de cálculo nueva en Google Drive.
2. **Extensiones → Apps Script**, borra lo que haya y pega todo `Code.gs`.
3. La clave del panel no va en el código: en Apps Script entra a **Configuración del proyecto (⚙) → Propiedades de la secuencia de comandos → Agregar propiedad**, con nombre `CLAVE_PANEL` y como valor una clave que solo ustedes sepan (mínimo 6 caracteres). Se puede cambiar ahí mismo cuando quieran, sin volver a implementar.
4. **Implementar → Nueva implementación → Aplicación web**. Ejecutar como: *Yo*. Quién tiene acceso: *Cualquier persona*. Autoriza los permisos.
5. Copia la URL que termina en `/exec` y pégala en `SHEETS_URL` de `config.js`.
6. Abre el panel, escribe la clave y dale **Entrar**. Si cambias `Code.gs` después, vuelve a publicar con **Implementar → Gestionar implementaciones → Editar → Nueva versión**.

La hoja crea sola las pestañas **Respuestas** e **Invitados**. Si no conectan Sheets, al confirmar se abre WhatsApp con el mensaje listo para ustedes (si `WHATSAPP_NOVIOS` está lleno).

## 4. Enviar las invitaciones

En `admin.html`: agrega cada invitado (nombre como va en el sobre, WhatsApp y puestos) y dale **💬 Enviar por WhatsApp**. Cada enlace lleva el nombre y los puestos:

```
https://kepler2412.github.io/invitacion-YN/?para=Germán%20y%20Evelyn&cupos=2&id=abc123
```

También puedes cargar una lista desde Excel guardada como CSV (`nombre, telefono, cupos, idioma`).

**Idioma:** cada invitación puede ir en español o en inglés. Se elige al agregar al invitado (o con **Pasar a inglés / Pasar a español** en su tarjeta). El enlace en inglés lleva `&lang=en` y el mensaje de WhatsApp sale en ese idioma (`MENSAJE_WHATSAPP_EN`). Además, el invitado puede cambiar de idioma cuando quiera con el botón **ES | EN** (arriba en el sobre y en la barra de la historia). Los textos en inglés de la historia están en `idiomas.js`, y los de `config.js` en el bloque `EN`.

> El panel pide la clave para entrar y solo funciona conectado a Google Sheets: la lista y las respuestas se leen y se guardan en la hoja, nunca en el navegador. Así ambos ven lo mismo desde cualquier celular o computador. La sesión se cierra al cerrar la pestaña o con **Salir**. Tras 10 claves equivocadas, el acceso se bloquea 15 minutos.

## 5. Recorrido de la historia

Después de la carta, la historia se ve **capítulo por capítulo** y se reproduce sola. Abajo hay un reproductor como el de la invitación de Germán y Evelyn:

- **▶ / ❚❚**: reproduce o pausa la historia.
- **Barra de avance**: las marcas son los capítulos; se puede tocar o arrastrar para saltar.
- **AUTO encendido**: los capítulos pasan solos. Si el invitado toca ‹ › o desliza, salta a ese capítulo y la reproducción sigue desde ahí.
- **AUTO apagado**: el invitado pasa los capítulos a su ritmo.
- Mantener el dedo presionado sobre la pantalla pausa el avance mientras se lee.

Al llegar al **cierre** la reproducción se detiene y baja hasta el botón **Confirmar asistencia**, que lleva a **Tu invitación**: el nombre y los puestos (tomados del enlace, no se pueden cambiar), ceremonia, celebración, vestimenta, regalos y los botones para confirmar. Si alguien abre la página sin enlace personal, no puede confirmar: se le pide usar el enlace que le enviaron.

En `config.js`:
- `SEGUNDOS_POR_CAPITULO`: tiempo fijo por capítulo (con `0` se calcula según el texto, entre 8 y 16 s).
- `NARRACION` y `TIEMPOS`: la historia narrada con sus voces (`assets/audio/narracion.mp3`) y el segundo en que empieza cada pantalla (8 valores: Había una vez, Cap 1 … Cap 6, Cierre). El reproductor sigue el audio. `NARRACION_VOLUMEN` (100; el audio ya viene al 20% de su volumen original) es el volumen de las voces y `MUSICA_VOLUMEN_CON_VOZ` (5) el de la canción mientras hablan. Con la invitación en inglés la historia avanza sola, sin voces.

## 6. Cambiar las ilustraciones

Las ilustraciones actuales salen de la imagen que diseñó Natalia (recortadas, por eso se ven algo suaves). Para la versión final, generen cada una por separado, **sin texto**, y reemplacen el archivo con el mismo nombre en `assets/ilustraciones/`. Tamaño sugerido: 1200 px de ancho.

Si cambian la portada, vuelvan a generar `assets/og-image.jpg` (1200 × 630). WhatsApp guarda la vista previa en caché: si no se actualiza, compartan el enlace con `&v=2` al final.

## Probar en el computador

```bash
python -m http.server 8000
# abre http://localhost:8000/?para=Prueba&cupos=2
```
