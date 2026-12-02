var ADMIN_EMAIL = 'muhdhafizzullah@pmm.edu.my';
var ADMIN_CODE = 'JMHZ';
var ADMIN_NAME = 'Muhammad Hafizzullah bin Zakaria';
var ADMIN_DEPT = 'JKM PMM';
var ADMIN_DEFAULT_PASS_HASH = 'b2588f381a06d9c79597e85c1a69db54aa839b3762c931461a6ec638462bd277';
var TAC_EXPIRY_MIN = 10;
var COURSE_TITLE = 'DJJ20263 - Electrical and Electronic Technology (PMM)';

var SHEET_USERS = 'Users';
var SHEET_TAC = 'TAC_Codes';
var SHEET_CODES = 'Access_Codes';
var SHEET_RECORDS = 'Rekod_Kemajuan_Kuiz';

function getSheets_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var u = ss.getSheetByName(SHEET_USERS);
  if (!u) {
    u = ss.insertSheet(SHEET_USERS);
    u.appendRow(['email', 'password_hash', 'salt', 'role', 'name', 'matric', 'student_class', 'verified', 'status', 'created_at', 'last_login', 'access_code_used']);
    u.getRange(1, 1, 1, 12).setFontWeight('bold').setBackground('#0B2A4A').setFontColor('#FFFFFF');
    u.setFrozenRows(1);
  }

  var t = ss.getSheetByName(SHEET_TAC);
  if (!t) {
    t = ss.insertSheet(SHEET_TAC);
    t.appendRow(['email', 'tac_code', 'purpose', 'expires_at', 'used', 'created_at']);
    t.getRange(1, 1, 1, 6).setFontWeight('bold').setBackground('#1F5FA8').setFontColor('#FFFFFF');
    t.setFrozenRows(1);
  }

  var c = ss.getSheetByName(SHEET_CODES);
  if (!c) {
    c = ss.insertSheet(SHEET_CODES);
    c.appendRow(['code', 'label', 'expires_at', 'status', 'created_at']);
    c.getRange(1, 1, 1, 5).setFontWeight('bold').setBackground('#B7791F').setFontColor('#FFFFFF');
    c.setFrozenRows(1);
  }

  var r = ss.getSheetByName(SHEET_RECORDS);
  if (!r) {
    r = ss.insertSheet(SHEET_RECORDS);
    r.appendRow(['timestamp', 'matric', 'name', 'student_class', 'topic', 'progress', 'score']);
    r.getRange(1, 1, 1, 7).setFontWeight('bold').setBackground('#15803D').setFontColor('#FFFFFF');
    r.setFrozenRows(1);
  }

  ensureAdmin_(u);
  return { u: u, t: t, c: c, r: r };
}

function sha256Hex_(text) {
  var raw = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, text, Utilities.Charset.UTF_8);
  var out = '';
  for (var i = 0; i < raw.length; i++) {
    var b = raw[i] < 0 ? raw[i] + 256 : raw[i];
    out += ('0' + b.toString(16)).slice(-2);
  }
  return out;
}

function hashPw_(pw, salt) {
  return sha256Hex_(salt + '::' + pw);
}

function ensureAdmin_(u) {
  var rows = u.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    var em = String(rows[i][0]).trim().toLowerCase();
    var mc = String(rows[i][5]).trim().toUpperCase();
    if (em === ADMIN_EMAIL.toLowerCase() || mc === ADMIN_CODE) return;
  }
  u.appendRow([
    ADMIN_EMAIL.toLowerCase(), ADMIN_DEFAULT_PASS_HASH, 'DIRECT_SHA256',
    'admin,staff', ADMIN_NAME, ADMIN_CODE, ADMIN_DEPT, 'TRUE', 'active',
    new Date().toISOString(), '', 'ADMIN'
  ]);
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function findUser_(u, identifier) {
  var target = String(identifier || '').trim().toLowerCase();
  var targetUp = target.toUpperCase();
  var rows = u.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    var em = String(rows[i][0]).trim().toLowerCase();
    var mc = String(rows[i][5]).trim().toUpperCase();
    if (em === target || mc === targetUp) {
      return { rowIndex: i + 1, row: rows[i] };
    }
  }
  return null;
}

