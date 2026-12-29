/**
 * LG Home Comfort — Unsubscribe submissions → Google Sheet
 *
 * Setup (5 minutes):
 * 1. Create a Google Sheet (e.g. "LGHC Unsubscribes").
 * 2. In the sheet: Extensions > Apps Script. Delete what's there, paste this file, Save.
 * 3. Deploy > New deployment > type "Web app"
 *      Execute as: Me
 *      Who has access: Anyone
 *    Click Deploy, approve the permissions, copy the Web app URL (ends in /exec).
 * 4. Paste that URL into SHEET_URL at the top of assets/js/main.js and re-upload that file.
 *
 * If you edit this script later, use Deploy > Manage deployments > Edit > New version,
 * so the URL stays the same.
 */

var SHEET_NAME = 'Unsubscribes';
var HEADERS = ['Timestamp', 'Email', 'Reason', 'Page', 'User agent'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }

    var p = (e && e.parameter) || {};
    var email = clean(p.email, 254).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return out({ ok: false, error: 'invalid email' });
    }

    sheet.appendRow([
      new Date(),
      email,
      clean(p.reason, 100),
      clean(p.page, 300),
      clean(p.ua, 300)
    ]);
    return out({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// Stops spreadsheet formula injection (values starting with = + - @) and trims length.
function clean(v, max) {
  v = String(v || '').trim().slice(0, max);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
