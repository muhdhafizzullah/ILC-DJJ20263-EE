const fs = require('fs');
const path = require('path');
const { getHead, getHeader, getFooter, getCommonScripts } = require('./build_helpers');

const codeGsContent = fs.readFileSync(path.join(__dirname, 'google-sheets', 'Code.gs'), 'utf8');

const extraCss = `
  .dash-wrap { max-width: 1260px; width: 100%; margin: 1.5rem auto; padding: 0 1.25rem; flex: 1; }
  .dash-card {
    background: #FFFFFF; border: 1px solid #C9D3E0; border-radius: 12px;
    padding: 1.35rem 1.5rem; margin-bottom: 1.5rem; box-shadow: var(--shadow-sm);
  }
  .dash-card h2 { color: #0B2A4A; font-size: 1.2rem; margin-bottom: 0.75rem; border-bottom: 2px solid #E0A526; padding-bottom: 0.35rem; }
  .kpi-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 1rem; margin-bottom: 1.5rem; }
  .kpi-box {
    background: linear-gradient(135deg, #0B2A4A, #1F5FA8); color: #FFFFFF;
    border-radius: 10px; padding: 1rem 1.2rem; border-bottom: 4px solid #E0A526;
  }
  .kpi-val { font-size: 1.75rem; font-weight: 800; color: #FFE6A8; }
  .kpi-lbl { font-size: 0.82rem; color: #DCE9F7; }
  .url-row { display: flex; gap: 0.65rem; flex-wrap: wrap; align-items: center; }
  .url-input { flex: 1; min-width: 260px; padding: 0.65rem 0.85rem; border: 1.5px solid #C9D3E0; border-radius: 8px; font-size: 0.92rem; }
`;

