const fs = require('fs');
const path = require('path');

const loginHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Student Login | DJJ20263 – Electrical &amp; Electronic Technology</title>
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
      max-width: 480px;
      background: #FFFFFF;
      border-radius: 16px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
      overflow: hidden;
      border-top: 5px solid #E0A526;
    }
    .login-hero {
      background: #0B2A4A;
      color: #FFFFFF;
      padding: 1.65rem 1.75rem 1.4rem;
      text-align: center;
    }
    .login-logo {
      height: 54px;
      background: #FFFFFF;
      padding: 5px 10px;
      border-radius: 8px;
      margin-bottom: 0.85rem;
      object-fit: contain;
    }
    .login-hero h1 { font-size: 1.25rem; font-weight: 800; margin-bottom: 0.25rem; }
    .login-hero p { font-size: 0.84rem; color: #C9DEF4; }
    .login-tabs {
      display: flex;
      background: #F4F7FB;
      border-bottom: 1px solid #D0E1F0;
    }
    .login-tab {
      flex: 1;
      padding: 0.85rem;
      border: none;
      background: transparent;
      font-weight: 700;
      font-size: 0.92rem;
      color: #5B6675;
      cursor: pointer;
      border-bottom: 3px solid transparent;
    }
    .login-tab.active {
      color: #0B2A4A;
      background: #FFFFFF;
      border-bottom-color: #E0A526;
    }
    .login-body { padding: 1.5rem 1.75rem 1.75rem; }
    .login-panel { display: none; }
    .login-panel.active { display: block; }
    .form-group { margin-bottom: 1rem; }
    .form-group label { display: block; font-size: 0.85rem; font-weight: 700; color: #0B2A4A; margin-bottom: 0.35rem; }
    .form-input {
      width: 100%;
      padding: 0.65rem 0.85rem;
      border: 1.5px solid #C9D3E0;
      border-radius: 8px;
      font-size: 0.95rem;
    }
    .form-input:focus { outline: none; border-color: #1F5FA8; box-shadow: 0 0 0 3px rgba(31,95,168,0.15); }
    .btn-primary-login {
      width: 100%;
      padding: 0.78rem;
      background: linear-gradient(90deg, #0B2A4A, #1F5FA8);
      color: #FFFFFF;
      border: none;
      border-radius: 8px;
      font-size: 0.98rem;
      font-weight: 700;
      cursor: pointer;
      margin-top: 0.35rem;
    }
    .btn-primary-login:hover { opacity: 0.95; }
    .login-footer-links {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 1.15rem;
      padding-top: 1rem;
      border-top: 1px solid #E6EFF8;
      font-size: 0.84rem;
    }
    .login-footer-links a { color: #1F5FA8; font-weight: 600; text-decoration: none; }
    .login-footer-links a:hover { text-decoration: underline; }
    .logged-banner {
      background: #E6F4EA;
      border: 1px solid #A8DAB5;
      color: #13532B;
      border-radius: 8px;
      padding: 0.85rem 1rem;
      margin-bottom: 1rem;
      font-size: 0.88rem;
      display: none;
    }
  </style>
</head>
<body>
  <div class="login-card">
    <div class="login-hero">
      <img src="assets/img/pmm-logo.png" alt="Politeknik Merlimau Melaka" class="login-logo">
      <h1>DJJ20263 – Electrical &amp; Electronic Technology</h1>
      <p>Portal Log Masuk Pelajar • Jabatan Kejuruteraan Mekanikal (PMM)</p>
    </div>

    <div class="login-tabs">
      <button type="button" class="login-tab active" id="tab-reg">Daftar Baharu</button>
      <button type="button" class="login-tab" id="tab-log">Log Masuk / Resume</button>
    </div>

    <div class="login-body">
      <div id="already-logged" class="logged-banner"></div>

      <!-- Register Panel -->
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

      <!-- Login / Resume Panel -->
      <div id="panel-log" class="login-panel">
        <p style="font-size:0.86rem; color:#5B6675; margin-bottom:1rem;">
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
          <div id="page-login-msg" style="margin-top:0.7rem; font-size:0.85rem; font-weight:600;"></div>
        </form>
      </div>

      <div class="login-footer-links">
        <a href="index.html">&larr; Terus ke Nota (Tetamu)</a>
        <a href="interactive_slides.html">🖥️ Classroom Slides &rarr;</a>
      </div>
    </div>
  </div>

  <script src="assets/js/tracker.js"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const tabReg = document.getElementById('tab-reg');
      const tabLog = document.getElementById('tab-log');
      const panelReg = document.getElementById('panel-reg');
      const panelLog = document.getElementById('panel-log');
      const banner = document.getElementById('already-logged');

      const existing = EETTracker.getProfile();
      if (existing && existing.matric) {
        banner.style.display = 'block';
        banner.innerHTML = \`✓ Anda sedang log masuk sebagai <strong>\${existing.name} (\${existing.matric})</strong> — Kelas \${existing.studentClass}. <a href="index.html" style="font-weight:700; color:#0B2A4A;">Masuk ke Course Hub &rarr;</a>\`;
      }

      tabReg.addEventListener('click', () => {
        tabReg.classList.add('active'); tabLog.classList.remove('active');
        panelReg.classList.add('active'); panelLog.classList.remove('active');
      });
      tabLog.addEventListener('click', () => {
        tabLog.classList.add('active'); tabReg.classList.remove('active');
        panelLog.classList.add('active'); panelReg.classList.remove('active');
      });

      document.getElementById('page-register-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('p-reg-name').value.trim();
        const matric = document.getElementById('p-reg-matric').value.trim().toUpperCase();
        const studentClass = document.getElementById('p-reg-class').value.trim().toUpperCase();
        if (!name || !matric) return;
        EETTracker.setProfile({ name, matric, studentClass });
        window.location.href = 'index.html';
      });

      document.getElementById('page-login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const matric = document.getElementById('p-log-matric').value.trim().toUpperCase();
        const name = document.getElementById('p-log-name').value.trim() || 'Pelajar';
        const msg = document.getElementById('page-login-msg');
        if (!matric) return;
        const scriptUrl = EETTracker.getScriptUrl();
        if (scriptUrl) {
          msg.textContent = 'Menyemak rekod...';
          msg.style.color = '#1F5FA8';
          fetch(\`\${scriptUrl}?matric=\${encodeURIComponent(matric)}\`)
            .then(r => r.json())
            .then(() => {
              EETTracker.setProfile({ name, matric, studentClass: 'PMM' });
              window.location.href = 'index.html';
            })
            .catch(() => {
              EETTracker.setProfile({ name, matric, studentClass: 'PMM' });
              window.location.href = 'index.html';
            });
        } else {
          EETTracker.setProfile({ name, matric, studentClass: 'PMM' });
          window.location.href = 'index.html';
        }
      });
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'login.html'), loginHtml, 'utf8');
console.log('Generated login.html successfully.');
