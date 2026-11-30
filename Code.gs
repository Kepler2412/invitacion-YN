/**
 * Backend de confirmaciones — Boda Yeison & Natalia
 * Pégalo en Extensiones → Apps Script de una Hoja de cálculo de Google
 * y publícalo como Aplicación web (ver README).
 *
 * Crea solas dos pestañas:
 *   - "Respuestas": cada confirmación que llega desde la invitación
 *   - "Invitados":  la lista que guardan desde el panel (admin.html)
 */

// La clave del panel NO va escrita aquí (el repositorio es público).
// Se guarda en Apps Script → Configuración del proyecto (⚙) → Propiedades de la secuencia de comandos:
//   Propiedad: CLAVE_PANEL    Valor: la clave que solo ustedes saben (mínimo 6 caracteres)
function clavePanel() {
  return String(PropertiesService.getScriptProperties().getProperty("CLAVE_PANEL") || "");
}

const COL_RESPUESTAS = ["Fecha", "ID", "Invitado", "Nombre", "Respuesta", "Asistentes", "Cupos", "Mensaje"];
const COL_INVITADOS = ["ID", "Nombre", "Telefono", "Cupos", "Enviado", "Creado", "Idioma"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    if (d.accion === "invitados") {
      const fallo = validarClave(d.clave);
      if (fallo) return salida({ ok: false, error: fallo });
      const sh = hoja("Invitados", COL_INVITADOS);
      sh.getRange(2, 1, Math.max(sh.getLastRow() - 1, 1), COL_INVITADOS.length).clearContent();
      const filas = (d.invitados || []).map(function (i) {
        return [i.id, i.nombre, i.telefono || "", Number(i.cupos) || 1, i.enviado ? "sí" : "", i.creado || "", i.idioma === "en" ? "en" : "es"].map(limpio);
      });
      if (filas.length) sh.getRange(2, 1, filas.length, COL_INVITADOS.length).setValues(filas);
      return salida({ ok: true });
    }

    const sh = hoja("Respuestas", COL_RESPUESTAS);
    sh.appendRow([new Date(), d.id, d.invitado, d.nombre, d.respuesta === "no" ? "no" : "si",
      Number(d.asistentes) || 0, Number(d.cupos) || 0, d.mensaje].map(limpio));
    return salida({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  const fallo = validarClave(p.clave);
  if (fallo) return salida({ ok: false, error: fallo });
  return salida({ ok: true, invitados: leer("Invitados", COL_INVITADOS), respuestas: leer("Respuestas", COL_RESPUESTAS) });
}

// Revisa la clave del panel. Tras 10 intentos fallidos bloquea el acceso 15 minutos.
function validarClave(clave) {
  const correcta = clavePanel();
  if (correcta.length < 6)
    return "Falta la clave del panel: agrégala en Apps Script → Configuración del proyecto → Propiedades de la secuencia de comandos (CLAVE_PANEL, mínimo 6 caracteres).";
  const cache = CacheService.getScriptCache();
  const intentos = Number(cache.get("fallos") || 0);
  if (intentos >= 10) return "Demasiados intentos. Espera 15 minutos y vuelve a intentar.";
  if (String(clave || "") !== correcta) {
    cache.put("fallos", String(intentos + 1), 900);
    return "Clave incorrecta.";
  }
  return "";
}

function hoja(nombre, encabezados) {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let sh = libro.getSheetByName(nombre);
  if (!sh) {
    sh = libro.insertSheet(nombre);
    sh.appendRow(encabezados);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, encabezados.length).setFontWeight("bold");
  } else {
    // Si se agregan columnas nuevas, actualiza los encabezados de la hoja existente
    const actuales = sh.getRange(1, 1, 1, encabezados.length).getValues()[0];
    if (actuales.join("|") !== encabezados.join("|")) {
      sh.getRange(1, 1, 1, encabezados.length).setValues([encabezados]).setFontWeight("bold");
    }
  }
  return sh;
}

function leer(nombre, encabezados) {
  const sh = hoja(nombre, encabezados);
  if (sh.getLastRow() < 2) return [];
  const valores = sh.getRange(2, 1, sh.getLastRow() - 1, encabezados.length).getValues();
  return valores.map(function (fila) {
    const o = {};
    encabezados.forEach(function (h, k) {
      const v = fila[k];
      o[h.toLowerCase()] = v instanceof Date ? v.toISOString() : v;
    });
    return o;
  });
}

// Evita que un texto que empiece por = + - @ se interprete como fórmula
function limpio(v) {
  if (v === null || v === undefined) return "";
  if (typeof v === "string") {
    v = v.slice(0, 500);
    if (/^[=+\-@]/.test(v)) v = "'" + v;
  }
  return v;
}

function salida(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
