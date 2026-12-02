const fs = require('fs');
const path = require('path');

// Lecturer / Admin Directory (password stored ONLY as SHA-256 hash — never plaintext)
const STAFF_DIRECTORY = {
  JMHZ: {
    name: 'Muhammad Hafizzullah bin Zakaria',
    email: 'muhdhafizzullah@pmm.edu.my',
    allowedRoles: ['admin', 'staff'],
    passHash: 'b2588f381a06d9c79597e85c1a69db54aa839b3762c931461a6ec638462bd277'
  }
};

const loginHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Login Portal | DJJ20263 – Electrical &amp; Electronic Technology</title>
  <link rel="stylesheet" href="assets/css/style.css">
  <link rel="stylesheet" href="assets/css/components.css">
  <style>
    body {
      min-height: 100vh;
      background: linear-gradient(135deg, #14304E 0%, #1E69AA 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 1.25rem;
    }
    .login-card {
      width: 100%;
      max-width: 520px;
      background: #FFFFFF;
      border-radius: 16px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.38);
      overflow: hidden;
      border-top: 5px solid #E1AB37;
    }
    .login-hero {
      background: #14304E;
      color: #FFFFFF;
      padding: 1.45rem 1.65rem 1.25rem;
      text-align: center;
    }
    .login-logo {
      height: 52px;
      background: #FFFFFF;
      padding: 5px 10px;
      border-radius: 8px;
      margin-bottom: 0.75rem;
      object-fit: contain;
    }
    .login-hero h1 { font-size: 1.2rem; font-weight: 800; margin-bottom: 0.2rem; }
    .login-hero p { font-size: 0.83rem; color: #C9DEF4; }
    .login-body { padding: 1.4rem 1.65rem 1.55rem; }

    .role-selector-box {
      background: #EFF6FB;
      border: 2px solid #1E69AA;
      border-radius: 10px;
      padding: 0.85rem 1rem;
      margin-bottom: 1.15rem;
    }
    .role-selector-box label {
      display: block; font-size: 0.82rem; font-weight: 800; color: #14304E;
      margin-bottom: 0.4rem; text-transform: uppercase; letter-spacing: 0.4px;
    }
    .role-dropdown {
      width: 100%; padding: 0.68rem 0.85rem; border: 1.5px solid #1E69AA;
      border-radius: 8px; font-size: 0.96rem; font-weight: 700; color: #14304E;
      background: #FFFFFF; cursor: pointer;
    }
    .student-subtabs { display: flex; gap: 0.45rem; margin-bottom: 1rem; }
    .subtab-btn {
      flex: 1; padding: 0.55rem 0.4rem; border: 1.5px solid #C9D3E0;
      background: #F4F7FB; color: #4A5B70; border-radius: 8px;
      font-weight: 700; font-size: 0.82rem; cursor: pointer;
    }
    .subtab-btn.active { background: #14304E; color: #FFFFFF; border-color: #14304E; }
    .role-section { display: none; }
    .role-section.active { display: block; }
    .form-group { margin-bottom: 0.85rem; }
    .form-group label { display: block; font-size: 0.83rem; font-weight: 700; color: #14304E; margin-bottom: 0.28rem; }
    .form-input {
      width: 100%; padding: 0.62rem 0.82rem; border: 1.5px solid #C9D3E0;
      border-radius: 8px; font-size: 0.93rem;
    }
    .form-input:focus { outline: none; border-color: #1E69AA; box-shadow: 0 0 0 3px rgba(30,105,170,0.16); }
    .btn-primary-login {
      width: 100%; padding: 0.74rem; background: linear-gradient(90deg, #14304E, #1E69AA);
      color: #FFFFFF; border: none; border-radius: 8px; font-size: 0.94rem;
      font-weight: 700; cursor: pointer; margin-top: 0.3rem;
    }
    .btn-gold { background: linear-gradient(90deg, #B7791F, #E1AB37); color: #14304E; }
    .btn-green { background: #16A34A; color: #FFFFFF; }
    .btn-primary-login:hover { opacity: 0.94; }
    .staff-note {
      background: #FFF8E6; border-left: 4px solid #E1AB37; padding: 0.65rem 0.85rem;
      border-radius: 6px; font-size: 0.82rem; color: #5C3D00; margin-bottom: 0.95rem; line-height: 1.45;
    }
    .status-msg { margin-top: 0.65rem; font-size: 0.84rem; font-weight: 700; line-height: 1.4; }
    .logged-banner {
      background: #E6F4EA; border: 1px solid #A8DAB5; color: #13532B;
      border-radius: 8px; padding: 0.75rem 0.95rem; margin-bottom: 0.95rem;
      font-size: 0.85rem; display: none;
    }
    .login-footer-note {
      margin-top: 1.1rem; padding-top: 0.85rem; border-top: 1px solid #E6EFF8;
      font-size: 0.8rem; color: #5B6675; text-align: center;
    }
  </style>
</head>
<body>
  <div class="login-card">
    <div class="login-hero">
      <img src="assets/img/pmm-logo.png" alt="Politeknik Merlimau Melaka" class="login-logo">
      <h1>DJJ20263 – Electrical &amp; Electronic Technology</h1>
      <p>Interactive Learning Course • Jabatan Kejuruteraan Mekanikal (PMM)</p>
    </div>

    <div class="login-body">
      <div id="already-logged" class="logged-banner"></div>

      <!-- Unified Role Dropdown -->
      <div class="role-selector-box">
        <label for="role-dropdown">Pilih Peranan Log Masuk / Select Role</label>
        <select id="role-dropdown" class="role-dropdown">
          <option value="student">👤 Pelajar (Student)</option>
          <option value="staff">🛡️ Staf / Pensyarah (Staff)</option>
          <option value="admin">👑 Admin Kursus (Admin)</option>
        </select>
      </div>

      <!-- STUDENT SECTION (3-Layer Email TAC Registration + Login + Reset Password) -->
      <div id="section-student" class="role-section active">
        <div class="student-subtabs">
          <button type="button" class="subtab-btn active" id="sub-login">Log Masuk</button>
          <button type="button" class="subtab-btn" id="sub-reg">Daftar Baharu (TAC)</button>
          <button type="button" class="subtab-btn" id="sub-reset">🔑 Reset Password</button>
        </div>

        <!-- 1. Student Login -->
        <form id="page-login-form">
          <div class="form-group">
            <label for="p-log-id">Emel atau No. Pendaftaran (Matrik)</label>
            <input type="text" id="p-log-id" class="form-input" placeholder="Contoh: student@pmm.edu.my atau 14DKM25F1001" required>
          </div>
          <div class="form-group">
            <label for="p-log-pw">Kata Laluan (Password)</label>
            <input type="password" id="p-log-pw" class="form-input" placeholder="Masukkan kata laluan anda" required>
          </div>
          <button type="submit" class="btn-primary-login">Log Masuk &amp; Masuk Kursus &rarr;</button>
          <div id="login-status-msg" class="status-msg"></div>
        </form>

        <!-- 2. Student 3-Layer Registration (Matric + Access Code + 6-Digit Email TAC) -->
        <form id="page-register-form" style="display:none;">
          <div class="staff-note">
            <strong>🔐 Pengesahan 3-Lapisan:</strong> (1) No. Matrik &bull; (2) <strong>Kod Akses Pensyarah</strong> (disemak sebelum hantar TAC) &bull; (3) <strong>Kod TAC 6-Digit</strong> ke e-mel anda (sah 10 minit).
          </div>
          <div class="form-group">
            <label for="p-reg-name">Nama Penuh Pelajar</label>
            <input type="text" id="p-reg-name" class="form-input" placeholder="Contoh: Muhammad Amirul bin Rosli" required>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.65rem;">
            <div class="form-group">
              <label for="p-reg-matric">No. Pendaftaran (Matrik)</label>
              <input type="text" id="p-reg-matric" class="form-input" placeholder="14DKM25F1001" style="text-transform:uppercase;" required>
            </div>
            <div class="form-group">
              <label for="p-reg-class">Kelas / Seksyen</label>
              <input type="text" id="p-reg-class" class="form-input" placeholder="DKM2A" style="text-transform:uppercase;" required>
            </div>
          </div>
          <div class="form-group">
            <label for="p-reg-email">Alamat E-mel Aktif (Untuk Terima TAC 6-Digit)</label>
            <input type="email" id="p-reg-email" class="form-input" placeholder="nama@gmail.com atau @pmm.edu.my" required>
          </div>
          <div class="form-group">
            <label for="p-reg-access">🔑 Kod Akses Pensyarah (Lecturer Access Code)</label>
            <input type="text" id="p-reg-access" class="form-input" placeholder="Masukkan kod daripada pensyarah" style="text-transform:uppercase; font-weight:700;" required>
          </div>

          <button type="button" id="btn-request-tac" class="btn-primary-login btn-gold">📧 Hantar Kod TAC 6-Digit ke E-mel</button>

          <div id="tac-step-2" style="display:none; margin-top:0.9rem; padding-top:0.9rem; border-top:1px dashed #C9D3E0;">
            <div class="form-group">
              <label for="p-reg-tac">Masukkan Kod TAC 6-Digit (Dari E-mel Anda)</label>
              <input type="text" id="p-reg-tac" class="form-input" placeholder="6 digit (contoh: 482910)" maxlength="6">
            </div>
            <div class="form-group">
              <label for="p-reg-pw">Cipta Kata Laluan (Min. 6 aksara)</label>
              <input type="password" id="p-reg-pw" class="form-input" placeholder="Minimum 6 aksara" minlength="6">
            </div>
            <button type="submit" class="btn-primary-login btn-green">✅ Sahkan TAC &amp; Lengkapkan Pendaftaran</button>
          </div>
          <div id="reg-error-msg" class="status-msg"></div>
        </form>

        <!-- 3. Self-Service Forgot / Reset Password (6-Digit Email TAC) -->
        <form id="page-reset-form" style="display:none;">
          <div class="staff-note">
            <strong>🔑 Reset Kata Laluan Sendiri:</strong> Masukkan e-mel berdaftar anda untuk menerima Kod TAC 6-digit dan tetapkan kata laluan baharu.
          </div>
          <div class="form-group">
            <label for="p-res-email">E-mel Berdaftar</label>
            <input type="email" id="p-res-email" class="form-input" placeholder="E-mel yang digunakan semasa daftar" required>
          </div>
          <button type="button" id="btn-send-reset-tac" class="btn-primary-login btn-gold">📧 Hantar TAC Reset ke E-mel</button>

          <div id="reset-step-2" style="display:none; margin-top:0.9rem; padding-top:0.9rem; border-top:1px dashed #C9D3E0;">
            <div class="form-group">
              <label for="p-res-tac">Kod TAC Reset (6-Digit)</label>
              <input type="text" id="p-res-tac" class="form-input" placeholder="6 digit" maxlength="6">
            </div>
            <div class="form-group">
              <label for="p-res-newpw">Kata Laluan Baharu (Min. 6 aksara)</label>
              <input type="password" id="p-res-newpw" class="form-input" placeholder="Minimum 6 aksara" minlength="6">
            </div>
            <button type="submit" class="btn-primary-login btn-green">✅ Tukar Kata Laluan</button>
          </div>
          <div id="reset-status-msg" class="status-msg"></div>
        </form>
      </div>

      <!-- STAFF / ADMIN SECTION (Lecturer Code JMHZ or Email) -->
      <div id="section-staff" class="role-section">
        <div class="staff-note" id="staff-role-desc">
          <strong>🛡️ Mod Staf / Pensyarah:</strong> Log masuk menggunakan <strong>Kod Pensyarah (JMHZ)</strong> atau e-mel PMM untuk akses Dashboard Admin &amp; Kawalan Live Slides.
        </div>
        <form id="page-staff-form">
          <div class="form-group">
            <label for="p-staff-code" id="staff-name-label">Kod Pensyarah (Contoh: JMHZ)</label>
            <input type="text" id="p-staff-code" class="form-input" placeholder="JMHZ" style="text-transform:uppercase;" autocomplete="username" required>
          </div>
          <div class="form-group">
            <label for="p-staff-pin">Kata Laluan (Password)</label>
            <input type="password" id="p-staff-pin" class="form-input" placeholder="Masukkan kata laluan pensyarah" autocomplete="current-password" required>
          </div>
          <button type="submit" class="btn-primary-login btn-gold" id="staff-submit-btn">🛡️ Log Masuk Staf &amp; Buka Kursus &rarr;</button>
          <div id="staff-login-msg" class="status-msg"></div>
        </form>
      </div>

      <div class="login-footer-note">
        🔒 100% kandungan kursus DJJ20263 dikunci sehingga disahkan melalui log masuk.
      </div>
    </div>
  </div>

  <script src="assets/js/tracker.js"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const roleDropdown = document.getElementById('role-dropdown');
      const secStudent = document.getElementById('section-student');
      const secStaff = document.getElementById('section-staff');
      const staffDesc = document.getElementById('staff-role-desc');
      const staffNameLabel = document.getElementById('staff-name-label');
      const staffSubmitBtn = document.getElementById('staff-submit-btn');

      const subBtns = {
        login: document.getElementById('sub-login'),
        reg: document.getElementById('sub-reg'),
        reset: document.getElementById('sub-reset')
      };
      const forms = {
        login: document.getElementById('page-login-form'),
        reg: document.getElementById('page-register-form'),
        reset: document.getElementById('page-reset-form')
      };

      function showSub(k) {
        Object.keys(subBtns).forEach(x => {
          subBtns[x].classList.toggle('active', x === k);
          forms[x].style.display = x === k ? 'block' : 'none';
        });
      }
      subBtns.login.addEventListener('click', () => showSub('login'));
      subBtns.reg.addEventListener('click', () => showSub('reg'));
      subBtns.reset.addEventListener('click', () => showSub('reset'));

      function updateRoleView() {
        const val = roleDropdown.value;
        if (val === 'student') {
          secStudent.classList.add('active'); secStaff.classList.remove('active');
        } else {
          secStudent.classList.remove('active'); secStaff.classList.add('active');
          if (val === 'admin') {
            staffNameLabel.textContent = 'Kod Pensyarah (Admin)';
            staffDesc.innerHTML = '<strong>👑 Mod Admin Kursus:</strong> Akses penuh Dashboard Admin (Kod Akses, Reset Kata Laluan Pelajar) &amp; <strong>Live Classroom Slides (MQTT)</strong>.';
            staffSubmitBtn.textContent = '👑 Log Masuk Admin & Buka Kursus →';
          } else {
            staffNameLabel.textContent = 'Kod Pensyarah (Staf)';
            staffDesc.innerHTML = '<strong>🛡️ Mod Staf / Pensyarah:</strong> Log masuk menggunakan <strong>Kod Pensyarah (JMHZ)</strong> untuk kawalan <strong>Live Classroom Slides</strong>.';
            staffSubmitBtn.textContent = '🛡️ Log Masuk Staf & Buka Kursus →';
          }
        }
      }
      roleDropdown.addEventListener('change', updateRoleView);
      if (window.location.hash === '#staff') { roleDropdown.value = 'staff'; updateRoleView(); }
      if (window.location.hash === '#admin') { roleDropdown.value = 'admin'; updateRoleView(); }

      const banner = document.getElementById('already-logged');
      const existing = EETTracker.getProfile();
      if (existing && (existing.role === 'admin' || existing.role === 'staff')) {
        banner.style.display = 'block';
        banner.innerHTML = \`🛡️ Log masuk aktif: <strong>\${existing.name} (\${existing.matric})</strong>. <a href="index.html" style="font-weight:700; color:#14304E;">Course Hub</a> &bull; <a href="lecturer_dashboard.html" style="font-weight:700; color:#14304E;">Dashboard Staf</a> &bull; <a href="interactive_slides.html" style="font-weight:700; color:#14304E;">Live Slides &rarr;</a>\`;
      } else if (existing && existing.matric) {
        banner.style.display = 'block';
        banner.innerHTML = \`✓ Log masuk aktif: <strong>\${existing.name} (\${existing.matric})</strong>. <a href="index.html" style="font-weight:700; color:#14304E;">Masuk Course Hub &rarr;</a>\`;
      }

      const nextParam = new URLSearchParams(window.location.search).get('next');
      function getSafeNext(fallback) {
        if (nextParam && /^[a-zA-Z0-9_.-]+\\.html(\\?[^\\s]*)?(#[^\\s]*)?$/.test(nextParam) && !nextParam.startsWith('login.html')) {
          return nextParam;
        }
        return fallback;
      }

      async function postApi(payload) {
        const url = EETTracker.getScriptUrl();
        if (!url) throw new Error('Google Apps Script URL belum ditetapkan.');
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          body: JSON.stringify(payload)
        });
        return res.json();
      }

      // === 1. STUDENT LOGIN ===
      forms.login.addEventListener('submit', async (e) => {
        e.preventDefault();
        const identifier = document.getElementById('p-log-id').value.trim();
        const password = document.getElementById('p-log-pw').value;
        const msg = document.getElementById('login-status-msg');
        msg.style.color = '#1E69AA'; msg.textContent = '⏳ Menyemak akaun anda...';
        try {
          const data = await postApi({ action: 'login', identifier, password });
          if (!data || !data.ok) {
            msg.style.color = '#991B1B';
            msg.textContent = '✗ ' + ((data && data.error) || 'Log masuk gagal.');
            return;
          }
          const u = data.user;
          EETTracker.setProfile({ role: u.role.includes('admin') ? 'admin' : 'student', name: u.name, matric: u.matric, studentClass: u.studentClass, email: u.email });
          msg.style.color = '#166534'; msg.textContent = \`✓ Selamat datang, \${u.name}!\`;
          setTimeout(() => window.location.replace(getSafeNext('index.html')), 400);
        } catch (err) {
          msg.style.color = '#991B1B'; msg.textContent = '✗ Ralat sambungan: ' + err.message;
        }
      });

      // === 2. STUDENT 3-LAYER REGISTRATION (STEP 1: REQUEST TAC) ===
      document.getElementById('btn-request-tac').addEventListener('click', async () => {
        const email = document.getElementById('p-reg-email').value.trim();
        const matric = document.getElementById('p-reg-matric').value.trim().toUpperCase();
        const access_code = document.getElementById('p-reg-access').value.trim().toUpperCase();
        const msg = document.getElementById('reg-error-msg');
        if (!email || !matric || !access_code) {
          msg.style.color = '#991B1B'; msg.textContent = '✗ Sila lengkapkan No. Matrik, E-mel, dan Kod Akses Pensyarah dahulu.';
          return;
        }
        msg.style.color = '#1E69AA'; msg.textContent = '⏳ Mengesahkan Kod Akses & menghantar TAC 6-digit ke e-mel...';
        try {
          const data = await postApi({ action: 'request_tac', email, matric, access_code });
          if (!data || !data.ok) {
            msg.style.color = '#991B1B'; msg.textContent = '✗ ' + ((data && data.error) || 'Gagal menghantar TAC.');
            return;
          }
          msg.style.color = '#166534'; msg.textContent = '✓ ' + data.message;
          document.getElementById('tac-step-2').style.display = 'block';
        } catch (err) {
          msg.style.color = '#991B1B'; msg.textContent = '✗ Ralat sambungan: ' + err.message;
        }
      });

      // === 2B. VERIFY TAC & COMPLETE REGISTRATION ===
      forms.reg.addEventListener('submit', async (e) => {
        e.preventDefault();
        const payload = {
          action: 'verify_register',
          name: document.getElementById('p-reg-name').value.trim(),
          matric: document.getElementById('p-reg-matric').value.trim().toUpperCase(),
          student_class: document.getElementById('p-reg-class').value.trim().toUpperCase(),
          email: document.getElementById('p-reg-email').value.trim(),
          access_code: document.getElementById('p-reg-access').value.trim().toUpperCase(),
          tac: document.getElementById('p-reg-tac').value.trim(),
          password: document.getElementById('p-reg-pw').value
        };
        const msg = document.getElementById('reg-error-msg');
        msg.style.color = '#1E69AA'; msg.textContent = '⏳ Mengesahkan TAC & mencipta akaun...';
        try {
          const data = await postApi(payload);
          if (!data || !data.ok) {
            msg.style.color = '#991B1B'; msg.textContent = '✗ ' + ((data && data.error) || 'Pendaftaran gagal.');
            return;
          }
          const u = data.user;
          EETTracker.setProfile({ role: 'student', name: u.name, matric: u.matric, studentClass: u.studentClass, email: u.email });
          msg.style.color = '#166534'; msg.textContent = '✓ Pendaftaran berjaya! Membuka kursus...';
          setTimeout(() => window.location.replace(getSafeNext('index.html')), 450);
        } catch (err) {
          msg.style.color = '#991B1B'; msg.textContent = '✗ Ralat sambungan: ' + err.message;
        }
      });

      // === 3. SELF-SERVICE RESET PASSWORD ===
      document.getElementById('btn-send-reset-tac').addEventListener('click', async () => {
        const email = document.getElementById('p-res-email').value.trim();
        const msg = document.getElementById('reset-status-msg');
        if (!email) { msg.style.color = '#991B1B'; msg.textContent = '✗ Sila masukkan e-mel berdaftar.'; return; }
        msg.style.color = '#1E69AA'; msg.textContent = '⏳ Menghantar TAC Reset 6-digit...';
        try {
          const data = await postApi({ action: 'request_reset_tac', email });
          if (!data || !data.ok) { msg.style.color = '#991B1B'; msg.textContent = '✗ ' + ((data && data.error) || 'Gagal.'); return; }
          msg.style.color = '#166534'; msg.textContent = '✓ ' + data.message;
          document.getElementById('reset-step-2').style.display = 'block';
        } catch (err) {
          msg.style.color = '#991B1B'; msg.textContent = '✗ Ralat sambungan: ' + err.message;
        }
      });

      forms.reset.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('p-res-email').value.trim();
        const tac = document.getElementById('p-res-tac').value.trim();
        const new_password = document.getElementById('p-res-newpw').value;
        const msg = document.getElementById('reset-status-msg');
        msg.style.color = '#1E69AA'; msg.textContent = '⏳ Mengemas kini kata laluan...';
        try {
          const data = await postApi({ action: 'verify_reset_password', email, tac, new_password });
          if (!data || !data.ok) { msg.style.color = '#991B1B'; msg.textContent = '✗ ' + ((data && data.error) || 'Gagal.'); return; }
          msg.style.color = '#166534'; msg.textContent = '✓ ' + data.message;
          setTimeout(() => showSub('login'), 1200);
        } catch (err) {
          msg.style.color = '#991B1B'; msg.textContent = '✗ Ralat sambungan: ' + err.message;
        }
      });

      // === 4. STAFF / ADMIN LOGIN (JMHZ or Email + SHA-256) ===
      const STAFF_DIRECTORY = ${JSON.stringify(STAFF_DIRECTORY)};
      async function sha256Hex(str) {
        const buf = new TextEncoder().encode(str);
        const hashBuf = await crypto.subtle.digest('SHA-256', buf);
        return Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, '0')).join('');
      }

      document.getElementById('page-staff-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const code = document.getElementById('p-staff-code').value.trim().toUpperCase();
        const role = roleDropdown.value === 'admin' ? 'admin' : 'staff';
        const pass = document.getElementById('p-staff-pin').value;
        const msg = document.getElementById('staff-login-msg');

        const staff = STAFF_DIRECTORY[code] || (code === 'MUHDHAFIZZULLAH@PMM.EDU.MY' ? STAFF_DIRECTORY.JMHZ : null);
        if (!staff || !staff.allowedRoles.includes(role)) {
          msg.style.color = '#991B1B';
          msg.textContent = '✗ Kod Pensyarah tidak dijumpai atau tiada akses untuk peranan ini.';
          return;
        }
        const enteredHash = await sha256Hex(pass);
        if (enteredHash !== staff.passHash) {
          msg.style.color = '#991B1B';
          msg.textContent = '✗ Kata laluan tidak tepat. Sila cuba lagi.';
          return;
        }
        const roleLabel = role === 'admin' ? 'Admin' : 'Staf';
        EETTracker.setProfile({ role, name: staff.name, matric: 'JMHZ', studentClass: 'JKM PMM', email: staff.email });
        msg.style.color = '#166534';
        msg.textContent = \`✓ Selamat datang, \${staff.name} (\${roleLabel})! Membuka kursus...\`;
        setTimeout(() => window.location.replace(getSafeNext('index.html')), 450);
      });
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'login.html'), loginHtml, 'utf8');
console.log('Generated login.html (3-Layer Email TAC + Password Reset + JMHZ Staff/Admin) successfully.');
