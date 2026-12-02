var SHEET_STUDENTS = 'Pelajar_Berdaftar';
var SHEET_RECORDS  = 'Rekod_Kemajuan_Kuiz';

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

  return { shStudents: shStudents, shRecords: shRecords };
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheets = getOrCreateSheets();
    var shStudents = sheets.shStudents;
    var shRecords = sheets.shRecords;
    var now = Utilities.formatDate(new Date(), 'Asia/Kuala_Lumpur', 'yyyy-MM-dd HH:mm:ss');
    var matric = String(data.matric || '').trim().toUpperCase();
    var name = String(data.name || '').trim();
    var studentClass = String(data.studentClass || '').trim().toUpperCase();

    if (!matric) {
      return jsonResponse({ ok: false, error: 'Missing matric' });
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
      shStudents.appendRow([now, matric, name, studentClass, data.accessCode || 'EET2026', now]);
    } else {
      if (name) shStudents.getRange(foundRow, 3).setValue(name);
      if (studentClass) shStudents.getRange(foundRow, 4).setValue(studentClass);
      shStudents.getRange(foundRow, 6).setValue(now);
    }

    if (data.action !== 'register' && data.topic) {
      shRecords.appendRow([
        now,
        matric,
        name,
        studentClass,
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
    var action = (e && e.parameter && e.parameter.action) ? e.parameter.action : '';
    var matricParam = (e && e.parameter && e.parameter.matric) ? String(e.parameter.matric).trim().toUpperCase() : '';

    if (action === 'list') {
      var sRows = shStudents.getDataRange().getValues();
      var rRows = shRecords.getDataRange().getValues();

      var students = [];
      for (var i = 1; i < sRows.length; i++) {
        students.push({
          registeredAt: sRows[i][0],
          matric: sRows[i][1],
          name: sRows[i][2],
          studentClass: sRows[i][3],
          accessCode: sRows[i][4],
          lastActive: sRows[i][5]
        });
      }

      var records = [];
      for (var j = 1; j < rRows.length; j++) {
        records.push({
          timestamp: rRows[j][0],
          matric: rRows[j][1],
          name: rRows[j][2],
          studentClass: rRows[j][3],
          topic: rRows[j][4],
          progress: rRows[j][5],
          score: rRows[j][6]
        });
      }

      return jsonResponse({ ok: true, students: students, records: records });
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
            timestamp: rRows2[m][0],
            topic: rRows2[m][4],
            progress: rRows2[m][5],
            score: rRows2[m][6]
          });
        }
      }

      return jsonResponse({ ok: true, found: !!student, student: student, records: myRecords });
    }

    return jsonResponse({ ok: true, service: 'DJJ20263 Google Sheets API Ready' });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
