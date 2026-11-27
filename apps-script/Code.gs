/**
 * Urdimbre · Registro de confirmaciones en Google Sheets
 * Pega este código en: tu Google Sheet → Extensiones → Apps Script.
 */
var HOJA_TODAS = 'Respuestas';
var HOJA_SI = 'Asistirán';
var HOJA_NO = 'No asistirán';
var ENCABEZADO = ['Fecha', 'Nombre(s)', 'Asistencia'];

function hoja_(nombre) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(nombre);
  if (!sh) {
    sh = ss.insertSheet(nombre);
    sh.appendRow(ENCABEZADO);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, ENCABEZADO.length).setFontWeight('bold');
  }
  return sh;
}

function limpiar_(t) {
  t = String(t || '').trim().slice(0, 200);
  // evita que una celda se interprete como fórmula
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.web) return salida_({ ok: true });            // trampa anti-spam
    var nombre = limpiar_(d.nombre);
    if (!nombre) return salida_({ ok: false, error: 'Falta el nombre' });
    var asiste = d.asistencia === 'si';
    var fila = [new Date(), nombre, asiste ? 'Sí' : 'No'];
    hoja_(HOJA_TODAS).appendRow(fila);
    hoja_(asiste ? HOJA_SI : HOJA_NO).appendRow(fila);
    return salida_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return salida_({ ok: true, mensaje: 'Urdimbre: registro activo' });
}

function salida_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