function checkCode_(c, rawCode) {
  var target = String(rawCode || '').trim().toUpperCase();
  if (!target) return { ok: false, error: 'Lecturer Access Code (Kod Akses) is required.' };
  var rows = c.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toUpperCase() === target) {
      if (String(rows[i][3]).trim().toLowerCase() !== 'active') {
        return { ok: false, error: 'Access Code has been disabled by lecturer.' };
      }
      var exp = Date.parse(String(rows[i][2]).trim());
      if (isNaN(exp) || Date.now() > exp) {
        return { ok: false, error: 'Access Code has expired. Please request a new code from your lecturer.' };
      }
      return { ok: true, code: target, label: String(rows[i][1] || '') };
    }
  }
  return { ok: false, error: 'Invalid Lecturer Access Code.' };
}

function checkTac_(t, email, tac, purpose) {
  var rows = t.getDataRange().getValues();
  for (var i = rows.length - 1; i >= 1; i--) {
    if (
      String(rows[i][0]).trim().toLowerCase() === email &&
      String(rows[i][1]).trim() === tac &&
      String(rows[i][2]).trim().toLowerCase() === purpose &&
      String(rows[i][4]).toUpperCase() !== 'TRUE'
    ) {
      if (Date.now() > Date.parse(String(rows[i][3]))) {
        return { ok: false, error: 'TAC code expired (10 min limit). Please request a new TAC.' };
      }
      return { ok: true, rowIndex: i + 1 };
    }
  }
  return { ok: false, error: 'Invalid or already-used 6-digit TAC code.' };
}

