/**
 * Google Apps Script Backend for DJJ20263 – Electrical & Electronic Technology (PMM)
 * Stores registered students & quiz/topic progress directly in Google Sheets.
 *
 * SETUP (2 minutes):
 * 1. Create a new Google Sheet (e.g. "DJJ20263_Rekod_Pelajar_PMM").
 * 2. Click Extensions -> Apps Script.
 * 3. Paste this entire file into Code.gs and click Save.
 * 4. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL (https://script.google.com/macros/s/.../exec)
 *    and paste it into your DJJ20263 Lecturer Dashboard (or share it to hardcode).
 */

const SHEET_STUDENTS = 'Pelajar_Berdaftar';
const SHEET_RECORDS  = 'Rekod_Kemajuan_Kuiz';

function getOrCreateSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let shStudents = ss.getSheetByName(SHEET_STUDENTS);
  if (!shStudents) {
    shStudents = ss.insertSheet(SHEET_STUDENTS);
    shStudents.appendRow(['Tarikh Daftar', 'No. Matrik', 'Nama Penuh', 'Kelas', 'Kod Akses', 'Aktiviti Terakhir']);
    shStudents.getRange(1, 1, 1, 6).setFontWeight('bold').setBackground('#0B2A4A').setFontColor('#FFFFFF');
    shStudents.setFrozenRows(1);
  }

  let shRecords = ss.getSheetByName(SHEET_RECORDS);
  if (!shRecords) {
    shRecords = ss.insertSheet(SHEET_RECORDS);
    shRecords.appendRow(['Masa Hantar', 'No. Matrik', 'Nama Penuh', 'Kelas', 'Topik', 'Kemajuan (%)', 'Skor Kuiz / Latihan']);
    shRecords.getRange(1, 1, 1, 7).setFontWeight('bold').setBackground('#1F5FA8').setFontColor('#FFFFFF');
    shRecords.setFrozenRows(1);
  }

  return { shStudents, shRecords };
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const { shStudents, shRecords } = getOrCreateSheets();
    const now = Utilities.formatDate(new Date(), 'Asia/Kuala_Lumpur', 'yyyy-MM-dd HH:mm:ss');
    const matric = String(data.matric || '').trim().toUpperCase();
    const name = String(data.name || '').trim();
    const studentClass = String(data.studentClass || '').trim().toUpperCase();

    if (!matric) {
      return jsonResponse({ ok: false, error: 'Missing matric' });
    }

    // Upsert student in Pelajar_Berdaftar
    const rows = shStudents.getDataRange().getValues();
    let foundRow = -1;
    for (let i = 1; i < rows.length; i++) {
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

    // If this is a progress/quiz submission, append to Rekod_Kemajuan_Kuiz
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
    const { shStudents, shRecords } = getOrCreateSheets();
    const action = (e.parameter && e.parameter.action) ? e.parameter.action : '';
    const matricParam = (e.parameter && e.parameter.matric) ? String(e.parameter.matric).trim().toUpperCase() : '';

    // Lecturer Dashboard: return all registered students & quiz records
    if (action === 'list') {
      const sRows = shStudents.getDataRange().getValues();
      const rRows = shRecords.getDataRange().getValues();

      const students = sRows.slice(1).map(r => ({
        registeredAt: r[0], matric: r[1], name: r[2], studentClass: r[3], accessCode: r[4], lastActive: r[5]
      }));
      const records = rRows.slice(1).map(r => ({
        timestamp: r[0], matric: r[1], name: r[2], studentClass: r[3], topic: r[4], progress: r[5], score: r[6]
      }));

      return jsonResponse({ ok: true, students: students, records: records });
    }

    // Student Resume Lookup by Matric
    if (matricParam) {
      const sRows = shStudents.getDataRange().getValues();
      let student = null;
      for (let i = 1; i < sRows.length; i++) {
        if (String(sRows[i][1]).trim().toUpperCase() === matricParam) {
          student = { matric: sRows[i][1], name: sRows[i][2], studentClass: sRows[i][3] };
          break;
        }
      }
      const rRows = shRecords.getDataRange().getValues();
      const myRecords = rRows.slice(1)
        .filter(r => String(r[1]).trim().toUpperCase() === matricParam)
        .map(r => ({ timestamp: r[0], topic: r[4], progress: r[5], score: r[6] }));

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
