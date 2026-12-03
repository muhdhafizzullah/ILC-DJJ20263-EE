const fs = require('fs');
const path = require('path');
const { getHead, getHeader, getFooter, getCommonScripts } = require('./build_helpers');

const html = `${getHead('Applied Extensions Directory (Integrated into Topics 1–5)')}
<body>
  ${getHeader('')}

  <div class="page-wrapper" style="max-width:980px; margin:2rem auto; padding:0 1.25rem; display:block;">
    <main class="content-area">
      <div class="topic-header">
        <span class="topic-badge">DJJ20263 • INTEGRATED CURRICULUM</span>
        <h1 class="topic-title">All Applied Extensions Are Now Integrated Into Topics 1–5</h1>
        <p class="topic-meta">To ensure every engineering concept connects seamlessly with your syllabus and eBook, all former Extra Notes modules have been embedded directly inside their matching topics below:</p>
      </div>

      <div class="topics-grid" style="margin-top:1.25rem;">
        <a href="topic1.html#sec-3phase" class="topic-card">
          <div class="card-top"><span class="card-badge">Topic 1.0</span><span class="card-weeks">Sections 1.5 &amp; 1.6</span></div>
          <div class="card-heading">Single-Phase vs 3-Phase (Star Y / Delta &Delta;) &amp; Power Factor Correction</div>
          <div class="card-summary">Live 120&deg; 3-phase waveform canvas, line vs phase voltage/current, TNB 0.85 PF tariff, and capacitor bank sizing.</div>
          <div style="font-size:0.85rem; font-weight:700; color:#1F5FA8; margin-top:auto;">Go to Topic 1.5 &rarr;</div>
        </a>

        <a href="topic2.html#sec-dc-vs-ac" class="topic-card">
          <div class="card-top"><span class="card-badge">Topic 2.0</span><span class="card-weeks">Sections 2.5 – 2.10</span></div>
          <div class="card-heading">DC vs AC, R–C / R–L / R–L–C (4 Topologies) &amp; 24-Topology Reference Studio</div>
          <div class="card-summary">AC impedance formulas, 12 worked examples, and the 🔒 Fixed-Value Interactive Circuit Reference Studio (24 locked combinations).</div>
          <div style="font-size:0.85rem; font-weight:700; color:#1F5FA8; margin-top:auto;">Go to Topic 2.5 &rarr;</div>
        </a>

        <a href="topic3.html#sec-starters" class="topic-card">
          <div class="card-top"><span class="card-badge">Topic 3.0</span><span class="card-weeks">Sections 3.5 &amp; 3.6</span></div>
          <div class="card-heading">Motor Starters (DOL vs Star–Delta) &amp; VFD Affinity Laws</div>
          <div class="card-summary">3-phase induction motor inrush current reduction (1/3 torque &amp; current), VFD 3-stage architecture, and cubic pump/fan energy savings.</div>
          <div style="font-size:0.85rem; font-weight:700; color:#1F5FA8; margin-top:auto;">Go to Topic 3.5 &rarr;</div>
        </a>

        <a href="topic5.html#sec-protection" class="topic-card">
          <div class="card-top"><span class="card-badge">Topic 5.0</span><span class="card-weeks">Sections 5.4 &amp; 5.5</span></div>
          <div class="card-heading">Electrical Protection (Fuse/MCB/RCCB/PE) &amp; Malaysian Cable Sizing</div>
          <div class="card-summary">Workshop Distribution Board safety chain (30 mA RCCB, MCB Types B/C/D, Earthing) and MS IEC 60364 copper cable sizing table.</div>
          <div style="font-size:0.85rem; font-weight:700; color:#1F5FA8; margin-top:auto;">Go to Topic 5.4 &rarr;</div>
        </a>
      </div>
    </main>
  </div>

  ${getFooter()}
  ${getCommonScripts()}
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      EETTracker.init();
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, '..', 'circuits_lab.html'), html, 'utf8');
console.log('Generated circuits_lab.html (redirect directory to Topics 1, 2, 3, 5) successfully.');
