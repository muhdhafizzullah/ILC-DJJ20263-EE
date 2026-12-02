var SHEET_STUDENTS = 'Pelajar_Berdaftar';
var SHEET_RECORDS  = 'Rekod_Kemajuan_Kuiz';
var SHEET_CODES    = 'Access_Codes';

function getOrCreateSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var shStudents = ss.getSheetByName(SHEET_STUDENTS);
  if (!shStudents) {
    shStudents = ss.insertSheet(SHEET_STUDENTS);
    shStudents.appendRow(['Tarikh Daftar', 'No. Matrik', 'Nama Penuh', 'Kelas', 'Kod Akses', 'Aktiviti Terakhir']);
    shStudents.getRange(1, 1, 1, 6).setFontWeight('bold').setBackground('#0B2A4A').setFontColor('#FFFFFF');
    shStudents.setFrozenRows(1);
  }

  var shRecords = ss.getSheetByName(SHEET_RECORDS);
  if (!shRecords) {
    shRecords = ss.insertSheet(SHEET_RECORDS);
    shRecords.appendRow(['Masa Hantar', 'No. Matrik', 'Nama Penuh', 'Kelas', 'Topik', 'Kemajuan (%)', 'Skor Kuiz / Latihan']);
    shRecords.getRange(1, 1, 1, 7).setFontWeight('bold').setBackground('#1F5FA8').setFontColor('#FFFFFF');
    shRecords.setFrozenRows(1);
  }

  var shCodes = ss.getSheetByName(SHEET_CODES);
  if (!shCodes) {
    shCodes = ss.insertSheet(SHEET_CODES);
    shCodes.appendRow(['code', 'label', 'expires_at', 'status', 'created_at']);
    shCodes.getRange(1, 1, 1, 5).setFontWeight('bold').setBackground('#B7791F').setFontColor('#FFFFFF');
    shCodes.setFrozenRows(1);
  }

  return { shStudents: shStudents, shRecords: shRecords, shCodes: shCodes };
}