const html = `${getHead('Dashboard Pensyarah (Admin / Staf)', extraCss)}
<body>
  <script>
    // Strict Admin / Staff Role Guard (Zero-Flash)
    (function() {
      try {
        var raw = localStorage.getItem('djj20263_student_profile');
        var p = raw ? JSON.parse(raw) : null;
        if (!p || (p.role !== 'admin' && p.role !== 'staff')) {
          document.documentElement.style.display = 'none';
          window.location.replace('index.html');
        }
      } catch (e) {
        document.documentElement.style.display = 'none';
        window.location.replace('login.html#staff');
      }
    })();
  </script>

  ${getHeader('')}

  <main class="dash-wrap">
    <div class="topic-header">
      <span class="topic-badge">🛡️ AKSES KHUSUS ADMIN &amp; STAF • DJJ20263</span>
      <h1 class="topic-title">📊 Dashboard Pensyarah &amp; Senarai Pelajar Berdaftar</h1>
      <p class="topic-meta">Pantau pendaftaran pelajar (Kod Akses Kelas: <strong>EET2026</strong> / <strong>DJJ20263</strong>), kemajuan topik, dan skor kuiz secara langsung daripada Google Sheets.</p>
    </div>

    <!-- KPI Row -->
    <div class="kpi-row">
      <div class="kpi-box"><div class="kpi-val" id="kpi-students">0</div><div class="kpi-lbl">Pelajar Berdaftar</div></div>
      <div class="kpi-box"><div class="kpi-val" id="kpi-records">0</div><div class="kpi-lbl">Rekod Kuiz &amp; Latihan</div></div>
      <div class="kpi-box"><div class="kpi-val" id="kpi-classes">0</div><div class="kpi-lbl">Bilangan Kelas Aktif</div></div>
      <div class="kpi-box"><div class="kpi-val" id="kpi-active-codes">0</div><div class="kpi-lbl">Kod Akses Aktif</div></div>
    </div>

    <!-- Google Sheets Endpoint Configuration -->
    <section class="dash-card">
      <h2>1. Sambungan Google Sheets (Apps Script Web App URL)</h2>
      <p style="font-size:0.9rem; color:#4A5B70; margin-bottom:0.75rem;">
        Tampal <strong>Web App URL</strong> Google Apps Script anda di bawah, kemudian klik <strong>Simpan &amp; Muat Data</strong>. Selepas itu, klik <strong>🔗 Salin Pautan Pendaftaran Pelajar</strong> untuk dikongsi ke kumpulan WhatsApp kelas (pelajar akan terus tersambung ke Google Sheet anda secara automatik!).
      </p>
      <div class="url-row">
        <input type="url" id="gs-url-input" class="url-input" placeholder="https://script.google.com/macros/s/AKfycb.../exec">
        <button type="button" class="sim-btn" id="btn-save-gs" style="background:#16A34A; color:#FFF;">💾 Simpan &amp; Muat Data</button>
        <button type="button" class="sim-btn" id="btn-copy-invite" style="background:#1F5FA8; color:#FFF;">🔗 Salin Pautan Pendaftaran Pelajar</button>
      </div>
      <div id="gs-status" style="margin-top:0.65rem; font-size:0.88rem; font-weight:700;"></div>
    </section>

    <!-- Dynamic Access Code Manager (DJJ40352 Concept) -->
    <section class="dash-card" style="border-left:5px solid #E0A526;">
      <h2>🔑 Pengurusan Kod Akses Pelajar (Kawalan Pensyarah — Tab: Access_Codes)</h2>
      <p style="font-size:0.9rem; color:#4A5B70; margin-bottom:0.85rem;">
        Anda tentukan sendiri Kod Akses, label kelas, dan tempoh sah laku. Pelajar <strong>hanya boleh mendaftar</strong> menggunakan kod yang berstatus <strong>ACTIVE</strong> dan belum tamat tempoh.
      </p>
      <div class="sim-controls" style="margin-bottom:0.85rem;">
        <div class="sim-field"><label for="ac-code">Kod Akses Pilihan Anda</label><input type="text" id="ac-code" placeholder="Contoh: EET-DKM2A" style="text-transform:uppercase; font-weight:700;"></div>
        <div class="sim-field"><label for="ac-label">Label / Kelas</label><input type="text" id="ac-label" placeholder="Contoh: DKM2A Sesi I 2026/2027"></div>
        <div class="sim-field">
          <label for="ac-exp">Tarikh &amp; Masa Luput (Custom Expiry)</label>
          <input type="datetime-local" id="ac-exp">
        </div>
      </div>
      <button type="button" class="sim-btn" id="btn-create-code" style="background:#E0A526; color:#0B2A4A; margin-bottom:0.75rem;">➕ Cipta / Kemas Kini Kod Akses</button>
      <div id="ac-msg" style="font-size:0.86rem; font-weight:700; margin-bottom:0.85rem;"></div>

      <div class="eet-table-wrap">
        <table class="eet-table">
          <thead>
            <tr><th>Kod Akses</th><th>Label / Kelas</th><th>Tarikh Luput</th><th>Status</th><th>Tindakan</th></tr>
          </thead>
          <tbody id="tb-codes">
            <tr><td colspan="5" style="text-align:center; color:#5B6675;">Sambungkan Web App URL untuk melihat &amp; mengurus Kod Akses anda.</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Registered Students Table (Students Only) -->
    <section class="dash-card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.85rem;">
        <h2 style="margin:0; border:none; padding:0;">2. Senarai Pelajar Berdaftar (Pelajar Sahaja)</h2>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <input type="text" id="filter-student" placeholder="Cari nama / matrik / kelas..." style="padding:0.45rem 0.75rem; border:1px solid #C9D3E0; border-radius:6px; font-size:0.88rem;">
          <button type="button" class="sim-btn" id="btn-export-csv" style="background:#0B2A4A; color:#FFF;">📥 Export CSV</button>
        </div>
      </div>
      <div class="eet-table-wrap">
        <table class="eet-table">
          <thead>
            <tr><th>#</th><th>No. Matrik</th><th>Nama Penuh</th><th>Emel</th><th>Kelas</th><th>Kod Akses</th><th>Tindakan Admin</th></tr>
          </thead>
          <tbody id="tb-students">
            <tr><td colspan="7" style="text-align:center; color:#5B6675;">Masukkan Web App URL Google Apps Script di atas untuk memuatkan senarai pelajar.</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Registered Admin & Staff Table (Separate from Students) -->
    <section class="dash-card" style="border-left:5px solid #1F5FA8;">
      <h2>3. 🛡️ Senarai Admin &amp; Staf Berdaftar</h2>
      <div class="eet-table-wrap">
        <table class="eet-table">
          <thead>
            <tr><th>#</th><th>Kod Staf</th><th>Nama Penuh</th><th>Emel</th><th>Jabatan / Unit</th><th>Peranan (Role)</th><th>Tindakan Admin</th></tr>
          </thead>
          <tbody id="tb-staff">
            <tr><td colspan="7" style="text-align:center; color:#5B6675;">Tiada rekod admin/staf dimuatkan lagi.</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Quiz & Progress Records Table -->
    <section class="dash-card">
      <h2>4. Rekod Kemajuan Topik &amp; Markah Kuiz (Tab: Rekod_Kemajuan_Kuiz)</h2>
      <div class="eet-table-wrap">
        <table class="eet-table">
          <thead>
            <tr><th>Masa Hantar</th><th>No. Matrik</th><th>Nama Pelajar</th><th>Kelas</th><th>Topik</th><th>Kemajuan (%)</th><th>Skor Kuiz / Latihan</th></tr>
          </thead>
          <tbody id="tb-records">
            <tr><td colspan="7" style="text-align:center; color:#5B6675;">Tiada rekod dimuatkan lagi.</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 2-Minute Setup Guide with 1-Click Copy Code.gs -->
    <section class="dash-card">
      <h2>5. Panduan Setup Google Sheet (2 Minit) + Skrip <code>Code.gs</code></h2>
      <ol style="margin-left:1.25rem; font-size:0.92rem; line-height:1.65; margin-bottom:1rem;">
        <li>Buka <a href="https://sheets.new" target="_blank" rel="noopener">Google Sheets (sheets.new)</a> dan namakan fail <strong>DJJ20263_Rekod_Pelajar_PMM</strong>.</li>
        <li>Klik menu <strong>Extensions &rarr; Apps Script</strong>.</li>
        <li>Padam kod sedia ada, klik butang <strong>📋 Copy Code.gs</strong> di bawah dan tampal ke dalam editor, kemudian tekan <strong>Save (Ctrl+S)</strong>.</li>
        <li>Klik <strong>Deploy &rarr; New deployment &rarr; Select type: Web app</strong> &rarr; <em>Execute as: Me</em> &rarr; <em>Who has access: <strong>Anyone</strong></em> &rarr; klik <strong>Deploy</strong>.</li>
        <li>Salin <strong>Web App URL</strong> yang diberikan dan tampal di Bahagian 1 di atas!</li>
      </ol>
      <button type="button" class="sim-btn" id="btn-copy-codegs" style="margin-bottom:0.75rem;">📋 Copy Code.gs</button>
      <pre id="codegs-pre" style="background:#0F172A; color:#E2E8F0; padding:1rem; border-radius:8px; max-height:260px; overflow:auto; font-size:0.8rem; line-height:1.45;"></pre>
    </section>
  </main>

  ${getFooter()}
  ${getCommonScripts()}
  <script>
    const CODE_GS_SOURCE = ${JSON.stringify(codeGsContent)};
    document.addEventListener('DOMContentLoaded', () => {
      EETTracker.init();
      document.getElementById('codegs-pre').textContent = CODE_GS_SOURCE;

      const urlInput = document.getElementById('gs-url-input');
      const statusEl = document.getElementById('gs-status');
      const tbStudents = document.getElementById('tb-students');
      const tbStaff = document.getElementById('tb-staff');
      const tbRecords = document.getElementById('tb-records');
      const tbCodes = document.getElementById('tb-codes');
      const acMsg = document.getElementById('ac-msg');
      const filterInput = document.getElementById('filter-student');

      let allStudents = [];
      let allStaff = [];
      let allRecords = [];
      let allCodes = [];

      function isStaffUser(u) {
        const roleStr = String((u && u.role) || '').toLowerCase();
        const codeStr = String((u && u.accessCode) || '').trim().toUpperCase();
        return /\b(admin|staff)\b/.test(roleStr) || codeStr === 'ADMIN' || codeStr === 'STAFF';
      }

      const savedUrl = EETTracker.getScriptUrl();
      if (savedUrl) urlInput.value = savedUrl;

      function renderCodesTable() {
        if (!allCodes || allCodes.length === 0) {
          tbCodes.innerHTML = '<tr><td colspan="5" style="text-align:center; color:#5B6675;">Belum ada Kod Akses dicipta. Cipta kod pertama anda di atas!</td></tr>';
          document.getElementById('kpi-active-codes').textContent = '0';
          return;
        }
        let activeCount = 0;
        tbCodes.innerHTML = allCodes.slice().reverse().map(c => {
          const expMs = Date.parse(String(c.expires_at));
          const isExp = isNaN(expMs) || Date.now() > expMs;
          const isActive = String(c.status).toLowerCase() === 'active' && !isExp;
          if (isActive) activeCount++;
          const badge = isActive
            ? '<span style="background:#DCFCE7; color:#166534; padding:2px 8px; border-radius:999px; font-weight:700; font-size:0.78rem;">ACTIVE</span>'
            : (isExp
              ? '<span style="background:#FEF3C7; color:#92400E; padding:2px 8px; border-radius:999px; font-weight:700; font-size:0.78rem;">EXPIRED</span>'
              : '<span style="background:#FEE2E2; color:#991B1B; padding:2px 8px; border-radius:999px; font-weight:700; font-size:0.78rem;">DISABLED</span>');
          const nextState = String(c.status).toLowerCase() === 'active' ? 'disabled' : 'active';
          const btnLbl = nextState === 'disabled' ? '🚫 Nyahaktif' : '✅ Aktifkan';
          const expStr = isNaN(expMs) ? c.expires_at : new Date(expMs).toLocaleString('ms-MY');
          return \`<tr>
            <td><strong>\${c.code}</strong></td>
            <td>\${c.label || '-'}</td>
            <td>\${expStr}</td>
            <td>\${badge}</td>
            <td><button type="button" class="sim-btn btn-toggle-code" data-code="\${c.code}" data-next="\${nextState}" style="padding:4px 10px; font-size:0.78rem;">\${btnLbl}</button></td>
          </tr>\`;
        }).join('');
        document.getElementById('kpi-active-codes').textContent = activeCount;

        document.querySelectorAll('.btn-toggle-code').forEach(btn => {
          btn.addEventListener('click', () => {
            const url = EETTracker.getScriptUrl();
            if (!url) return;
            const code = btn.getAttribute('data-code');
            const status = btn.getAttribute('data-next');
            acMsg.style.color = '#1F5FA8';
            acMsg.textContent = '⏳ Mengemas kini status kod ' + code + '...';
            fetch(url, {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain; charset=utf-8' },
              body: JSON.stringify({ action: 'toggle_code', code, status })
            }).then(r => r.json()).then(res => {
              if (!res || !res.ok) { acMsg.style.color = '#991B1B'; acMsg.textContent = '✗ Gagal kemas kini kod.'; return; }
              acMsg.style.color = '#166534';
              acMsg.textContent = '✓ Status kod ' + code + ' ditukar kepada ' + status.toUpperCase() + '!';
              loadDashboard();
            });
          });
        });
      }

      // Set default expiry picker to +24 hours
      const expInput = document.getElementById('ac-exp');
      if (expInput) {
        const d = new Date(Date.now() + 24 * 3600000);
        const pad = n => String(n).padStart(2, '0');
        expInput.value = \`\${d.getFullYear()}-\${pad(d.getMonth() + 1)}-\${pad(d.getDate())}T\${pad(d.getHours())}:\${pad(d.getMinutes())}\`;
      }

      document.getElementById('btn-create-code').addEventListener('click', () => {
        const url = urlInput.value.trim();
        if (!url || !url.startsWith('https://script.google.com/')) {
          acMsg.style.color = '#991B1B';
          acMsg.textContent = '✗ Sila masukkan dan simpan Web App URL Google Apps Script di Bahagian 1 dahulu.';
          return;
        }
        EETTracker.setScriptUrl(url);
        const code = document.getElementById('ac-code').value.trim().toUpperCase();
        const label = document.getElementById('ac-label').value.trim() || 'Kelas DJJ20263';
        const expVal = expInput ? expInput.value : '';
        if (!code) {
          acMsg.style.color = '#991B1B';
          acMsg.textContent = '✗ Sila masukkan Kod Akses pilihan anda (contoh: EET-DKM2A).';
          return;
        }
        const expires_at = expVal ? new Date(expVal).toISOString() : new Date(Date.now() + 24 * 3600000).toISOString();
        acMsg.style.color = '#1F5FA8';
        acMsg.textContent = '⏳ Mencipta kod akses ' + code + ' di Google Sheet...';
        fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          body: JSON.stringify({ action: 'create_code', code, label, expires_at })
        })
          .then(r => r.json())
          .then(res => {
            if (!res || !res.ok) {
              acMsg.style.color = '#991B1B';
              acMsg.textContent = '✗ Gagal cipta kod: ' + ((res && res.error) || 'Pastikan Code.gs di Apps Script telah dikemas kini ke versi baharu (Manage deployments → New version).');
              return;
            }
            acMsg.style.color = '#166534';
            acMsg.textContent = '✓ Kod Akses "' + code + '" berjaya disimpan dalam Google Sheet! Memuat semula senarai...';
            document.getElementById('ac-code').value = '';
            loadDashboard();
          })
          .catch(() => {
            acMsg.style.color = '#991B1B';
            acMsg.textContent = '✗ Gagal menghubungi Apps Script. Sila pastikan anda sudah Deploy versi baharu Code.gs.';
          });
      });

      function bindResetButtons(containerEl) {
        if (!containerEl) return;
        containerEl.querySelectorAll('.btn-admin-reset').forEach(btn => {
          btn.addEventListener('click', () => {
            const email = btn.getAttribute('data-email');
            const matric = btn.getAttribute('data-matric');
            const sendMail = confirm(\`Reset kata laluan untuk \${matric} (\${email})?\\n\\nKlik OK untuk hantar kata laluan sementara terus ke e-mel pengguna (atau Cancel untuk batal).\`);
            if (!sendMail) return;
            const url = EETTracker.getScriptUrl();
            fetch(url, {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain; charset=utf-8' },
              body: JSON.stringify({ action: 'admin_reset_password', email, matric, send_email: true })
            }).then(r => r.json()).then(res => {
              if (res && res.ok) {
                alert(\`✓ Kata laluan \${matric} berjaya direset!\\nKata laluan sementara: \${res.temp_password}\\n(Notifikasi e-mel telah dihantar jika alamat e-mel sah.)\`);
              } else {
                alert('✗ Gagal reset: ' + ((res && res.error) || 'Ralat pelayan.'));
              }
            });
          });
        });
      }

      function renderTables(query = '') {
        const q = query.trim().toLowerCase();
        const filtered = allStudents.filter(s =>
          String(s.name).toLowerCase().includes(q) ||
          String(s.matric).toLowerCase().includes(q) ||
          String(s.studentClass).toLowerCase().includes(q)
        );
        if (allStudents.length === 0) {
          tbStudents.innerHTML = '<tr><td colspan="7" style="text-align:center; color:#5B6675;">Belum ada pelajar berdaftar.</td></tr>';
        } else if (filtered.length === 0) {
          tbStudents.innerHTML = '<tr><td colspan="7" style="text-align:center; color:#5B6675;">Tiada pelajar dijumpai untuk carian tersebut.</td></tr>';
        } else {
          tbStudents.innerHTML = filtered.map((s, idx) => \`
            <tr>
              <td>\${idx + 1}</td>
              <td><strong>\${s.matric}</strong></td><td>\${s.name}</td>
              <td>\${s.email || '-'}</td><td>\${s.studentClass || '-'}</td><td>\${s.accessCode || '-'}</td>
              <td><button type="button" class="sim-btn btn-admin-reset" data-email="\${s.email || ''}" data-matric="\${s.matric}" style="padding:4px 9px; font-size:0.78rem; background:#0B2A4A; color:#FFF;">🔑 Reset Password</button></td>
            </tr>\`).join('');
          bindResetButtons(tbStudents);
        }

        if (allStaff.length === 0) {
          tbStaff.innerHTML = '<tr><td colspan="7" style="text-align:center; color:#5B6675;">Tiada akaun admin atau staf berdaftar.</td></tr>';
        } else {
          tbStaff.innerHTML = allStaff.map((u, idx) => {
            const roleBadges = String(u.role || 'staff').split(',').map(r => r.trim().toUpperCase()).filter(Boolean).map(r => {
              const bg = r === 'ADMIN' ? '#FEF3C7' : '#DBEAFE';
              const fg = r === 'ADMIN' ? '#92400E' : '#1E40AF';
              return \`<span style="background:\${bg}; color:\${fg}; padding:2px 8px; border-radius:999px; font-weight:700; font-size:0.75rem; margin-right:4px;">\${r}</span>\`;
            }).join('');
            return \`
            <tr>
              <td>\${idx + 1}</td>
              <td><strong>\${u.matric}</strong></td><td>\${u.name}</td>
              <td>\${u.email || '-'}</td><td>\${u.studentClass || 'JKM PMM'}</td><td>\${roleBadges}</td>
              <td><button type="button" class="sim-btn btn-admin-reset" data-email="\${u.email || ''}" data-matric="\${u.matric}" style="padding:4px 9px; font-size:0.78rem; background:#0B2A4A; color:#FFF;">🔑 Reset Password</button></td>
            </tr>\`;
          }).join('');
          bindResetButtons(tbStaff);
        }

        if (allRecords.length === 0) {
          tbRecords.innerHTML = '<tr><td colspan="7" style="text-align:center; color:#5B6675;">Belum ada penghantaran kuiz atau kemajuan.</td></tr>';
        } else {
          tbRecords.innerHTML = allRecords.slice().reverse().map(r => \`
            <tr>
              <td>\${r.timestamp || '-'}</td><td><strong>\${r.matric}</strong></td>
              <td>\${r.name}</td><td>\${r.studentClass}</td>
              <td>\${r.topic}</td><td>\${r.progress}%</td><td><strong>\${r.score}</strong></td>
            </tr>\`).join('');
        }
      }

      function loadDashboard() {
        const url = urlInput.value.trim();
        if (!url || !url.startsWith('http')) {
          statusEl.style.color = '#991B1B';
          statusEl.textContent = '✗ Sila masukkan Web App URL Google Apps Script yang sah.';
          return;
        }
        EETTracker.setScriptUrl(url);
        statusEl.style.color = '#1F5FA8';
        statusEl.textContent = '⏳ Memuatkan data daripada Google Sheets...';

        EETTracker.fetchDashboardData()
          .then(data => {
            if (!data || !data.ok) throw new Error((data && data.error) || 'Format respons tidak sah');
            const rawUsers = data.students || [];
            allStaff = rawUsers.filter(isStaffUser);
            allStudents = rawUsers.filter(u => !isStaffUser(u));
            allRecords = data.records || [];
            if (typeof data.codes === 'undefined') {
              acMsg.style.color = '#B45309';
              acMsg.textContent = '⚠️ Apps Script anda masih menggunakan versi lama (tiada tab Access_Codes). Klik "Copy Code.gs" di Bahagian 5, tampal di Apps Script, kemudian Deploy → Manage deployments → Edit → New version!';
              allCodes = [];
            } else {
              allCodes = data.codes || [];
            }
            const classes = new Set(allStudents.map(s => s.studentClass).filter(Boolean));
            document.getElementById('kpi-students').textContent = allStudents.length;
            document.getElementById('kpi-records').textContent = allRecords.length;
            document.getElementById('kpi-classes').textContent = classes.size;
            renderCodesTable();
            renderTables(filterInput.value);
            statusEl.style.color = '#166534';
            statusEl.textContent = \`✓ Berjaya disegerakkan! (\${allStudents.length} pelajar berdaftar, \${allStaff.length} admin/staf, \${allRecords.length} rekod kuiz/kemajuan)\`;
          })
          .catch(err => {
            statusEl.style.color = '#991B1B';
            statusEl.textContent = '✗ Gagal memuatkan data: ' + err;
          });
      }

      document.getElementById('btn-save-gs').addEventListener('click', loadDashboard);
      filterInput.addEventListener('input', (e) => renderTables(e.target.value));

      document.getElementById('btn-copy-invite').addEventListener('click', () => {
        const url = urlInput.value.trim();
        if (!url || !url.startsWith('https://script.google.com/')) {
          alert('Sila tampal dan simpan Web App URL Google Apps Script dahulu!');
          return;
        }
        const base = window.location.origin + window.location.pathname.replace('lecturer_dashboard.html', 'login.html');
        const invite = base + '?api=' + encodeURIComponent(url);
        if (navigator.clipboard) {
          navigator.clipboard.writeText(invite).then(() => {
            statusEl.style.color = '#166534';
            statusEl.textContent = '✓ Pautan pendaftaran pelajar (Auto-Sync Google Sheet) telah disalin! Kongsi ke WhatsApp kelas (Kod Akses: EET2026).';
          });
        } else {
          prompt('Salin pautan ini untuk pelajar:', invite);
        }
      });

      document.getElementById('btn-copy-codegs').addEventListener('click', () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(CODE_GS_SOURCE).then(() => {
            const b = document.getElementById('btn-copy-codegs');
            b.textContent = '✓ Code.gs Disalin!';
            setTimeout(() => { b.textContent = '📋 Copy Code.gs'; }, 2200);
          });
        }
      });

      document.getElementById('btn-export-csv').addEventListener('click', () => {
        if (allStudents.length === 0) { alert('Tiada data pelajar untuk dieksport.'); return; }
        const header = 'Tarikh Daftar,No. Matrik,Nama Penuh,Kelas,Kod Akses,Aktiviti Terakhir';
        const lines = allStudents.map(s => [s.registeredAt, s.matric, '"' + String(s.name).replace(/"/g, '""') + '"', s.studentClass, s.accessCode, s.lastActive].join(','));
        const blob = new Blob([header + '\\n' + lines.join('\\n')], { type: 'text/csv;charset=utf-8;' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'DJJ20263_Pelajar_Berdaftar.csv';
        a.click();
      });

      if (savedUrl) loadDashboard();
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'lecturer_dashboard.html'), html, 'utf8');
console.log('Generated lecturer_dashboard.html successfully.');
