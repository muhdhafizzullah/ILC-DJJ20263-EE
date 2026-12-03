/*
 * DJJ20263 - Electrical & Electronic Technology (PMM)
 * Zero-Flash Pre-Paint Auth Gate & Unified Session Manager
 */
(function() {
  var cfg = window.EET_AUTH_CONFIG || {
    PROFILE_KEY: 'djj20263_student_profile',
    ENDPOINT_KEY: 'djj20263_google_script_url',
    DEFAULT_WEB_APP_URL: ''
  };

  // Auto-save ?api= Web App URL if provided in invite link
  try {
    if (window.location && window.location.search) {
      var apiParam = new URLSearchParams(window.location.search).get('api');
      if (apiParam && apiParam.indexOf('https://script.google.com/') === 0) {
        localStorage.setItem(cfg.ENDPOINT_KEY, apiParam);
        window.__eet_api_synced = true;
      }
    }
  } catch (e) {}

  function getSession() {
    try {
      var raw = localStorage.getItem(cfg.PROFILE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return window.__eet_memory_profile || null;
  }

  function setSession(profile) {
    try {
      if (profile) localStorage.setItem(cfg.PROFILE_KEY, JSON.stringify(profile));
      else localStorage.removeItem(cfg.PROFILE_KEY);
    } catch (e) {}
    window.__eet_memory_profile = profile;
  }

  function isStaffOrAdmin(p) {
    var s = p || getSession();
    return !!(s && (s.role === 'admin' || s.role === 'staff'));
  }

  function isAdmin(p) {
    var s = p || getSession();
    return !!(s && s.role === 'admin');
  }

  function getApiUrl() {
    try {
      var u = localStorage.getItem(cfg.ENDPOINT_KEY);
      if (u) return u;
    } catch (e) {}
    return cfg.DEFAULT_WEB_APP_URL || '';
  }

  function setApiUrl(url) {
    try {
      localStorage.setItem(cfg.ENDPOINT_KEY, url);
    } catch (e) {}
  }

  async function sha256Hex(str) {
    var buf = new TextEncoder().encode(str);
    var hashBuf = await crypto.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(hashBuf))
      .map(function(b) { return b.toString(16).padStart(2, '0'); })
      .join('');
  }

  function logout() {
    setSession(null);
    window.location.replace('login.html');
  }

  // Zero-Flash Pre-Paint Gate (runs immediately in <head>)
  var pageName = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var isLoginPage = (pageName === 'login.html');
  var isDashboardPage = (pageName === 'lecturer_dashboard.html');

  if (!isLoginPage) {
    var gateStyle = document.createElement('style');
    gateStyle.id = 'eet-auth-gate-style';
    gateStyle.textContent = 'body { display: none !important; }';
    document.head.appendChild(gateStyle);

    var session = getSession();
    var allowed = false;

    if (isDashboardPage) {
      if (isStaffOrAdmin(session)) {
        allowed = true;
      } else {
        window.location.replace(session ? 'index.html' : 'login.html#staff');
      }
    } else {
      if (session && (session.matric || isStaffOrAdmin(session))) {
        allowed = true;
      } else {
        var target = (window.location.pathname.split('/').pop() || 'index.html') + window.location.search + window.location.hash;
        window.location.replace('login.html?next=' + encodeURIComponent(target));
      }
    }

    if (allowed) {
      gateStyle.remove();
    }
  }

  window.EETAuth = {
    getSession: getSession,
    setSession: setSession,
    isStaffOrAdmin: isStaffOrAdmin,
    isAdmin: isAdmin,
    getApiUrl: getApiUrl,
    setApiUrl: setApiUrl,
    sha256Hex: sha256Hex,
    logout: logout
  };
})();
