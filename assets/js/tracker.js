/**
 * Progress Tracker & Student Cloud Sync for DJJ20263 Electrical & Electronic Technology
 * Politeknik Merlimau Melaka (PMM)
 * Supports Local Persistence + Google Sheets Live Sync (doPost) & Resume (doGet)
 */

const EETTracker = (function() {
  const STORAGE_KEY = 'djj20263_progress_v2025';
  const PROFILE_KEY = 'djj20263_student_profile';
  const ENDPOINT_KEY = 'djj20263_google_script_url';

  let googleScriptUrl = 'https://script.google.com/macros/s/AKfycbzyqMinna8Q8riamGqnuskBXo4JR-19wZFWuN_zg6l734vY0aA67VH_0cldyS2kOUjA/exec';

  // Auto-save Google Apps Script Web App URL if passed via ?api=https://script.google.com/...
  try {
    if (typeof window !== 'undefined' && window.location && window.location.search) {
      const apiParam = new URLSearchParams(window.location.search).get('api');
      if (apiParam && apiParam.startsWith('https://script.google.com/')) {
        localStorage.setItem(ENDPOINT_KEY, apiParam);
        googleScriptUrl = apiParam;
      }
    }
  } catch (e) {}

  function getStorageData() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : {};
      }
    } catch (e) {
      console.warn('localStorage is blocked; running in memory.', e);
    }
    return window.__eet_memory_store || {};
  }

  function setStorageData(data) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      }
    } catch (e) {
      window.__eet_memory_store = data;
    }
  }

  function getProfile() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const p = localStorage.getItem(PROFILE_KEY);
        if (p) return JSON.parse(p);
      }
    } catch (e) {}
    return window.__eet_memory_profile || null;
  }

  function setProfile(profile) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        if (profile) localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
        else localStorage.removeItem(PROFILE_KEY);
      }
    } catch (e) {}
    window.__eet_memory_profile = profile;
    updateStudentBar();
  }

  function getScriptUrl() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const url = localStorage.getItem(ENDPOINT_KEY);
        if (url) return url;
      }
    } catch (e) {}
    return googleScriptUrl || '';
  }

  function setScriptUrl(url) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(ENDPOINT_KEY, url);
      }
    } catch (e) {}
    googleScriptUrl = url;
  }

  function isStaffOrAdmin() {
    const p = getProfile();
    return !!(p && (p.role === 'admin' || p.role === 'staff'));
  }

  function updateStudentBar() {
    const bar = document.getElementById('student-status-bar');
    if (!bar) return;

    const profile = getProfile();
    if (profile && (profile.role === 'admin' || profile.role === 'staff')) {
      bar.innerHTML = `
        <div class="student-info">
          <span style="background:#E0A526; color:#0B2A4A; font-weight:800; padding:2px 9px; border-radius:999px; font-size:0.78rem;">🛡️ ${profile.role === 'admin' ? 'ADMIN' : 'STAF / PENSYARAH'}</span>
          <span class="student-badge-logged">${profile.name} (${profile.matric || 'JKM PMM'})</span>
        </div>
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <a href="lecturer_dashboard.html" class="btn-auth-action" style="background:#16A34A; color:#FFFFFF; text-decoration:none; font-weight:700;">📊 Dashboard Staf</a>
          <a href="interactive_slides.html" class="btn-auth-action" style="background:#E0A526; color:#0B2A4A; text-decoration:none; font-weight:700;">📡 Live Slides</a>
          <button type="button" class="btn-auth-action" id="btn-change-student">Log Keluar</button>
        </div>
      `;
      const changeBtn = document.getElementById('btn-change-student');
      if (changeBtn) {
        changeBtn.addEventListener('click', () => {
          if (confirm('Log keluar daripada sesi Admin / Staf?')) {
            setProfile(null);
            window.location.href = 'login.html';
          }
        });
      }
    } else if (profile && profile.matric) {
      bar.innerHTML = `
        <div class="student-info">
          <span>👤 Pelajar:</span>
          <span class="student-badge-logged">${profile.name} (${profile.matric})</span>
          <span style="color:#A0B8D0;">• Kelas: <strong>${profile.studentClass}</strong></span>
        </div>
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <button type="button" class="btn-auth-action" id="btn-change-student">Tukar / Log Keluar</button>
        </div>
      `;
      const changeBtn = document.getElementById('btn-change-student');
      if (changeBtn) {
        changeBtn.addEventListener('click', () => {
          if (confirm('Adakah anda ingin menukar profil / log keluar pada peranti ini?')) {
            setProfile(null);
            window.location.replace('login.html');
          }
        });
      }
    } else {
      bar.innerHTML = `
        <div class="student-info">
          <span>⚠️ Anda belum log masuk (Pelajar / Staf DJJ20263).</span>
        </div>
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <button type="button" class="btn-auth-action" id="btn-open-register">Daftar / Log Masuk</button>
          <a href="login.html#staff" class="btn-auth-action" style="background:#E0A526; color:#0B2A4A; text-decoration:none; font-weight:700;">🛡️ Login Staf/Admin</a>
        </div>
      `;
      const regBtn = document.getElementById('btn-open-register');
      if (regBtn) regBtn.addEventListener('click', () => showAuthModal('register'));
    }
  }

  function showAuthModal(defaultTab = 'register') {
    let modal = document.getElementById('auth-modal');
    if (!modal) modal = createAuthModalElement();
    modal.classList.add('active');
    switchAuthTab(defaultTab);
  }

  function hideAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.remove('active');
  }

  function switchAuthTab(tab) {
    const tabReg = document.getElementById('tab-btn-register');
    const tabLog = document.getElementById('tab-btn-login');
    const panelReg = document.getElementById('panel-register');
    const panelLog = document.getElementById('panel-login');
    if (!tabReg || !panelReg) return;

    if (tab === 'register') {
      tabReg.classList.add('active'); tabLog.classList.remove('active');
      panelReg.classList.add('active'); panelLog.classList.remove('active');
    } else {
      tabLog.classList.add('active'); tabReg.classList.remove('active');
      panelLog.classList.add('active'); panelReg.classList.remove('active');
    }
  }

  function createAuthModalElement() {
    const div = document.createElement('div');
    div.id = 'auth-modal';
    div.className = 'auth-modal';
    div.innerHTML = `
      <div class="auth-box">
        <div class="auth-header">
          <h3>Profil Pelajar DJJ20263</h3>
          <button type="button" id="auth-modal-close" style="background:none; border:none; color:#FFF; font-size:1.4rem; cursor:pointer;">&times;</button>
        </div>
        <div class="auth-tabs">
          <button type="button" class="auth-tab-btn active" id="tab-btn-register">Daftar Baharu</button>
          <button type="button" class="auth-tab-btn" id="tab-btn-login">Log Masuk / Resume</button>
        </div>
        <div class="auth-body">
          <div class="auth-tab-panel active" id="panel-register">
            <form id="form-register-student">
              <div class="form-group">
                <label for="reg-name">Nama Penuh Pelajar:</label>
                <input type="text" id="reg-name" class="form-input" placeholder="Contoh: Muhammad Amirul bin Rosli" required>
              </div>
              <div class="form-group">
                <label for="reg-matric">No. Pendaftaran (Matrik):</label>
                <input type="text" id="reg-matric" class="form-input" placeholder="Contoh: 14DKM25F1001" style="text-transform:uppercase;" required>
              </div>
              <div class="form-group">
                <label for="reg-class">Kelas / Seksyen:</label>
                <input type="text" id="reg-class" class="form-input" placeholder="Contoh: DKM2A / DKM2B" style="text-transform:uppercase;" required>
              </div>
              <button type="submit" class="btn-submit-auth">Simpan &amp; Mulakan Pembelajaran</button>
            </form>
          </div>
          <div class="auth-tab-panel" id="panel-login">
            <p style="font-size:0.875rem; color:#4A5B70; margin-bottom:1rem;">
              Masukkan No. Pendaftaran anda untuk memuat semula (resume) rekod pembelajaran di peranti ini:
            </p>
            <form id="form-login-student">
              <div class="form-group">
                <label for="login-matric">No. Pendaftaran (Matrik):</label>
                <input type="text" id="login-matric" class="form-input" placeholder="Contoh: 14DKM25F1001" style="text-transform:uppercase;" required>
              </div>
              <div class="form-group">
                <label for="login-name">Nama Penuh (Pilihan):</label>
                <input type="text" id="login-name" class="form-input" placeholder="Nama anda">
              </div>
              <button type="submit" class="btn-submit-auth">Log Masuk &amp; Resume</button>
              <div id="login-msg" style="margin-top:0.75rem; font-size:0.85rem; font-weight:600;"></div>
            </form>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(div);

    document.getElementById('auth-modal-close').addEventListener('click', hideAuthModal);
    document.getElementById('tab-btn-register').addEventListener('click', () => switchAuthTab('register'));
    document.getElementById('tab-btn-login').addEventListener('click', () => switchAuthTab('login'));

    document.getElementById('form-register-student').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('reg-name').value.trim();
      const matric = document.getElementById('reg-matric').value.trim().toUpperCase();
      const studentClass = document.getElementById('reg-class').value.trim().toUpperCase();
      if (!name || !matric) return;
      setProfile({ name, matric, studentClass });
      hideAuthModal();
    });

    document.getElementById('form-login-student').addEventListener('submit', (e) => {
      e.preventDefault();
      const matric = document.getElementById('login-matric').value.trim().toUpperCase();
      const name = document.getElementById('login-name').value.trim() || 'Pelajar';
      const msg = document.getElementById('login-msg');
      if (!matric) return;
      const scriptUrl = getScriptUrl();
      if (scriptUrl) {
        msg.textContent = 'Menyemak rekod...';
        fetch(`${scriptUrl}?matric=${encodeURIComponent(matric)}`)
          .then(res => res.json())
          .then(data => {
            setProfile({ name, matric, studentClass: 'PMM' });
            msg.textContent = data.found ? `✓ ${data.records.length} rekod ditemui!` : '✓ Profil diaktifkan.';
            setTimeout(() => hideAuthModal(), 900);
          })
          .catch(() => { setProfile({ name, matric, studentClass: 'PMM' }); hideAuthModal(); });
      } else {
        setProfile({ name, matric, studentClass: 'PMM' });
        hideAuthModal();
      }
    });

    return div;
  }

  return {
    getProfile, setProfile, isStaffOrAdmin, getScriptUrl, setScriptUrl, showAuthModal,

    getStoredTopicPct: function(topicId, totalSections) {
      const data = getStorageData();
      const tData = data[String(topicId)] || {};
      const done = Object.values(tData).filter(Boolean).length;
      if (!totalSections) return 0;
      return Math.min(100, Math.round((done / totalSections) * 100));
    },

    setSectionDone: function(topicId, sectionId, isDone) {
      const data = getStorageData();
      if (!data[topicId]) data[topicId] = {};
      data[topicId][sectionId] = !!isDone;
      setStorageData(data);
      this.updateUI(topicId);
    },

    getTopicProgress: function(topicId) {
      const uniqueSections = new Set();
      document.querySelectorAll(`input.section-chk[data-topic="${topicId}"]`).forEach(cb => {
        uniqueSections.add(cb.getAttribute('data-section'));
      });
      if (uniqueSections.size === 0) return 0;
      const data = getStorageData();
      const topicData = data[topicId] || {};
      let doneCount = 0;
      uniqueSections.forEach(secId => { if (topicData[secId]) doneCount++; });
      return Math.round((doneCount / uniqueSections.size) * 100);
    },

    registerStudentToCloud: function(profile, accessCode = 'EET2026') {
      const scriptUrl = getScriptUrl();
      if (!scriptUrl || !profile || !profile.matric) return Promise.resolve({ local: true });
      const payload = {
        action: 'register',
        course: 'DJJ20263',
        matric: profile.matric,
        name: profile.name,
        studentClass: profile.studentClass,
        accessCode: accessCode
      };
      return fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(() => ({ success: true })).catch(() => ({ local: true }));
    },

    fetchDashboardData: function() {
      const scriptUrl = getScriptUrl();
      if (!scriptUrl) return Promise.reject('Google Apps Script URL belum ditetapkan.');
      return fetch(`${scriptUrl}?action=list`).then(res => res.json());
    },

    sendProgressToCloud: function(topicId, scoreString = '') {
      const profile = getProfile();
      if (!profile || !profile.matric) {
        showAuthModal('register');
        return Promise.reject('Profile required');
      }
      const scriptUrl = getScriptUrl();
      const progress = this.getTopicProgress(topicId);
      const payload = {
        course: 'DJJ20263',
        matric: profile.matric,
        name: profile.name,
        studentClass: profile.studentClass,
        topic: 'Topic ' + topicId,
        progress: progress,
        score: scoreString || 'Selesai Belajar'
      };
      if (!scriptUrl) {
        const newUrl = prompt('Sila masukkan Web App URL Google Apps Script pensyarah:\n(Masukkan sekali sahaja, ia akan disimpan pada pelayar ini)', '');
        if (newUrl && newUrl.startsWith('http')) {
          setScriptUrl(newUrl);
          return this.sendProgressToCloud(topicId, scoreString);
        }
        return Promise.resolve({ local: true });
      }
      return fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(() => ({ success: true }));
    },

    updateUI: function(topicId) {
      const data = getStorageData();
      document.querySelectorAll(`input.section-chk[data-topic="${topicId}"]`).forEach(cb => {
        const secId = cb.getAttribute('data-section');
        cb.checked = !!(data[topicId] && data[topicId][secId]);
      });
      const pct = this.getTopicProgress(topicId);
      const textElem = document.getElementById(`progress-text-${topicId}`);
      const barElem = document.getElementById(`progress-bar-${topicId}`);
      if (textElem) textElem.textContent = `${pct}%`;
      if (barElem) barElem.style.width = `${pct}%`;
    },

    init: function(topicId) {
      updateStudentBar();

      // Auto-prompt student login/registration on first visit (matching DJJ40352)
      const profile = getProfile();
      if (!profile && !window.location.pathname.endsWith('login.html')) {
        setTimeout(() => {
          showAuthModal('register');
        }, 700);
      }

      const data = getStorageData();
      document.querySelectorAll('input.section-chk').forEach(cb => {
        const tId = cb.getAttribute('data-topic');
        const sId = cb.getAttribute('data-section');
        if (data[tId] && data[tId][sId]) cb.checked = true;
        cb.addEventListener('change', (e) => this.setSectionDone(tId, sId, e.target.checked));
      });
      if (topicId) {
        this.updateUI(topicId);
        const syncBtn = document.getElementById(`btn-sync-${topicId}`);
        const statusMsg = document.getElementById(`sync-status-${topicId}`);
        if (syncBtn) {
          syncBtn.addEventListener('click', () => {
            syncBtn.disabled = true;
            syncBtn.textContent = '⏳ Menghantar...';
            this.sendProgressToCloud(topicId)
              .then((res) => {
                syncBtn.disabled = false;
                syncBtn.textContent = res.local ? '✓ Disimpan Secara Lokal' : '✓ Rekod Dihantar!';
                if (statusMsg) {
                  statusMsg.textContent = res.local
                    ? '✓ Rekod disimpan pada peranti anda. Tetapkan URL Google Apps Script untuk penghantaran awan.'
                    : '✓ Rekod kemajuan berjaya dihantar ke Google Sheet pensyarah!';
                  statusMsg.style.color = '#2E7D32';
                }
                setTimeout(() => { syncBtn.textContent = '📤 Hantar Kemajuan ke Pensyarah'; }, 3000);
              })
              .catch(() => {
                syncBtn.disabled = false;
                syncBtn.textContent = '📤 Hantar Kemajuan ke Pensyarah';
              });
          });
        }
      }
    }
  };
})();