function doGet(e) {
  try {
    var s = getSheets_();
    var action = (e && e.parameter && e.parameter.action) ? String(e.parameter.action) : '';
    var matricParam = (e && e.parameter && e.parameter.matric) ? String(e.parameter.matric).trim().toUpperCase() : '';

    if (action === 'verify_code') {
      return out_(checkCode_(s.c, e.parameter.code));
    }

    if (action === 'list') {
      var uRows = s.u.getDataRange().getValues();
      var rRows = s.r.getDataRange().getValues();
      var cRows = s.c.getDataRange().getValues();

      var students = [];
      for (var i = 1; i < uRows.length; i++) {
        students.push({
          email: uRows[i][0],
          role: uRows[i][3],
          name: uRows[i][4],
          matric: uRows[i][5],
          studentClass: uRows[i][6],
          status: uRows[i][8],
          registeredAt: uRows[i][9],
          lastActive: uRows[i][10],
          accessCode: uRows[i][11]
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

      var codes = [];
      for (var k = 1; k < cRows.length; k++) {
        codes.push({
          code: cRows[k][0],
          label: cRows[k][1],
          expires_at: cRows[k][2],
          status: cRows[k][3],
          created_at: cRows[k][4]
        });
      }

      return out_({ ok: true, students: students, users: students, records: records, codes: codes });
    }

    if (matricParam) {
      var found = findUser_(s.u, matricParam);
      var rRows2 = s.r.getDataRange().getValues();
      var myRecords = [];
      for (var m = 1; m < rRows2.length; m++) {
        if (String(rRows2[m][1]).trim().toUpperCase() === matricParam) {
          myRecords.push({
            timestamp: rRows2[m][0], topic: rRows2[m][4], progress: rRows2[m][5], score: rRows2[m][6]
          });
        }
      }
      if (found) {
        return out_({
          ok: true,
          found: true,
          student: { email: found.row[0], name: found.row[4], matric: found.row[5], studentClass: found.row[6] },
          records: myRecords
        });
      }
      return out_({ ok: true, found: false, records: [] });
    }

    return out_({ ok: true, service: 'DJJ20263 3-Layer Auth & Email TAC API Ready' });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    var b = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var act = String(b.action || '').trim();
    var s = getSheets_();
    var nowIso = new Date().toISOString();
    var nowMy = Utilities.formatDate(new Date(), 'Asia/Kuala_Lumpur', 'yyyy-MM-dd HH:mm:ss');

    if (act === 'verify_code') {
      return out_(checkCode_(s.c, b.code || b.access_code));
    }

    if (act === 'request_tac') {
      var email = String(b.email || '').trim().toLowerCase();
      var matric = String(b.matric || '').trim().toUpperCase();
      if (matric.length < 4) return out_({ ok: false, error: 'Please enter a valid Student Matric Number.' });
      var cc = checkCode_(s.c, b.access_code);
      if (!cc.ok) return out_(cc);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return out_({ ok: false, error: 'Invalid email address.' });
      if (findUser_(s.u, email) || findUser_(s.u, matric)) {
        return out_({ ok: false, error: 'Email or Matric Number is already registered. Please Login or Reset Password.' });
      }
      var tac = String(Math.floor(100000 + Math.random() * 900000));
      var expIso = new Date(Date.now() + TAC_EXPIRY_MIN * 60000).toISOString();
      s.t.appendRow([email, tac, 'register', expIso, 'FALSE', nowIso]);
      MailApp.sendEmail({
        to: email,
        subject: '[' + COURSE_TITLE + '] 6-Digit Registration TAC: ' + tac,
        body: 'Your 6-digit registration TAC code is: ' + tac + '\nValid for ' + TAC_EXPIRY_MIN + ' minutes (single-use).\n\nDepartment of Mechanical Engineering, Politeknik Merlimau Melaka.'
      });
      return out_({ ok: true, message: '6-digit TAC sent to ' + email + ' (valid ' + TAC_EXPIRY_MIN + ' min).' });
    }

    if (act === 'verify_register' || act === 'register') {
      var rEmail = String(b.email || '').trim().toLowerCase();
      var rTac = String(b.tac || '').trim();
      var rPw = String(b.password || '');
      var rName = String(b.name || '').trim();
      var rMatric = String(b.matric || '').trim().toUpperCase();
      var rCls = String(b.student_class || b.studentClass || '').trim().toUpperCase();
      var rCode = String(b.access_code || b.accessCode || '').trim().toUpperCase();
      if (!rEmail || !rTac || !rName || !rMatric || !rCls || !rCode || rPw.length < 6) {
        return out_({ ok: false, error: 'All fields required (password min 6 characters).' });
      }
      var cc2 = checkCode_(s.c, rCode);
      if (!cc2.ok) return out_(cc2);
      if (findUser_(s.u, rEmail)) return out_({ ok: false, error: 'Email already registered.' });
      var tc = checkTac_(s.t, rEmail, rTac, 'register');
      if (!tc.ok) return out_(tc);
      s.t.getRange(tc.rowIndex, 5).setValue('TRUE');
      var salt = Utilities.getUuid().slice(0, 12);
      s.u.appendRow([rEmail, hashPw_(rPw, salt), salt, 'student', rName, rMatric, rCls, 'TRUE', 'active', nowIso, nowIso, rCode]);
      return out_({
        ok: true,
        user: { email: rEmail, role: 'student', name: rName, matric: rMatric, studentClass: rCls }
      });
    }

    if (act === 'login') {
      var idf = String(b.identifier || b.email || '').trim();
      var pw = String(b.password || '');
      var found = findUser_(s.u, idf);
      if (!found) return out_({ ok: false, error: 'Account not found. Please register first.' });
      if (String(found.row[8]).toLowerCase() !== 'active') return out_({ ok: false, error: 'Account suspended. Contact lecturer.' });
      var storedSalt = String(found.row[2]);
      var storedHash = String(found.row[1]);
      var okPw = (storedSalt === 'DIRECT_SHA256') ? (sha256Hex_(pw) === storedHash) : (hashPw_(pw, storedSalt) === storedHash);
      if (!okPw) return out_({ ok: false, error: 'Incorrect password.' });
      s.u.getRange(found.rowIndex, 11).setValue(nowIso);
      return out_({
        ok: true,
        user: {
          email: found.row[0],
          role: String(found.row[3]),
          name: String(found.row[4]),
          matric: String(found.row[5]),
          studentClass: String(found.row[6])
        }
      });
    }

    if (act === 'request_reset_tac') {
      var resEmail = String(b.email || '').trim().toLowerCase();
      var fu = findUser_(s.u, resEmail);
      if (!fu) return out_({ ok: false, error: 'Email not found in registered users.' });
      var rtac = String(Math.floor(100000 + Math.random() * 900000));
      var rexp = new Date(Date.now() + TAC_EXPIRY_MIN * 60000).toISOString();
      s.t.appendRow([String(fu.row[0]).toLowerCase(), rtac, 'reset', rexp, 'FALSE', nowIso]);
      MailApp.sendEmail({
        to: String(fu.row[0]),
        subject: '[' + COURSE_TITLE + '] Password Reset TAC: ' + rtac,
        body: 'Your 6-digit password reset TAC is: ' + rtac + '\nValid for ' + TAC_EXPIRY_MIN + ' minutes.\n\nIf you did not request this, ignore this email.'
      });
      return out_({ ok: true, message: '6-digit Reset TAC sent to ' + fu.row[0] + '.' });
    }

    if (act === 'verify_reset_password' || act === 'reset_password') {
      var vrEmail = String(b.email || '').trim().toLowerCase();
      var vrTac = String(b.tac || '').trim();
      var newPw = String(b.new_password || b.password || '');
      if (newPw.length < 6) return out_({ ok: false, error: 'New password must be at least 6 characters.' });
      var fu2 = findUser_(s.u, vrEmail);
      if (!fu2) return out_({ ok: false, error: 'Account not found.' });
      var vtc = checkTac_(s.t, String(fu2.row[0]).toLowerCase(), vrTac, 'reset');
      if (!vtc.ok) return out_(vtc);
      s.t.getRange(vtc.rowIndex, 5).setValue('TRUE');
      var nsalt = Utilities.getUuid().slice(0, 12);
      s.u.getRange(fu2.rowIndex, 2).setValue(hashPw_(newPw, nsalt));
      s.u.getRange(fu2.rowIndex, 3).setValue(nsalt);
      return out_({ ok: true, message: 'Password reset successful! You may now log in.' });
    }

    if (act === 'create_code' || act === 'admin_create_access_code') {
      var newCode = String(b.code || '').trim().toUpperCase();
      var label = String(b.label || 'DJJ20263 Class').trim();
      var expStr = b.expires_at ? new Date(b.expires_at).toISOString() : new Date(Date.now() + Number(b.hours || 24) * 3600000).toISOString();
      if (!newCode) return out_({ ok: false, error: 'Access Code cannot be empty.' });
      var cRows = s.c.getDataRange().getValues();
      for (var c = 1; c < cRows.length; c++) {
        if (String(cRows[c][0]).trim().toUpperCase() === newCode) {
          s.c.getRange(c + 1, 2).setValue(label);
          s.c.getRange(c + 1, 3).setValue(expStr);
          s.c.getRange(c + 1, 4).setValue('active');
          return out_({ ok: true, code: newCode, expires_at: expStr, updated: true });
        }
      }
      s.c.appendRow([newCode, label, expStr, 'active', nowMy]);
      return out_({ ok: true, code: newCode, expires_at: expStr });
    }

    if (act === 'toggle_code' || act === 'admin_toggle_access_code') {
      var targetCode = String(b.code || '').trim().toUpperCase();
      var newStatus = String(b.status || 'disabled').trim().toLowerCase();
      var tRows = s.c.getDataRange().getValues();
      for (var tcIdx = 1; tcIdx < tRows.length; tcIdx++) {
        if (String(tRows[tcIdx][0]).trim().toUpperCase() === targetCode) {
          s.c.getRange(tcIdx + 1, 4).setValue(newStatus);
          return out_({ ok: true, code: targetCode, status: newStatus });
        }
      }
      return out_({ ok: false, error: 'Access Code not found.' });
    }

    if (act === 'admin_list_users') {
      var uRowsA = s.u.getDataRange().getValues();
      var usersA = [];
      for (var ua = 1; ua < uRowsA.length; ua++) {
        usersA.push({
          email: uRowsA[ua][0], role: uRowsA[ua][3], name: uRowsA[ua][4],
          matric: uRowsA[ua][5], studentClass: uRowsA[ua][6], status: uRowsA[ua][8],
          registeredAt: uRowsA[ua][9], lastActive: uRowsA[ua][10], accessCode: uRowsA[ua][11]
        });
      }
      return out_({ ok: true, users: usersA, students: usersA });
    }

    if (act === 'admin_list_records') {
      var rRowsA = s.r.getDataRange().getValues();
      var recsA = [];
      for (var ra = 1; ra < rRowsA.length; ra++) {
        recsA.push({
          timestamp: rRowsA[ra][0], matric: rRowsA[ra][1], name: rRowsA[ra][2],
          studentClass: rRowsA[ra][3], topic: rRowsA[ra][4], progress: rRowsA[ra][5], score: rRowsA[ra][6]
        });
      }
      return out_({ ok: true, records: recsA });
    }

    if (act === 'admin_list_access_codes') {
      var cRowsA = s.c.getDataRange().getValues();
      var codesA = [];
      for (var ca = 1; ca < cRowsA.length; ca++) {
        codesA.push({
          code: cRowsA[ca][0], label: cRowsA[ca][1], expires_at: cRowsA[ca][2],
          status: cRowsA[ca][3], created_at: cRowsA[ca][4]
        });
      }
      return out_({ ok: true, codes: codesA });
    }

    if (act === 'admin_reset_password') {
      var targetUser = findUser_(s.u, b.email || b.matric);
      if (!targetUser) return out_({ ok: false, error: 'User not found.' });
      var tempPw = String(b.temp_password || ('PMM' + Math.floor(100000 + Math.random() * 900000)));
      var asalt = Utilities.getUuid().slice(0, 12);
      s.u.getRange(targetUser.rowIndex, 2).setValue(hashPw_(tempPw, asalt));
      s.u.getRange(targetUser.rowIndex, 3).setValue(asalt);
      if (b.send_email && targetUser.row[0]) {
        try {
          MailApp.sendEmail({
            to: String(targetUser.row[0]),
            subject: '[' + COURSE_TITLE + '] Temporary Password Reset by Lecturer',
            body: 'Your lecturer has reset your DJJ20263 ILC password.\nTemporary Password: ' + tempPw + '\nPlease log in and change it via Forgot/Reset Password.'
          });
        } catch (mailErr) {}
      }
      return out_({ ok: true, email: targetUser.row[0], temp_password: tempPw });
    }

    // Progress / Quiz Score Submission
    var pMatric = String(b.matric || '').trim().toUpperCase();
    if (!pMatric) return out_({ ok: false, error: 'Missing matric.' });
    if (b.topic) {
      s.r.appendRow([
        nowMy, pMatric, String(b.name || ''), String(b.studentClass || ''),
        String(b.topic), Number(b.progress || 0), String(b.score || 'Completed')
      ]);
    }
    return out_({ ok: true, matric: pMatric, timestamp: nowMy });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  }
}
