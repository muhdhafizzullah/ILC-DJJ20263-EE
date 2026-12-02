const fs = require('fs');
const path = require('path');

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
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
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
    .login-tabs {
      display: flex;
      background: #F4F7FB;
      border-bottom: 1px solid #D0E1F0;
    }
    .login-tab {
      flex: 1;
      padding: 0.8rem 0.5rem;
      border: none;
      background: transparent;
      font-weight: 700;
      font-size: 0.85rem;
      color: #5B6675;
      cursor: pointer;
      border-bottom: 3px solid transparent;
    }
    .login-tab.active {
      color: #0B2A4A;
      background: #FFFFFF;
      border-bottom-color: #E0A526;
    }
    .login-body { padding: 1.45rem 1.75rem 1.65rem; }
    .login-panel { display: none; }
    .login-panel.active { display: block; }
    .form-group { margin-bottom: 0.95rem; }
    .form-group label { display: block; font-size: 0.84rem; font-weight: 700; color: #0B2A4A; margin-bottom: 0.32rem; }
    .form-input {
      width: 100%;
      padding: 0.62rem 0.85rem;
      border: 1.5px solid #C9D3E0;
      border-radius: 8px;
      font-size: 0.94rem;
    }
    .form-input:focus { outline: none; border-color: #1F5FA8; box-shadow: 0 0 0 3px rgba(31,95,168,0.15); }
    .btn-primary-login {
      width: 100%;
      padding: 0.76rem;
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
    .login-footer-links {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 1.15rem;
      padding-top: 0.95rem;
      border-top: 1px solid #E6EFF8;
      font-size: 0.83rem;
    }
    .login-footer-links a { color: #1F5FA8; font-weight: 600; text-decoration: none; }
    .login-footer-links a:hover { text-decoration: underline; }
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
    .staff-note {
      background: #FFF4D6;
      border-left: 3px solid #E0A526;
      padding: 0.65rem 0.85rem;
      border-radius: 6px;
      font-size: 0.82rem;
      color: #5C3D00;
      margin-bottom: 1rem;
    }
  </style>
</head>
<body>
  <div class="login-card">
    <div class="login-hero">
      <img src="assets/img/pmm-logo.png" alt="Politeknik Merlimau Melaka" class="login-logo">
      <h1>DJJ20263 – Electrical &amp; Electronic Technology</h1>
      <p>Portal Log Masuk Pelajar &amp; Staf/Admin • JKM Politeknik Merlimau Melaka</p>
    </div>

    <div class="login-tabs">
      <button type="button" class="login-tab active" id="tab-reg">Daftar Pelajar</button>
      <button type="button" class="login-tab" id="tab-log">Resume Pelajar</button>
      <button type="button" class="login-tab" id="tab-staff">🛡️ Staf / Admin</button>
    </div>

    <div class="login-body">
      <div id="already-logged" class="logged-banner"></div>

      <!-- Register Student Panel -->
      <div id="panel-reg" class="login-panel active">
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
          <button type="submit" class="btn-primary-login">Simpan Profil &amp; Masuk Kursus &rarr;</button>
        </form>
      </div>

      <!-- Resume Student Panel -->
      <div id="panel-log" class="login-panel">
        <p style="font-size:0.85rem; color:#5B6675; margin-bottom:1rem;">
          Masukkan No. Pendaftaran anda untuk menyambung (resume) kemajuan pembelajaran dan rekod kuiz DJJ20263.
        </p>
        <form id="page-login-form">
          <div class="form-group">
            <label for="p-log-matric">No. Pendaftaran (Matrik)</label>
            <input type="text" id="p-log-matric" class="form-input" placeholder="Contoh: 14DKM25F1001" style="text-transform:uppercase;" required>
          </div>
          <div class="form-group">
            <label for="p-log-name">Nama Penuh (Pilihan)</label>
            <input type="text" id="p-log-name" class="form-input" placeholder="Nama anda">
          </div>
          <button type="submit" class="btn-primary-login">Log Masuk &amp; Teruskan &rarr;</button>
          <div id="page-login-msg" style="margin-top:0.7rem; font-size:0.84rem; font-weight:600;"></div>
        </form>
      </div>

      <!-- Staff / Admin Panel -->
      <div id="panel-staff" class="login-panel">
        <div class="staff-note">
          <strong>🛡️ Akses Pensyarah / Admin:</strong> Mengaktifkan kawalan penuh <strong>Smart Classroom Live Broadcast</strong> (Laser Pointer, Pen Conteng, Tukar Slaid &amp; Zoom In/Out serentak ke peranti pelajar).
        </div>
        <form id="page-staff-form">
          <div class="form-group">
            <label for="p-staff-name">Nama Pensyarah / Staf</label>
            <input type="text" id="p-staff-name" class="form-input" placeholder="Contoh: En. Muhd Hafizzullah / Pn. Nor Hamidah" required>
          </div>
          <div class="form-group">
            <label for="p-staff-role">Peranan (Role)</label>
            <select id="p-staff-role" class="form-input">
              <option value="admin">Admin Kursus (Kawalan Penuh)</option>
              <option value="staff">Staf / Pensyarah (Hos Live Classroom)</option>
            </select>
          </div>
          <div class="form-group">
            <label for="p-staff-pin">Kod Akses Staf / Admin</label>
            <input type="password" id="p-staff-pin" class="form-input" placeholder="Masukkan Kod Akses JKM" required>
          </div>
          <button type="submit" class="btn-primary-login btn-staff-login">🛡️ Log Masuk Staf / Admin &amp; Buka Live Slides &rarr;</button>
          <div id="staff-login-msg" style="margin-top:0.7rem; font-size:0.84rem; font-weight:700;"></div>
        </form>
      </div>

      <div class="login-footer-links" style="justify-content:center; color:#5B6675;">
        <span>🔒 Sila log masuk (Pelajar atau Staf/Admin) untuk mengakses kandungan kursus DJJ20263.</span>
      </div>
    </div>
  </div>

  <script src="assets/js/tracker.js"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const tabs = { reg: document.getElementById('tab-reg'), log: document.getElementById('tab-log'), staff: document.getElementById('tab-staff') };
      const panels = { reg: document.getElementById('panel-reg'), log: document.getElementById('panel-log'), staff: document.getElementById('panel-staff') };
      const banner = document.getElementById('already-logged');

      function activate(key) {
        Object.keys(tabs).forEach(k => {
          tabs[k].classList.toggle('active', k === key);
          panels[k].classList.toggle('active', k === key);
        });
      }

      if (window.location.hash === '#staff') activate('staff');

      tabs.reg.addEventListener('click', () => activate('reg'));
      tabs.log.addEventListener('click', () => activate('log'));
      tabs.staff.addEventListener('click', () => activate('staff'));

      const existing = EETTracker.getProfile();
      if (existing && (existing.role === 'admin' || existing.role === 'staff')) {
        banner.style.display = 'block';
        banner.innerHTML = \`🛡️ Log masuk aktif sebagai <strong>\${existing.role.toUpperCase()}: \${existing.name}</strong>. <a href="interactive_slides.html" style="font-weight:700; color:#0B2A4A;">Buka Live Classroom Slides &rarr;</a>\`;
      } else if (existing && existing.matric) {
        banner.style.display = 'block';
        banner.innerHTML = \`✓ Log masuk aktif sebagai <strong>\${existing.name} (\${existing.matric})</strong> — \${existing.studentClass}. <a href="index.html" style="font-weight:700; color:#0B2A4A;">Masuk Course Hub &rarr;</a>\`;
      }

      const params = new URLSearchParams(window.location.search);
      const nextParam = params.get('next');
      function getSafeNext(fallback) {
        if (!nextParam) return fallback;
        // Allow only local relative html pages (prevent open redirect)
        if (/^[a-zA-Z0-9_.-]+\\.html(\\?[^\\s]*)?(#[^\\s]*)?$/.test(nextParam) && !nextParam.startsWith('login.html')) {
          return nextParam;
        }
        return fallback;
      }

      document.getElementById('page-register-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('p-reg-name').value.trim();
        const matric = document.getElementById('p-reg-matric').value.trim().toUpperCase();
        const studentClass = document.getElementById('p-reg-class').value.trim().toUpperCase();
        if (!name || !matric) return;
        EETTracker.setProfile({ role: 'student', name, matric, studentClass });
        window.location.replace(getSafeNext('index.html'));
      });

      document.getElementById('page-login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const matric = document.getElementById('p-log-matric').value.trim().toUpperCase();
        const name = document.getElementById('p-log-name').value.trim() || 'Pelajar';
        if (!matric) return;
        EETTracker.setProfile({ role: 'student', name, matric, studentClass: 'PMM' });
        window.location.replace(getSafeNext('index.html'));
      });

      // Staff / Admin login verification (Accepted access codes: PMM2026 or JKM2026)
      async function verifyStaffPin(pin) {
        const clean = pin.trim().toUpperCase();
        if (clean === 'PMM2026' || clean === 'JKM2026') return true;
        return false;
      }

      document.getElementById('page-staff-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('p-staff-name').value.trim();
        const role = document.getElementById('p-staff-role').value;
        const pin = document.getElementById('p-staff-pin').value;
        const msg = document.getElementById('staff-login-msg');

        const ok = await verifyStaffPin(pin);
        if (!ok) {
          msg.style.color = '#991B1B';
          msg.textContent = '✗ Kod Akses Staf/Admin tidak sah. Sila cuba lagi.';
          return;
        }
        EETTracker.setProfile({ role, name, matric: role.toUpperCase() + '-PMM', studentClass: 'JKM' });
        msg.style.color = '#166534';
        msg.textContent = '✓ Pengesahan berjaya! Membuka Smart Classroom...';
        setTimeout(() => { window.location.replace(getSafeNext('interactive_slides.html')); }, 450);
      });
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'login.html'), loginHtml, 'utf8');
console.log('Generated login.html (with Staff/Admin role) successfully.');
