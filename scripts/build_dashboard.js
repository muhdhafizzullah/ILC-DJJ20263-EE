const fs = require('fs');
const path = require('path');
const { getHead, getHeader, getFooter, getCommonScripts } = require('./build_helpers');

const codeGsContent = fs.readFileSync(path.join(__dirname, '..', 'google-sheets', 'Code.gs'), 'utf8');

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

const html = `${getHead('Staff Dashboard (Admin / Staff)', extraCss)}
<body>
  ${getHeader('')}

  <main id="main-content" class="dash-wrap">
    <div class="topic-header">
      <span class="topic-badge">🛡️ ADMIN &amp; STAFF ACCESS ONLY &bull; DJJ20263</span>
      <h1 class="topic-title">📊 Staff Dashboard &amp; Student Management</h1>
      <p class="topic-meta">Manage dynamic class access codes, monitor registered students, separate Admin/Staff accounts, and track quiz &amp; topic progress directly from Google Sheets.</p>
    </div>

    <!-- 4 Top KPI Cards -->
    <div class="kpi-row">
      <div class="kpi-box"><div class="kpi-val" id="kpi-students">0</div><div class="kpi-lbl">Registered Students</div></div>
      <div class="kpi-box"><div class="kpi-val" id="kpi-records">0</div><div class="kpi-lbl">Quiz &amp; Practice Records</div></div>
      <div class="kpi-box"><div class="kpi-val" id="kpi-classes">0</div><div class="kpi-lbl">Active Classes</div></div>
      <div class="kpi-box"><div class="kpi-val" id="kpi-active-codes">0</div><div class="kpi-lbl">Active Access Codes</div></div>
    </div>

    <!-- Section 1: Google Sheets Endpoint Configuration -->
    <section class="dash-card">
      <h2>1. Google Sheets Connection (Apps Script Web App URL)</h2>
      <p style="font-size:0.9rem; color:#4A5B70; margin-bottom:0.75rem;">
        Paste your Google Apps Script <strong>Web App URL</strong> (<code>/exec</code>) below, then click <strong>Save &amp; Load Data</strong>. Share the <strong>Copy Student Registration Link</strong> with your class so students connect automatically to your Google Sheet.
      </p>
      <div class="url-row">
        <input type="url" id="gs-url-input" class="url-input" placeholder="https://script.google.com/macros/s/AKfycb.../exec">
        <button type="button" class="sim-btn" id="btn-save-gs" style="background:#16A34A; color:#FFF;">💾 Save &amp; Load Data</button>
        <button type="button" class="sim-btn" id="btn-reload-all" style="background:#0B2A4A; color:#FFF;">🔄 Reload All Data</button>
        <button type="button" class="sim-btn" id="btn-copy-invite" style="background:#1F5FA8; color:#FFF;">🔗 Copy Student Registration Link</button>
      </div>
      <div id="gs-status" style="margin-top:0.65rem; font-size:0.88rem; font-weight:700;"></div>
    </section>

    <!-- Section 1B: Dynamic Student Access Code Manager -->
    <section class="dash-card" style="border-left:5px solid #E0A526;">
      <h2>🔑 Student Access Code Manager (Tab: Access_Codes)</h2>
      <p style="font-size:0.9rem; color:#4A5B70; margin-bottom:0.85rem;">
        Define your own custom Access Code, class label, and expiry date/time. Students can <strong>only register</strong> using a code that is <strong>ACTIVE</strong> and not expired.
      </p>
      <div class="sim-controls" style="margin-bottom:0.85rem;">
        <div class="sim-field"><label for="ac-code">Custom Access Code</label><input type="text" id="ac-code" placeholder="e.g., EET-DKM2A" style="text-transform:uppercase; font-weight:700;"></div>
        <div class="sim-field"><label for="ac-label">Label / Class</label><input type="text" id="ac-label" placeholder="e.g., DKM2A Session I 2026/2027"></div>
        <div class="sim-field">
          <label for="ac-exp">Expiry Date &amp; Time</label>
          <input type="datetime-local" id="ac-exp">
        </div>
      </div>
      <button type="button" class="sim-btn" id="btn-create-code" style="background:#E0A526; color:#0B2A4A; margin-bottom:0.75rem;">➕ Create / Update Access Code</button>
      <div id="ac-msg" style="font-size:0.86rem; font-weight:700; margin-bottom:0.85rem;"></div>

      <div class="eet-table-wrap">
        <table class="eet-table">
          <thead>
            <tr><th>Access Code</th><th>Label / Class</th><th>Expires At</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody id="tb-codes">
            <tr><td colspan="5" style="text-align:center; color:#5B6675;">Connect your Web App URL above to view and manage Access Codes.</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Section 2: Registered Students List (Students Only) -->
    <section class="dash-card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.85rem;">
        <h2 style="margin:0; border:none; padding:0;">2. 🎓 Registered Students List (Students Only)</h2>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <input type="text" id="filter-student" placeholder="Search name / matric / class..." style="padding:0.45rem 0.75rem; border:1px solid #C9D3E0; border-radius:6px; font-size:0.88rem;">
          <button type="button" class="sim-btn" id="btn-export-csv" style="background:#0B2A4A; color:#FFF;">📥 Export CSV (Students)</button>
        </div>
      </div>
      <div class="eet-table-wrap">
        <table class="eet-table">
          <thead>
            <tr><th>#</th><th>Matric No.</th><th>Full Name</th><th>Email</th><th>Class</th><th>Access Code</th><th>Admin Action</th></tr>
          </thead>
          <tbody id="studentsTbody">
            <tr><td colspan="7" style="text-align:center; color:#5B6675;">Enter your Google Apps Script Web App URL above to load registered students.</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Section 3: Registered Admin & Staff List (Separate Table) -->
    <section class="dash-card" style="border-left:5px solid #1F5FA8;">
      <h2>3. 🛡️ Registered Admin &amp; Staff List (Separate Table)</h2>
      <div class="eet-table-wrap">
        <table class="eet-table">
          <thead>
            <tr><th>#</th><th>Staff Code</th><th>Full Name</th><th>Email</th><th>Department / Unit</th><th>Role</th><th>Admin Action</th></tr>
          </thead>
          <tbody id="staffTbody">
            <tr><td colspan="7" style="text-align:center; color:#5B6675;">No admin or staff records loaded yet.</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Section 4: Topic Progress & Quiz Score Records -->
    <section class="dash-card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.85rem;">
        <h2 style="margin:0; border:none; padding:0;">4. 📈 Topic Progress &amp; Quiz Score Records (Tab: Rekod_Kemajuan_Kuiz)</h2>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <input type="text" id="filter-record" placeholder="Search matric / name / topic..." style="padding:0.45rem 0.75rem; border:1px solid #C9D3E0; border-radius:6px; font-size:0.88rem;">
          <button type="button" class="sim-btn" id="btn-export-records-csv" style="background:#16A34A; color:#FFF;">📥 Export CSV</button>
        </div>
      </div>
      <div class="eet-table-wrap">
        <table class="eet-table">
          <thead>
            <tr><th>Submitted At</th><th>Matric No.</th><th>Student Name</th><th>Class</th><th>Topic</th><th>Progress / Activity</th><th>Quiz / Practice Score</th></tr>
          </thead>
          <tbody id="tb-records">
            <tr><td colspan="7" style="text-align:center; color:#5B6675;">No records loaded yet.</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Section 5: 2-Minute Setup Guide with 1-Click Copy Code.gs -->
    <section class="dash-card">
      <h2>5. ⚙️ Google Sheet Setup Guide (2 Minutes) + <code>Code.gs</code></h2>
      <ol style="margin-left:1.25rem; font-size:0.92rem; line-height:1.65; margin-bottom:1rem;">
        <li>Open <a href="https://sheets.new" target="_blank" rel="noopener">Google Sheets (sheets.new)</a> and name the spreadsheet <strong>DJJ20263_Student_Records_PMM</strong>.</li>
        <li>Click <strong>Extensions &rarr; Apps Script</strong>.</li>
        <li>Delete any existing code, click <strong>📋 Copy Code.gs</strong> below, paste it into the editor, and press <strong>Save (Ctrl+S)</strong>.</li>
        <li>Click <strong>Deploy &rarr; New deployment &rarr; Select type: Web app</strong> &rarr; <em>Execute as: Me</em> &rarr; <em>Who has access: <strong>Anyone</strong></em> &rarr; click <strong>Deploy</strong>.</li>
        <li>Copy the <strong>Web App URL</strong> (ending in <code>/exec</code>) and paste it into Section 1 above!</li>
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
      const studentsTbody = document.getElementById('studentsTbody');
      const staffTbody = document.getElementById('staffTbody');
      const tbRecords = document.getElementById('tb-records');
      const tbCodes = document.getElementById('tb-codes');
      const acMsg = document.getElementById('ac-msg');
      const filterInput = document.getElementById('filter-student');
      const filterRecordInput = document.getElementById('filter-record');

      let allStudents = [];
      let allStaff = [];
      let allRecords = [];
      let allCodes = [];

      function isStaffUser(u) {
        const roleStr = String((u && u.role) || '').toLowerCase();
        const codeStr = String((u && u.accessCode) || '').trim().toUpperCase();
        return /\\b(admin|staff)\\b/.test(roleStr) || codeStr === 'ADMIN' || codeStr === 'STAFF';
      }

      const savedUrl = EETTracker.getScriptUrl();
      if (savedUrl) urlInput.value = savedUrl;

      function renderCodesTable() {
        if (!allCodes || allCodes.length === 0) {
          tbCodes.innerHTML = '<tr><td colspan="5" style="text-align:center; color:#5B6675;">No Access Codes created yet. Create your first code above!</td></tr>';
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
          const btnLbl = nextState === 'disabled' ? '🚫 Disable' : '✅ Enable';
          const expStr = isNaN(expMs) ? c.expires_at : new Date(expMs).toLocaleString('en-MY');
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
            acMsg.textContent = '⏳ Updating status for code ' + code + '...';
            fetch(url, {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain; charset=utf-8' },
              body: JSON.stringify({ action: 'toggle_code', code, status })
            }).then(r => r.json()).then(res => {
              if (!res || !res.ok) { acMsg.style.color = '#991B1B'; acMsg.textContent = '✗ Failed to update code status.'; return; }
              acMsg.style.color = '#166534';
              acMsg.textContent = '✓ Code ' + code + ' status changed to ' + status.toUpperCase() + '!';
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
          acMsg.textContent = '✗ Please enter and save your Google Apps Script Web App URL in Section 1 first.';
          return;
        }
        EETTracker.setScriptUrl(url);
        const code = document.getElementById('ac-code').value.trim().toUpperCase();
        const label = document.getElementById('ac-label').value.trim() || 'DJJ20263 Class';
        const expVal = expInput ? expInput.value : '';
        if (!code) {
          acMsg.style.color = '#991B1B';
          acMsg.textContent = '✗ Please enter a custom Access Code (e.g., EET-DKM2A).';
          return;
        }
        const expires_at = expVal ? new Date(expVal).toISOString() : new Date(Date.now() + 24 * 3600000).toISOString();
        acMsg.style.color = '#1F5FA8';
        acMsg.textContent = '⏳ Saving access code ' + code + ' to Google Sheet...';
        fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          body: JSON.stringify({ action: 'create_code', code, label, expires_at })
        })
          .then(r => r.json())
          .then(res => {
            if (!res || !res.ok) {
              acMsg.style.color = '#991B1B';
              acMsg.textContent = '✗ Failed to create code: ' + ((res && res.error) || 'Ensure Apps Script is deployed as a New version.');
              return;
            }
            acMsg.style.color = '#166534';
            acMsg.textContent = '✓ Access Code "' + code + '" saved to Google Sheet! Refreshing list...';
            document.getElementById('ac-code').value = '';
            loadDashboard();
          })
          .catch(() => {
            acMsg.style.color = '#991B1B';
            acMsg.textContent = '✗ Could not reach Apps Script. Verify your Web App URL and deployment.';
          });
      });

      function bindResetButtons(containerEl) {
        if (!containerEl) return;
        containerEl.querySelectorAll('.btn-admin-reset').forEach(btn => {
          btn.addEventListener('click', () => {
            const email = btn.getAttribute('data-email');
            const matric = btn.getAttribute('data-matric');
            const sendMail = confirm(\`Reset password for \${matric} (\${email})?\\n\\nClick OK to email a temporary password directly to the user (or Cancel to abort).\`);
            if (!sendMail) return;
            const url = EETTracker.getScriptUrl();
            fetch(url, {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain; charset=utf-8' },
              body: JSON.stringify({ action: 'admin_reset_password', email, matric, send_email: true })
            }).then(r => r.json()).then(res => {
              if (res && res.ok) {
                alert(\`✓ Password for \${matric} has been reset!\\nTemporary Password: \${res.temp_password}\\n(Email notification sent if the address is valid.)\`);
              } else {
                alert('✗ Reset failed: ' + ((res && res.error) || 'Server error.'));
              }
            });
          });
        });
      }

      function renderStudentsAndStaff(query = '') {
        const q = query.trim().toLowerCase();
        const filtered = allStudents.filter(s =>
          String(s.name).toLowerCase().includes(q) ||
          String(s.matric).toLowerCase().includes(q) ||
          String(s.studentClass).toLowerCase().includes(q)
        );
        if (allStudents.length === 0) {
          studentsTbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:#5B6675;">No registered students yet.</td></tr>';
        } else if (filtered.length === 0) {
          studentsTbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:#5B6675;">No students match your search query.</td></tr>';
        } else {
          studentsTbody.innerHTML = filtered.map((s, idx) => \`
            <tr>
              <td>\${idx + 1}</td>
              <td><strong>\${s.matric}</strong></td><td>\${s.name}</td>
              <td>\${s.email || '-'}</td><td>\${s.studentClass || '-'}</td><td>\${s.accessCode || '-'}</td>
              <td><button type="button" class="sim-btn btn-admin-reset" data-email="\${s.email || ''}" data-matric="\${s.matric}" style="padding:4px 9px; font-size:0.78rem; background:#0B2A4A; color:#FFF;">🔑 Reset Password</button></td>
            </tr>\`).join('');
          bindResetButtons(studentsTbody);
        }

        if (allStaff.length === 0) {
          staffTbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:#5B6675;">No registered admin or staff accounts found.</td></tr>';
        } else {
          staffTbody.innerHTML = allStaff.map((u, idx) => {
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
          bindResetButtons(staffTbody);
        }
      }

      function renderRecordsTable(query = '') {
        const q = query.trim().toLowerCase();
        const filtered = allRecords.filter(r =>
          String(r.matric).toLowerCase().includes(q) ||
          String(r.name).toLowerCase().includes(q) ||
          String(r.studentClass).toLowerCase().includes(q) ||
          String(r.topic).toLowerCase().includes(q)
        );
        if (allRecords.length === 0) {
          tbRecords.innerHTML = '<tr><td colspan="7" style="text-align:center; color:#5B6675;">No quiz or progress submissions yet.</td></tr>';
        } else if (filtered.length === 0) {
          tbRecords.innerHTML = '<tr><td colspan="7" style="text-align:center; color:#5B6675;">No records match your search query.</td></tr>';
        } else {
          tbRecords.innerHTML = filtered.slice().reverse().map(r => \`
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
          statusEl.textContent = '✗ Please enter a valid Google Apps Script Web App URL.';
          return;
        }
        EETTracker.setScriptUrl(url);
        statusEl.style.color = '#1F5FA8';
        statusEl.textContent = '⏳ Loading live data from Google Sheets...';

        EETTracker.fetchDashboardData()
          .then(data => {
            if (!data || !data.ok) throw new Error((data && data.error) || 'Invalid server response');
            const rawUsers = data.users || data.students || [];
            allStaff = rawUsers.filter(isStaffUser);
            allStudents = rawUsers.filter(u => !isStaffUser(u));
            allRecords = data.records || [];
            if (typeof data.codes === 'undefined') {
              acMsg.style.color = '#B45309';
              acMsg.textContent = '⚠️ Your Apps Script deployment is running an older version (missing Access_Codes tab). Copy Code.gs from Section 5 and deploy a New version!';
              allCodes = [];
            } else {
              allCodes = data.codes || [];
            }
            const classes = new Set(allStudents.map(s => s.studentClass).filter(Boolean));
            document.getElementById('kpi-students').textContent = allStudents.length;
            document.getElementById('kpi-records').textContent = allRecords.length;
            document.getElementById('kpi-classes').textContent = classes.size;
            renderCodesTable();
            renderStudentsAndStaff(filterInput.value);
            renderRecordsTable(filterRecordInput.value);
            statusEl.style.color = '#166534';
            statusEl.textContent = \`✓ Synced successfully! (\${allStudents.length} students, \${allStaff.length} admin/staff, \${allRecords.length} quiz/progress records)\`;
          })
          .catch(err => {
            statusEl.style.color = '#991B1B';
            statusEl.textContent = '✗ Failed to load data: ' + err;
          });
      }

      document.getElementById('btn-save-gs').addEventListener('click', loadDashboard);
      document.getElementById('btn-reload-all').addEventListener('click', loadDashboard);
      filterInput.addEventListener('input', (e) => renderStudentsAndStaff(e.target.value));
      filterRecordInput.addEventListener('input', (e) => renderRecordsTable(e.target.value));

      document.getElementById('btn-copy-invite').addEventListener('click', () => {
        const url = urlInput.value.trim();
        if (!url || !url.startsWith('https://script.google.com/')) {
          alert('Please paste and save your Google Apps Script Web App URL first!');
          return;
        }
        const base = window.location.origin + window.location.pathname.replace('lecturer_dashboard.html', 'login.html');
        const invite = base + '?api=' + encodeURIComponent(url);
        if (navigator.clipboard) {
          navigator.clipboard.writeText(invite).then(() => {
            statusEl.style.color = '#166534';
            statusEl.textContent = '✓ Student Registration Link (Auto-Sync Google Sheet) copied! Share it in your class WhatsApp group.';
          });
        } else {
          prompt('Copy this registration link for students:', invite);
        }
      });

      document.getElementById('btn-copy-codegs').addEventListener('click', () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(CODE_GS_SOURCE).then(() => {
            const b = document.getElementById('btn-copy-codegs');
            b.textContent = '✓ Code.gs Copied!';
            setTimeout(() => { b.textContent = '📋 Copy Code.gs'; }, 2200);
          });
        }
      });

      document.getElementById('btn-export-csv').addEventListener('click', () => {
        if (allStudents.length === 0) { alert('No student data to export.'); return; }
        const header = 'Registered At,Matric No,Full Name,Email,Class,Access Code,Last Active';
        const lines = allStudents.map(s => [s.registeredAt, s.matric, '"' + String(s.name).replace(/"/g, '""') + '"', s.email || '', s.studentClass || '', s.accessCode || '', s.lastActive || ''].join(','));
        const blob = new Blob([header + '\\n' + lines.join('\\n')], { type: 'text/csv;charset=utf-8;' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'DJJ20263_Registered_Students.csv';
        a.click();
      });

      document.getElementById('btn-export-records-csv').addEventListener('click', () => {
        if (allRecords.length === 0) { alert('No progress or quiz records to export.'); return; }
        const header = 'Submitted At,Matric No,Student Name,Class,Topic,Progress (%),Score';
        const lines = allRecords.map(r => [r.timestamp || '', r.matric, '"' + String(r.name).replace(/"/g, '""') + '"', r.studentClass || '', '"' + String(r.topic).replace(/"/g, '""') + '"', r.progress, '"' + String(r.score).replace(/"/g, '""') + '"'].join(','));
        const blob = new Blob([header + '\\n' + lines.join('\\n')], { type: 'text/csv;charset=utf-8;' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'DJJ20263_Progress_Quiz_Records.csv';
        a.click();
      });

      if (savedUrl) loadDashboard();
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, '..', 'lecturer_dashboard.html'), html, 'utf8');
console.log('Generated lecturer_dashboard.html (100% English + Separate Student/Staff Tables) successfully.');