function checkAccessCode(shCodes, rawCode) {
  var target = String(rawCode || '').trim().toUpperCase();
  if (!target) return { ok: false, error: 'Kod Akses pensyarah diperlukan.' };
  var rows = shCodes.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toUpperCase() === target) {
      if (String(rows[i][3]).trim().toLowerCase() !== 'active') {
        return { ok: false, error: 'Kod Akses telah dinyahaktifkan oleh pensyarah.' };
      }
      var exp = Date.parse(String(rows[i][2]).trim());
      if (isNaN(exp) || Date.now() > exp) {
        return { ok: false, error: 'Kod Akses telah tamat tempoh. Sila minta kod baharu daripada pensyarah.' };
      }
      return { ok: true, code: target, label: String(rows[i][1] || '') };
    }
  }
  return { ok: false, error: 'Kod Akses tidak sah. Sila semak dengan pensyarah anda.' };
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheets = getOrCreateSheets();
    var shStudents = sheets.shStudents;
    var shRecords = sheets.shRecords;
    var shCodes = sheets.shCodes;
    var action = String(data.action || '').trim();
    var now = Utilities.formatDate(new Date(), 'Asia/Kuala_Lumpur', 'yyyy-MM-dd HH:mm:ss');

    if (action === 'create_code') {
      var newCode = String(data.code || '').trim().toUpperCase();
      var label = String(data.label || 'Kelas DJJ20263').trim();
      var hours = Number(data.hours || 24);
      if (!newCode) return jsonResponse({ ok: false, error: 'Kod Akses kosong.' });
      var expDate = new Date(Date.now() + hours * 3600000).toISOString();
      var cRows = shCodes.getDataRange().getValues();
      for (var c = 1; c < cRows.length; c++) {
        if (String(cRows[c][0]).trim().toUpperCase() === newCode) {
          shCodes.getRange(c + 1, 2).setValue(label);
          shCodes.getRange(c + 1, 3).setValue(expDate);
          shCodes.getRange(c + 1, 4).setValue('active');
          return jsonResponse({ ok: true, code: newCode, expires_at: expDate, updated: true });
        }
      }
      shCodes.appendRow([newCode, label, expDate, 'active', now]);
      return jsonResponse({ ok: true, code: newCode, expires_at: expDate });
    }

    if (action === 'toggle_code') {
      var targetCode = String(data.code || '').trim().toUpperCase();
      var newStatus = String(data.status || 'disabled').trim().toLowerCase();
      var tRows = shCodes.getDataRange().getValues();
      for (var t = 1; t < tRows.length; t++) {
        if (String(tRows[t][0]).trim().toUpperCase() === targetCode) {
          shCodes.getRange(t + 1, 4).setValue(newStatus);
          return jsonResponse({ ok: true, code: targetCode, status: newStatus });
        }
      }
      return jsonResponse({ ok: false, error: 'Kod tidak ditemui.' });
    }

    var matric = String(data.matric || '').trim().toUpperCase();
    var name = String(data.name || '').trim();
    var studentClass = String(data.studentClass || '').trim().toUpperCase();
    if (!matric) return jsonResponse({ ok: false, error: 'Missing matric' });

    if (action === 'register') {
      var cc = checkAccessCode(shCodes, data.accessCode);
      if (!cc.ok) return jsonResponse(cc);
    }

    var rows = shStudents.getDataRange().getValues();
    var foundRow = -1;
    for (var i = 1; i < rows.length; i++) {
      if (String(rows[i][1]).trim().toUpperCase() === matric) {
        foundRow = i + 1;
        break;
      }
    }

    if (foundRow === -1) {
      shStudents.appendRow([now, matric, name, studentClass, String(data.accessCode || '').toUpperCase(), now]);
    } else {
      if (name) shStudents.getRange(foundRow, 3).setValue(name);
      if (studentClass) shStudents.getRange(foundRow, 4).setValue(studentClass);
      shStudents.getRange(foundRow, 6).setValue(now);
    }

    if (action !== 'register' && data.topic) {
      shRecords.appendRow([
        now, matric, name, studentClass,
        String(data.topic),
        Number(data.progress || 0),
        String(data.score || 'Selesai Belajar')
      ]);
    }

    return jsonResponse({ ok: true, matric: matric, timestamp: now });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doGet(e) {
  try {
    var sheets = getOrCreateSheets();
    var shStudents = sheets.shStudents;
    var shRecords = sheets.shRecords;
    var shCodes = sheets.shCodes;
    var action = (e && e.parameter && e.parameter.action) ? e.parameter.action : '';
    var matricParam = (e && e.parameter && e.parameter.matric) ? String(e.parameter.matric).trim().toUpperCase() : '';

    if (action === 'verify_code') {
      return jsonResponse(checkAccessCode(shCodes, e.parameter.code));
    }

    if (action === 'list') {
      var sRows = shStudents.getDataRange().getValues();
      var rRows = shRecords.getDataRange().getValues();
      var cRows = shCodes.getDataRange().getValues();

      var students = [];
      for (var i = 1; i < sRows.length; i++) {
        students.push({
          registeredAt: sRows[i][0], matric: sRows[i][1], name: sRows[i][2],
          studentClass: sRows[i][3], accessCode: sRows[i][4], lastActive: sRows[i][5]
        });
      }

      var records = [];
      for (var j = 1; j < rRows.length; j++) {
        records.push({
          timestamp: rRows[j][0], matric: rRows[j][1], name: rRows[j][2],
          studentClass: rRows[j][3], topic: rRows[j][4], progress: rRows[j][5], score: rRows[j][6]
        });
      }

      var codes = [];
      for (var c = 1; c < cRows.length; c++) {
        codes.push({
          code: cRows[c][0], label: cRows[c][1], expires_at: cRows[c][2],
          status: cRows[c][3], created_at: cRows[c][4]
        });
      }

      return jsonResponse({ ok: true, students: students, records: records, codes: codes });
    }

    if (matricParam) {
      var sRows2 = shStudents.getDataRange().getValues();
      var student = null;
      for (var k = 1; k < sRows2.length; k++) {
        if (String(sRows2[k][1]).trim().toUpperCase() === matricParam) {
          student = { matric: sRows2[k][1], name: sRows2[k][2], studentClass: sRows2[k][3] };
          break;
        }
      }
      var rRows2 = shRecords.getDataRange().getValues();
      var myRecords = [];
      for (var m = 1; m < rRows2.length; m++) {
        if (String(rRows2[m][1]).trim().toUpperCase() === matricParam) {
          myRecords.push({
            timestamp: rRows2[m][0], topic: rRows2[m][4], progress: rRows2[m][5], score: rRows2[m][6]
          });
        }
      }
      return jsonResponse({ ok: true, found: !!student, student: student, records: myRecords });
    }

    return jsonResponse({ ok: true, service: 'DJJ20263 Google Sheets & Access Codes API Ready' });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
