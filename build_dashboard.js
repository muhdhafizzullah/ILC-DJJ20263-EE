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
      <div class="kpi-box"><div class="kpi-val" style="font-size:1.15rem; padding-top:0.35rem;" id="kpi-code">EET2026</div><div class="kpi-lbl">Kod Akses Kelas Pelajar</div></div>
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

    <!-- Registered Students Table -->
    <section class="dash-card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.85rem;">
        <h2 style="margin:0; border:none; padding:0;">2. Senarai Pelajar Berdaftar (Tab: Pelajar_Berdaftar)</h2>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <input type="text" id="filter-student" placeholder="Cari nama / matrik / kelas..." style="padding:0.45rem 0.75rem; border:1px solid #C9D3E0; border-radius:6px; font-size:0.88rem;">
          <button type="button" class="sim-btn" id="btn-export-csv" style="background:#0B2A4A; color:#FFF;">📥 Export CSV</button>
        </div>
      </div>
      <div class="eet-table-wrap">
        <table class="eet-table">
          <thead>
            <tr><th>#</th><th>Tarikh Daftar</th><th>No. Matrik</th><th>Nama Penuh</th><th>Kelas</th><th>Kod Akses</th><th>Aktiviti Terakhir</th></tr>
          </thead>
          <tbody id="tb-students">
            <tr><td colspan="7" style="text-align:center; color:#5B6675;">Masukkan Web App URL Google Apps Script di atas untuk memuatkan senarai pelajar.</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Quiz & Progress Records Table -->
    <section class="dash-card">
      <h2>3. Rekod Kemajuan Topik &amp; Markah Kuiz (Tab: Rekod_Kemajuan_Kuiz)</h2>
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
      <h2>4. Panduan Setup Google Sheet (2 Minit) + Skrip <code>Code.gs</code></h2>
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
      const tbRecords = document.getElementById('tb-records');
      const filterInput = document.getElementById('filter-student');

      let allStudents = [];
      let allRecords = [];

      const savedUrl = EETTracker.getScriptUrl();
      if (savedUrl) urlInput.value = savedUrl;

      function renderTables(query = '') {
        const q = query.trim().toLowerCase();
        const filtered = allStudents.filter(s =>
          String(s.name).toLowerCase().includes(q) ||
          String(s.matric).toLowerCase().includes(q) ||
          String(s.studentClass).toLowerCase().includes(q)
        );
        if (filtered.length === 0) {
          tbStudents.innerHTML = '<tr><td colspan="7" style="text-align:center; color:#5B6675;">Tiada pelajar dijumpai.</td></tr>';
        } else {
          tbStudents.innerHTML = filtered.map((s, idx) => \`
            <tr>
              <td>\${idx + 1}</td><td>\${s.registeredAt || '-'}</td>
              <td><strong>\${s.matric}</strong></td><td>\${s.name}</td>
              <td>\${s.studentClass}</td><td>\${s.accessCode || 'EET2026'}</td>
              <td>\${s.lastActive || '-'}</td>
            </tr>\`).join('');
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
            allStudents = data.students || [];
            allRecords = data.records || [];
            const classes = new Set(allStudents.map(s => s.studentClass).filter(Boolean));
            document.getElementById('kpi-students').textContent = allStudents.length;
            document.getElementById('kpi-records').textContent = allRecords.length;
            document.getElementById('kpi-classes').textContent = classes.size;
            renderTables(filterInput.value);
            statusEl.style.color = '#166534';
            statusEl.textContent = \`✓ Berjaya disegerakkan! (\${allStudents.length} pelajar berdaftar, \${allRecords.length} rekod kuiz/kemajuan)\`;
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
