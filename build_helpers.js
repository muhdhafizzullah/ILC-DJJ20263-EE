const fs = require('fs');
const path = require('path');

function getHead(title, extraStyle = '') {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} | DJJ20263 – Electrical &amp; Electronic Technology</title>
  <link rel="stylesheet" href="assets/css/style.css">
  <link rel="stylesheet" href="assets/css/components.css">
  <link rel="stylesheet" href="assets/css/eet-extras.css">
  <script>
    (function() {
      try {
        var raw = localStorage.getItem('djj20263_student_profile');
        var p = raw ? JSON.parse(raw) : null;
        if (!p || (!p.matric && p.role !== 'admin' && p.role !== 'staff')) {
          document.documentElement.style.display = 'none';
          var target = (window.location.pathname.split('/').pop() || 'index.html') + window.location.search + window.location.hash;
          window.location.replace('login.html?next=' + encodeURIComponent(target));
        }
      } catch (e) {
        document.documentElement.style.display = 'none';
        window.location.replace('login.html');
      }
    })();
  </script>
  ${extraStyle ? `<style>${extraStyle}</style>` : ''}
</head>`;
}

function getHeader(activePage = '') {
  return `
  <a href="#main-content" class="skip-link" style="position:absolute;left:-9999px;top:0;background:#14304E;color:#FFF;padding:8px 14px;z-index:9999;" onfocus="this.style.left='8px'" onblur="this.style.left='-9999px'">Skip to main content</a>
  <header class="site-header">
    <div class="header-container">
      <a href="index.html" class="header-brand">
        <div class="header-title-box">
          <h1>DJJ20263 – Electrical &amp; Electronic Technology</h1>
          <div class="header-subtitle">Interactive Learning Course • Department of Mechanical Engineering • Politeknik Merlimau Melaka</div>
        </div>
      </a>
      <div class="header-right">
        <div class="header-search">
          <input type="text" id="global-search-input" class="search-input" placeholder="Search notes (Press /)..." aria-label="Search notes">
          <span class="search-icon">🔍</span>
        </div>
        <img src="assets/img/pmm-logo.png" alt="Politeknik Merlimau Melaka Logo" class="header-logo">
      </div>
    </div>
  </header>
  <nav class="nav-bar">
    <div class="nav-container">
      <ul class="nav-links">
        <li><a href="index.html" class="${activePage === 'home' ? 'active' : ''}">Overview</a></li>
        <li><a href="topic1.html" class="${activePage === 'topic1' ? 'active' : ''}">Topic 1: Intro E&amp;E</a></li>
        <li><a href="topic2.html" class="${activePage === 'topic2' ? 'active' : ''}">Topic 2: Electromagnetism</a></li>
        <li><a href="topic3.html" class="${activePage === 'topic3' ? 'active' : ''}">Topic 3: Motor &amp; Gen</a></li>
        <li><a href="topic4.html" class="${activePage === 'topic4' ? 'active' : ''}">Topic 4: Automation</a></li>
        <li><a href="topic5.html" class="${activePage === 'topic5' ? 'active' : ''}">Topic 5: Practical</a></li>
        <li><a href="circuits_lab.html" class="${activePage === 'circuits' ? 'active' : ''}" style="color:#7DD3FC; font-weight:700;">⚡ Circuits &amp; RLC Lab</a></li>
        <li><a href="interactive_slides.html" style="color:#E1AB37; font-weight:700;">📡 Live Slides</a></li>
        <li><a href="glossary.html" class="${activePage === 'glossary' ? 'active' : ''}">Glossary</a></li>
        <li><a href="login.html" style="color:#93C5FD; font-weight:700;">🔐 Login Pelajar</a></li>
      </ul>
    </div>
  </nav>

  <!-- Student Status Bar -->
  <div class="student-bar-wrapper">
    <div class="student-bar-container" id="student-status-bar">
      <div class="student-info">
        <span>👤 Menyemak profil pelajar...</span>
      </div>
    </div>
  </div>`;
}

function getFooter() {
  return `
  <footer class="site-footer">
    <div class="footer-container">
      <div class="footer-code">DJJ20263 – Electrical and Electronic Technology | Politeknik Merlimau Melaka</div>
      <div>Department of Mechanical Engineering (JKM) • Signed Course Outline Dated 04.08.2025 • Credit Value: 3</div>
      <div class="footer-sub">Interactive Learning Course • Mobile-First • Google Sites Embed Ready</div>
    </div>
  </footer>

  <!-- Search Modal -->
  <div id="search-modal" class="search-modal">
    <div class="search-modal-box">
      <div class="search-modal-header">
        <span>🔍</span>
        <input type="text" id="modal-search-input" class="search-modal-input" placeholder="Type keyword to search topics, formulas, symbols, and glossary...">
        <button id="modal-search-close" class="search-modal-close" aria-label="Close search">&times;</button>
      </div>
      <ul id="modal-search-results" class="search-results-list"></ul>
    </div>
  </div>`;
}

function formatWorkedExample({ id, title, level, problem, given, required, formula, steps, answer, interpretation }) {
  const lvlClass = level === 'Basic' ? 'level-basic' : (level === 'Intermediate' ? 'level-inter' : 'level-chal');
  return `
  <div class="worked-example" id="${id}">
    <div class="we-header">
      <span class="we-title">Worked Example: ${title} <span class="auth-badge badge-example">Lecturer-Created Example</span></span>
      <span class="we-level ${lvlClass}">${level}</span>
    </div>
    <div class="we-body">
      <div class="we-problem">${problem}</div>
      <button type="button" class="we-steps-toggle">Show Step-by-Step Solution</button>
      <div class="we-solution">
        <div class="we-grid">
          <div class="we-box"><strong>Given (with Units &amp; Conversions)</strong>${given}</div>
          <div class="we-box"><strong>Required</strong>${required}</div>
          <div class="we-box"><strong>Formula</strong>${formula}</div>
        </div>
        <div class="we-box" style="margin-bottom:0.5rem;">
          <strong>Step-by-Step Calculation</strong>
          ${steps}
        </div>
        <div class="we-ans">Final Answer: ${answer}</div>
        <div class="we-interp"><strong>Engineering Interpretation:</strong> ${interpretation}</div>
      </div>
    </div>
  </div>`;
}

function formatSyncCard(topicId) {
  return `
  <div class="card-sync-progress">
    <div class="sync-info">
      <strong>📤 Hantar Rekod Kemajuan &amp; Markah ke Pensyarah</strong>
      <span>Klik untuk menghantar status penyiapan Topik ${topicId}.0 dan markah kuiz anda ke Google Sheet pensyarah.</span>
      <div id="sync-status-${topicId}" class="sync-status-msg"></div>
    </div>
    <button type="button" class="btn-send-progress" id="btn-sync-${topicId}">
      <span>📤 Hantar Kemajuan ke Pensyarah</span>
    </button>
  </div>`;
}

function getCommonScripts() {
  return `
  <script src="assets/js/search-data.js"></script>
  <script src="assets/js/tracker.js"></script>
  <script src="assets/js/quiz.js"></script>
  <script src="assets/js/simulators.js"></script>
  <script src="assets/js/labs-canvas.js"></script>
  <script src="assets/js/calc-checker.js"></script>
  <script src="assets/js/app.js"></script>`;
}

module.exports = {
  getHead,
  getHeader,
  getFooter,
  formatWorkedExample,
  formatSyncCard,
  getCommonScripts
};
