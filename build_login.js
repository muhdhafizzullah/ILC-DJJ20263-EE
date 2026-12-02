const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function sha256(str) {
  return crypto.createHash('sha256').update(str, 'utf8').digest('hex');
}

// Lecturer / Admin Directory (password stored ONLY as SHA-256 hash — never plaintext)
const STAFF_DIRECTORY = {
  JMHZ: {
    name: 'Muhammad Hafizzullah bin Zakaria',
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
      background: linear-gradient(135deg, #0B2A4A 0%, #154273 55%, #1F5FA8 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }
    .login-card {
      width: 100%;
      max-width: 500px;
      background: #FFFFFF;
      border-radius: 16px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.38);
      overflow: hidden;
      border-top: 5px solid #E0A526;
    }
    .login-hero {
      background: #0B2A4A;
      color: #FFFFFF;
      padding: 1.55rem 1.75rem 1.35rem;
      text-align: center;
    }
    .login-logo {
      height: 54px;
      background: #FFFFFF;
      padding: 5px 10px;
      border-radius: 8px;
      margin-bottom: 0.8rem;
      object-fit: contain;
    }
    .login-hero h1 { font-size: 1.22rem; font-weight: 800; margin-bottom: 0.25rem; }
    .login-hero p { font-size: 0.83rem; color: #C9DEF4; }
    .login-body { padding: 1.5rem 1.75rem 1.65rem; }

    .role-selector-box {
      background: #EFF6FB;
      border: 2px solid #1F5FA8;
      border-radius: 10px;
      padding: 0.9rem 1rem;
      margin-bottom: 1.25rem;
    }
    .role-selector-box label {
      display: block;
      font-size: 0.85rem;
      font-weight: 800;
      color: #0B2A4A;
      margin-bottom: 0.45rem;
      text-transform: uppercase;
      letter-spacing: 0.4px;
    }
    .role-dropdown {
      width: 100%;
      padding: 0.72rem 0.9rem;
      border: 1.5px solid #1F5FA8;
      border-radius: 8px;
      font-size: 0.98rem;
      font-weight: 700;
      color: #0B2A4A;
      background: #FFFFFF;
      cursor: pointer;
    }
    .role-dropdown:focus { outline: none; box-shadow: 0 0 0 3px rgba(31,95,168,0.2); }

    .student-subtabs {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }
    .subtab-btn {
      flex: 1;
      padding: 0.55rem;
      border: 1.5px solid #C9D3E0;
      background: #F4F7FB;
      color: #4A5B70;
      border-radius: 8px;
      font-weight: 700;
      font-size: 0.84rem;
      cursor: pointer;
    }
    .subtab-btn.active {
      background: #0B2A4A;
      color: #FFFFFF;
      border-color: #0B2A4A;
    }

    .role-section { display: none; }
    .role-section.active { display: block; }

    .form-group { margin-bottom: 0.95rem; }
    .form-group label { display: block; font-size: 0.84rem; font-weight: 700; color: #0B2A4A; margin-bottom: 0.32rem; }
    .form-input {
      width: 100%;
      padding: 0.65rem 0.85rem;
      border: 1.5px solid #C9D3E0;
      border-radius: 8px;
      font-size: 0.94rem;
    }
    .form-input:focus { outline: none; border-color: #1F5FA8; box-shadow: 0 0 0 3px rgba(31,95,168,0.15); }
    .btn-primary-login {
      width: 100%;
      padding: 0.78rem;
      background: linear-gradient(90deg, #0B2A4A, #1F5FA8);
      color: #FFFFFF;
      border: none;
      border-radius: 8px;
      font-size: 0.96rem;
      font-weight: 700;
      cursor: pointer;
      margin-top: 0.35rem;
    }
    .btn-staff-login {
      background: linear-gradient(90deg, #B7791F, #E0A526);
      color: #0B2A4A;
    }
    .btn-primary-login:hover { opacity: 0.94; }

    .staff-note {
      background: #FFF4D6;
      border-left: 4px solid #E0A526;
      padding: 0.7rem 0.9rem;
      border-radius: 6px;
      font-size: 0.83rem;
      color: #5C3D00;
      margin-bottom: 1rem;
      line-height: 1.45;
    }
    .logged-banner {
      background: #E6F4EA;
      border: 1px solid #A8DAB5;
      color: #13532B;
      border-radius: 8px;
      padding: 0.8rem 1rem;
      margin-bottom: 1rem;
      font-size: 0.86rem;
      display: none;
    }
    .login-footer-note {
      margin-top: 1.15rem;
      padding-top: 0.9rem;
      border-top: 1px solid #E6EFF8;
      font-size: 0.82rem;
      color: #5B6675;
      text-align: center;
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

      <!-- Unified Role Dropdown (Student / Staff / Admin) -->
      <div class="role-selector-box">
        <label for="role-dropdown">Pilih Peranan Log Masuk / Select Role</label>
        <select id="role-dropdown" class="role-dropdown">
          <option value="student">👤 Pelajar (Student)</option>
          <option value="staff">🛡️ Staf / Pensyarah (Staff)</option>
          <option value="admin">👑 Admin Kursus (Admin)</option>
        </select>
      </div>

      <!-- STUDENT SECTION -->
      <div id="section-student" class="role-section active">
        <div class="student-subtabs">
          <button type="button" class="subtab-btn active" id="sub-reg">Daftar Baharu</button>
          <button type="button" class="subtab-btn" id="sub-resume">Log Masuk (Resume)</button>
        </div>

        <form id="page-register-form">
          <div class="form-group">
            <label for="p-reg-name">Nama Penuh Pelajar</label>
            <input type="text" id="p-reg-name" class="form-input" placeholder="Contoh: Muhammad Amirul bin Rosli" required>
          </div>
          <div class="form-group">
            <label for="p-reg-matric">No. Pendaftaran (Matrik)</label>
            <input type="text" id="p-reg-matric" class="form-input" placeholder="Contoh: 14DKM25F1001" style="text-transform:uppercase;" required>
          </div>
          <div class="form-group">
            <label for="p-reg-class">Kelas / Seksyen</label>
            <input type="text" id="p-reg-class" class="form-input" placeholder="Contoh: DKM2A / DKM2B" style="text-transform:uppercase;" required>
          </div>
          <div class="form-group">
            <label for="p-reg-access">Kod Akses Kelas (Diberikan Pensyarah)</label>
            <input type="text" id="p-reg-access" class="form-input" placeholder="Contoh: EET2026" style="text-transform:uppercase;" required>
          </div>
          <button type="submit" class="btn-primary-login">Daftar &amp; Masuk Kursus &rarr;</button>
          <div id="reg-error-msg" style="margin-top:0.65rem; font-size:0.84rem; font-weight:700;"></div>
        </form>

        <form id="page-login-form" style="display:none;">
          <div class="form-group">
            <label for="p-log-matric">No. Pendaftaran (Matrik)</label>
            <input type="text" id="p-log-matric" class="form-input" placeholder="Contoh: 14DKM25F1001" style="text-transform:uppercase;" required>
          </div>
          <div class="form-group">
            <label for="p-log-name">Nama Penuh (Pilihan)</label>
            <input type="text" id="p-log-name" class="form-input" placeholder="Nama anda">
          </div>
          <button type="submit" class="btn-primary-login">Log Masuk &amp; Resume &rarr;</button>
        </form>
      </div>

      <!-- STAFF / ADMIN SECTION -->
      <div id="section-staff" class="role-section">
        <div class="staff-note" id="staff-role-desc">
          <strong>🛡️ Mod Staf / Pensyarah:</strong> Log masuk menggunakan <strong>Kod Pensyarah</strong> untuk membuka kawalan penuh <strong>Smart Classroom Live Broadcast</strong> (Slaid, Laser Pointer, Conteng &amp; Zoom In/Out).
        </div>
        <form id="page-staff-form">
          <div class="form-group">
            <label for="p-staff-code" id="staff-name-label">Kod Pensyarah</label>
            <input type="text" id="p-staff-code" class="form-input" placeholder="Contoh: JMHZ" style="text-transform:uppercase;" autocomplete="username" required>
          </div>
          <div class="form-group">
            <label for="p-staff-pin">Kata Laluan (Password)</label>
            <input type="password" id="p-staff-pin" class="form-input" placeholder="Masukkan kata laluan pensyarah" autocomplete="current-password" required>
          </div>
          <button type="submit" class="btn-primary-login btn-staff-login" id="staff-submit-btn">🛡️ Log Masuk Staf &amp; Buka Kursus &rarr;</button>
          <div id="staff-login-msg" style="margin-top:0.7rem; font-size:0.85rem; font-weight:700;"></div>
        </form>
      </div>

      <div class="login-footer-note">
        🔒 Akses kursus DJJ20263 dikunci sehingga anda log masuk sebagai Pelajar, Staf, atau Admin.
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

      const subReg = document.getElementById('sub-reg');
      const subResume = document.getElementById('sub-resume');
      const formReg = document.getElementById('page-register-form');
      const formLog = document.getElementById('page-login-form');
      const banner = document.getElementById('already-logged');

      function updateRoleView() {
        const val = roleDropdown.value;
        if (val === 'student') {
          secStudent.classList.add('active');
          secStaff.classList.remove('active');
        } else {
          secStudent.classList.remove('active');
          secStaff.classList.add('active');
          if (val === 'admin') {
            staffNameLabel.textContent = 'Kod Pensyarah (Admin)';
            staffDesc.innerHTML = '<strong>👑 Mod Admin Kursus:</strong> Kawalan pentadbir penuh termasuk <strong>Smart Classroom Live Broadcast</strong> (Slaid, Laser Pointer, Conteng &amp; Zoom In/Out ke skrin pelajar).';
            staffSubmitBtn.textContent = '👑 Log Masuk Admin & Buka Kursus →';
          } else {
            staffNameLabel.textContent = 'Kod Pensyarah (Staf)';
            staffDesc.innerHTML = '<strong>🛡️ Mod Staf / Pensyarah:</strong> Log masuk menggunakan <strong>Kod Pensyarah</strong> untuk membuka kawalan penuh <strong>Smart Classroom Live Broadcast</strong>.';
            staffSubmitBtn.textContent = '🛡️ Log Masuk Staf & Buka Kursus →';
          }
        }
      }

      roleDropdown.addEventListener('change', updateRoleView);
      if (window.location.hash === '#staff') { roleDropdown.value = 'staff'; updateRoleView(); }
      if (window.location.hash === '#admin') { roleDropdown.value = 'admin'; updateRoleView(); }

      subReg.addEventListener('click', () => {
        subReg.classList.add('active'); subResume.classList.remove('active');
        formReg.style.display = 'block'; formLog.style.display = 'none';
      });
      subResume.addEventListener('click', () => {
        subResume.classList.add('active'); subReg.classList.remove('active');
        formLog.style.display = 'block'; formReg.style.display = 'none';
      });

      const existing = EETTracker.getProfile();
      if (existing && (existing.role === 'admin' || existing.role === 'staff')) {
        banner.style.display = 'block';
        banner.innerHTML = \`🛡️ Log masuk aktif sebagai <strong>\${existing.role.toUpperCase()}: \${existing.name}</strong>. <a href="index.html" style="font-weight:700; color:#0B2A4A;">Course Hub</a> &bull; <a href="interactive_slides.html" style="font-weight:700; color:#0B2A4A;">Live Slides &rarr;</a>\`;
      } else if (existing && existing.matric) {
        banner.style.display = 'block';
        banner.innerHTML = \`✓ Log masuk aktif sebagai <strong>\${existing.name} (\${existing.matric})</strong>. <a href="index.html" style="font-weight:700; color:#0B2A4A;">Masuk Course Hub &rarr;</a>\`;
      }

      const params = new URLSearchParams(window.location.search);
      const nextParam = params.get('next');
      function getSafeNext(fallback) {
        if (!nextParam) return fallback;
        if (/^[a-zA-Z0-9_.-]+\\.html(\\?[^\\s]*)?(#[^\\s]*)?$/.test(nextParam) && !nextParam.startsWith('login.html')) {
          return nextParam;
        }
        return fallback;
      }

      const FALLBACK_CODES = ['EET2026', 'DJJ20263'];

      formReg.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('p-reg-name').value.trim();
        const matric = document.getElementById('p-reg-matric').value.trim().toUpperCase();
        const studentClass = document.getElementById('p-reg-class').value.trim().toUpperCase();
        const accessCode = document.getElementById('p-reg-access').value.trim().toUpperCase();
        const errBox = document.getElementById('reg-error-msg');
        if (!name || !matric || !accessCode) return;

        const scriptUrl = EETTracker.getScriptUrl();
        if (scriptUrl) {
          errBox.style.color = '#1F5FA8';
          errBox.textContent = '⏳ Mengesahkan Kod Akses dengan sistem pensyarah...';
          try {
            const check = await fetch(\`\${scriptUrl}?action=verify_code&code=\${encodeURIComponent(accessCode)}\`).then(r => r.json());
            if (!check || !check.ok) {
              errBox.style.color = '#991B1B';
              errBox.textContent = '✗ ' + ((check && check.error) || 'Kod Akses tidak sah atau telah tamat tempoh.');
              return;
            }
          } catch (err) {
            errBox.style.color = '#991B1B';
            errBox.textContent = '✗ Gagal menyambung ke pelayan Kod Akses. Sila semak sambungan internet.';
            return;
          }
        } else if (!FALLBACK_CODES.includes(accessCode)) {
          errBox.style.color = '#991B1B';
          errBox.textContent = '✗ Kod Akses Kelas tidak sah. Sila dapatkan pautan & kod akses daripada pensyarah DJJ20263 anda.';
          return;
        }

        errBox.style.color = '#166534';
        errBox.textContent = '✓ Kod Akses disahkan! Menyimpan profil pelajar...';
        const profile = { role: 'student', name, matric, studentClass };
        EETTracker.setProfile(profile);
        try { await EETTracker.registerStudentToCloud(profile, accessCode); } catch (err) {}
        setTimeout(() => { window.location.replace(getSafeNext('index.html')); }, 350);
      });

      formLog.addEventListener('submit', async (e) => {
        e.preventDefault();
        const matric = document.getElementById('p-log-matric').value.trim().toUpperCase();
        const nameFallback = document.getElementById('p-log-name').value.trim() || 'Pelajar';
        if (!matric) return;

        const scriptUrl = EETTracker.getScriptUrl();
        if (scriptUrl) {
          try {
            const res = await fetch(\`\${scriptUrl}?matric=\${encodeURIComponent(matric)}\`).then(r => r.json());
            if (res && res.found && res.student) {
              EETTracker.setProfile({ role: 'student', name: res.student.name, matric: res.student.matric, studentClass: res.student.studentClass });
              window.location.replace(getSafeNext('index.html'));
              return;
            }
          } catch (err) {}
        }
        EETTracker.setProfile({ role: 'student', name: nameFallback, matric, studentClass: 'PMM' });
        window.location.replace(getSafeNext('index.html'));
      });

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

        const staff = STAFF_DIRECTORY[code];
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
        EETTracker.setProfile({ role, name: staff.name, matric: code, studentClass: 'JKM PMM' });
        msg.style.color = '#166534';
        msg.textContent = \`✓ Selamat datang, \${staff.name} (\${roleLabel})! Membuka kursus...\`;
        setTimeout(() => { window.location.replace(getSafeNext('index.html')); }, 500);
      });
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'login.html'), loginHtml, 'utf8');
console.log('Generated login.html (with Role Dropdown: Student / Staff / Admin) successfully.');
