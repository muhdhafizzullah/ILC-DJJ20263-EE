const fs = require('fs');
const path = require('path');
const { getHead, getHeader, getFooter, formatWorkedExample, getCommonScripts } = require('./build_helpers');
const { svgSeries, svgParallel, svgSeriesParallel, svgParallelSeries } = require('./build_circuit_svgs');
const { REF_CASES } = require('./build_ref_studio_data');

const html = `${getHead('Extra Notes: Applied Electrical Circuits & Field Reference')}
<body>
  ${getHeader('circuits')}

  <div class="page-wrapper">
    <aside class="sidebar">
      <div class="sidebar-title"><span>Extra Notes Contents</span></div>
      <ul class="toc-list">
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-topo" class="toc-link">1. Series, Parallel &amp; Combination Topologies</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-examples" class="toc-link">2. Pure R, L &amp; C Quick Worked Examples</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-dc-vs-ac" class="toc-link">3. DC vs AC Behaviour (R–C, R–L &amp; R–L–C)</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-rlc-formulas" class="toc-link">4. AC Impedance Formulas Overview</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-rc-circuits" class="toc-link">5. R–C Circuits (4 Topologies &amp; 4 Examples)</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-rl-circuits" class="toc-link">6. R–L Circuits (4 Topologies &amp; 4 Examples)</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-rlc-circuits" class="toc-link">7. R–L–C Circuits (4 Topologies &amp; 4 Examples)</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-live-calc" class="toc-link">8. Interactive R / L / R-L / R-C / R-L-C Explorer</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-3phase" class="toc-link">9. Single-Phase vs 3-Phase (Star Y &amp; Delta &Delta;)</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-pfc" class="toc-link">10. Power Factor Correction (PFC) &amp; Tariff</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-protection" class="toc-link">11. Protection: Fuse, MCB, RCCB &amp; Earthing</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-starters" class="toc-link">12. Motor Starters: DOL vs Star–Delta (Y–&Delta;)</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-vfd-cables" class="toc-link">13. VFD Inverter Basics &amp; Cable Sizing Guide</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-paper-check" class="toc-link">14. ✍️ Paper-Work Practice &amp; Upload Checker</a></div></li>
      </ul>
    </aside>

    <main class="content-area">
      <div class="topic-header">
        <span class="topic-badge">Extra Notes &amp; Applied Field Reference • Beyond Core Syllabus</span>
        <h1 class="topic-title">Extra Notes: Applied Circuits &amp; Industrial Power</h1>
        <p class="topic-meta">Supplementary engineering notes covering important real-world electrical topics not deeply covered in the core DJJ20263 syllabus — designed for mechanical engineering students preparing for industrial workshops, plant maintenance, and academic reference.</p>
      </div>

      <div class="callout-box callout-info" style="margin-bottom:1.4rem;">
        <strong>📘 Academic Purpose of Extra Notes:</strong>
        Core examination outcomes are covered in <strong>Topics 1.0–5.0</strong>. This <strong>Extra Notes</strong> hub collects practical, field-essential topics for mechanical engineers on site: <em>Combination Circuits (R, L, C)</em>, <em>DC vs AC Behaviour</em>, <em>AC R–C / R–L / R–L–C Impedance</em>, <em>Single-Phase vs Three-Phase (Star Y / Delta &Delta;)</em>, <em>Power Factor Correction</em>, <em>Electrical Protection &amp; Earthing</em>, <em>DOL vs Star–Delta Motor Starters</em>, and <em>VFD Basics &amp; Cable Sizing</em>.
      </div>

      <!-- SECTION 1: TOPOLOGIES -->
      <section id="sec-topo" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">1. Four Fundamental Circuit Topologies <span class="auth-badge badge-official">Syllabus 1.4 &amp; 2.4</span></h2>
          </div>
        </div>
        <div class="section-body">
          <div class="diagram-frame">
            <svg viewBox="0 0 700 220" width="700" height="220" role="img" aria-label="Series, Parallel, Series-Parallel, and Parallel-Series Circuit Topologies">
              <!-- 1. SERIES -->
              <rect x="8" y="10" width="160" height="200" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="88" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#0B2A4A">1. SERIES</text>
              <line x1="28" y1="80" x2="48" y2="80" stroke="#0B2A4A" stroke-width="2"/>
              <rect x="48" y="72" width="32" height="16" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="80" y1="80" x2="96" y2="80" stroke="#0B2A4A" stroke-width="2"/>
              <rect x="96" y="72" width="32" height="16" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="128" y1="80" x2="148" y2="80" stroke="#0B2A4A" stroke-width="2"/>
              <text x="64" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="#0B2A4A">Z1</text>
              <text x="112" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="#0B2A4A">Z2</text>
              <text x="88" y="145" text-anchor="middle" font-size="10.5" fill="#1F5FA8" font-weight="700">Same Current (I)</text>
              <text x="88" y="165" text-anchor="middle" font-size="10.5" fill="#4A5B70">Z_T = Z1 + Z2</text>
              <text x="88" y="185" text-anchor="middle" font-size="10" fill="#4A5B70">V_T = V1 + V2</text>

              <!-- 2. PARALLEL -->
              <rect x="182" y="10" width="160" height="200" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="262" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#0B2A4A">2. PARALLEL</text>
              <line x1="202" y1="85" x2="225" y2="85" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="225" y1="62" x2="225" y2="108" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="225" y1="62" x2="245" y2="62" stroke="#0B2A4A" stroke-width="2"/>
              <rect x="245" y="54" width="36" height="16" fill="#FFF4D6" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="281" y1="62" x2="300" y2="62" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="225" y1="108" x2="245" y2="108" stroke="#0B2A4A" stroke-width="2"/>
              <rect x="245" y="100" width="36" height="16" fill="#FFF4D6" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="281" y1="108" x2="300" y2="108" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="300" y1="62" x2="300" y2="108" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="300" y1="85" x2="322" y2="85" stroke="#0B2A4A" stroke-width="2"/>
              <circle cx="225" cy="85" r="3" fill="#0B2A4A"/><circle cx="300" cy="85" r="3" fill="#0B2A4A"/>
              <text x="262" y="145" text-anchor="middle" font-size="10.5" fill="#1F5FA8" font-weight="700">Same Voltage (V)</text>
              <text x="262" y="165" text-anchor="middle" font-size="10.5" fill="#4A5B70">1/Z_T = 1/Z1 + 1/Z2</text>
              <text x="262" y="185" text-anchor="middle" font-size="10" fill="#4A5B70">I_T = I1 + I2</text>

              <!-- 3. SERIES-PARALLEL -->
              <rect x="356" y="10" width="160" height="200" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="436" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#0B2A4A">3. SERIES–PARALLEL</text>
              <line x1="366" y1="85" x2="380" y2="85" stroke="#0B2A4A" stroke-width="2"/>
              <rect x="380" y="77" width="30" height="16" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="410" y1="85" x2="430" y2="85" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="430" y1="62" x2="430" y2="108" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="430" y1="62" x2="446" y2="62" stroke="#0B2A4A" stroke-width="2"/>
              <rect x="446" y="54" width="32" height="16" fill="#FFF4D6" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="478" y1="62" x2="494" y2="62" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="430" y1="108" x2="446" y2="108" stroke="#0B2A4A" stroke-width="2"/>
              <rect x="446" y="100" width="32" height="16" fill="#FFF4D6" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="478" y1="108" x2="494" y2="108" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="494" y1="62" x2="494" y2="108" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="494" y1="85" x2="508" y2="85" stroke="#0B2A4A" stroke-width="2"/>
              <text x="436" y="145" text-anchor="middle" font-size="10.5" fill="#1F5FA8" font-weight="700">Z1 + (Z2 || Z3)</text>
              <text x="436" y="165" text-anchor="middle" font-size="10" fill="#4A5B70">Step 1: Solve parallel</text>
              <text x="436" y="183" text-anchor="middle" font-size="10" fill="#4A5B70">Step 2: Add series Z1</text>

              <!-- 4. PARALLEL-SERIES -->
              <rect x="530" y="10" width="162" height="200" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="611" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#0B2A4A">4. PARALLEL–SERIES</text>
              <line x1="540" y1="85" x2="554" y2="85" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="554" y1="62" x2="554" y2="108" stroke="#0B2A4A" stroke-width="2"/>
              <!-- Top series branch -->
              <line x1="554" y1="62" x2="564" y2="62" stroke="#0B2A4A" stroke-width="2"/>
              <rect x="564" y="55" width="24" height="14" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.6"/>
              <line x1="588" y1="62" x2="598" y2="62" stroke="#0B2A4A" stroke-width="2"/>
              <rect x="598" y="55" width="24" height="14" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.6"/>
              <line x1="622" y1="62" x2="668" y2="62" stroke="#0B2A4A" stroke-width="2"/>
              <!-- Bottom series branch -->
              <line x1="554" y1="108" x2="564" y2="108" stroke="#0B2A4A" stroke-width="2"/>
              <rect x="564" y="101" width="24" height="14" fill="#FFF4D6" stroke="#0B2A4A" stroke-width="1.6"/>
              <line x1="588" y1="108" x2="598" y2="108" stroke="#0B2A4A" stroke-width="2"/>
              <rect x="598" y="101" width="24" height="14" fill="#FFF4D6" stroke="#0B2A4A" stroke-width="1.6"/>
              <line x1="622" y1="108" x2="668" y2="108" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="668" y1="62" x2="668" y2="108" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="668" y1="85" x2="682" y2="85" stroke="#0B2A4A" stroke-width="2"/>
              <text x="611" y="145" text-anchor="middle" font-size="10.5" fill="#1F5FA8" font-weight="700">(Z1+Z2) || (Z3+Z4)</text>
              <text x="611" y="165" text-anchor="middle" font-size="10" fill="#4A5B70">Step 1: Add each branch</text>
              <text x="611" y="183" text-anchor="middle" font-size="10" fill="#4A5B70">Step 2: Combine in parallel</text>
            </svg>
            <div class="diagram-caption">Figure C.1: The four fundamental circuit topologies — Series, Parallel, Series–Parallel, and Parallel–Series.</div>
          </div>

          <div class="eet-table-wrap">
            <table class="eet-table">
              <thead><tr><th>Topology</th><th>Pure Resistor (R)</th><th>Pure Inductor (L)</th><th>Pure Capacitor (C) — Opposite Rule!</th></tr></thead>
              <tbody>
                <tr><td><strong>Series</strong></td><td><em>R<sub>T</sub> = R<sub>1</sub> + R<sub>2</sub></em></td><td><em>L<sub>T</sub> = L<sub>1</sub> + L<sub>2</sub></em></td><td><em>1/C<sub>T</sub> = 1/C<sub>1</sub> + 1/C<sub>2</sub></em></td></tr>
                <tr><td><strong>Parallel</strong></td><td><em>1/R<sub>T</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub></em></td><td><em>1/L<sub>T</sub> = 1/L<sub>1</sub> + 1/L<sub>2</sub></em></td><td><em>C<sub>T</sub> = C<sub>1</sub> + C<sub>2</sub></em></td></tr>
                <tr><td><strong>Series–Parallel</strong></td><td><em>R<sub>T</sub> = R<sub>1</sub> + (R<sub>2</sub> &parallel; R<sub>3</sub>)</em></td><td><em>L<sub>T</sub> = L<sub>1</sub> + (L<sub>2</sub> &parallel; L<sub>3</sub>)</em></td><td><em>C<sub>P</sub> = C<sub>2</sub> + C<sub>3</sub></em>, then <em>C<sub>T</sub> = (C<sub>1</sub> C<sub>P</sub>)/(C<sub>1</sub> + C<sub>P</sub>)</em></td></tr>
                <tr><td><strong>Parallel–Series</strong></td><td><em>R<sub>T</sub> = (R<sub>1</sub>+R<sub>2</sub>) &parallel; (R<sub>3</sub>+R<sub>4</sub>)</em></td><td><em>L<sub>T</sub> = (L<sub>1</sub>+L<sub>2</sub>) &parallel; (L<sub>3</sub>+L<sub>4</sub>)</em></td><td>Solve each series branch reciprocally, then <em>C<sub>T</sub> = C<sub>A</sub> + C<sub>B</sub></em></td></tr>
              </tbody>
            </table>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:0.65rem; align-items:center; justify-content:space-between; background:#EFF6FB; border:1px solid #C9D3E0; border-left:4px solid #1F5FA8; border-radius:8px; padding:0.85rem 1rem; margin-top:1rem;">
            <div style="font-size:0.9rem; color:#0B2A4A;">
              <strong>📘 Full 4-Topology Concept Notes &amp; 24 Step-by-Step Worked Examples (Series, Parallel, Series–Parallel &amp; Parallel–Series):</strong>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.45rem;">
              <a href="topic1.html#sec-1-4-resistor-circuits" class="sim-btn" style="background:#0B2A4A; color:#FFFFFF; text-decoration:none; padding:6px 11px; font-size:0.82rem;">Pure R &rarr;</a>
              <a href="topic2.html#sec-2-4-inductor" class="sim-btn" style="background:#1F5FA8; color:#FFFFFF; text-decoration:none; padding:6px 11px; font-size:0.82rem;">Pure L &rarr;</a>
              <a href="topic2.html#sec-2-4-capacitor" class="sim-btn" style="background:#16A34A; color:#FFFFFF; text-decoration:none; padding:6px 11px; font-size:0.82rem;">Pure C &rarr;</a>
              <a href="#sec-rc-circuits" class="sim-btn" style="background:#0E7490; color:#FFFFFF; text-decoration:none; padding:6px 11px; font-size:0.82rem;">R–C (4 Cases) &darr;</a>
              <a href="#sec-rl-circuits" class="sim-btn" style="background:#B45309; color:#FFFFFF; text-decoration:none; padding:6px 11px; font-size:0.82rem;">R–L (4 Cases) &darr;</a>
              <a href="#sec-rlc-circuits" class="sim-btn" style="background:#7C3AED; color:#FFFFFF; text-decoration:none; padding:6px 11px; font-size:0.82rem;">R–L–C (4 Cases) &darr;</a>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 2: PURE R, L & C QUICK WORKED EXAMPLES -->
      <section id="sec-examples" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">2. Pure R, L &amp; C Quick Comparison Examples</h2>
          </div>
        </div>
        <div class="section-body">
          ${formatWorkedExample({
            id: "we-c-1",
            title: "Pure R — Parallel–Series Combination",
            level: "Basic",
            diagram: svgParallelSeries({
              title: "PURE R PARALLEL–SERIES CIRCUIT (24 V DC)",
              source: { type: 'dc', label: 'V = 24 V', sub: 'DC Supply' },
              currentLabel: 'I_T = 4.0 A',
              branchA: {
                name: 'Branch A (12 &Omega;)',
                current: 'I_A = 2 A',
                c1: { type: 'R', label: 'R1', val: '4 &Omega;' },
                c2: { type: 'R', label: 'R2', val: '8 &Omega;' }
              },
              branchB: {
                name: 'Branch B (12 &Omega;)',
                current: 'I_B = 2 A',
                c1: { type: 'R', label: 'R3', val: '6 &Omega;' },
                c2: { type: 'R', label: 'R4', val: '6 &Omega;' }
              },
              caption: "Schematic: Pure R Parallel–Series network — Branch A (4 &Omega; + 8 &Omega;) in parallel with Branch B (6 &Omega; + 6 &Omega;) across 24 V DC."
            }),
            problem: "A 24 V DC source feeds two parallel branches. Branch A has R<sub>1</sub> = 4 &Omega; in series with R<sub>2</sub> = 8 &Omega;. Branch B has R<sub>3</sub> = 6 &Omega; in series with R<sub>4</sub> = 6 &Omega;. Calculate total resistance R<sub>T</sub> and total current I<sub>T</sub>.",
            given: "<em>V</em> = 24 V | Branch A: 4 &Omega; + 8 &Omega; | Branch B: 6 &Omega; + 6 &Omega;",
            required: "<em>R<sub>T</sub></em> (&Omega;) and <em>I<sub>T</sub></em> (A)",
            formula: "<em>R<sub>A</sub> = R<sub>1</sub>+R<sub>2</sub></em>, <em>R<sub>B</sub> = R<sub>3</sub>+R<sub>4</sub></em>, <em>R<sub>T</sub> = (R<sub>A</sub> R<sub>B</sub>)/(R<sub>A</sub>+R<sub>B</sub>)</em>",
            steps: "1. Branch A: <em>R<sub>A</sub></em> = 4 + 8 = <strong>12 &Omega;</strong><br>2. Branch B: <em>R<sub>B</sub></em> = 6 + 6 = <strong>12 &Omega;</strong><br>3. Parallel combination: <em>R<sub>T</sub></em> = (12 &times; 12)/(12 + 12) = 144 / 24 = <strong>6.0 &Omega;</strong><br>4. Total current: <em>I<sub>T</sub></em> = 24 V / 6.0 &Omega; = <strong>4.0 A</strong>",
            answer: "R<sub>T</sub> = 6.0 &Omega; | I<sub>T</sub> = 4.0 A",
            interpretation: "Two identical 12 &Omega; branches in parallel always halve the resistance to 6 &Omega;, splitting the 4.0 A evenly (2.0 A per branch)."
          })}

          ${formatWorkedExample({
            id: "we-c-2",
            title: "Pure L — Series–Parallel Inductor Network",
            level: "Basic",
            diagram: svgSeriesParallel({
              title: "PURE L SERIES–PARALLEL NETWORK (NON-COUPLED)",
              source: { type: 'term', label: 'L_T = 40 mH', sub: 'Terminals A–B' },
              currentLabel: 'I_T',
              seriesComps: [{ type: 'L', label: 'L1', val: '20 mH' }],
              parallelBranches: [
                { type: 'L', label: 'L2', val: '60 mH' },
                { type: 'L', label: 'L3', val: '30 mH' }
              ],
              caption: "Schematic: Pure L Series–Parallel network — L<sub>1</sub> = 20 mH in series with parallel pair L<sub>2</sub> = 60 mH and L<sub>3</sub> = 30 mH."
            }),
            problem: "An inductor L<sub>1</sub> = 20 mH is connected in series with the parallel pair L<sub>2</sub> = 60 mH and L<sub>3</sub> = 30 mH. Find total inductance L<sub>T</sub>.",
            given: "<em>L<sub>1</sub></em> = 20 mH, <em>L<sub>2</sub></em> = 60 mH, <em>L<sub>3</sub></em> = 30 mH",
            required: "Total inductance <em>L<sub>T</sub></em> (mH)",
            formula: "<em>L<sub>P</sub> = (L<sub>2</sub> L<sub>3</sub>)/(L<sub>2</sub>+L<sub>3</sub>)</em> &nbsp;|&nbsp; <em>L<sub>T</sub> = L<sub>1</sub> + L<sub>P</sub></em>",
            steps: "1. Parallel pair: <em>L<sub>P</sub></em> = (60 &times; 30)/(60 + 30) = 1800 / 90 = <strong>20 mH</strong><br>2. Add series L<sub>1</sub>: <em>L<sub>T</sub></em> = 20 + 20 = <strong>40 mH</strong>",
            answer: "L<sub>T</sub> = 40 mH (0.040 H)",
            interpretation: "Non-coupled inductors follow the exact same series/parallel rules as resistors."
          })}

          ${formatWorkedExample({
            id: "we-c-2b",
            title: "Pure C — Series–Parallel Capacitor Network",
            level: "Basic",
            diagram: svgSeriesParallel({
              title: "PURE C SERIES–PARALLEL NETWORK (30 V DC)",
              source: { type: 'dc', label: 'V_S = 30 V', sub: 'DC Supply' },
              currentLabel: 'Q_T = 120 &mu;C',
              seriesComps: [{ type: 'C', label: 'C1', val: '12 &mu;F' }],
              parallelBranches: [
                { type: 'C', label: 'C2', val: '4 &mu;F' },
                { type: 'C', label: 'C3', val: '2 &mu;F' }
              ],
              caption: "Schematic: Pure C Series–Parallel network — C<sub>1</sub> = 12 &mu;F in series with parallel pair C<sub>2</sub> = 4 &mu;F and C<sub>3</sub> = 2 &mu;F across 30 V DC."
            }),
            problem: "A capacitor C<sub>1</sub> = 12 &mu;F is connected in series with the parallel pair C<sub>2</sub> = 4 &mu;F and C<sub>3</sub> = 2 &mu;F across a 30 V DC supply. Find total capacitance C<sub>T</sub> and total charge Q<sub>T</sub>.",
            given: "<em>V<sub>S</sub></em> = 30 V, <em>C<sub>1</sub></em> = 12 &mu;F, <em>C<sub>2</sub></em> = 4 &mu;F, <em>C<sub>3</sub></em> = 2 &mu;F",
            required: "<em>C<sub>T</sub></em> (&mu;F) and <em>Q<sub>T</sub></em> (&mu;C)",
            formula: "<em>C<sub>P</sub> = C<sub>2</sub> + C<sub>3</sub></em> &nbsp;|&nbsp; <em>C<sub>T</sub> = (C<sub>1</sub> C<sub>P</sub>)/(C<sub>1</sub> + C<sub>P</sub>)</em> &nbsp;|&nbsp; <em>Q<sub>T</sub> = C<sub>T</sub> V<sub>S</sub></em>",
            steps: "1. Parallel pair (ADD directly): <em>C<sub>P</sub></em> = 4 + 2 = <strong>6.0 &mu;F</strong><br>2. Series combination (reciprocal): <em>C<sub>T</sub></em> = (12 &times; 6)/(12 + 6) = 72 / 18 = <strong>4.0 &mu;F</strong><br>3. Total charge: <em>Q<sub>T</sub></em> = 4.0 &mu;F &times; 30 V = <strong>120.0 &mu;C</strong>",
            answer: "C<sub>T</sub> = 4.0 &mu;F | Q<sub>T</sub> = 120.0 &mu;C",
            interpretation: "Capacitors obey the exact opposite combination rule of resistors and inductors: parallel adds, series is reciprocal."
          })}
        </div>
      </section>

      <!-- SECTION 3: DC VS AC BEHAVIOUR OF R-C, R-L & R-L-C CIRCUITS -->
      <section id="sec-dc-vs-ac" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">3. DC vs AC Behaviour of R–C, R–L &amp; R–L–C Circuits <span class="auth-badge badge-official">Essential Field Knowledge</span></h2>
          </div>
        </div>
        <div class="section-body">
          <p>Inductors (<em>L</em>) and Capacitors (<em>C</em>) behave <strong>completely differently under DC (<em>f = 0 Hz</em>) compared to AC (<em>50 Hz</em>)</strong>. Knowing this prevents dangerous equipment damage on site (such as burning out an AC solenoid or transformer by connecting it to DC, or forgetting a flyback diode on a DC relay coil).</p>

          <!-- DC vs AC Equivalent Behaviour SVG -->
          <div class="diagram-frame">
            <svg viewBox="0 0 740 232" width="740" height="232" role="img" aria-label="DC vs AC Equivalent Behaviour of Resistor, Inductor, Capacitor, and R-C, R-L, R-L-C Circuits">
              <rect x="0" y="0" width="740" height="232" rx="8" fill="#FFFFFF"/>

              <!-- PANEL 1: STEADY-STATE DC COMPONENT EQUIVALENTS -->
              <rect x="6" y="8" width="236" height="216" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="124" y="27" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0B2A4A">1. STEADY-STATE DC (f = 0 Hz)</text>
              <text x="124" y="41" text-anchor="middle" font-size="9" font-weight="600" fill="#5B6675">After initial switch-on transient</text>

              <!-- Row 1: R -> R -->
              <line x1="18" y1="74" x2="34" y2="74" stroke="#0B2A4A" stroke-width="2"/>
              <rect x="34" y="66" width="36" height="16" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="70" y1="74" x2="86" y2="74" stroke="#0B2A4A" stroke-width="2"/>
              <text x="52" y="61" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">R</text>
              <line x1="94" y1="74" x2="112" y2="74" stroke="#1F5FA8" stroke-width="2"/>
              <polygon points="118,74 110,70 110,78" fill="#1F5FA8"/>
              <text x="126" y="71" font-size="9.5" font-weight="800" fill="#0B2A4A">Same R (&Omega;)</text>
              <text x="126" y="83" font-size="8.5" fill="#4A5B70">Limits I = V / R</text>

              <!-- Row 2: L -> SHORT CIRCUIT -->
              <line x1="18" y1="128" x2="28" y2="128" stroke="#0B2A4A" stroke-width="2"/>
              <path d="M28 128 A5 5 0 0 1 38 128 A5 5 0 0 1 48 128 A5 5 0 0 1 58 128 A5 5 0 0 1 68 128" fill="none" stroke="#B45309" stroke-width="2.2"/>
              <line x1="68" y1="128" x2="86" y2="128" stroke="#0B2A4A" stroke-width="2"/>
              <text x="48" y="114" text-anchor="middle" font-size="9" font-weight="700" fill="#B45309">L</text>
              <line x1="94" y1="128" x2="112" y2="128" stroke="#B45309" stroke-width="2"/>
              <polygon points="118,128 110,124 110,132" fill="#B45309"/>
              <line x1="126" y1="128" x2="174" y2="128" stroke="#B45309" stroke-width="3"/>
              <circle cx="126" cy="128" r="2.8" fill="#0B2A4A"/><circle cx="174" cy="128" r="2.8" fill="#0B2A4A"/>
              <text x="180" y="125" font-size="9.5" font-weight="800" fill="#B45309">SHORT</text>
              <text x="180" y="137" font-size="8.5" fill="#4A5B70">X_L = 0 &Omega;</text>

              <!-- Row 3: C -> OPEN CIRCUIT -->
              <line x1="18" y1="182" x2="48" y2="182" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="48" y1="170" x2="48" y2="194" stroke="#15803D" stroke-width="2.6"/>
              <line x1="56" y1="170" x2="56" y2="194" stroke="#15803D" stroke-width="2.6"/>
              <line x1="56" y1="182" x2="86" y2="182" stroke="#0B2A4A" stroke-width="2"/>
              <text x="52" y="165" text-anchor="middle" font-size="9" font-weight="700" fill="#15803D">C</text>
              <line x1="94" y1="182" x2="112" y2="182" stroke="#C92A2A" stroke-width="2"/>
              <polygon points="118,182 110,178 110,186" fill="#C92A2A"/>
              <line x1="126" y1="182" x2="142" y2="182" stroke="#C92A2A" stroke-width="2.2"/>
              <circle cx="142" cy="182" r="3" fill="#FFFFFF" stroke="#C92A2A" stroke-width="1.8"/>
              <circle cx="158" cy="182" r="3" fill="#FFFFFF" stroke="#C92A2A" stroke-width="1.8"/>
              <line x1="158" y1="182" x2="174" y2="182" stroke="#C92A2A" stroke-width="2.2"/>
              <text x="180" y="179" font-size="9.5" font-weight="800" fill="#C92A2A">OPEN</text>
              <text x="180" y="191" font-size="8.5" fill="#4A5B70">Blocks DC</text>

              <!-- PANEL 2: COMBINATION CIRCUITS ON DC -->
              <rect x="252" y="8" width="236" height="216" rx="8" fill="#FFFBEB" stroke="#FCD34D"/>
              <text x="370" y="27" text-anchor="middle" font-size="10.8" font-weight="800" fill="#92400E">2. R–C, R–L &amp; R–L–C ON DC</text>
              <text x="370" y="41" text-anchor="middle" font-size="9" font-weight="600" fill="#78350F">What happens at steady-state DC?</text>

              <!-- Mini Series R-C on DC (C open -> I=0) -->
              <text x="264" y="61" font-size="9" font-weight="800" fill="#0E7490">Series R–C (DC):</text>
              <line x1="276" y1="70" x2="276" y2="83" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="269" y1="83" x2="283" y2="83" stroke="#C92A2A" stroke-width="2.2"/>
              <line x1="272" y1="91" x2="280" y2="91" stroke="#0B2A4A" stroke-width="2.8"/>
              <line x1="276" y1="91" x2="276" y2="104" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="276" y1="70" x2="300" y2="70" stroke="#0B2A4A" stroke-width="1.8"/>
              <rect x="300" y="64" width="28" height="12" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.6"/>
              <line x1="328" y1="70" x2="362" y2="70" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="362" y1="70" x2="362" y2="80" stroke="#C92A2A" stroke-width="1.8"/>
              <circle cx="362" cy="80" r="2.5" fill="#FFF" stroke="#C92A2A" stroke-width="1.6"/>
              <circle cx="362" cy="94" r="2.5" fill="#FFF" stroke="#C92A2A" stroke-width="1.6"/>
              <line x1="362" y1="94" x2="362" y2="104" stroke="#C92A2A" stroke-width="1.8"/>
              <line x1="276" y1="104" x2="362" y2="104" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="374" y="84" font-size="9.5" font-weight="800" fill="#C92A2A">C = OPEN</text>
              <text x="374" y="97" font-size="9" font-weight="700" fill="#0B2A4A">I = 0 A (V_C = V_S)</text>

              <!-- Mini Series R-L on DC (L short -> I=V/R) -->
              <text x="264" y="123" font-size="9" font-weight="800" fill="#B45309">Series R–L (DC):</text>
              <line x1="276" y1="132" x2="276" y2="145" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="269" y1="145" x2="283" y2="145" stroke="#C92A2A" stroke-width="2.2"/>
              <line x1="272" y1="153" x2="280" y2="153" stroke="#0B2A4A" stroke-width="2.8"/>
              <line x1="276" y1="153" x2="276" y2="166" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="276" y1="132" x2="300" y2="132" stroke="#0B2A4A" stroke-width="1.8"/>
              <rect x="300" y="126" width="28" height="12" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.6"/>
              <line x1="328" y1="132" x2="362" y2="132" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="362" y1="132" x2="362" y2="166" stroke="#B45309" stroke-width="2.8"/>
              <line x1="276" y1="166" x2="362" y2="166" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="374" y="146" font-size="9.5" font-weight="800" fill="#B45309">L = SHORT</text>
              <text x="374" y="159" font-size="9" font-weight="700" fill="#0B2A4A">I = V_S / R (High!)</text>

              <!-- RLC DC note box -->
              <rect x="262" y="177" width="216" height="38" rx="6" fill="#FEF2F2" stroke="#FCA5A5"/>
              <text x="370" y="192" text-anchor="middle" font-size="8.8" font-weight="800" fill="#991B1B">Series RLC (DC): C opens &rarr; I = 0 A</text>
              <text x="370" y="206" text-anchor="middle" font-size="8.8" font-weight="800" fill="#991B1B">Parallel RLC (DC): L shorts DC supply!</text>

              <!-- PANEL 3: COMBINATION CIRCUITS ON AC (50 Hz) -->
              <rect x="498" y="8" width="236" height="216" rx="8" fill="#EFF6FB" stroke="#93C5FD"/>
              <text x="616" y="27" text-anchor="middle" font-size="10.8" font-weight="800" fill="#1E3A8A">3. AC SUPPLY (50 Hz MAINS)</text>
              <text x="616" y="41" text-anchor="middle" font-size="9" font-weight="600" fill="#1F5FA8">Both X_L &amp; X_C actively oppose AC</text>

              <!-- Clean closed-loop AC R-L-C schematic -->
              <line x1="528" y1="68" x2="528" y2="83" stroke="#0B2A4A" stroke-width="2"/>
              <circle cx="528" cy="96" r="13" fill="#FFFFFF" stroke="#0B2A4A" stroke-width="2"/>
              <path d="M520 96 Q524 89 528 96 T536 96" fill="none" stroke="#1F5FA8" stroke-width="2"/>
              <line x1="528" y1="109" x2="528" y2="124" stroke="#0B2A4A" stroke-width="2"/>
              <!-- Top rail: R, L, C cleanly separated -->
              <line x1="528" y1="68" x2="550" y2="68" stroke="#0B2A4A" stroke-width="2"/>
              <rect x="550" y="61" width="32" height="14" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="566" y="57" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0B2A4A">R</text>
              <line x1="582" y1="68" x2="600" y2="68" stroke="#0B2A4A" stroke-width="2"/>
              <path d="M600 68 A5 5 0 0 1 610 68 A5 5 0 0 1 620 68 A5 5 0 0 1 630 68" fill="none" stroke="#B45309" stroke-width="2.2"/>
              <text x="615" y="57" text-anchor="middle" font-size="8.5" font-weight="700" fill="#B45309">X_L</text>
              <line x1="630" y1="68" x2="664" y2="68" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="664" y1="58" x2="664" y2="78" stroke="#15803D" stroke-width="2.5"/>
              <line x1="671" y1="58" x2="671" y2="78" stroke="#15803D" stroke-width="2.5"/>
              <text x="668" y="54" text-anchor="middle" font-size="8.5" font-weight="700" fill="#15803D">X_C</text>
              <line x1="671" y1="68" x2="706" y2="68" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="706" y1="68" x2="706" y2="124" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="528" y1="124" x2="706" y2="124" stroke="#0B2A4A" stroke-width="2"/>

              <!-- AC bullet highlights -->
              <text x="512" y="148" font-size="9.2" font-weight="700" fill="#0E7490">&bull; R–C: Continuous AC, I LEADS V</text>
              <text x="512" y="166" font-size="9.2" font-weight="700" fill="#B45309">&bull; R–L: Continuous AC, I LAGS V</text>
              <text x="512" y="184" font-size="9.2" font-weight="700" fill="#6D28D9">&bull; R–L–C: X_L &amp; X_C cancel each other</text>
              <text x="512" y="203" font-size="9" font-weight="700" fill="#15803D">&bull; At X_L = X_C: Resonance (PF = 1.0)</text>
            </svg>
            <div class="diagram-caption">Figure C.2: Comparison of DC (f = 0 Hz) vs AC (50 Hz) circuit behaviour — in steady-state DC, an inductor acts as a short circuit and a capacitor acts as an open circuit; in AC, both provide continuous reactance.</div>
          </div>

          <div class="eet-table-wrap">
            <table class="eet-table">
              <thead>
                <tr><th>Circuit</th><th>With DC Supply (<em>f = 0 Hz</em>)</th><th>With AC Supply (<em>50 Hz</em>)</th><th>Critical Field &amp; Workshop Lesson</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>R–C Circuit</strong></td>
                  <td><strong>Switch-ON:</strong> Brief charging current (time constant <em>&tau; = RC</em>; fully charged in &approx; 5&tau;).<br><strong>Steady-State DC:</strong> Capacitor becomes an <strong>OPEN CIRCUIT</strong> &rarr; <strong><em>I = 0 A</em></strong>, <em>V<sub>C</sub> = V<sub>S</sub></em>, <em>V<sub>R</sub> = 0 V</em>.</td>
                  <td>Capacitor charges &amp; discharges continuously every half-cycle &rarr; <strong>continuous AC current flows</strong> (<em>Z = &radic;(R<sup>2</sup> + X<sub>C</sub><sup>2</sup>)</em>); current <strong>LEADS</strong> voltage.</td>
                  <td>Capacitors <strong>block DC</strong> while passing AC — used for DC power-supply smoothing, RC timer delays, and AC motor start/run circuits.</td>
                </tr>
                <tr>
                  <td><strong>R–L Circuit</strong></td>
                  <td><strong>Switch-ON:</strong> Current rises gradually (<em>&tau; = L/R</em>).<br><strong>Steady-State DC:</strong> Inductor becomes a <strong>SHORT CIRCUIT</strong> (<em>X<sub>L</sub> = 0 &Omega;</em>) &rarr; only <em>R</em> limits current (<em>I = V<sub>S</sub> / R</em>).<br><strong>Switch-OFF:</strong> Large inductive voltage spike (<em>e = &minus;L di/dt</em>)!</td>
                  <td>Both <em>R</em> and <em>X<sub>L</sub> = 2&pi;fL</em> limit current (<em>Z = &radic;(R<sup>2</sup> + X<sub>L</sub><sup>2</sup>)</em>) &rarr; AC current is <strong>much lower</strong> than DC current at the same voltage; current <strong>LAGS</strong> voltage.</td>
                  <td><strong>⚠️ Burnout Warning:</strong> Connecting a 230 V AC coil or transformer to 230 V DC will <strong>overheat &amp; burn it out</strong> (no <em>X<sub>L</sub></em>!). Always install a <strong>flyback diode</strong> across DC relay/solenoid coils.</td>
                </tr>
                <tr>
                  <td><strong>R–L–C Circuit</strong></td>
                  <td><strong>Series R–L–C:</strong> <em>C</em> opens &amp; <em>L</em> shorts &rarr; <strong>steady-state <em>I = 0 A</em></strong> (brief ringing possible on switch-ON).<br><strong>Parallel R–L–C:</strong> <em>C</em> opens while <em>L</em> creates a <strong>direct DC short circuit</strong> across the supply!</td>
                  <td><em>X<sub>L</sub></em> and <em>X<sub>C</sub></em> oppose each other (<em>X<sub>net</sub> = |X<sub>L</sub> &minus; X<sub>C</sub>|</em>). Continuous controlled AC current flows; at resonance (<em>X<sub>L</sub> = X<sub>C</sub></em>), <em>cos&phi; = 1.0</em>.</td>
                  <td>Parallel R–L–C is how factory <strong>Power Factor Correction capacitor banks</strong> cancel lagging motor current on AC mains — never energise an AC parallel inductive tank with raw DC!</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- SECTION 4: R-L, R-C, R-L-C AC FORMULAS -->
      <section id="sec-rlc-formulas" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">4. AC Impedance Formulas Overview (R–C, R–L &amp; R–L–C) <span class="auth-badge badge-supp">Practical Field Reference</span></h2>
          </div>
        </div>
        <div class="section-body">
          <div class="formula-grid">
            <div class="formula-card">
              <div class="formula-label">Inductive &amp; Capacitive Reactance</div>
              <div class="formula-math"><var>X</var><sub>L</sub> = 2&pi;<var>fL</var> &nbsp;|&nbsp; <var>X</var><sub>C</sub> = <span class="frac"><span>1</span><span>2&pi;<var>fC</var></span></span></div>
              <div class="formula-units">Both measured in Ohms (&Omega;). <em>f</em> in Hz, <em>L</em> in H, <em>C</em> in F.</div>
            </div>
            <div class="formula-card">
              <div class="formula-label">Series R–L Circuit</div>
              <div class="formula-math"><var>Z</var> = &radic;(<var>R</var><sup>2</sup> + <var>X</var><sub>L</sub><sup>2</sup>)</div>
              <div class="formula-units"><em>I = V / Z</em> &nbsp;|&nbsp; Phase <em>&phi; = tan<sup>&minus;1</sup>(X<sub>L</sub>/R)</em> (Current lags V).</div>
            </div>
            <div class="formula-card">
              <div class="formula-label">Series R–C Circuit</div>
              <div class="formula-math"><var>Z</var> = &radic;(<var>R</var><sup>2</sup> + <var>X</var><sub>C</sub><sup>2</sup>)</div>
              <div class="formula-units"><em>I = V / Z</em> &nbsp;|&nbsp; Phase <em>&phi; = tan<sup>&minus;1</sup>(X<sub>C</sub>/R)</em> (Current leads V).</div>
            </div>
            <div class="formula-card">
              <div class="formula-label">Series R–L–C Circuit</div>
              <div class="formula-math"><var>Z</var> = &radic;(<var>R</var><sup>2</sup> + (<var>X</var><sub>L</sub> &minus; <var>X</var><sub>C</sub>)<sup>2</sup>)</div>
              <div class="formula-units">Power Factor: <em>cos&phi; = R / Z</em> &nbsp;|&nbsp; Real Power: <em>P = VI cos&phi;</em> (W).</div>
            </div>
            <div class="formula-card">
              <div class="formula-label">Parallel R–L / R–C / R–L–C</div>
              <div class="formula-math"><var>I</var><sub>T</sub> = &radic;(<var>I</var><sub>R</sub><sup>2</sup> + (<var>I</var><sub>L</sub> &minus; <var>I</var><sub>C</sub>)<sup>2</sup>)</div>
              <div class="formula-units"><em>I<sub>R</sub> = V/R</em>, <em>I<sub>L</sub> = V/X<sub>L</sub></em>, <em>I<sub>C</sub> = V/X<sub>C</sub></em> &nbsp;|&nbsp; Equivalent <em>Z = V / I<sub>T</sub></em>.</div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 2A: R-C CIRCUITS (ALL 4 TOPOLOGIES) -->
      <section id="sec-rc-circuits" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">5. R–C Circuits: Series, Parallel, Series–Parallel &amp; Parallel–Series <span class="auth-badge badge-supp">AC Impedance</span></h2>
          </div>
        </div>
        <div class="section-body">
          <p>In an AC <strong>R–C circuit</strong>, resistance <em>R</em> dissipates real heat/power while capacitive reactance <em>X<sub>C</sub> = 1/(2&pi;fC)</em> opposes AC current so that <strong>current LEADS supply voltage</strong> (leading power factor). Because <em>R</em> and <em>X<sub>C</sub></em> act at 90&deg; to each other, combine them using <strong>simple Pythagoras</strong> (<em>Z = &radic;(R<sup>2</sup> + X<sub>C</sub><sup>2</sup>)</em>), never straight addition.</p>
          <div class="staff-note" style="background:#ECFEFF; border-left:4px solid #0E7490; padding:0.65rem 0.9rem; border-radius:6px; font-size:0.86rem; color:#164E63; margin-bottom:0.9rem;">
            <strong>🔧 Why Mechanical Technicians Need This on Site:</strong> R–C circuits appear in single-phase motor start/run capacitors (pumps, fans, air-cond compressors), DC power-supply ripple filters, and RC snubbers protecting PLC relay contacts from sparks.
          </div>

          <!-- 4-Panel R-C Topologies SVG -->
          <div class="diagram-frame">
            <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="R-C Series, Parallel, Series-Parallel, and Parallel-Series AC Circuits">
              <!-- Panel 1: SERIES R-C -->
              <rect x="6" y="8" width="174" height="229" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="93" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0E7490">1. SERIES R–C</text>
              <line x1="20" y1="92" x2="42" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <rect x="42" y="84" width="36" height="16" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="60" y="78" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">R</text>
              <line x1="78" y1="92" x2="112" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="112" y1="78" x2="112" y2="106" stroke="#16A34A" stroke-width="2.6"/><line x1="120" y1="78" x2="120" y2="106" stroke="#16A34A" stroke-width="2.6"/>
              <text x="116" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">C (X_C)</text>
              <line x1="120" y1="92" x2="164" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <circle cx="20" cy="92" r="3" fill="#0B2A4A"/><circle cx="164" cy="92" r="3" fill="#0B2A4A"/>
              <text x="93" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#0E7490">Z = &radic;(R&sup2; + X_C&sup2;)</text>
              <text x="93" y="176" text-anchor="middle" font-size="9.5" fill="#0B2A4A">V = &radic;(V_R&sup2; + V_C&sup2;)</text>
              <text x="93" y="195" text-anchor="middle" font-size="9.5" fill="#4A5B70">I = V / Z (Leads V)</text>
              <text x="93" y="214" text-anchor="middle" font-size="9" fill="#5B6675">cos&phi; = R / Z (Leading)</text>

              <!-- Panel 2: PARALLEL R-C -->
              <rect x="190" y="8" width="174" height="229" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="277" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0E7490">2. PARALLEL R–C</text>
              <line x1="202" y1="92" x2="226" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="226" y1="64" x2="226" y2="120" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="326" y1="64" x2="326" y2="120" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="326" y1="92" x2="352" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <!-- Top R -->
              <line x1="226" y1="64" x2="258" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <rect x="258" y="56" width="36" height="16" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="294" y1="64" x2="326" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="276" y="50" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">R</text>
              <!-- Bottom C -->
              <line x1="226" y1="120" x2="272" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="272" y1="108" x2="272" y2="132" stroke="#16A34A" stroke-width="2.6"/><line x1="280" y1="108" x2="280" y2="132" stroke="#16A34A" stroke-width="2.6"/>
              <line x1="280" y1="120" x2="326" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="276" y="103" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">C (X_C)</text>
              <circle cx="226" cy="92" r="3" fill="#0B2A4A"/><circle cx="326" cy="92" r="3" fill="#0B2A4A"/>
              <text x="277" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#0E7490">I_T = &radic;(I_R&sup2; + I_C&sup2;)</text>
              <text x="277" y="176" text-anchor="middle" font-size="9.5" fill="#0B2A4A">I_R = V/R, I_C = V/X_C</text>
              <text x="277" y="195" text-anchor="middle" font-size="9.5" fill="#4A5B70">Z_T = V / I_T</text>
              <text x="277" y="214" text-anchor="middle" font-size="9" fill="#5B6675">cos&phi; = I_R / I_T (Leading)</text>

              <!-- Panel 3: SERIES-PARALLEL R-C [C series (R1 || R2)] -->
              <rect x="374" y="8" width="174" height="229" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="461" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0E7490">3. SERIES–PARALLEL R–C</text>
              <line x1="382" y1="92" x2="407" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="407" y1="78" x2="407" y2="106" stroke="#16A34A" stroke-width="2.6"/><line x1="415" y1="78" x2="415" y2="106" stroke="#16A34A" stroke-width="2.6"/>
              <text x="411" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="#15803D">C</text>
              <line x1="415" y1="92" x2="444" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="444" y1="64" x2="444" y2="120" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="524" y1="64" x2="524" y2="120" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="524" y1="92" x2="540" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <!-- Top R1 -->
              <line x1="444" y1="64" x2="468" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <rect x="468" y="56" width="32" height="16" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="500" y1="64" x2="524" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="484" y="50" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">R1</text>
              <!-- Bottom R2 -->
              <line x1="444" y1="120" x2="468" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <rect x="468" y="112" width="32" height="16" fill="#FFF4D6" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="500" y1="120" x2="524" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="484" y="106" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">R2</text>
              <circle cx="444" cy="92" r="3" fill="#0B2A4A"/><circle cx="524" cy="92" r="3" fill="#0B2A4A"/>
              <text x="461" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#0E7490">C series (R1 || R2)</text>
              <text x="461" y="176" text-anchor="middle" font-size="9.5" fill="#0B2A4A">1) R_P = (R1&times;R2)/(R1+R2)</text>
              <text x="461" y="195" text-anchor="middle" font-size="9.5" fill="#4A5B70">2) Z_T = &radic;(R_P&sup2; + X_C&sup2;)</text>
              <text x="461" y="214" text-anchor="middle" font-size="9" fill="#5B6675">Simple Pythagoras!</text>

              <!-- Panel 4: PARALLEL-SERIES R-C [(R1+R2) || (C1+C2)] -->
              <rect x="558" y="8" width="176" height="229" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="646" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0E7490">4. PARALLEL–SERIES R–C</text>
              <line x1="566" y1="92" x2="580" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="580" y1="64" x2="580" y2="120" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="712" y1="64" x2="712" y2="120" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="712" y1="92" x2="726" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <!-- Branch A: R1 + R2 -->
              <line x1="580" y1="64" x2="596" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <rect x="596" y="57" width="28" height="14" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.6"/>
              <line x1="624" y1="64" x2="660" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <rect x="660" y="57" width="28" height="14" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.6"/>
              <line x1="688" y1="64" x2="712" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="610" y="51" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">R1</text>
              <text x="674" y="51" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">R2</text>
              <!-- Branch B: C1 + C2 -->
              <line x1="580" y1="120" x2="612" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="612" y1="109" x2="612" y2="131" stroke="#16A34A" stroke-width="2.4"/><line x1="619" y1="109" x2="619" y2="131" stroke="#16A34A" stroke-width="2.4"/>
              <line x1="619" y1="120" x2="668" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="668" y1="109" x2="668" y2="131" stroke="#16A34A" stroke-width="2.4"/><line x1="675" y1="109" x2="675" y2="131" stroke="#16A34A" stroke-width="2.4"/>
              <line x1="675" y1="120" x2="712" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="615" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="#15803D">C1</text>
              <text x="671" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="#15803D">C2</text>
              <circle cx="580" cy="92" r="3" fill="#0B2A4A"/><circle cx="712" cy="92" r="3" fill="#0B2A4A"/>
              <text x="646" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#0E7490">(R1+R2) || (X_C1+X_C2)</text>
              <text x="646" y="176" text-anchor="middle" font-size="9.5" fill="#0B2A4A">1) Find I_A &amp; I_B</text>
              <text x="646" y="195" text-anchor="middle" font-size="9.5" fill="#4A5B70">2) I_T = &radic;(I_A&sup2; + I_B&sup2;)</text>
              <text x="646" y="214" text-anchor="middle" font-size="9" fill="#5B6675">cos&phi; = I_A / I_T (Leading)</text>
            </svg>
            <div class="diagram-caption">Figure C.2A: Four fundamental R–C AC circuit configurations — Series, Parallel, Series–Parallel, and Parallel–Series.</div>
          </div>

          <div class="eet-table-wrap">
            <table class="eet-table">
              <thead><tr><th>R–C Topology</th><th>Impedance / Current Formula</th><th>Phase Angle &amp; Power Factor</th><th>Real Power (<em>P</em>)</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>1. Series R–C</strong></td>
                  <td><em>Z = &radic;(R<sup>2</sup> + X<sub>C</sub><sup>2</sup>)</em> | <em>I = V / Z</em></td>
                  <td><em>&phi; = tan<sup>&minus;1</sup>(X<sub>C</sub>/R)</em> | <em>cos&phi; = R/Z</em> (leading)</td>
                  <td><em>P = VI cos&phi; = I<sup>2</sup>R</em></td>
                </tr>
                <tr>
                  <td><strong>2. Parallel R–C</strong></td>
                  <td><em>I<sub>R</sub> = V/R</em>, <em>I<sub>C</sub> = V/X<sub>C</sub></em><br><em>I<sub>T</sub> = &radic;(I<sub>R</sub><sup>2</sup> + I<sub>C</sub><sup>2</sup>)</em> | <em>Z<sub>T</sub> = V/I<sub>T</sub></em></td>
                  <td><em>&phi; = tan<sup>&minus;1</sup>(I<sub>C</sub>/I<sub>R</sub>)</em> | <em>cos&phi; = I<sub>R</sub>/I<sub>T</sub></em> (leading)</td>
                  <td><em>P = V I<sub>R</sub> = VI<sub>T</sub> cos&phi;</em></td>
                </tr>
                <tr>
                  <td><strong>3. Series–Parallel R–C</strong></td>
                  <td>1. Reduce parallel resistors first: <em>R<sub>P</sub> = (R<sub>1</sub>R<sub>2</sub>)/(R<sub>1</sub>+R<sub>2</sub>)</em><br>2. Combine with series <em>X<sub>C</sub></em> via Pythagoras: <em>Z<sub>T</sub> = &radic;(R<sub>P</sub><sup>2</sup> + X<sub>C</sub><sup>2</sup>)</em></td>
                  <td><em>cos&phi; = R<sub>P</sub> / Z<sub>T</sub></em> (leading)</td>
                  <td><em>P = V I<sub>T</sub> cos&phi;</em></td>
                </tr>
                <tr>
                  <td><strong>4. Parallel–Series R–C</strong></td>
                  <td>1. Sum series resistors (<em>R<sub>A</sub> = R<sub>1</sub>+R<sub>2</sub></em>) &amp; series reactances (<em>X<sub>B</sub> = X<sub>C1</sub>+X<sub>C2</sub></em>)<br>2. Branch currents <em>I<sub>A</sub> = V/R<sub>A</sub></em>, <em>I<sub>B</sub> = V/X<sub>B</sub></em> &rarr; <em>I<sub>T</sub> = &radic;(I<sub>A</sub><sup>2</sup> + I<sub>B</sub><sup>2</sup>)</em></td>
                  <td><em>cos&phi; = I<sub>A</sub> / I<sub>T</sub></em> (leading)</td>
                  <td><em>P = V I<sub>A</sub></em></td>
                </tr>
              </tbody>
            </table>
          </div>

          ${formatWorkedExample({
            id: "we-c-4",
            title: "R–C Case 1 — Series R–C AC Circuit (50 Hz)",
            level: "Basic",
            diagram: svgSeries({
              title: "SERIES R–C AC CIRCUIT (200 V, 50 Hz)",
              source: { type: 'ac', label: 'V = 200 V', sub: '50 Hz AC' },
              currentLabel: 'I = 2.00 A',
              comps: [
                { type: 'R', label: 'R', val: '60 &Omega;', note: 'V_R = 120 V' },
                { type: 'C', label: 'C = 39.79 &mu;F', val: 'X_C = 80 &Omega;', note: 'V_C = 160 V' }
              ],
              caption: "Schematic: Series R–C AC circuit with R = 60 &Omega; and C = 39.79 &mu;F (X<sub>C</sub> = 80 &Omega;) supplied by 200 V, 50 Hz AC."
            }),
            problem: "A resistor R = 60 &Omega; is connected in series with a capacitor C = 39.79 &mu;F across a 200 V, 50 Hz AC supply. Calculate (a) X<sub>C</sub>, (b) impedance Z, (c) current I, (d) voltages V<sub>R</sub> and V<sub>C</sub>, and (e) power factor cos&phi; &amp; real power P.",
            given: "<em>V</em> = 200 V, <em>f</em> = 50 Hz, <em>R</em> = 60 &Omega;, <em>C</em> = 39.79 &times; 10<sup>&minus;6</sup> F",
            required: "<em>X<sub>C</sub></em>, <em>Z</em>, <em>I</em>, <em>V<sub>R</sub>, V<sub>C</sub></em>, <em>cos&phi;</em>, and <em>P</em>",
            formula: "<em>X<sub>C</sub> = 1/(2&pi;fC)</em> | <em>Z = &radic;(R<sup>2</sup> + X<sub>C</sub><sup>2</sup>)</em> | <em>I = V/Z</em> | <em>P = VI cos&phi;</em>",
            steps: "(a) <em>X<sub>C</sub></em> = 1 / (2&pi; &times; 50 &times; 39.79 &times; 10<sup>&minus;6</sup>) = <strong>80.0 &Omega;</strong><br>(b) <em>Z</em> = &radic;(60<sup>2</sup> + 80<sup>2</sup>) = &radic;(3600 + 6400) = <strong>100.0 &Omega;</strong><br>(c) <em>I</em> = 200 / 100.0 = <strong>2.00 A</strong> (leading)<br>(d) <em>V<sub>R</sub></em> = 2.00 &times; 60 = <strong>120 V</strong>; <em>V<sub>C</sub></em> = 2.00 &times; 80 = <strong>160 V</strong> (Check: &radic;(120<sup>2</sup> + 160<sup>2</sup>) = 200 V ✓)<br>(e) <em>cos&phi;</em> = 60 / 100 = <strong>0.60 leading</strong>; <em>P</em> = 200 &times; 2.00 &times; 0.60 = <strong>240 W</strong>",
            answer: "X<sub>C</sub> = 80.0 &Omega; | Z = 100.0 &Omega; | I = 2.00 A | V<sub>R</sub> = 120 V, V<sub>C</sub> = 160 V | PF = 0.60 leading | P = 240 W",
            interpretation: "Notice V<sub>R</sub> + V<sub>C</sub> = 280 V &ne; 200 V because V<sub>R</sub> and V<sub>C</sub> are 90&deg; apart; only their phasor sum &radic;(V<sub>R</sub><sup>2</sup> + V<sub>C</sub><sup>2</sup>) equals 200 V."
          })}

          ${formatWorkedExample({
            id: "we-rc-parallel",
            title: "R–C Case 2 — Parallel R–C AC Circuit",
            level: "Basic",
            diagram: svgParallel({
              title: "PARALLEL R–C AC CIRCUIT (120 V, 50 Hz)",
              source: { type: 'ac', label: 'V = 120 V', sub: '50 Hz AC' },
              currentLabel: 'I_T = 5.00 A',
              branches: [
                { type: 'R', label: 'R', val: '40 &Omega;', current: 'I_R = 3 A' },
                { type: 'C', label: 'C (106.1 &mu;F)', val: 'X_C = 30 &Omega;', current: 'I_C = 4 A' }
              ],
              caption: "Schematic: Parallel R–C AC circuit with R = 40 &Omega; and X<sub>C</sub> = 30 &Omega; across 120 V, 50 Hz AC."
            }),
            problem: "A resistor R = 40 &Omega; and a capacitor with reactance X<sub>C</sub> = 30 &Omega; (C = 106.1 &mu;F at 50 Hz) are connected in parallel across a 120 V, 50 Hz AC supply. Calculate (a) branch currents I<sub>R</sub> and I<sub>C</sub>, (b) total current I<sub>T</sub>, (c) equivalent impedance Z<sub>T</sub>, and (d) power factor cos&phi; &amp; real power P.",
            given: "<em>V</em> = 120 V, <em>R</em> = 40 &Omega;, <em>X<sub>C</sub></em> = 30 &Omega;",
            required: "(a) <em>I<sub>R</sub>, I<sub>C</sub></em>, (b) <em>I<sub>T</sub></em>, (c) <em>Z<sub>T</sub></em>, (d) <em>cos&phi;</em> &amp; <em>P</em>",
            formula: "<em>I<sub>R</sub> = V/R</em>, <em>I<sub>C</sub> = V/X<sub>C</sub></em> | <em>I<sub>T</sub> = &radic;(I<sub>R</sub><sup>2</sup> + I<sub>C</sub><sup>2</sup>)</em> | <em>Z<sub>T</sub> = V/I<sub>T</sub></em>",
            steps: "(a) <em>I<sub>R</sub></em> = 120 / 40 = <strong>3.00 A</strong> (in phase); <em>I<sub>C</sub></em> = 120 / 30 = <strong>4.00 A</strong> (leading 90&deg;)<br>(b) <em>I<sub>T</sub></em> = &radic;(3.00<sup>2</sup> + 4.00<sup>2</sup>) = &radic;(9 + 16) = <strong>5.00 A</strong><br>(c) <em>Z<sub>T</sub></em> = 120 / 5.00 = <strong>24.0 &Omega;</strong><br>(d) <em>cos&phi;</em> = <em>I<sub>R</sub> / I<sub>T</sub></em> = 3.00 / 5.00 = <strong>0.60 leading</strong>; <em>P</em> = 120 &times; 3.00 = <strong>360 W</strong>",
            answer: "I<sub>R</sub> = 3.00 A, I<sub>C</sub> = 4.00 A | I<sub>T</sub> = 5.00 A | Z<sub>T</sub> = 24.0 &Omega; | PF = 0.60 leading | P = 360 W",
            interpretation: "In a parallel R–C circuit, both branches share the same supply voltage, while total current is the phasor sum of active current I<sub>R</sub> and leading capacitive current I<sub>C</sub>."
          })}

          ${formatWorkedExample({
            id: "we-rc-serpar",
            title: "R–C Case 3 — Series–Parallel R–C AC Circuit (Redraw & Reduce)",
            level: "Basic",
            diagram: svgSeriesParallel({
              title: "SERIES–PARALLEL R–C AC CIRCUIT (200 V, 50 Hz)",
              source: { type: 'ac', label: 'V = 200 V', sub: '50 Hz AC' },
              currentLabel: 'I_T = 4.00 A',
              seriesComps: [{ type: 'C', label: 'C', val: 'X_C = 40 &Omega;' }],
              parallelBranches: [
                { type: 'R', label: 'R1', val: '60 &Omega;', current: 'I1' },
                { type: 'R', label: 'R2', val: '60 &Omega;', current: 'I2' }
              ],
              caption: "Schematic: Series–Parallel R–C circuit — capacitor X<sub>C</sub> = 40 &Omega; in series with two parallel loads R<sub>1</sub> = 60 &Omega; and R<sub>2</sub> = 60 &Omega;."
            }),
            problem: "A capacitor with reactance X<sub>C</sub> = 40 &Omega; is connected in series with two parallel load resistors R<sub>1</sub> = 60 &Omega; and R<sub>2</sub> = 60 &Omega; across a 200 V, 50 Hz AC supply. Calculate (a) equivalent parallel resistance R<sub>P</sub>, (b) total impedance Z<sub>T</sub>, (c) total current I<sub>T</sub>, and (d) power factor cos&phi; &amp; real power P.",
            given: "<em>V</em> = 200 V, <em>X<sub>C</sub></em> = 40 &Omega;, <em>R<sub>1</sub></em> = 60 &Omega;, <em>R<sub>2</sub></em> = 60 &Omega;",
            required: "(a) <em>R<sub>P</sub></em>, (b) <em>Z<sub>T</sub></em>, (c) <em>I<sub>T</sub></em>, (d) <em>cos&phi;</em> &amp; <em>P</em>",
            formula: "<em>R<sub>P</sub> = (R<sub>1</sub>R<sub>2</sub>)/(R<sub>1</sub>+R<sub>2</sub>)</em> | <em>Z<sub>T</sub> = &radic;(R<sub>P</sub><sup>2</sup> + X<sub>C</sub><sup>2</sup>)</em> | <em>I<sub>T</sub> = V / Z<sub>T</sub></em>",
            steps: "(a) Reduce parallel resistors: <em>R<sub>P</sub></em> = (60 &times; 60) / (60 + 60) = 3600 / 120 = <strong>30.0 &Omega;</strong><br>(b) Combine <em>R<sub>P</sub></em> and <em>X<sub>C</sub></em> using Pythagoras: <em>Z<sub>T</sub></em> = &radic;(30<sup>2</sup> + 40<sup>2</sup>) = &radic;2500 = <strong>50.0 &Omega;</strong><br>(c) Supply current: <em>I<sub>T</sub></em> = 200 / 50.0 = <strong>4.00 A</strong> (leading)<br>(d) <em>cos&phi;</em> = 30 / 50 = <strong>0.60 leading</strong> | <em>P</em> = 200 &times; 4.00 &times; 0.60 = <strong>480 W</strong>",
            answer: "R<sub>P</sub> = 30.0 &Omega; | Z<sub>T</sub> = 50.0 &Omega; | I<sub>T</sub> = 4.00 A | PF = 0.60 leading | P = 480 W",
            interpretation: "Step 1 reduces the two parallel loads into a single 30 &Omega; equivalent resistor; Step 2 applies the simple right-angle impedance triangle (30–40–50) with no complex numbers required."
          })}

          ${formatWorkedExample({
            id: "we-rc-parser",
            title: "R–C Case 4 — Parallel–Series R–C AC Circuit",
            level: "Intermediate",
            diagram: svgParallelSeries({
              title: "PARALLEL–SERIES R–C AC CIRCUIT (120 V, 50 Hz)",
              source: { type: 'ac', label: 'V = 120 V', sub: '50 Hz AC' },
              currentLabel: 'I_T = 5.00 A',
              branchA: {
                name: 'Branch A (R_A = 40 &Omega;)',
                current: 'I_A = 3 A',
                c1: { type: 'R', label: 'R1', val: '20 &Omega;' },
                c2: { type: 'R', label: 'R2', val: '20 &Omega;' }
              },
              branchB: {
                name: 'Branch B (X_B = 30 &Omega;)',
                current: 'I_B = 4 A',
                c1: { type: 'C', label: 'C1', val: 'X_C1 = 10 &Omega;' },
                c2: { type: 'C', label: 'C2', val: 'X_C2 = 20 &Omega;' }
              },
              caption: "Schematic: Parallel–Series R–C network — resistive Branch A (20 &Omega; + 20 &Omega;) in parallel with capacitive Branch B (10 &Omega; + 20 &Omega;) across 120 V AC."
            }),
            problem: "A 120 V, 50 Hz AC supply feeds two parallel branches. Branch A has two resistors in series: R<sub>1</sub> = 20 &Omega; and R<sub>2</sub> = 20 &Omega;. Branch B has two capacitive reactances in series: X<sub>C1</sub> = 10 &Omega; and X<sub>C2</sub> = 20 &Omega;. Calculate (a) branch values R<sub>A</sub> and X<sub>B</sub>, (b) branch currents I<sub>A</sub> and I<sub>B</sub>, (c) total supply current I<sub>T</sub> and Z<sub>T</sub>, and (d) power factor cos&phi; &amp; real power P.",
            given: "<em>V</em> = 120 V | Branch A: <em>R<sub>1</sub></em> = 20 &Omega;, <em>R<sub>2</sub></em> = 20 &Omega; | Branch B: <em>X<sub>C1</sub></em> = 10 &Omega;, <em>X<sub>C2</sub></em> = 20 &Omega;",
            required: "(a) <em>R<sub>A</sub>, X<sub>B</sub></em>, (b) <em>I<sub>A</sub>, I<sub>B</sub></em>, (c) <em>I<sub>T</sub>, Z<sub>T</sub></em>, (d) <em>cos&phi;</em> &amp; <em>P</em>",
            formula: "<em>R<sub>A</sub> = R<sub>1</sub>+R<sub>2</sub></em>, <em>X<sub>B</sub> = X<sub>C1</sub>+X<sub>C2</sub></em> | <em>I<sub>T</sub> = &radic;(I<sub>A</sub><sup>2</sup> + I<sub>B</sub><sup>2</sup>)</em> | <em>P = V I<sub>A</sub></em>",
            steps: "(a) Branch A: <em>R<sub>A</sub></em> = 20 + 20 = <strong>40 &Omega;</strong> | Branch B: <em>X<sub>B</sub></em> = 10 + 20 = <strong>30 &Omega;</strong><br>(b) Branch currents (same 120 V across both branches):<br>&nbsp;&nbsp;&nbsp;&nbsp;<em>I<sub>A</sub></em> = 120 / 40 = <strong>3.00 A</strong> (in phase) | <em>I<sub>B</sub></em> = 120 / 30 = <strong>4.00 A</strong> (leading 90&deg;)<br>(c) Total current via Pythagoras: <em>I<sub>T</sub></em> = &radic;(3.00<sup>2</sup> + 4.00<sup>2</sup>) = <strong>5.00 A</strong> | <em>Z<sub>T</sub></em> = 120 / 5.00 = <strong>24.0 &Omega;</strong><br>(d) <em>cos&phi;</em> = 3.00 / 5.00 = <strong>0.60 leading</strong> | <em>P</em> = 120 &times; 3.00 = <strong>360 W</strong>",
            answer: "R<sub>A</sub> = 40 &Omega;, X<sub>B</sub> = 30 &Omega; | I<sub>A</sub> = 3.0 A, I<sub>B</sub> = 4.0 A | I<sub>T</sub> = 5.00 A | Z<sub>T</sub> = 24.0 &Omega; | PF = 0.60 leading | P = 360 W",
            interpretation: "Simplify each series branch first, calculate each branch current with Ohm's Law, then combine resistive and capacitive branch currents using Pythagoras."
          })}
        </div>
      </section>

      <!-- SECTION 2B: R-L CIRCUITS (ALL 4 TOPOLOGIES) -->
      <section id="sec-rl-circuits" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">6. R–L Circuits: Series, Parallel, Series–Parallel &amp; Parallel–Series <span class="auth-badge badge-supp">AC Impedance</span></h2>
          </div>
        </div>
        <div class="section-body">
          <p>Most industrial loads (induction motors, solenoid valves, transformers, relay coils) behave as <strong>R–L circuits</strong>: winding resistance <em>R</em> combined with inductive reactance <em>X<sub>L</sub> = 2&pi;fL</em>. In every R–L circuit, <strong>current LAGS supply voltage</strong> (lagging power factor) and impedance follows simple Pythagoras: <em>Z = &radic;(R<sup>2</sup> + X<sub>L</sub><sup>2</sup>)</em>.</p>
          <div class="staff-note" style="background:#FFFBEB; border-left:4px solid #D97706; padding:0.65rem 0.9rem; border-radius:6px; font-size:0.86rem; color:#78350F; margin-bottom:0.9rem;">
            <strong>🔧 Why Mechanical Technicians Need This on Site:</strong> Induction motors (lathes, pumps, compressors, conveyors), hydraulic/pneumatic solenoid valves, and electromagnetic clutches are all R–L loads — understanding lagging current explains motor starter sizing and why cables run hotter at low power factor.
          </div>

          <!-- 4-Panel R-L Topologies SVG -->
          <div class="diagram-frame">
            <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="R-L Series, Parallel, Series-Parallel, and Parallel-Series AC Circuits">
              <!-- Panel 1: SERIES R-L -->
              <rect x="6" y="8" width="174" height="229" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="93" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">1. SERIES R–L</text>
              <line x1="20" y1="92" x2="40" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <rect x="40" y="84" width="34" height="16" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="57" y="78" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">R</text>
              <line x1="74" y1="92" x2="100" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <path d="M100 92 A5 5 0 0 1 110 92 A5 5 0 0 1 120 92 A5 5 0 0 1 130 92 A5 5 0 0 1 140 92" fill="none" stroke="#B7791F" stroke-width="2.2"/>
              <text x="120" y="78" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">L (X_L)</text>
              <line x1="140" y1="92" x2="164" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <circle cx="20" cy="92" r="3" fill="#0B2A4A"/><circle cx="164" cy="92" r="3" fill="#0B2A4A"/>
              <text x="93" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">Z = &radic;(R&sup2; + X_L&sup2;)</text>
              <text x="93" y="176" text-anchor="middle" font-size="9.5" fill="#0B2A4A">V = &radic;(V_R&sup2; + V_L&sup2;)</text>
              <text x="93" y="195" text-anchor="middle" font-size="9.5" fill="#4A5B70">I = V / Z (Lags V)</text>
              <text x="93" y="214" text-anchor="middle" font-size="9" fill="#5B6675">cos&phi; = R / Z (Lagging)</text>

              <!-- Panel 2: PARALLEL R-L -->
              <rect x="190" y="8" width="174" height="229" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="277" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">2. PARALLEL R–L</text>
              <line x1="202" y1="92" x2="226" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="226" y1="64" x2="226" y2="120" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="326" y1="64" x2="326" y2="120" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="326" y1="92" x2="352" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <!-- Top R -->
              <line x1="226" y1="64" x2="258" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <rect x="258" y="56" width="36" height="16" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="294" y1="64" x2="326" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="276" y="50" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">R</text>
              <!-- Bottom L -->
              <line x1="226" y1="120" x2="256" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <path d="M256 120 A5 5 0 0 1 266 120 A5 5 0 0 1 276 120 A5 5 0 0 1 286 120 A5 5 0 0 1 296 120" fill="none" stroke="#B7791F" stroke-width="2.2"/>
              <line x1="296" y1="120" x2="326" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="276" y="108" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">L (X_L)</text>
              <circle cx="226" cy="92" r="3" fill="#0B2A4A"/><circle cx="326" cy="92" r="3" fill="#0B2A4A"/>
              <text x="277" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">I_T = &radic;(I_R&sup2; + I_L&sup2;)</text>
              <text x="277" y="176" text-anchor="middle" font-size="9.5" fill="#0B2A4A">I_R = V/R, I_L = V/X_L</text>
              <text x="277" y="195" text-anchor="middle" font-size="9.5" fill="#4A5B70">Z_T = V / I_T</text>
              <text x="277" y="214" text-anchor="middle" font-size="9" fill="#5B6675">cos&phi; = I_R / I_T (Lagging)</text>

              <!-- Panel 3: SERIES-PARALLEL R-L [L series (R1 || R2)] -->
              <rect x="374" y="8" width="174" height="229" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="461" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">3. SERIES–PARALLEL R–L</text>
              <line x1="382" y1="92" x2="394" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <path d="M394 92 A5 5 0 0 1 404 92 A5 5 0 0 1 414 92 A5 5 0 0 1 424 92" fill="none" stroke="#B7791F" stroke-width="2.2"/>
              <text x="409" y="78" text-anchor="middle" font-size="9" font-weight="700" fill="#B45309">L</text>
              <line x1="424" y1="92" x2="444" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="444" y1="64" x2="444" y2="120" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="524" y1="64" x2="524" y2="120" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="524" y1="92" x2="540" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <!-- Top R1 -->
              <line x1="444" y1="64" x2="468" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <rect x="468" y="56" width="32" height="16" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="500" y1="64" x2="524" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="484" y="50" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">R1</text>
              <!-- Bottom R2 -->
              <line x1="444" y1="120" x2="468" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <rect x="468" y="112" width="32" height="16" fill="#FFF4D6" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="500" y1="120" x2="524" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="484" y="106" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">R2</text>
              <circle cx="444" cy="92" r="3" fill="#0B2A4A"/><circle cx="524" cy="92" r="3" fill="#0B2A4A"/>
              <text x="461" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">L series (R1 || R2)</text>
              <text x="461" y="176" text-anchor="middle" font-size="9.5" fill="#0B2A4A">1) R_P = (R1&times;R2)/(R1+R2)</text>
              <text x="461" y="195" text-anchor="middle" font-size="9.5" fill="#4A5B70">2) Z_T = &radic;(R_P&sup2; + X_L&sup2;)</text>
              <text x="461" y="214" text-anchor="middle" font-size="9" fill="#5B6675">Simple Pythagoras!</text>

              <!-- Panel 4: PARALLEL-SERIES R-L [(R1+R2) || (L1+L2)] -->
              <rect x="558" y="8" width="176" height="229" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="646" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">4. PARALLEL–SERIES R–L</text>
              <line x1="566" y1="92" x2="580" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="580" y1="64" x2="580" y2="120" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="712" y1="64" x2="712" y2="120" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="712" y1="92" x2="726" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <!-- Branch A: R1 + R2 -->
              <line x1="580" y1="64" x2="596" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <rect x="596" y="57" width="28" height="14" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.6"/>
              <line x1="624" y1="64" x2="660" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <rect x="660" y="57" width="28" height="14" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.6"/>
              <line x1="688" y1="64" x2="712" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="610" y="51" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">R1</text>
              <text x="674" y="51" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">R2</text>
              <!-- Branch B: L1 + L2 -->
              <line x1="580" y1="120" x2="594" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <path d="M594 120 A5 5 0 0 1 604 120 A5 5 0 0 1 614 120 A5 5 0 0 1 624 120" fill="none" stroke="#B7791F" stroke-width="2"/>
              <line x1="624" y1="120" x2="652" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <path d="M652 120 A5 5 0 0 1 662 120 A5 5 0 0 1 672 120 A5 5 0 0 1 682 120" fill="none" stroke="#B7791F" stroke-width="2"/>
              <line x1="682" y1="120" x2="712" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="609" y="109" text-anchor="middle" font-size="9" font-weight="700" fill="#B45309">L1</text>
              <text x="667" y="109" text-anchor="middle" font-size="9" font-weight="700" fill="#B45309">L2</text>
              <circle cx="580" cy="92" r="3" fill="#0B2A4A"/><circle cx="712" cy="92" r="3" fill="#0B2A4A"/>
              <text x="646" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">(R1+R2) || (X_L1+X_L2)</text>
              <text x="646" y="176" text-anchor="middle" font-size="9.5" fill="#0B2A4A">1) Find I_A &amp; I_B</text>
              <text x="646" y="195" text-anchor="middle" font-size="9.5" fill="#4A5B70">2) I_T = &radic;(I_A&sup2; + I_B&sup2;)</text>
              <text x="646" y="214" text-anchor="middle" font-size="9" fill="#5B6675">cos&phi; = I_A / I_T (Lagging)</text>
            </svg>
            <div class="diagram-caption">Figure C.2B: Four fundamental R–L AC circuit configurations — Series, Parallel, Series–Parallel, and Parallel–Series.</div>
          </div>

          <div class="eet-table-wrap">
            <table class="eet-table">
              <thead><tr><th>R–L Topology</th><th>Impedance / Current Formula</th><th>Phase Angle &amp; Power Factor</th><th>Real Power (<em>P</em>)</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>1. Series R–L</strong></td>
                  <td><em>Z = &radic;(R<sup>2</sup> + X<sub>L</sub><sup>2</sup>)</em> | <em>I = V / Z</em></td>
                  <td><em>&phi; = tan<sup>&minus;1</sup>(X<sub>L</sub>/R)</em> | <em>cos&phi; = R/Z</em> (lagging)</td>
                  <td><em>P = VI cos&phi; = I<sup>2</sup>R</em></td>
                </tr>
                <tr>
                  <td><strong>2. Parallel R–L</strong></td>
                  <td><em>I<sub>R</sub> = V/R</em>, <em>I<sub>L</sub> = V/X<sub>L</sub></em><br><em>I<sub>T</sub> = &radic;(I<sub>R</sub><sup>2</sup> + I<sub>L</sub><sup>2</sup>)</em> | <em>Z<sub>T</sub> = V/I<sub>T</sub></em></td>
                  <td><em>&phi; = tan<sup>&minus;1</sup>(I<sub>L</sub>/I<sub>R</sub>)</em> | <em>cos&phi; = I<sub>R</sub>/I<sub>T</sub></em> (lagging)</td>
                  <td><em>P = V I<sub>R</sub> = VI<sub>T</sub> cos&phi;</em></td>
                </tr>
                <tr>
                  <td><strong>3. Series–Parallel R–L</strong></td>
                  <td>1. Reduce parallel resistors first: <em>R<sub>P</sub> = (R<sub>1</sub>R<sub>2</sub>)/(R<sub>1</sub>+R<sub>2</sub>)</em><br>2. Combine with series <em>X<sub>L</sub></em> via Pythagoras: <em>Z<sub>T</sub> = &radic;(R<sub>P</sub><sup>2</sup> + X<sub>L</sub><sup>2</sup>)</em></td>
                  <td><em>cos&phi; = R<sub>P</sub> / Z<sub>T</sub></em> (lagging)</td>
                  <td><em>P = V I<sub>T</sub> cos&phi;</em></td>
                </tr>
                <tr>
                  <td><strong>4. Parallel–Series R–L</strong></td>
                  <td>1. Sum series resistors (<em>R<sub>A</sub> = R<sub>1</sub>+R<sub>2</sub></em>) &amp; series reactances (<em>X<sub>B</sub> = X<sub>L1</sub>+X<sub>L2</sub></em>)<br>2. Branch currents <em>I<sub>A</sub> = V/R<sub>A</sub></em>, <em>I<sub>B</sub> = V/X<sub>B</sub></em> &rarr; <em>I<sub>T</sub> = &radic;(I<sub>A</sub><sup>2</sup> + I<sub>B</sub><sup>2</sup>)</em></td>
                  <td><em>cos&phi; = I<sub>A</sub> / I<sub>T</sub></em> (lagging)</td>
                  <td><em>P = V I<sub>A</sub></em></td>
                </tr>
              </tbody>
            </table>
          </div>

          ${formatWorkedExample({
            id: "we-c-3",
            title: "R–L Case 1 — Series R–L AC Circuit (50 Hz)",
            level: "Basic",
            diagram: svgSeries({
              title: "SERIES R–L AC CIRCUIT (230 V, 50 Hz)",
              source: { type: 'ac', label: 'V = 230 V', sub: '50 Hz AC' },
              currentLabel: 'I = 4.60 A',
              comps: [
                { type: 'R', label: 'R', val: '30 &Omega;' },
                { type: 'L', label: 'L = 127.3 mH', val: 'X_L = 40 &Omega;' }
              ],
              caption: "Schematic: Series R–L coil circuit with R = 30 &Omega; and L = 127.3 mH (X<sub>L</sub> = 40 &Omega;) across 230 V, 50 Hz AC."
            }),
            problem: "A coil with resistance R = 30 &Omega; and inductance L = 127.3 mH is connected to a 230 V, 50 Hz AC supply. Calculate (a) X<sub>L</sub>, (b) Impedance Z, (c) Current I, and (d) Power factor cos&phi; &amp; real power P.",
            given: "<em>V</em> = 230 V, <em>f</em> = 50 Hz, <em>R</em> = 30 &Omega;, <em>L</em> = 0.1273 H",
            required: "<em>X<sub>L</sub></em>, <em>Z</em>, <em>I</em>, <em>cos&phi;</em>, and <em>P</em>",
            formula: "<em>X<sub>L</sub> = 2&pi;fL</em> | <em>Z = &radic;(R<sup>2</sup> + X<sub>L</sub><sup>2</sup>)</em> | <em>I = V/Z</em> | <em>cos&phi; = R/Z</em> | <em>P = VI cos&phi;</em>",
            steps: "(a) <em>X<sub>L</sub></em> = 2&pi;(50)(0.1273) = <strong>40.0 &Omega;</strong><br>(b) <em>Z</em> = &radic;(30<sup>2</sup> + 40<sup>2</sup>) = &radic;(900 + 1600) = <strong>50.0 &Omega;</strong><br>(c) <em>I</em> = 230 / 50.0 = <strong>4.60 A</strong><br>(d) <em>cos&phi;</em> = 30 / 50 = <strong>0.60 lagging</strong>; <em>P</em> = 230 &times; 4.60 &times; 0.60 = <strong>634.8 W</strong>",
            answer: "X<sub>L</sub> = 40.0 &Omega; | Z = 50.0 &Omega; | I = 4.60 A | PF = 0.60 lagging | P = 634.8 W",
            interpretation: "Never add R and X<sub>L</sub> algebraically (30 + 40 = 70 is WRONG!) — they are 90&deg; out of phase and must be combined via Pythagoras."
          })}

          ${formatWorkedExample({
            id: "we-rl-parallel",
            title: "R–L Case 2 — Parallel R–L AC Circuit",
            level: "Basic",
            diagram: svgParallel({
              title: "PARALLEL R–L AC CIRCUIT (240 V, 50 Hz)",
              source: { type: 'ac', label: 'V = 240 V', sub: '50 Hz AC' },
              currentLabel: 'I_T = 5.00 A',
              branches: [
                { type: 'R', label: 'R', val: '60 &Omega;', current: 'I_R = 4 A' },
                { type: 'L', label: 'L (254.6 mH)', val: 'X_L = 80 &Omega;', current: 'I_L = 3 A' }
              ],
              caption: "Schematic: Parallel R–L AC circuit with R = 60 &Omega; and X<sub>L</sub> = 80 &Omega; across 240 V, 50 Hz AC."
            }),
            problem: "A resistor R = 60 &Omega; and an inductive branch of reactance X<sub>L</sub> = 80 &Omega; (L = 254.6 mH at 50 Hz) are connected in parallel across a 240 V, 50 Hz AC supply. Calculate (a) branch currents I<sub>R</sub> and I<sub>L</sub>, (b) total current I<sub>T</sub>, (c) equivalent impedance Z<sub>T</sub>, and (d) power factor cos&phi; &amp; real power P.",
            given: "<em>V</em> = 240 V, <em>R</em> = 60 &Omega;, <em>X<sub>L</sub></em> = 80 &Omega;",
            required: "(a) <em>I<sub>R</sub>, I<sub>L</sub></em>, (b) <em>I<sub>T</sub></em>, (c) <em>Z<sub>T</sub></em>, (d) <em>cos&phi;</em> &amp; <em>P</em>",
            formula: "<em>I<sub>R</sub> = V/R</em>, <em>I<sub>L</sub> = V/X<sub>L</sub></em> | <em>I<sub>T</sub> = &radic;(I<sub>R</sub><sup>2</sup> + I<sub>L</sub><sup>2</sup>)</em> | <em>Z<sub>T</sub> = V/I<sub>T</sub></em>",
            steps: "(a) <em>I<sub>R</sub></em> = 240 / 60 = <strong>4.00 A</strong> (in phase); <em>I<sub>L</sub></em> = 240 / 80 = <strong>3.00 A</strong> (lagging 90&deg;)<br>(b) <em>I<sub>T</sub></em> = &radic;(4.00<sup>2</sup> + 3.00<sup>2</sup>) = &radic;(16 + 9) = <strong>5.00 A</strong><br>(c) <em>Z<sub>T</sub></em> = 240 / 5.00 = <strong>48.0 &Omega;</strong><br>(d) <em>cos&phi;</em> = 4.00 / 5.00 = <strong>0.80 lagging</strong>; <em>P</em> = 240 &times; 4.00 = <strong>960 W</strong>",
            answer: "I<sub>R</sub> = 4.00 A, I<sub>L</sub> = 3.00 A | I<sub>T</sub> = 5.00 A | Z<sub>T</sub> = 48.0 &Omega; | PF = 0.80 lagging | P = 960 W",
            interpretation: "Notice that only the resistive branch consumes real power (960 W); the inductive branch draws 3.00 A of magnetising reactive current."
          })}

          ${formatWorkedExample({
            id: "we-rl-serpar",
            title: "R–L Case 3 — Series–Parallel R–L AC Circuit (Redraw & Reduce)",
            level: "Basic",
            diagram: svgSeriesParallel({
              title: "SERIES–PARALLEL R–L AC CIRCUIT (200 V, 50 Hz)",
              source: { type: 'ac', label: 'V = 200 V', sub: '50 Hz AC' },
              currentLabel: 'I_T = 4.00 A',
              seriesComps: [{ type: 'L', label: 'L', val: 'X_L = 40 &Omega;' }],
              parallelBranches: [
                { type: 'R', label: 'R1', val: '60 &Omega;', current: 'I1' },
                { type: 'R', label: 'R2', val: '60 &Omega;', current: 'I2' }
              ],
              caption: "Schematic: Series–Parallel R–L circuit — inductor X<sub>L</sub> = 40 &Omega; in series with parallel load resistors R<sub>1</sub> = 60 &Omega; and R<sub>2</sub> = 60 &Omega;."
            }),
            problem: "An inductor with reactance X<sub>L</sub> = 40 &Omega; is connected in series with two parallel load resistors R<sub>1</sub> = 60 &Omega; and R<sub>2</sub> = 60 &Omega; across a 200 V, 50 Hz supply. Calculate (a) equivalent parallel resistance R<sub>P</sub>, (b) total impedance Z<sub>T</sub>, (c) supply current I<sub>T</sub>, and (d) power factor cos&phi; &amp; real power P.",
            given: "<em>V</em> = 200 V, <em>X<sub>L</sub></em> = 40 &Omega;, <em>R<sub>1</sub></em> = 60 &Omega;, <em>R<sub>2</sub></em> = 60 &Omega;",
            required: "(a) <em>R<sub>P</sub></em>, (b) <em>Z<sub>T</sub></em>, (c) <em>I<sub>T</sub></em>, (d) <em>cos&phi;</em> &amp; <em>P</em>",
            formula: "<em>R<sub>P</sub> = (R<sub>1</sub>R<sub>2</sub>)/(R<sub>1</sub>+R<sub>2</sub>)</em> | <em>Z<sub>T</sub> = &radic;(R<sub>P</sub><sup>2</sup> + X<sub>L</sub><sup>2</sup>)</em> | <em>I<sub>T</sub> = V / Z<sub>T</sub></em>",
            steps: "(a) Reduce parallel resistors: <em>R<sub>P</sub></em> = (60 &times; 60) / (60 + 60) = 3600 / 120 = <strong>30.0 &Omega;</strong><br>(b) Combine <em>R<sub>P</sub></em> and <em>X<sub>L</sub></em> using Pythagoras: <em>Z<sub>T</sub></em> = &radic;(30<sup>2</sup> + 40<sup>2</sup>) = &radic;2500 = <strong>50.0 &Omega;</strong><br>(c) Supply current: <em>I<sub>T</sub></em> = 200 / 50.0 = <strong>4.00 A</strong> (lagging)<br>(d) <em>cos&phi;</em> = 30 / 50 = <strong>0.60 lagging</strong> | <em>P</em> = 200 &times; 4.00 &times; 0.60 = <strong>480 W</strong>",
            answer: "R<sub>P</sub> = 30.0 &Omega; | Z<sub>T</sub> = 50.0 &Omega; | I<sub>T</sub> = 4.00 A | PF = 0.60 lagging | P = 480 W",
            interpretation: "Compare directly with R–C Case 3: the calculation steps are identical (30–40–50 triangle), except current LAGS voltage in an inductive R–L circuit."
          })}

          ${formatWorkedExample({
            id: "we-rl-parser",
            title: "R–L Case 4 — Parallel–Series R–L AC Circuit",
            level: "Intermediate",
            diagram: svgParallelSeries({
              title: "PARALLEL–SERIES R–L AC CIRCUIT (240 V, 50 Hz)",
              source: { type: 'ac', label: 'V = 240 V', sub: '50 Hz AC' },
              currentLabel: 'I_T = 5.00 A',
              branchA: {
                name: 'Branch A (R_A = 60 &Omega;)',
                current: 'I_A = 4 A',
                c1: { type: 'R', label: 'R1', val: '25 &Omega;' },
                c2: { type: 'R', label: 'R2', val: '35 &Omega;' }
              },
              branchB: {
                name: 'Branch B (X_B = 80 &Omega;)',
                current: 'I_B = 3 A',
                c1: { type: 'L', label: 'L1', val: 'X_L1 = 30 &Omega;' },
                c2: { type: 'L', label: 'L2', val: 'X_L2 = 50 &Omega;' }
              },
              caption: "Schematic: Parallel–Series R–L network — resistive Branch A (25 &Omega; + 35 &Omega;) in parallel with inductive Branch B (30 &Omega; + 50 &Omega;) across 240 V AC."
            }),
            problem: "A 240 V, 50 Hz AC supply feeds two parallel workshop branches. Branch A has two heater resistors in series: R<sub>1</sub> = 25 &Omega; and R<sub>2</sub> = 35 &Omega;. Branch B has two inductive coils in series: X<sub>L1</sub> = 30 &Omega; and X<sub>L2</sub> = 50 &Omega;. Calculate (a) branch values R<sub>A</sub> and X<sub>B</sub>, (b) branch currents I<sub>A</sub> and I<sub>B</sub>, (c) total supply current I<sub>T</sub> and Z<sub>T</sub>, and (d) power factor cos&phi; &amp; real power P.",
            given: "<em>V</em> = 240 V | Branch A: <em>R<sub>1</sub></em> = 25 &Omega;, <em>R<sub>2</sub></em> = 35 &Omega; | Branch B: <em>X<sub>L1</sub></em> = 30 &Omega;, <em>X<sub>L2</sub></em> = 50 &Omega;",
            required: "(a) <em>R<sub>A</sub>, X<sub>B</sub></em>, (b) <em>I<sub>A</sub>, I<sub>B</sub></em>, (c) <em>I<sub>T</sub>, Z<sub>T</sub></em>, (d) <em>cos&phi;</em> &amp; <em>P</em>",
            formula: "<em>R<sub>A</sub> = R<sub>1</sub>+R<sub>2</sub></em>, <em>X<sub>B</sub> = X<sub>L1</sub>+X<sub>L2</sub></em> | <em>I<sub>T</sub> = &radic;(I<sub>A</sub><sup>2</sup> + I<sub>B</sub><sup>2</sup>)</em> | <em>P = V I<sub>A</sub></em>",
            steps: "(a) Branch A: <em>R<sub>A</sub></em> = 25 + 35 = <strong>60 &Omega;</strong> | Branch B: <em>X<sub>B</sub></em> = 30 + 50 = <strong>80 &Omega;</strong><br>(b) Branch currents (same 240 V across both branches):<br>&nbsp;&nbsp;&nbsp;&nbsp;<em>I<sub>A</sub></em> = 240 / 60 = <strong>4.00 A</strong> (in phase) | <em>I<sub>B</sub></em> = 240 / 80 = <strong>3.00 A</strong> (lagging 90&deg;)<br>(c) Total current via Pythagoras: <em>I<sub>T</sub></em> = &radic;(4.00<sup>2</sup> + 3.00<sup>2</sup>) = <strong>5.00 A</strong> | <em>Z<sub>T</sub></em> = 240 / 5.00 = <strong>48.0 &Omega;</strong><br>(d) <em>cos&phi;</em> = 4.00 / 5.00 = <strong>0.80 lagging</strong> | <em>P</em> = 240 &times; 4.00 = <strong>960 W</strong>",
            answer: "R<sub>A</sub> = 60 &Omega;, X<sub>B</sub> = 80 &Omega; | I<sub>A</sub> = 4.0 A, I<sub>B</sub> = 3.0 A | I<sub>T</sub> = 5.00 A | Z<sub>T</sub> = 48.0 &Omega; | PF = 0.80 lagging | P = 960 W",
            interpretation: "Only the resistive heater branch converts energy into useful heat (960 W), while the inductive coils draw 3.0 A of reactive current that increases total cable current to 5.0 A."
          })}
        </div>
      </section>

      <!-- SECTION 2C: R-L-C CIRCUITS (ALL 4 TOPOLOGIES) -->
      <section id="sec-rlc-circuits" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">7. R–L–C Circuits: Series, Parallel, Series–Parallel &amp; Parallel–Series <span class="auth-badge badge-supp">AC Impedance &amp; Resonance</span></h2>
          </div>
        </div>
        <div class="section-body">
          <p>An <strong>R–L–C circuit</strong> combines resistance (<em>R</em>), inductance (<em>L</em>), and capacitance (<em>C</em>). Because inductive reactance (<em>X<sub>L</sub></em>) and capacitive reactance (<em>X<sub>C</sub></em>) act in <strong>exact opposite directions</strong>, they cancel each other: net reactance is simply <em>X<sub>net</sub> = |X<sub>L</sub> &minus; X<sub>C</sub>|</em> (series) or net reactive current is <em>|I<sub>L</sub> &minus; I<sub>C</sub>|</em> (parallel). At <strong>resonance</strong> (<em>X<sub>L</sub> = X<sub>C</sub></em>), reactive effects cancel completely and power factor reaches unity (<em>cos&phi; = 1.0</em>).</p>
          <div class="staff-note" style="background:#F5F3FF; border-left:4px solid #7C3AED; padding:0.65rem 0.9rem; border-radius:6px; font-size:0.86rem; color:#4C1D95; margin-bottom:0.9rem;">
            <strong>🔧 Why Mechanical Technicians Need This on Site:</strong> In Malaysia, TNB charges factories a <strong>Low Power Factor Penalty</strong> whenever plant power factor drops below <strong>0.85 lagging</strong> (caused by many inductive motors). Installing a <strong>Capacitor Bank</strong> in parallel cancels lagging inductive current — turning the plant into a balanced R–L–C system!
          </div>

          <!-- 4-Panel R-L-C Topologies SVG -->
          <div class="diagram-frame">
            <svg viewBox="0 0 740 248" width="740" height="248" role="img" aria-label="R-L-C Series, Parallel, Series-Parallel, and Parallel-Series AC Circuits">
              <!-- Panel 1: SERIES R-L-C -->
              <rect x="6" y="8" width="174" height="232" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="93" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6D28D9">1. SERIES R–L–C</text>
              <line x1="16" y1="92" x2="28" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <rect x="28" y="84" width="28" height="16" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="42" y="78" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">R</text>
              <line x1="56" y1="92" x2="72" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <path d="M72 92 A5 5 0 0 1 82 92 A5 5 0 0 1 92 92 A5 5 0 0 1 102 92" fill="none" stroke="#B7791F" stroke-width="2.2"/>
              <text x="87" y="78" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">L</text>
              <line x1="102" y1="92" x2="132" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="132" y1="78" x2="132" y2="106" stroke="#16A34A" stroke-width="2.6"/><line x1="140" y1="78" x2="140" y2="106" stroke="#16A34A" stroke-width="2.6"/>
              <text x="136" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">C</text>
              <line x1="140" y1="92" x2="168" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <circle cx="16" cy="92" r="3" fill="#0B2A4A"/><circle cx="168" cy="92" r="3" fill="#0B2A4A"/>
              <text x="93" y="156" text-anchor="middle" font-size="9.8" font-weight="700" fill="#6D28D9">Z = &radic;(R&sup2; + (X_L&minus;X_C)&sup2;)</text>
              <text x="93" y="176" text-anchor="middle" font-size="9.5" fill="#0B2A4A">X_L &gt; X_C: Inductive</text>
              <text x="93" y="195" text-anchor="middle" font-size="9.5" fill="#4A5B70">X_C &gt; X_L: Capacitive</text>
              <text x="93" y="214" text-anchor="middle" font-size="9" fill="#5B6675">X_L = X_C: Resonance (Z=R)</text>

              <!-- Panel 2: PARALLEL R-L-C -->
              <rect x="190" y="8" width="174" height="232" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="277" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6D28D9">2. PARALLEL R–L–C</text>
              <line x1="202" y1="92" x2="224" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="224" y1="54" x2="224" y2="130" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="328" y1="54" x2="328" y2="130" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="328" y1="92" x2="352" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <!-- R -->
              <line x1="224" y1="54" x2="260" y2="54" stroke="#0B2A4A" stroke-width="1.8"/>
              <rect x="260" y="47" width="32" height="14" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.6"/>
              <line x1="292" y1="54" x2="328" y2="54" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="246" y="49" font-size="9" font-weight="700" fill="#0B2A4A">R</text>
              <!-- L -->
              <line x1="224" y1="92" x2="260" y2="92" stroke="#0B2A4A" stroke-width="1.8"/>
              <path d="M260 92 A5 5 0 0 1 270 92 A5 5 0 0 1 280 92 A5 5 0 0 1 290 92" fill="none" stroke="#B7791F" stroke-width="2"/>
              <line x1="290" y1="92" x2="328" y2="92" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="246" y="87" font-size="9" font-weight="700" fill="#0B2A4A">L</text>
              <!-- C -->
              <line x1="224" y1="130" x2="272" y2="130" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="272" y1="120" x2="272" y2="140" stroke="#16A34A" stroke-width="2.4"/><line x1="280" y1="120" x2="280" y2="140" stroke="#16A34A" stroke-width="2.4"/>
              <line x1="280" y1="130" x2="328" y2="130" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="246" y="125" font-size="9" font-weight="700" fill="#0B2A4A">C</text>
              <circle cx="224" cy="92" r="3" fill="#0B2A4A"/><circle cx="328" cy="92" r="3" fill="#0B2A4A"/>
              <text x="277" y="160" text-anchor="middle" font-size="9.8" font-weight="700" fill="#6D28D9">I_T = &radic;(I_R&sup2; + (I_L&minus;I_C)&sup2;)</text>
              <text x="277" y="179" text-anchor="middle" font-size="9.5" fill="#0B2A4A">I_L &amp; I_C oppose 180&deg;</text>
              <text x="277" y="198" text-anchor="middle" font-size="9.5" fill="#4A5B70">Z_T = V / I_T</text>
              <text x="277" y="216" text-anchor="middle" font-size="9" fill="#5B6675">cos&phi; = I_R / I_T</text>

              <!-- Panel 3: SERIES-PARALLEL R-L-C [(L+C) series (R1 || R2)] -->
              <rect x="374" y="8" width="174" height="232" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="461" y="27" text-anchor="middle" font-size="11" font-weight="800" fill="#6D28D9">3. SERIES–PARALLEL RLC</text>
              <line x1="380" y1="92" x2="388" y2="92" stroke="#0B2A4A" stroke-width="1.8"/>
              <path d="M388 92 A4 4 0 0 1 396 92 A4 4 0 0 1 404 92 A4 4 0 0 1 412 92" fill="none" stroke="#B7791F" stroke-width="2"/>
              <text x="400" y="79" text-anchor="middle" font-size="8.5" font-weight="700" fill="#B45309">L</text>
              <line x1="412" y1="92" x2="430" y2="92" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="430" y1="81" x2="430" y2="103" stroke="#16A34A" stroke-width="2.4"/><line x1="436" y1="81" x2="436" y2="103" stroke="#16A34A" stroke-width="2.4"/>
              <text x="433" y="76" text-anchor="middle" font-size="8.5" font-weight="700" fill="#15803D">C</text>
              <line x1="436" y1="92" x2="456" y2="92" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="456" y1="64" x2="456" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="528" y1="64" x2="528" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="528" y1="92" x2="542" y2="92" stroke="#0B2A4A" stroke-width="1.8"/>
              <!-- R1 top -->
              <line x1="456" y1="64" x2="478" y2="64" stroke="#0B2A4A" stroke-width="1.6"/>
              <rect x="478" y="57" width="28" height="14" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.6"/>
              <line x1="506" y1="64" x2="528" y2="64" stroke="#0B2A4A" stroke-width="1.6"/>
              <text x="492" y="51" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0B2A4A">R1</text>
              <!-- R2 bottom -->
              <line x1="456" y1="120" x2="478" y2="120" stroke="#0B2A4A" stroke-width="1.6"/>
              <rect x="478" y="113" width="28" height="14" fill="#FFF4D6" stroke="#0B2A4A" stroke-width="1.6"/>
              <line x1="506" y1="120" x2="528" y2="120" stroke="#0B2A4A" stroke-width="1.6"/>
              <text x="492" y="107" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0B2A4A">R2</text>
              <circle cx="456" cy="92" r="3" fill="#0B2A4A"/><circle cx="528" cy="92" r="3" fill="#0B2A4A"/>
              <text x="461" y="156" text-anchor="middle" font-size="9.8" font-weight="700" fill="#6D28D9">(L+C) series (R1 || R2)</text>
              <text x="461" y="176" text-anchor="middle" font-size="9.5" fill="#0B2A4A">1) R_P &amp; X_net = X_L&minus;X_C</text>
              <text x="461" y="195" text-anchor="middle" font-size="9.5" fill="#4A5B70">2) Z_T = &radic;(R_P&sup2; + X_net&sup2;)</text>
              <text x="461" y="214" text-anchor="middle" font-size="9" fill="#5B6675">Reduce &rarr; Pythagoras</text>

              <!-- Panel 4: PARALLEL-SERIES R-L-C [(R1+R2) || (L+C)] -->
              <rect x="558" y="8" width="176" height="232" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="646" y="27" text-anchor="middle" font-size="11" font-weight="800" fill="#6D28D9">4. PARALLEL–SERIES RLC</text>
              <line x1="566" y1="92" x2="580" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="580" y1="64" x2="580" y2="120" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="712" y1="64" x2="712" y2="120" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="712" y1="92" x2="726" y2="92" stroke="#0B2A4A" stroke-width="2"/>
              <!-- Branch A: R1 + R2 -->
              <line x1="580" y1="64" x2="596" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <rect x="596" y="57" width="28" height="14" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.6"/>
              <line x1="624" y1="64" x2="660" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <rect x="660" y="57" width="28" height="14" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="1.6"/>
              <line x1="688" y1="64" x2="712" y2="64" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="610" y="51" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">R1</text>
              <text x="674" y="51" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">R2</text>
              <!-- Branch B: L + C -->
              <line x1="580" y1="120" x2="594" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <path d="M594 120 A5 5 0 0 1 604 120 A5 5 0 0 1 614 120 A5 5 0 0 1 624 120" fill="none" stroke="#B7791F" stroke-width="2"/>
              <line x1="624" y1="120" x2="668" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="668" y1="109" x2="668" y2="131" stroke="#16A34A" stroke-width="2.4"/><line x1="675" y1="109" x2="675" y2="131" stroke="#16A34A" stroke-width="2.4"/>
              <line x1="675" y1="120" x2="712" y2="120" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="609" y="109" text-anchor="middle" font-size="9" font-weight="700" fill="#B45309">L</text>
              <text x="671" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="#15803D">C</text>
              <circle cx="580" cy="92" r="3" fill="#0B2A4A"/><circle cx="712" cy="92" r="3" fill="#0B2A4A"/>
              <text x="646" y="156" text-anchor="middle" font-size="9.8" font-weight="700" fill="#6D28D9">(R1+R2) || (X_L &minus; X_C)</text>
              <text x="646" y="176" text-anchor="middle" font-size="9.5" fill="#0B2A4A">1) Find I_A &amp; I_B</text>
              <text x="646" y="195" text-anchor="middle" font-size="9.5" fill="#4A5B70">2) I_T = &radic;(I_A&sup2; + I_B&sup2;)</text>
              <text x="646" y="214" text-anchor="middle" font-size="9" fill="#5B6675">PF Correction Principle!</text>
            </svg>
            <div class="diagram-caption">Figure C.2C: Four fundamental R–L–C AC circuit configurations — Series, Parallel, Series–Parallel, and Parallel–Series.</div>
          </div>

          <div class="eet-table-wrap">
            <table class="eet-table">
              <thead><tr><th>R–L–C Topology</th><th>Impedance / Current Formula</th><th>Condition &amp; Power Factor</th><th>Engineering Significance</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>1. Series R–L–C</strong></td>
                  <td><em>Z = &radic;(R<sup>2</sup> + (X<sub>L</sub> &minus; X<sub>C</sub>)<sup>2</sup>)</em> | <em>I = V / Z</em></td>
                  <td><em>cos&phi; = R/Z</em><br>Resonance: <em>f<sub>r</sub> = 1/[2&pi;&radic;(LC)]</em></td>
                  <td>Minimum <em>Z = R</em> and maximum current at resonance (tuning/bandpass filters).</td>
                </tr>
                <tr>
                  <td><strong>2. Parallel R–L–C</strong></td>
                  <td><em>I<sub>T</sub> = &radic;(I<sub>R</sub><sup>2</sup> + (I<sub>L</sub> &minus; I<sub>C</sub>)<sup>2</sup>)</em><br><em>Z<sub>T</sub> = V / I<sub>T</sub></em></td>
                  <td><em>cos&phi; = I<sub>R</sub>/I<sub>T</sub></em><br><em>I<sub>L</sub> &gt; I<sub>C</sub></em> lagging; <em>I<sub>C</sub> &gt; I<sub>L</sub></em> leading</td>
                  <td>At resonance (<em>I<sub>L</sub> = I<sub>C</sub></em>), line current drops to minimum <em>I<sub>R</sub></em>.</td>
                </tr>
                <tr>
                  <td><strong>3. Series–Parallel R–L–C</strong></td>
                  <td>1. Reduce parallel resistors <em>R<sub>P</sub> = (R<sub>1</sub>R<sub>2</sub>)/(R<sub>1</sub>+R<sub>2</sub>)</em><br>2. Find net reactance <em>X<sub>net</sub> = X<sub>L</sub> &minus; X<sub>C</sub></em> &rarr; <em>Z<sub>T</sub> = &radic;(R<sub>P</sub><sup>2</sup> + X<sub>net</sub><sup>2</sup>)</em></td>
                  <td><em>cos&phi; = R<sub>P</sub> / Z<sub>T</sub></em></td>
                  <td>Shows how parallel workshop loads combine with series inductive/capacitive lines.</td>
                </tr>
                <tr>
                  <td><strong>4. Parallel–Series R–L–C</strong></td>
                  <td>1. Sum resistive branch <em>R<sub>A</sub> = R<sub>1</sub>+R<sub>2</sub></em> &amp; reactive branch <em>X<sub>B</sub> = |X<sub>L</sub> &minus; X<sub>C</sub>|</em><br>2. Branch currents <em>I<sub>A</sub> = V/R<sub>A</sub></em>, <em>I<sub>B</sub> = V/X<sub>B</sub></em> &rarr; <em>I<sub>T</sub> = &radic;(I<sub>A</sub><sup>2</sup> + I<sub>B</sub><sup>2</sup>)</em></td>
                  <td><em>cos&phi; = I<sub>A</sub> / I<sub>T</sub></em></td>
                  <td>Core principle of <strong>Power Factor Correction</strong> (capacitor cancels inductive lag).</td>
                </tr>
              </tbody>
            </table>
          </div>

          ${formatWorkedExample({
            id: "we-c-5",
            title: "R–L–C Case 1 — Series R–L–C Circuit (Impedance, Current & Real Power)",
            level: "Basic",
            diagram: svgSeries({
              title: "SERIES R–L–C AC CIRCUIT (250 V, 50 Hz)",
              source: { type: 'ac', label: 'V = 250 V', sub: '50 Hz AC' },
              currentLabel: 'I = 5.00 A',
              comps: [
                { type: 'R', label: 'R', val: '40 &Omega;' },
                { type: 'L', label: 'L', val: 'X_L = 90 &Omega;' },
                { type: 'C', label: 'C', val: 'X_C = 60 &Omega;' }
              ],
              caption: "Schematic: Series R–L–C AC circuit with R = 40 &Omega;, X<sub>L</sub> = 90 &Omega;, and X<sub>C</sub> = 60 &Omega; across 250 V, 50 Hz AC."
            }),
            problem: "A series R–L–C circuit has R = 40 &Omega;, X<sub>L</sub> = 90 &Omega;, and X<sub>C</sub> = 60 &Omega; connected to a 250 V, 50 Hz supply. Calculate (a) Total impedance Z, (b) Supply current I, (c) Power factor cos&phi;, and (d) Real power P.",
            given: "<em>V</em> = 250 V, <em>R</em> = 40 &Omega;, <em>X<sub>L</sub></em> = 90 &Omega;, <em>X<sub>C</sub></em> = 60 &Omega;",
            required: "<em>Z</em>, <em>I</em>, <em>cos&phi;</em>, and <em>P</em> (W)",
            formula: "<em>Z = &radic;(R<sup>2</sup> + (X<sub>L</sub> &minus; X<sub>C</sub>)<sup>2</sup>)</em> | <em>I = V/Z</em> | <em>P = VI cos&phi;</em>",
            steps: "1. Net reactance: <em>X<sub>L</sub> &minus; X<sub>C</sub></em> = 90 &minus; 60 = <strong>30 &Omega;</strong> (net inductive)<br>2. Impedance: <em>Z</em> = &radic;(40<sup>2</sup> + 30<sup>2</sup>) = &radic;2500 = <strong>50.0 &Omega;</strong><br>3. Current: <em>I</em> = 250 / 50.0 = <strong>5.00 A</strong><br>4. Power factor: <em>cos&phi;</em> = 40 / 50 = <strong>0.80 lagging</strong><br>5. Real power: <em>P</em> = 250 &times; 5.00 &times; 0.80 = <strong>1000 W (1.0 kW)</strong>",
            answer: "Z = 50.0 &Omega; | I = 5.00 A | cos&phi; = 0.80 lagging | P = 1000 W",
            interpretation: "Notice that X<sub>L</sub> and X<sub>C</sub> partially cancel each other (90 &minus; 60 = 30 &Omega;); at resonance (X<sub>L</sub> = X<sub>C</sub>), Z drops to its minimum equal to R."
          })}

          ${formatWorkedExample({
            id: "we-rlc-parallel",
            title: "R–L–C Case 2 — Parallel R–L–C AC Circuit",
            level: "Intermediate",
            diagram: svgParallel({
              title: "PARALLEL R–L–C AC CIRCUIT (240 V, 50 Hz)",
              source: { type: 'ac', label: 'V = 240 V', sub: '50 Hz AC' },
              currentLabel: 'I_T = 5.00 A',
              branches: [
                { type: 'R', label: 'R', val: '60 &Omega;', current: 'I_R = 4 A' },
                { type: 'L', label: 'L', val: 'X_L = 40 &Omega;', current: 'I_L = 6 A' },
                { type: 'C', label: 'C', val: 'X_C = 80 &Omega;', current: 'I_C = 3 A' }
              ],
              caption: "Schematic: Parallel R–L–C AC circuit — R = 60 &Omega;, X<sub>L</sub> = 40 &Omega;, and X<sub>C</sub> = 80 &Omega; sharing a 240 V, 50 Hz supply."
            }),
            problem: "A resistor R = 60 &Omega;, an inductor with X<sub>L</sub> = 40 &Omega;, and a capacitor with X<sub>C</sub> = 80 &Omega; are connected in parallel across a 240 V, 50 Hz AC supply. Calculate (a) branch currents I<sub>R</sub>, I<sub>L</sub>, and I<sub>C</sub>, (b) total supply current I<sub>T</sub>, (c) equivalent impedance Z<sub>T</sub>, and (d) power factor cos&phi; &amp; real power P.",
            given: "<em>V</em> = 240 V, <em>R</em> = 60 &Omega;, <em>X<sub>L</sub></em> = 40 &Omega;, <em>X<sub>C</sub></em> = 80 &Omega;",
            required: "(a) <em>I<sub>R</sub>, I<sub>L</sub>, I<sub>C</sub></em>, (b) <em>I<sub>T</sub></em>, (c) <em>Z<sub>T</sub></em>, (d) <em>cos&phi;</em> &amp; <em>P</em>",
            formula: "<em>I<sub>R</sub> = V/R</em>, <em>I<sub>L</sub> = V/X<sub>L</sub></em>, <em>I<sub>C</sub> = V/X<sub>C</sub></em> | <em>I<sub>T</sub> = &radic;(I<sub>R</sub><sup>2</sup> + (I<sub>L</sub> &minus; I<sub>C</sub>)<sup>2</sup>)</em>",
            steps: "(a) <em>I<sub>R</sub></em> = 240/60 = <strong>4.00 A</strong>; <em>I<sub>L</sub></em> = 240/40 = <strong>6.00 A</strong> (lag); <em>I<sub>C</sub></em> = 240/80 = <strong>3.00 A</strong> (lead)<br>(b) Net reactive current: <em>I<sub>L</sub> &minus; I<sub>C</sub></em> = 6.00 &minus; 3.00 = <strong>3.00 A</strong> (net inductive)<br>&nbsp;&nbsp;&nbsp;&nbsp;<em>I<sub>T</sub></em> = &radic;(4.00<sup>2</sup> + 3.00<sup>2</sup>) = &radic;(16 + 9) = <strong>5.00 A</strong><br>(c) <em>Z<sub>T</sub></em> = 240 / 5.00 = <strong>48.0 &Omega;</strong><br>(d) <em>cos&phi;</em> = 4.00 / 5.00 = <strong>0.80 lagging</strong>; <em>P</em> = 240 &times; 4.00 = <strong>960 W</strong>",
            answer: "I<sub>R</sub> = 4 A, I<sub>L</sub> = 6 A, I<sub>C</sub> = 3 A | I<sub>T</sub> = 5.00 A | Z<sub>T</sub> = 48.0 &Omega; | PF = 0.80 lagging | P = 960 W",
            interpretation: "Even though the inductor draws 6.0 A, the parallel capacitor supplies 3.0 A of opposing reactive current, cutting total line current down to just 5.00 A!"
          })}

          ${formatWorkedExample({
            id: "we-rlc-serpar",
            title: "R–L–C Case 3 — Series–Parallel R–L–C AC Circuit (Redraw & Reduce)",
            level: "Intermediate",
            diagram: svgSeriesParallel({
              title: "SERIES–PARALLEL R–L–C AC CIRCUIT (250 V, 50 Hz)",
              source: { type: 'ac', label: 'V = 250 V', sub: '50 Hz AC' },
              currentLabel: 'I_T = 5.00 A',
              seriesComps: [
                { type: 'L', label: 'L', val: 'X_L = 90 &Omega;' },
                { type: 'C', label: 'C', val: 'X_C = 60 &Omega;' }
              ],
              parallelBranches: [
                { type: 'R', label: 'R1', val: '80 &Omega;', current: 'I1' },
                { type: 'R', label: 'R2', val: '80 &Omega;', current: 'I2' }
              ],
              caption: "Schematic: Series–Parallel R–L–C circuit — series reactances (X<sub>L</sub> = 90 &Omega;, X<sub>C</sub> = 60 &Omega;) feeding two parallel loads R<sub>1</sub> = 80 &Omega; and R<sub>2</sub> = 80 &Omega;."
            }),
            problem: "A series pair of reactances X<sub>L</sub> = 90 &Omega; and X<sub>C</sub> = 60 &Omega; is connected in series with two parallel load resistors R<sub>1</sub> = 80 &Omega; and R<sub>2</sub> = 80 &Omega; across a 250 V, 50 Hz AC supply. Calculate (a) equivalent parallel resistance R<sub>P</sub>, (b) net reactance X<sub>net</sub>, (c) total impedance Z<sub>T</sub>, (d) supply current I<sub>T</sub>, and (e) power factor cos&phi; &amp; real power P.",
            given: "<em>V</em> = 250 V | Series: <em>X<sub>L</sub></em> = 90 &Omega;, <em>X<sub>C</sub></em> = 60 &Omega; | Parallel: <em>R<sub>1</sub></em> = 80 &Omega;, <em>R<sub>2</sub></em> = 80 &Omega;",
            required: "(a) <em>R<sub>P</sub></em>, (b) <em>X<sub>net</sub></em>, (c) <em>Z<sub>T</sub></em>, (d) <em>I<sub>T</sub></em>, (e) <em>cos&phi;</em> &amp; <em>P</em>",
            formula: "<em>R<sub>P</sub> = (R<sub>1</sub>R<sub>2</sub>)/(R<sub>1</sub>+R<sub>2</sub>)</em> | <em>X<sub>net</sub> = X<sub>L</sub> &minus; X<sub>C</sub></em> | <em>Z<sub>T</sub> = &radic;(R<sub>P</sub><sup>2</sup> + X<sub>net</sub><sup>2</sup>)</em>",
            steps: "(a) Reduce parallel loads: <em>R<sub>P</sub></em> = (80 &times; 80) / (80 + 80) = 6400 / 160 = <strong>40.0 &Omega;</strong><br>(b) Net reactance: <em>X<sub>net</sub></em> = 90 &minus; 60 = <strong>30.0 &Omega;</strong> (net inductive)<br>(c) Impedance via Pythagoras: <em>Z<sub>T</sub></em> = &radic;(40<sup>2</sup> + 30<sup>2</sup>) = &radic;2500 = <strong>50.0 &Omega;</strong><br>(d) Supply current: <em>I<sub>T</sub></em> = 250 / 50.0 = <strong>5.00 A</strong><br>(e) <em>cos&phi;</em> = 40 / 50 = <strong>0.80 lagging</strong> | <em>P</em> = 250 &times; 5.00 &times; 0.80 = <strong>1000 W (1.0 kW)</strong>",
            answer: "R<sub>P</sub> = 40.0 &Omega; | X<sub>net</sub> = 30.0 &Omega; | Z<sub>T</sub> = 50.0 &Omega; | I<sub>T</sub> = 5.00 A | PF = 0.80 lagging | P = 1000 W",
            interpretation: "Notice how reducing the two parallel 80 &Omega; loads into 40 &Omega; and subtracting X<sub>L</sub> &minus; X<sub>C</sub> turns a 4-component circuit into a simple 30–40–50 right triangle!"
          })}

          ${formatWorkedExample({
            id: "we-rlc-parser",
            title: "R–L–C Case 4 — Parallel–Series R–L–C Circuit (Power Factor Balance)",
            level: "Intermediate",
            diagram: svgParallelSeries({
              title: "PARALLEL–SERIES R–L–C CIRCUIT (240 V, 50 Hz)",
              source: { type: 'ac', label: 'V = 240 V', sub: '50 Hz AC' },
              currentLabel: 'I_T = 5.00 A',
              branchA: {
                name: 'Branch A: Heaters (R_A = 60 &Omega;)',
                current: 'I_A = 4 A',
                c1: { type: 'R', label: 'R1', val: '30 &Omega;' },
                c2: { type: 'R', label: 'R2', val: '30 &Omega;' }
              },
              branchB: {
                name: 'Branch B: L–C (X_B = 80 &Omega;)',
                current: 'I_B = 3 A',
                c1: { type: 'L', label: 'L', val: 'X_L = 120 &Omega;' },
                c2: { type: 'C', label: 'C', val: 'X_C = 40 &Omega;' }
              },
              caption: "Schematic: Parallel–Series R–L–C workshop circuit — resistive heater Branch A (30 &Omega; + 30 &Omega;) in parallel with reactive L–C Branch B (120 &Omega; &minus; 40 &Omega;)."
            }),
            problem: "A 240 V, 50 Hz AC supply feeds two parallel branches in a workshop. Branch A has two heater elements in series: R<sub>1</sub> = 30 &Omega; and R<sub>2</sub> = 30 &Omega;. Branch B has an inductive coil X<sub>L</sub> = 120 &Omega; in series with a capacitor X<sub>C</sub> = 40 &Omega;. Calculate (a) branch equivalents R<sub>A</sub> and X<sub>B</sub>, (b) branch currents I<sub>A</sub> and I<sub>B</sub>, (c) total supply current I<sub>T</sub> and Z<sub>T</sub>, and (d) overall power factor cos&phi; &amp; real power P.",
            given: "<em>V</em> = 240 V | Branch A: <em>R<sub>1</sub></em> = 30 &Omega;, <em>R<sub>2</sub></em> = 30 &Omega; | Branch B: <em>X<sub>L</sub></em> = 120 &Omega;, <em>X<sub>C</sub></em> = 40 &Omega;",
            required: "(a) <em>R<sub>A</sub>, X<sub>B</sub></em>, (b) <em>I<sub>A</sub>, I<sub>B</sub></em>, (c) <em>I<sub>T</sub>, Z<sub>T</sub></em>, (d) <em>cos&phi;</em> &amp; <em>P</em>",
            formula: "<em>R<sub>A</sub> = R<sub>1</sub>+R<sub>2</sub></em>, <em>X<sub>B</sub> = X<sub>L</sub> &minus; X<sub>C</sub></em> | <em>I<sub>T</sub> = &radic;(I<sub>A</sub><sup>2</sup> + I<sub>B</sub><sup>2</sup>)</em> | <em>P = V I<sub>A</sub></em>",
            steps: "(a) Branch A (series R): <em>R<sub>A</sub></em> = 30 + 30 = <strong>60 &Omega;</strong><br>&nbsp;&nbsp;&nbsp;&nbsp;Branch B (series L–C cancel): <em>X<sub>B</sub></em> = 120 &minus; 40 = <strong>80 &Omega;</strong> (net inductive)<br>(b) Branch currents (both across 240 V):<br>&nbsp;&nbsp;&nbsp;&nbsp;<em>I<sub>A</sub></em> = 240 / 60 = <strong>4.00 A</strong> (active) | <em>I<sub>B</sub></em> = 240 / 80 = <strong>3.00 A</strong> (lagging 90&deg;)<br>(c) Total current via Pythagoras: <em>I<sub>T</sub></em> = &radic;(4.00<sup>2</sup> + 3.00<sup>2</sup>) = <strong>5.00 A</strong> | <em>Z<sub>T</sub></em> = 240 / 5.00 = <strong>48.0 &Omega;</strong><br>(d) <em>cos&phi;</em> = 4.00 / 5.00 = <strong>0.80 lagging</strong> | <em>P</em> = 240 &times; 4.00 = <strong>960 W</strong>",
            answer: "R<sub>A</sub> = 60 &Omega;, X<sub>B</sub> = 80 &Omega; | I<sub>A</sub> = 4.0 A, I<sub>B</sub> = 3.0 A | I<sub>T</sub> = 5.00 A | Z<sub>T</sub> = 48.0 &Omega; | PF = 0.80 lagging | P = 960 W",
            interpretation: "Each branch is simplified first (addition for resistors, subtraction for X<sub>L</sub> &minus; X<sub>C</sub>), then combined with a single Pythagoras step — easy to check on site with a clamp meter!"
          })}
        </div>
      </section>

      <!-- SECTION 7: INTERACTIVE R / L / R-L / R-C / R-L-C EXPLORER -->
      <section id="sec-live-calc" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">8. 🔒 Fixed-Value Interactive Circuit Reference Studio (24 Topologies) <span class="auth-badge badge-example">Guided Reference</span></h2>
          </div>
        </div>
        <div class="section-body">
          <div class="sim-card" style="border-color:#14304E;">
            <div class="sim-header" style="background:linear-gradient(90deg, #14304E, #1E69AA);">
              <span>🔒 Fixed-Value Circuit Reference Studio (R, L, C, R–C, R–L, R–L–C)</span>
              <span>24 Locked Preset Examples</span>
            </div>
            <div class="sim-body">
              <div style="background:#FFF8E6; border-left:4px solid #E1AB37; padding:0.7rem 0.9rem; border-radius:6px; font-size:0.86rem; color:#5C3D00; margin-bottom:0.9rem;">
                <strong>🎯 Learning Rule (No Copy-Calculator):</strong> Component values are <strong>locked by your lecturer</strong> so you learn the exact calculation method as a reference. Select any circuit type and topology below, inspect the schematic, reveal steps one by one, then solve your own practice problem on paper in Section 14!
              </div>
              <div class="sim-controls" style="margin-bottom:0.85rem;">
                <div class="sim-field">
                  <label for="ref-family">1. Select Circuit Type</label>
                  <select id="ref-family">
                    <option value="R">Resistor (R) — DC</option>
                    <option value="L">Inductor (L) — DC / AC</option>
                    <option value="C">Capacitor (C) — DC</option>
                    <option value="RC">Resistor–Capacitor (R–C) — AC</option>
                    <option value="RL">Resistor–Inductor (R–L) — AC</option>
                    <option value="RLC" selected>Resistor–Inductor–Capacitor (R–L–C) — AC</option>
                  </select>
                </div>
                <div class="sim-field">
                  <label for="ref-topo">2. Select Topology</label>
                  <select id="ref-topo">
                    <option value="series" selected>Series</option>
                    <option value="parallel">Parallel</option>
                    <option value="sp">Series–Parallel</option>
                    <option value="ps">Parallel–Series</option>
                  </select>
                </div>
              </div>
              <div id="ref-studio-stage"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 8: SINGLE-PHASE VS THREE-PHASE (STAR Y & DELTA Δ) -->
      <section id="sec-3phase" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">9. Single-Phase vs Three-Phase: Star (Y) &amp; Delta (&Delta;) Connections <span class="auth-badge badge-official">Syllabus 1.2.3 &amp; 1.3.1</span></h2>
          </div>
        </div>
        <div class="section-body">
          <p><strong>Single-Phase (1-&phi;, 230 V, 50 Hz):</strong> Uses 1 Live (L) + 1 Neutral (N) + Earth (PE) for homes, lighting, and light loads. <strong>Three-Phase (3-&phi;, 400 V, 50 Hz):</strong> Uses three alternating voltages (L1, L2, L3) displaced by <strong>120&deg;</strong> for smooth, high-efficiency industrial power delivery and self-starting 3-phase motors.</p>

          <!-- Star (Y) vs Delta (Δ) SVG Diagram -->
          <div class="diagram-frame">
            <svg viewBox="0 0 660 225" width="660" height="225" role="img" aria-label="Star (Y) and Delta Three-Phase Connection Diagrams">
              <!-- STAR (Y) -->
              <rect x="10" y="10" width="310" height="205" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="165" y="32" text-anchor="middle" font-size="13" font-weight="800" fill="#0B2A4A">STAR (Y / Wye) Connection</text>
              <!-- Center Neutral -->
              <circle cx="165" cy="122" r="5" fill="#0B2A4A"/>
              <text x="176" y="126" font-size="11" font-weight="700" fill="#0B2A4A">N (Neutral)</text>
              <!-- 3 legs -->
              <line x1="165" y1="122" x2="165" y2="55" stroke="#B91C1C" stroke-width="3.5"/>
              <line x1="165" y1="122" x2="98" y2="162" stroke="#D97706" stroke-width="3.5"/>
              <line x1="165" y1="122" x2="232" y2="162" stroke="#1F5FA8" stroke-width="3.5"/>
              <circle cx="165" cy="55" r="4" fill="#B91C1C"/><text x="174" y="58" font-size="11" font-weight="700" fill="#B91C1C">L1 (Brown/Red)</text>
              <circle cx="98" cy="162" r="4" fill="#D97706"/><text x="32" y="176" font-size="11" font-weight="700" fill="#B45309">L2 (Black/Yel)</text>
              <circle cx="232" cy="162" r="4" fill="#1F5FA8"/><text x="238" y="176" font-size="11" font-weight="700" fill="#1F5FA8">L3 (Grey/Blue)</text>
              <text x="165" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0B2A4A">V_L = &radic;3 &times; V_P  (400 V / 230 V)  |  I_L = I_P</text>

              <!-- DELTA (Δ) -->
              <rect x="340" y="10" width="310" height="205" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="495" y="32" text-anchor="middle" font-size="13" font-weight="800" fill="#0B2A4A">DELTA (&Delta;) Connection</text>
              <!-- Triangle -->
              <line x1="495" y1="56" x2="425" y2="162" stroke="#B91C1C" stroke-width="3.5"/>
              <line x1="425" y1="162" x2="565" y2="162" stroke="#D97706" stroke-width="3.5"/>
              <line x1="565" y1="162" x2="495" y2="56" stroke="#1F5FA8" stroke-width="3.5"/>
              <circle cx="495" cy="56" r="4.5" fill="#0B2A4A"/><text x="506" y="59" font-size="11" font-weight="700" fill="#0B2A4A">L1</text>
              <circle cx="425" cy="162" r="4.5" fill="#0B2A4A"/><text x="404" y="176" font-size="11" font-weight="700" fill="#0B2A4A">L2</text>
              <circle cx="565" cy="162" r="4.5" fill="#0B2A4A"/><text x="574" y="176" font-size="11" font-weight="700" fill="#0B2A4A">L3</text>
              <text x="495" y="125" text-anchor="middle" font-size="11" font-weight="700" fill="#5B6675">No Neutral Wire</text>
              <text x="495" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0B2A4A">V_L = V_P  (400 V)  |  I_L = &radic;3 &times; I_P</text>
            </svg>
            <div class="diagram-caption">Figure C.3: Three-Phase Star (Y) connection (with Neutral point N) vs Delta (&Delta;) closed-loop connection.</div>
          </div>

          <div class="formula-grid">
            <div class="formula-card">
              <div class="formula-label">Star (Y) Formulas</div>
              <div class="formula-math"><var>V</var><sub>L</sub> = &radic;3 <var>V</var><sub>P</sub> &nbsp;|&nbsp; <var>I</var><sub>L</sub> = <var>I</var><sub>P</sub></div>
              <div class="formula-units">In Malaysia: <em>V<sub>P</sub> = 400 / &radic;3 = 230.9 V</em> (~230 V domestic).</div>
            </div>
            <div class="formula-card">
              <div class="formula-label">Delta (&Delta;) Formulas</div>
              <div class="formula-math"><var>V</var><sub>L</sub> = <var>V</var><sub>P</sub> &nbsp;|&nbsp; <var>I</var><sub>L</sub> = &radic;3 <var>I</var><sub>P</sub></div>
              <div class="formula-units">Each winding gets full 400 V &rarr; 3&times; higher power than same load in Star!</div>
            </div>
            <div class="formula-card">
              <div class="formula-label">3-Phase Total Power (Both Y &amp; &Delta;)</div>
              <div class="formula-math"><var>P</var> = &radic;3 <var>V</var><sub>L</sub> <var>I</var><sub>L</sub> cos&phi;</div>
              <div class="formula-units">Apparent: <em>S = &radic;3 V<sub>L</sub> I<sub>L</sub></em> (VA) | Reactive: <em>Q = &radic;3 V<sub>L</sub> I<sub>L</sub> sin&phi;</em> (var).</div>
            </div>
          </div>

          <!-- Interactive 1-Phase vs 3-Phase (Star / Delta) Waveform & Calculator -->
          <div class="sim-card">
            <div class="sim-header"><span>⚡ Interactive Single-Phase vs Three-Phase (Star Y / Delta &Delta;) Lab</span><span>Live 120&deg; Waveforms + Power</span></div>
            <div class="sim-body">
              <div class="sim-controls">
                <div class="sim-field">
                  <label for="ph-mode">System &amp; Connection</label>
                  <select id="ph-mode">
                    <option value="1ph">Single-Phase (1-&phi;, 230 V)</option>
                    <option value="star" selected>Three-Phase STAR (Y) — 400 V Line</option>
                    <option value="delta">Three-Phase DELTA (&Delta;) — 400 V Line</option>
                  </select>
                </div>
                <div class="sim-field"><label for="ph-vl">Supply Line Voltage V<sub>L</sub> (V RMS)</label><input type="number" id="ph-vl" value="400" min="10" step="10"></div>
                <div class="sim-field"><label for="ph-zp">Load Impedance per Phase Z<sub>P</sub> (&Omega;)</label><input type="number" id="ph-zp" value="20" min="1" step="2"></div>
                <div class="sim-field"><label for="ph-pf">Power Factor (cos&phi;)</label><input type="number" id="ph-pf" value="0.85" min="0.1" max="1" step="0.05"></div>
              </div>
              <div style="border-radius:8px; overflow:hidden; border:1px solid #334155; background:#0F172A; margin-bottom:0.85rem;">
                <canvas id="lab-3ph-canvas" width="760" height="320" style="width:100%; height:auto; display:block;"></canvas>
              </div>
              <div id="lab-3ph-out" class="sim-output"></div>
            </div>
          </div>

          ${formatWorkedExample({
            id: "we-c-6",
            title: "Three-Phase Star (Y) vs Delta (Δ) Balanced Load (400 V Malaysia Supply)",
            level: "Intermediate",
            problem: "Three identical coils each of impedance Z<sub>P</sub> = 20 &Omega; and power factor 0.80 lagging are connected to a 400 V, 50 Hz 3-phase supply. Calculate the Line Current I<sub>L</sub> and Total Real Power P when connected in (a) Star (Y), and (b) Delta (&Delta;).",
            given: "<em>V<sub>L</sub></em> = 400 V, <em>Z<sub>P</sub></em> = 20 &Omega;, <em>cos&phi;</em> = 0.80",
            required: "(a) Star <em>I<sub>L</sub></em> &amp; <em>P</em>, (b) Delta <em>I<sub>L</sub></em> &amp; <em>P</em>",
            formula: "Star: <em>V<sub>P</sub> = V<sub>L</sub>/&radic;3</em>, <em>I<sub>L</sub> = I<sub>P</sub> = V<sub>P</sub>/Z<sub>P</sub></em><br>Delta: <em>V<sub>P</sub> = V<sub>L</sub></em>, <em>I<sub>P</sub> = V<sub>P</sub>/Z<sub>P</sub></em>, <em>I<sub>L</sub> = &radic;3 I<sub>P</sub></em><br>Power: <em>P = &radic;3 V<sub>L</sub> I<sub>L</sub> cos&phi;</em>",
            steps: "<strong>(a) Star (Y):</strong><br>&bull; <em>V<sub>P</sub></em> = 400 / &radic;3 = 230.94 V &rarr; <em>I<sub>L</sub> = I<sub>P</sub></em> = 230.94 / 20 = <strong>11.55 A</strong><br>&bull; <em>P<sub>Y</sub></em> = &radic;3 &times; 400 &times; 11.55 &times; 0.80 = <strong>6400 W (6.40 kW)</strong><br><br><strong>(b) Delta (&Delta;):</strong><br>&bull; <em>V<sub>P</sub></em> = 400 V &rarr; <em>I<sub>P</sub></em> = 400 / 20 = 20.0 A &rarr; <em>I<sub>L</sub></em> = &radic;3 &times; 20.0 = <strong>34.64 A</strong><br>&bull; <em>P<sub>&Delta;</sub></em> = &radic;3 &times; 400 &times; 34.64 &times; 0.80 = <strong>19,200 W (19.20 kW)</strong>",
            answer: "Star: I<sub>L</sub> = 11.55 A, P = 6.40 kW | Delta: I<sub>L</sub> = 34.64 A, P = 19.20 kW",
            interpretation: "Delta draws exactly 3&times; the line current and delivers 3&times; the power of Star — that is why industrial Star–Delta motor starters start in Star (1/3 starting current) and switch to Delta for full running torque!"
          })}
        </div>
      </section>

      <!-- SECTION 10: POWER FACTOR CORRECTION (PFC) & INDUSTRIAL TARIFF -->
      <section id="sec-pfc" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">10. Power Factor Correction (PFC) &amp; Industrial Tariff <span class="auth-badge badge-supp">Extra Field Topic</span></h2>
          </div>
        </div>
        <div class="section-body">
          <p>Mechanical plants are filled with <strong>inductive loads</strong> (induction motors, air compressors, chillers, pumps, welding transformers). These loads draw both <strong>Real Power (<var>P</var>, kW)</strong> to do mechanical shaft work and <strong>Reactive Power (<var>Q</var>, kvar)</strong> to magnetise motor coils. A low lagging power factor (<var>cos&phi;</var> &lt; 0.85) forces extra current through cables and transformers, causing higher heat losses (<var>I</var><sup>2</sup><var>R</var>) and triggering <strong>TNB Malaysia Power Factor Surcharge penalties</strong> (for commercial/industrial accounts below <strong>0.85</strong>).</p>

          <div class="diagram-frame">
            <svg viewBox="0 0 700 250" width="700" height="250" role="img" aria-label="AC Power Triangle Showing Power Factor Correction with Capacitor Bank">
              <rect x="6" y="6" width="688" height="238" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="350" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#0B2A4A">AC Power Triangle: Before vs After Capacitor Bank Correction</text>

              <!-- Left: Power Triangle -->
              <!-- Real Power P horizontal base -->
              <line x1="55" y1="205" x2="355" y2="205" stroke="#0B2A4A" stroke-width="3"/>
              <polygon points="355,205 345,200 345,210" fill="#0B2A4A"/>
              <text x="205" y="225" text-anchor="middle" font-size="12" font-weight="700" fill="#0B2A4A">Real Power P (kW) — Unchanged Mechanical Work</text>

              <!-- Original Q1 vertical (Red) -->
              <line x1="355" y1="205" x2="355" y2="62" stroke="#DC2626" stroke-width="2.6" stroke-dasharray="5,3"/>
              <!-- Corrected Q2 vertical (Green) -->
              <line x1="355" y1="205" x2="355" y2="142" stroke="#16A34A" stroke-width="3.2"/>
              <!-- Capacitor bank Qc downward arrow (Blue) -->
              <line x1="378" y1="62" x2="378" y2="142" stroke="#1F5FA8" stroke-width="3"/>
              <polygon points="378,142 373,132 383,132" fill="#1F5FA8"/>
              <text x="390" y="106" font-size="11.5" font-weight="800" fill="#1F5FA8">Q_C (Capacitor Bank)</text>
              <text x="390" y="121" font-size="10.5" fill="#4A5B70">Cancels excess Q_L</text>

              <text x="390" y="176" font-size="11" font-weight="700" fill="#15803D">Q_2 (Reduced kvar)</text>

              <!-- Original Apparent Power S1 (Red dashed hypotenuse) -->
              <line x1="55" y1="205" x2="355" y2="62" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="6,4"/>
              <text x="182" y="114" font-size="11.5" font-weight="700" fill="#B91C1C" transform="rotate(-25.5 182 114)">S_1 (High kVA, Low PF)</text>

              <!-- Corrected Apparent Power S2 (Green solid hypotenuse) -->
              <line x1="55" y1="205" x2="355" y2="142" stroke="#16A34A" stroke-width="3"/>
              <text x="208" y="167" font-size="11.5" font-weight="800" fill="#15803D" transform="rotate(-11.8 208 167)">S_2 (Lower kVA, High PF)</text>

              <!-- Angles phi1 and phi2 -->
              <path d="M 110 205 A 55 55 0 0 0 104 181" fill="none" stroke="#DC2626" stroke-width="1.8"/>
              <text x="122" y="178" font-size="11" font-weight="700" fill="#DC2626">&phi;1</text>
              <path d="M 140 205 A 85 85 0 0 0 138 188" fill="none" stroke="#16A34A" stroke-width="2"/>
              <text x="148" y="196" font-size="11" font-weight="700" fill="#15803D">&phi;2</text>

              <!-- Right Box: Industrial Impact Summary -->
              <rect x="520" y="48" width="160" height="175" rx="7" fill="#EFF6FB" stroke="#93C5FD"/>
              <text x="600" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0B2A4A">Why Engineers Add PFC</text>
              <text x="530" y="92" font-size="10.5" fill="#1E293B">&bull; Avoid TNB penalty</text>
              <text x="538" y="106" font-size="10" fill="#475569">(keep PF &ge; 0.85)</text>
              <text x="530" y="128" font-size="10.5" fill="#1E293B">&bull; Lower line current I_L</text>
              <text x="538" y="142" font-size="10" fill="#475569">(less cable heating)</text>
              <text x="530" y="164" font-size="10.5" fill="#1E293B">&bull; Free up transformer</text>
              <text x="538" y="178" font-size="10" fill="#475569">kVA capacity</text>
              <text x="530" y="200" font-size="10.5" fill="#15803D" font-weight="700">&bull; Same motor torque!</text>
            </svg>
            <div class="diagram-caption">Figure C.4: Power Triangle showing how connecting a parallel Capacitor Bank (<em>Q<sub>C</sub></em>) cancels inductive reactive power, reducing total apparent power (<em>S<sub>1</sub> &rarr; S<sub>2</sub></em>) and supply current without changing useful mechanical output (<em>P</em>).</div>
          </div>

          <div class="formula-grid">
            <div class="formula-card">
              <div class="formula-label">Power Factor &amp; Apparent Power</div>
              <div class="formula-math">cos&phi; = <span class="frac"><span class="num"><var>P</var></span><span class="den"><var>S</var></span></span> &nbsp;|&nbsp; <var>S</var> = &radic;(<var>P</var><sup>2</sup> + <var>Q</var><sup>2</sup>)</div>
              <div class="formula-units"><em>P</em> in kW, <em>Q</em> in kvar, <em>S</em> in kVA. Target industrial PF: <strong>0.90–0.95 lagging</strong>.</div>
            </div>
            <div class="formula-card">
              <div class="formula-label">Required Capacitor Bank Size (Q<sub>C</sub>)</div>
              <div class="formula-math"><var>Q</var><sub>C</sub> = <var>P</var> (tan&phi;<sub>1</sub> &minus; tan&phi;<sub>2</sub>)</div>
              <div class="formula-units">Units: <strong>kvar</strong>. Installed in parallel via an Automatic Power Factor Regulator (APFR).</div>
            </div>
            <div class="formula-card">
              <div class="formula-label">3-Phase Line Current Reduction</div>
              <div class="formula-math"><var>I</var><sub>L</sub> = <span class="frac"><span class="num"><var>P</var></span><span class="den">&radic;3 <var>V</var><sub>L</sub> cos&phi;</span></span></div>
              <div class="formula-units">Higher <em>cos&phi;</em> &rarr; directly lower line current <em>I<sub>L</sub></em> for the same kW load!</div>
            </div>
          </div>

          ${formatWorkedExample({
            id: "we-c-7",
            title: "Power Factor Correction for a 30 kW Mechanical Workshop (400 V, 3-Phase)",
            level: "Intermediate",
            problem: "A mechanical workshop runs 3-phase lathes, compressors, and pumps drawing a total real power of P = 30 kW from a 400 V, 50 Hz supply at a poor power factor of 0.70 lagging (incurring TNB surcharge). Calculate: (a) the required capacitor bank rating Q<sub>C</sub> (in kvar) to improve power factor to 0.90 lagging, and (b) the 3-phase line current before and after correction.",
            given: "<em>P</em> = 30 kW, <em>V<sub>L</sub></em> = 400 V, <em>cos&phi;<sub>1</sub></em> = 0.70, <em>cos&phi;<sub>2</sub></em> = 0.90",
            required: "(a) Capacitor bank <em>Q<sub>C</sub></em> (kvar), (b) Line currents <em>I<sub>1</sub></em> and <em>I<sub>2</sub></em> (A)",
            formula: "<em>&phi; = cos<sup>&minus;1</sup>(PF)</em>, &nbsp; <em>Q<sub>C</sub> = P(tan&phi;<sub>1</sub> &minus; tan&phi;<sub>2</sub>)</em>, &nbsp; <em>I<sub>L</sub> = P / (&radic;3 V<sub>L</sub> cos&phi;)</em>",
            steps: "<strong>(a) Capacitor Bank Rating Q<sub>C</sub>:</strong><br>&bull; <em>&phi;<sub>1</sub></em> = cos<sup>&minus;1</sup>(0.70) = 45.57&deg; &rarr; tan&phi;<sub>1</sub> = 1.0202<br>&bull; <em>&phi;<sub>2</sub></em> = cos<sup>&minus;1</sup>(0.90) = 25.84&deg; &rarr; tan&phi;<sub>2</sub> = 0.4843<br>&bull; <em>Q<sub>C</sub></em> = 30 &times; (1.0202 &minus; 0.4843) = 30 &times; 0.5359 = <strong>16.08 kvar</strong> (install a standard <strong>18 kvar</strong> or <strong>20 kvar</strong> bank)<br><br><strong>(b) Supply Line Current Before vs After:</strong><br>&bull; Before: <em>I<sub>1</sub></em> = 30,000 / (&radic;3 &times; 400 &times; 0.70) = <strong>61.86 A</strong><br>&bull; After: <em>I<sub>2</sub></em> = 30,000 / (&radic;3 &times; 400 &times; 0.90) = <strong>48.11 A</strong><br>&bull; Current saved = 61.86 &minus; 48.11 = <strong>13.75 A (22.2% reduction!)</strong>",
            answer: "Q<sub>C</sub> = 16.08 kvar | Line current drops from 61.86 A to 48.11 A",
            interpretation: "Improving PF from 0.70 to 0.90 eliminates the TNB penalty and cuts feeder current by 22.2% — freeing capacity for new workshop machinery without upgrading the main incoming cable."
          })}
        </div>
      </section>

      <!-- SECTION 11: ELECTRICAL PROTECTION & EARTHING -->
      <section id="sec-protection" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">11. Electrical Protection: Fuse, MCB, MCCB, RCCB &amp; Earthing <span class="auth-badge badge-supp">Extra Field Topic</span></h2>
          </div>
        </div>
        <div class="section-body">
          <p>In any workshop or factory, mechanical technicians interact with <strong>Distribution Boards (DB)</strong> daily. Knowing <em>which</em> protective device tripped immediately tells you <em>what</em> type of fault happened (overload, short circuit, or dangerous earth leakage to a machine body).</p>

          <div class="diagram-frame">
            <svg viewBox="0 0 700 225" width="700" height="225" role="img" aria-label="Workshop Distribution Board Protection Chain with Main Switch, RCCB, MCB, and Protective Earthing">
              <rect x="6" y="6" width="688" height="213" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="350" y="27" text-anchor="middle" font-size="13" font-weight="800" fill="#0B2A4A">Typical Workshop Distribution Board (DB) Protection &amp; Earthing Chain</text>

              <!-- Supply -->
              <rect x="20" y="55" width="74" height="62" rx="6" fill="#0B2A4A"/>
              <text x="57" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">TNB Supply</text>
              <text x="57" y="98" text-anchor="middle" font-size="10" fill="#FFE6A8">230V / 400V</text>

              <!-- Live (Red) & Neutral (Blue) bus lines -->
              <line x1="94" y1="74" x2="128" y2="74" stroke="#DC2626" stroke-width="2.8"/>
              <line x1="94" y1="98" x2="128" y2="98" stroke="#2563EB" stroke-width="2.8"/>

              <!-- Main Switch / Isolator -->
              <rect x="128" y="55" width="84" height="62" rx="6" fill="#EFF6FB" stroke="#1F5FA8" stroke-width="2"/>
              <text x="170" y="79" text-anchor="middle" font-size="11" font-weight="800" fill="#0B2A4A">Main Switch</text>
              <text x="170" y="94" text-anchor="middle" font-size="9.5" fill="#475569">Isolator / MCCB</text>
              <text x="170" y="108" text-anchor="middle" font-size="9" fill="#1F5FA8">Manual OFF</text>

              <line x1="212" y1="74" x2="246" y2="74" stroke="#DC2626" stroke-width="2.8"/>
              <line x1="212" y1="98" x2="246" y2="98" stroke="#2563EB" stroke-width="2.8"/>

              <!-- RCCB / ELCB -->
              <rect x="246" y="55" width="112" height="62" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
              <text x="302" y="77" text-anchor="middle" font-size="11" font-weight="800" fill="#92400E">RCCB / ELCB</text>
              <text x="302" y="92" text-anchor="middle" font-size="9.5" fill="#78350F">30 mA (Shock)</text>
              <text x="302" y="106" text-anchor="middle" font-size="9" fill="#B45309">100 mA (Main/Fire)</text>

              <line x1="358" y1="74" x2="394" y2="74" stroke="#DC2626" stroke-width="2.8"/>
              <line x1="358" y1="98" x2="552" y2="98" stroke="#2563EB" stroke-width="2.6"/>

              <!-- MCB -->
              <rect x="394" y="55" width="112" height="62" rx="6" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
              <text x="450" y="77" text-anchor="middle" font-size="11" font-weight="800" fill="#1E3A8A">MCB (Type C)</text>
              <text x="450" y="92" text-anchor="middle" font-size="9.5" fill="#1E40AF">Overload + Short</text>
              <text x="450" y="106" font-size="9" text-anchor="middle" fill="#1E40AF">16 A / 20 A / 32 A</text>

              <!-- Live out to machine -->
              <line x1="506" y1="74" x2="552" y2="74" stroke="#DC2626" stroke-width="2.8"/>

              <!-- Metal-Body Machine / Motor -->
              <rect x="552" y="48" width="124" height="78" rx="7" fill="#F1F5F9" stroke="#334155" stroke-width="2.4"/>
              <text x="614" y="74" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0B2A4A">CNC / Pump /</text>
              <text x="614" y="90" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0B2A4A">Motor Frame</text>
              <text x="614" y="110" text-anchor="middle" font-size="9.5" fill="#DC2626" font-weight="700">Metal Casing</text>

              <!-- Protective Earth (PE) Green/Yellow path from machine frame to Earth Electrode -->
              <line x1="614" y1="126" x2="614" y2="165" stroke="#16A34A" stroke-width="3" stroke-dasharray="8,4"/>
              <line x1="614" y1="165" x2="170" y2="165" stroke="#16A34A" stroke-width="3" stroke-dasharray="8,4"/>
              <line x1="170" y1="165" x2="170" y2="186" stroke="#16A34A" stroke-width="3"/>
              <!-- Earth Symbol -->
              <line x1="154" y1="186" x2="186" y2="186" stroke="#16A34A" stroke-width="2.8"/>
              <line x1="160" y1="193" x2="180" y2="193" stroke="#16A34A" stroke-width="2.4"/>
              <line x1="166" y1="200" x2="174" y2="200" stroke="#16A34A" stroke-width="2"/>

              <text x="392" y="158" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803D">Protective Earth (PE — Green/Yellow Cable) Bonded to Metal Frame</text>
              <text x="170" y="213" text-anchor="middle" font-size="10" font-weight="700" fill="#15803D">Earth Electrode (R &lt; 10 &Omega;)</text>
              <text x="470" y="195" text-anchor="middle" font-size="10" fill="#475569">If Live touches frame &rarr; fault current leaks to Earth &rarr; RCCB trips in &lt; 40 ms!</text>
            </svg>
            <div class="diagram-caption">Figure C.5: Coordination between Main Isolator, RCCB (earth leakage / shock protection), MCB (overcurrent protection), and Protective Earthing (PE) on industrial machinery.</div>
          </div>

          <div class="eet-table-wrap">
            <table class="eet-table">
              <thead>
                <tr><th>Device</th><th>What It Protects Against</th><th>Resettable?</th><th>Typical Industrial / Workshop Rating</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Fuse (HRC / Cartridge)</strong></td><td>Short circuit &amp; severe overload</td><td>No (replace element)</td><td>High fault breaking capacity; backup protection on main feeders &amp; control circuits</td></tr>
                <tr><td><strong>MCB</strong> (Miniature Circuit Breaker)</td><td>Overload (thermal) + Short circuit (magnetic)</td><td>Yes (toggle switch)</td><td>Up to 100 A. <strong>Type B</strong> (lighting), <strong>Type C</strong> (sockets/small motors), <strong>Type D</strong> (heavy motor inrush)</td></tr>
                <tr><td><strong>MCCB</strong> (Moulded Case CB)</td><td>Heavy overload + high short-circuit current</td><td>Yes (adjustable trip)</td><td>100 A – 1600 A; main incoming breaker for factory DB panels &amp; chillers</td></tr>
                <tr><td><strong>RCCB / ELCB</strong> (Residual Current CB)</td><td><strong>Earth leakage &amp; electric shock</strong> (measures <em>I<sub>L</sub> &minus; I<sub>N</sub></em>)</td><td>Yes (press Test button monthly!)</td><td><strong>30 mA</strong> (socket outlets / human safety) &amp; <strong>100 mA</strong> (main board / fire protection). Does <em>not</em> trip on overload!</td></tr>
                <tr><td><strong>Thermal Overload Relay (TOR)</strong></td><td>Motor sustained overload &amp; phase loss</td><td>Yes (manual/auto)</td><td>Mounted below motor contactor; set to exact motor nameplate Full Load Current (FLC)</td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout-box callout-warn">
            <strong>⚠️ Golden Workshop Safety Rule:</strong> Never replace a repeatedly tripping <strong>16 A MCB</strong> with a <strong>32 A MCB</strong>! The breaker is sized to protect the <em>cable insulation</em> from melting and starting a fire. Always find the root cause (jammed pump bearing, seized shaft, or loose terminal) first.
          </div>
        </div>
      </section>

      <!-- SECTION 12: INDUSTRIAL MOTOR STARTERS (DOL vs STAR-DELTA) -->
      <section id="sec-starters" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">12. Industrial Motor Starters: DOL vs Star–Delta (Y–&Delta;) <span class="auth-badge badge-supp">Extra Field Topic</span></h2>
          </div>
        </div>
        <div class="section-body">
          <p>When a 3-phase squirrel-cage induction motor starts from standstill (<em>N<sub>r</sub> = 0</em>), its initial <strong>inrush (locked-rotor) current</strong> spikes to <strong>6&times; to 8&times; Full Load Current (FLC)</strong>. For small motors (&le; 5.5 kW), a simple <strong>Direct-On-Line (DOL)</strong> starter is fine. For medium-to-large pumps, fans, and compressors (7.5 kW – 37 kW), a <strong>Star–Delta (Y–&Delta;)</strong> starter reduces starting current to <strong>1/3 (33%)</strong> of DOL to prevent voltage dips and breaker tripping.</p>

          <div class="diagram-frame">
            <svg viewBox="0 0 700 265" width="700" height="265" role="img" aria-label="DOL vs Star-Delta Motor Starter Starting Current vs Speed Graph and Contactor Architecture">
              <rect x="6" y="6" width="688" height="253" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="350" y="27" text-anchor="middle" font-size="13" font-weight="800" fill="#0B2A4A">Starting Current Comparison: Direct-On-Line (DOL) vs Star–Delta (Y–&Delta;)</text>

              <!-- LEFT PANEL: Academic X-Y Plot (Starting Current vs Speed) -->
              <rect x="20" y="40" width="380" height="205" rx="6" fill="#0F172A" stroke="#334155"/>
              <!-- Plot box: x=76..382 (W=306), y=62..200 (H=138) -->
              <rect x="76" y="62" width="306" height="138" fill="#0B1324" stroke="#475569" stroke-width="1"/>
              <!-- Y grid & ticks: 0, 2, 4, 6, 8 (x FLC) -->
              <line x1="76" y1="62" x2="382" y2="62" stroke="#1E293B"/><text x="70" y="66" text-anchor="end" font-size="9.5" fill="#CBD5E1">8&times;</text>
              <line x1="76" y1="96.5" x2="382" y2="96.5" stroke="#1E293B"/><text x="70" y="100" text-anchor="end" font-size="9.5" fill="#CBD5E1">6&times;</text>
              <line x1="76" y1="131" x2="382" y2="131" stroke="#1E293B"/><text x="70" y="135" text-anchor="end" font-size="9.5" fill="#CBD5E1">4&times;</text>
              <line x1="76" y1="165.5" x2="382" y2="165.5" stroke="#1E293B"/><text x="70" y="169" text-anchor="end" font-size="9.5" fill="#CBD5E1">2&times;</text>
              <line x1="76" y1="200" x2="382" y2="200" stroke="#64748B" stroke-width="1.3"/><text x="70" y="203" text-anchor="end" font-size="9.5" fill="#CBD5E1">0</text>
              <!-- 1x FLC dashed line -->
              <line x1="76" y1="182.75" x2="382" y2="182.75" stroke="#22C55E" stroke-width="1" stroke-dasharray="4,3"/>
              <text x="378" y="179" text-anchor="end" font-size="8.5" font-weight="700" fill="#86EFAC">1&times; FLC (Rated)</text>

              <!-- X grid & ticks: 0%, 25%, 50%, 75%, 100% Speed -->
              <line x1="76" y1="62" x2="76" y2="200" stroke="#64748B" stroke-width="1.3"/><text x="76" y="214" text-anchor="middle" font-size="9.5" fill="#CBD5E1">0%</text>
              <line x1="152.5" y1="62" x2="152.5" y2="200" stroke="#1E293B"/><text x="152.5" y="214" text-anchor="middle" font-size="9.5" fill="#CBD5E1">25%</text>
              <line x1="229" y1="62" x2="229" y2="200" stroke="#1E293B"/><text x="229" y="214" text-anchor="middle" font-size="9.5" fill="#CBD5E1">50%</text>
              <line x1="305.5" y1="62" x2="305.5" y2="200" stroke="#1E293B"/><text x="305.5" y="214" text-anchor="middle" font-size="9.5" fill="#CBD5E1">75%</text>
              <line x1="382" y1="62" x2="382" y2="200" stroke="#1E293B"/><text x="382" y="214" text-anchor="middle" font-size="9.5" fill="#CBD5E1">100%</text>

              <!-- DOL Curve (Red): starts at ~6.5x FLC (y=88), drops near 85-96% speed to 1x FLC (y=183) -->
              <path d="M 76 88 C 180 90, 290 95, 336 122 C 354 142, 362 178, 372 183" fill="none" stroke="#EF4444" stroke-width="2.8"/>
              <text x="165" y="81" font-size="10" font-weight="700" fill="#FCA5A5">DOL (~6.5&times; FLC)</text>

              <!-- Star-Delta Curve (Cyan): starts at ~2.2x FLC (y=162), switches to Delta at ~80% speed (x=321) with brief spike, then settles at 1x FLC -->
              <path d="M 76 162 C 170 163, 270 164, 321 169 L 325 130 C 344 152, 358 178, 372 183" fill="none" stroke="#38BDF8" stroke-width="2.8"/>
              <text x="155" y="154" font-size="10" font-weight="700" fill="#7DD3FC">Star Mode (~2.2&times; FLC = 1/3 DOL)</text>
              <!-- Switchover vertical marker at 80% -->
              <line x1="321" y1="62" x2="321" y2="200" stroke="#E0A526" stroke-width="1.2" stroke-dasharray="4,3"/>
              <text x="318" y="74" text-anchor="end" font-size="8.5" font-weight="700" fill="#FDE047">Y &rarr; &Delta; Timer (~80%)</text>

              <!-- Axis Titles -->
              <text x="229" y="234" text-anchor="middle" font-size="10.5" font-weight="700" fill="#E0A526">Motor Rotor Speed (% of Synchronous Speed N_s)</text>
              <text x="36" y="131" text-anchor="middle" font-size="10.5" font-weight="700" fill="#E0A526" transform="rotate(-90 36 131)">Line Current (Multiple of FLC)</text>

              <!-- RIGHT PANEL: Contactor Sequence Summary -->
              <rect x="414" y="40" width="266" height="205" rx="6" fill="#FFFFFF" stroke="#C9D3E0"/>
              <text x="547" y="61" text-anchor="middle" font-size="12" font-weight="800" fill="#0B2A4A">Star–Delta Control Sequence</text>

              <rect x="428" y="74" width="238" height="46" rx="5" fill="#EFF6FB" stroke="#93C5FD"/>
              <text x="438" y="91" font-size="10.5" font-weight="800" fill="#1E3A8A">Step 1: START (Star Y, 5–10 sec)</text>
              <text x="438" y="107" font-size="9.5" fill="#334155">Main (KM1) + Star (KM2) ON &rarr; V_P = 230 V</text>

              <rect x="428" y="128" width="238" height="46" rx="5" fill="#FEFCE8" stroke="#FACC15"/>
              <text x="438" y="145" font-size="10.5" font-weight="800" fill="#854D0E">Step 2: TIMER SWITCHOVER (~80% N_s)</text>
              <text x="438" y="161" font-size="9.5" fill="#334155">Star (KM2) OFF &rarr; 50 ms pause &rarr; Delta (KM3) ON</text>

              <rect x="428" y="182" width="238" height="48" rx="5" fill="#F0FDF4" stroke="#86EFAC"/>
              <text x="438" y="199" font-size="10.5" font-weight="800" fill="#166534">Step 3: FULL RUN (Delta &Delta;)</text>
              <text x="438" y="215" font-size="9.5" fill="#334155">Main (KM1) + Delta (KM3) ON &rarr; V_P = 400 V</text>
            </svg>
            <div class="diagram-caption">Figure C.6: Comparison of motor starting current vs rotor speed for DOL and Star–Delta starters, showing the 1/3 inrush reduction in Star mode and timed transition to Delta at ~80% speed.</div>
          </div>

          <div class="eet-table-wrap">
            <table class="eet-table">
              <thead>
                <tr><th>Feature</th><th>Direct-On-Line (DOL) Starter</th><th>Star–Delta (Y–&Delta;) Starter</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Typical Motor Size</strong></td><td>Small motors: <strong>&le; 5.5 kW (7.5 HP)</strong></td><td>Medium/Large motors: <strong>7.5 kW – 37 kW (10–50 HP)</strong></td></tr>
                <tr><td><strong>Starting Current</strong></td><td><strong>100%</strong> of locked-rotor current (6&times;–8&times; FLC)</td><td><strong>33% (1/3)</strong> of DOL current (~2&times;–2.6&times; FLC)</td></tr>
                <tr><td><strong>Starting Torque</strong></td><td><strong>100%</strong> full starting torque (good for loaded conveyors)</td><td><strong>33% (1/3)</strong> starting torque (best for light-start centrifugal pumps &amp; fans)</td></tr>
                <tr><td><strong>Motor Wiring Needed</strong></td><td>3 cables (U1, V1, W1)</td><td><strong>6 cables</strong> (U1–U2, V1–V2, W1–W2) to terminal box</td></tr>
                <tr><td><strong>Hardware Required</strong></td><td>1 Contactor + 1 Thermal Overload Relay</td><td>3 Contactors (Main, Star, Delta) + Timer + Electrical Interlock</td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout-box callout-info">
            <strong>🔧 Maintenance Engineer Field Tip (Overload Relay Setting):</strong> In a Star–Delta starter, if the Thermal Overload Relay (TOR) is installed in the <em>main incoming line</em>, set it to <strong>1.0 &times; FLC</strong>. If it is wired <em>inside the Delta phase loop</em> (very common in industrial panels), set it to <strong>0.58 &times; FLC</strong> (since <em>I<sub>P</sub> = I<sub>L</sub> / &radic;3 = 0.577 I<sub>L</sub></em>)!
          </div>
        </div>
      </section>

      <!-- SECTION 13: VFD INVERTER BASICS & CABLE SIZING QUICK GUIDE -->
      <section id="sec-vfd-cables" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">13. Variable Frequency Drive (VFD) Basics &amp; Cable Sizing Guide <span class="auth-badge badge-supp">Extra Field Topic</span></h2>
          </div>
        </div>
        <div class="section-body">
          <p>A <strong>Variable Frequency Drive (VFD / AC Inverter)</strong> controls the speed of a 3-phase induction motor smoothly from 0% to 100% by varying supply frequency <var>f</var> (recall Topic 3.4: <em>N<sub>s</sub> = 120f / P</em>) while keeping the <strong>Voltage-to-Frequency ratio (<em>V/f</em>) constant</strong> so the motor maintains rated torque without magnetic saturation. On centrifugal pumps and HVAC fans, VFDs unlock massive energy savings through the <strong>Mechanical Affinity Laws</strong>.</p>

          <div class="diagram-frame">
            <svg viewBox="0 0 700 265" width="700" height="265" role="img" aria-label="VFD 3-Stage Architecture and Centrifugal Pump/Fan Affinity Law Power vs Speed Curve">
              <rect x="6" y="6" width="688" height="253" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="350" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="#0B2A4A">Variable Frequency Drive (VFD) Architecture &amp; Cubic Energy-Saving Curve</text>

              <!-- TOP: VFD 3-STAGE BLOCK DIAGRAM -->
              <rect x="20" y="38" width="110" height="48" rx="6" fill="#0B2A4A"/>
              <text x="75" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">3-Phase AC In</text>
              <text x="75" y="74" text-anchor="middle" font-size="9.5" fill="#FFE6A8">400 V, Fixed 50 Hz</text>

              <line x1="130" y1="62" x2="156" y2="62" stroke="#0B2A4A" stroke-width="2.2"/>
              <polygon points="156,62 148,57 148,67" fill="#0B2A4A"/>

              <rect x="156" y="38" width="122" height="48" rx="6" fill="#EFF6FB" stroke="#1F5FA8" stroke-width="1.8"/>
              <text x="217" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0B2A4A">1. Rectifier</text>
              <text x="217" y="74" text-anchor="middle" font-size="9.5" fill="#475569">AC &rarr; Pulsating DC</text>

              <line x1="278" y1="62" x2="304" y2="62" stroke="#0B2A4A" stroke-width="2.2"/>
              <polygon points="304,62 296,57 296,67" fill="#0B2A4A"/>

              <rect x="304" y="38" width="118" height="48" rx="6" fill="#FEFCE8" stroke="#CA8A04" stroke-width="1.8"/>
              <text x="363" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#854D0E">2. DC Bus Filter</text>
              <text x="363" y="74" text-anchor="middle" font-size="9.5" fill="#713F12">Smooth ~565 V DC</text>

              <line x1="422" y1="62" x2="448" y2="62" stroke="#0B2A4A" stroke-width="2.2"/>
              <polygon points="448,62 440,57 440,67" fill="#0B2A4A"/>

              <rect x="448" y="38" width="124" height="48" rx="6" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.8"/>
              <text x="510" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">3. IGBT Inverter</text>
              <text x="510" y="74" text-anchor="middle" font-size="9.5" fill="#15803D">PWM Variable V &amp; f</text>

              <line x1="572" y1="62" x2="598" y2="62" stroke="#0B2A4A" stroke-width="2.2"/>
              <polygon points="598,62 590,57 590,67" fill="#0B2A4A"/>

              <rect x="598" y="38" width="82" height="48" rx="6" fill="#1F5FA8"/>
              <text x="639" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">3-&phi; Motor</text>
              <text x="639" y="74" text-anchor="middle" font-size="9" fill="#DCE9F7">0–50 Hz Soft</text>

              <!-- BOTTOM LEFT: AFFINITY LAW X-Y PLOT (Power % vs Speed %) -->
              <rect x="20" y="98" width="380" height="150" rx="6" fill="#0F172A" stroke="#334155"/>
              <!-- Plot box: x=76..382 (W=306), y=110..208 (H=98) -->
              <rect x="76" y="110" width="306" height="98" fill="#0B1324" stroke="#475569"/>
              <!-- Y grid & ticks: 0%, 50%, 100% -->
              <line x1="76" y1="110" x2="382" y2="110" stroke="#1E293B"/><text x="70" y="114" text-anchor="end" font-size="9" fill="#CBD5E1">100%</text>
              <line x1="76" y1="159" x2="382" y2="159" stroke="#1E293B"/><text x="70" y="163" text-anchor="end" font-size="9" fill="#CBD5E1">50%</text>
              <line x1="76" y1="208" x2="382" y2="208" stroke="#64748B" stroke-width="1.2"/><text x="70" y="211" text-anchor="end" font-size="9" fill="#CBD5E1">0%</text>
              <!-- X grid & ticks: 0%, 50%, 80%, 100% -->
              <line x1="76" y1="110" x2="76" y2="208" stroke="#64748B" stroke-width="1.2"/><text x="76" y="220" text-anchor="middle" font-size="9" fill="#CBD5E1">0%</text>
              <line x1="229" y1="110" x2="229" y2="208" stroke="#1E293B"/><text x="229" y="220" text-anchor="middle" font-size="9" fill="#CBD5E1">50%</text>
              <line x1="320.8" y1="110" x2="320.8" y2="208" stroke="#E0A526" stroke-dasharray="3,3"/><text x="320.8" y="220" text-anchor="middle" font-size="9" font-weight="700" fill="#FDE047">80%</text>
              <line x1="382" y1="110" x2="382" y2="208" stroke="#1E293B"/><text x="382" y="220" text-anchor="middle" font-size="9" fill="#CBD5E1">100%</text>

              <!-- Linear Flow Line Q prop N (dashed grey) -->
              <line x1="76" y1="208" x2="382" y2="110" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="5,3"/>
              <text x="200" y="142" font-size="9.5" fill="#CBD5E1">Flow Q &prop; N</text>

              <!-- Cubic Power Curve P prop N^3 (bright green): (0,208) -> (0.5, 195.8) -> (0.8, 157.8) -> (1.0, 110) -->
              <path d="M 76 208 Q 255 206, 320.8 157.8 T 382 110" fill="none" stroke="#22C55E" stroke-width="2.8"/>
              <circle cx="320.8" cy="157.8" r="4" fill="#FDE047"/>
              <text x="313" y="152" text-anchor="end" font-size="9.5" font-weight="700" fill="#FDE047">80% Speed = 51.2% Power!</text>

              <!-- Axis titles -->
              <text x="229" y="238" text-anchor="middle" font-size="10" font-weight="700" fill="#E0A526">Motor / Pump Speed (% Rated, 0–50 Hz)</text>
              <text x="35" y="159" text-anchor="middle" font-size="10" font-weight="700" fill="#E0A526" transform="rotate(-90 35 159)">Power P (%)</text>

              <!-- BOTTOM RIGHT: AFFINITY LAW FORMULAS -->
              <rect x="414" y="98" width="266" height="150" rx="6" fill="#FFFFFF" stroke="#C9D3E0"/>
              <text x="547" y="118" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0B2A4A">Centrifugal Pump &amp; Fan Laws</text>
              <text x="428" y="142" font-size="10.5" fill="#1E293B">1. Flow Rate: <tspan font-weight="700" fill="#1F5FA8">Q_2 / Q_1 = (N_2 / N_1)</tspan></text>
              <text x="428" y="166" font-size="10.5" fill="#1E293B">2. Pressure / Head: <tspan font-weight="700" fill="#1F5FA8">H_2 / H_1 = (N_2 / N_1)&sup2;</tspan></text>
              <text x="428" y="190" font-size="10.5" fill="#1E293B">3. Shaft Power: <tspan font-weight="800" fill="#15803D">P_2 / P_1 = (N_2 / N_1)&sup3;</tspan></text>
              <text x="428" y="218" font-size="9.5" fill="#475569">Slowing a pump by 20% (50 &rarr; 40 Hz)</text>
              <text x="428" y="233" font-size="9.5" font-weight="700" fill="#15803D">cuts electricity bill by almost HALF (48.8%)!</text>
            </svg>
            <div class="diagram-caption">Figure C.7: VFD 3-stage power conversion (Rectifier &rarr; DC Bus &rarr; IGBT PWM Inverter) and the Mechanical Affinity Law cubic power curve (<em>P &prop; N<sup>3</sup></em>).</div>
          </div>

          ${formatWorkedExample({
            id: "we-c-8",
            title: "VFD Speed Control & Affinity Law Energy Savings on a 15 kW Centrifugal Pump",
            level: "Basic",
            problem: "A 4-pole, 3-phase centrifugal chilled-water pump draws P<sub>1</sub> = 15 kW at full speed (f<sub>1</sub> = 50 Hz). During off-peak hours, a VFD reduces supply frequency to f<sub>2</sub> = 40 Hz (80% speed). Calculate: (a) the new synchronous speed N<sub>s2</sub>, (b) the new shaft power P<sub>2</sub>, and (c) the monthly energy saved (in kWh) if run at 40 Hz for 10 hours/day over 30 days.",
            given: "<em>P</em> = 4 poles, <em>P<sub>1</sub></em> = 15 kW, <em>f<sub>1</sub></em> = 50 Hz, <em>f<sub>2</sub></em> = 40 Hz, Operating time = 10 h/day &times; 30 days = 300 h/month",
            required: "(a) <em>N<sub>s2</sub></em> (rpm), (b) <em>P<sub>2</sub></em> (kW), (c) Monthly Energy Saved (kWh)",
            formula: "<em>N<sub>s</sub> = 120f / P</em>, &nbsp; <em>P<sub>2</sub> = P<sub>1</sub> (f<sub>2</sub> / f<sub>1</sub>)<sup>3</sup></em>, &nbsp; <em>Energy Saved = (P<sub>1</sub> &minus; P<sub>2</sub>) &times; t</em>",
            steps: "<strong>(a) New Synchronous Speed:</strong> <em>N<sub>s2</sub></em> = (120 &times; 40) / 4 = <strong>1200 rpm</strong> (down from 1500 rpm)<br><strong>(b) New Power Consumption (Cubic Law):</strong> <em>P<sub>2</sub></em> = 15 &times; (40 / 50)<sup>3</sup> = 15 &times; (0.8)<sup>3</sup> = 15 &times; 0.512 = <strong>7.68 kW</strong><br><strong>(c) Power &amp; Monthly Energy Saved:</strong><br>&bull; Power saved: &Delta;<em>P</em> = 15 &minus; 7.68 = <strong>7.32 kW (48.8% reduction!)</strong><br>&bull; Monthly savings: <em>E<sub>saved</sub></em> = 7.32 kW &times; 300 h = <strong>2,196 kWh/month</strong>",
            answer: "N<sub>s2</sub> = 1200 rpm | P<sub>2</sub> = 7.68 kW | Monthly Saving = 2,196 kWh",
            interpretation: "Instead of throttling a centrifugal pump with a mechanical valve (which wastes energy as friction heat), using a VFD cuts electricity usage nearly in half for a modest 20% reduction in flow."
          })}

          <h3 style="margin-top:1.35rem; color:#0B2A4A;">Quick Field Reference: Standard Malaysian Copper Cable Sizing (PVC / XLPE)</h3>
          <p>When specifying or inspecting workshop circuits, cable cross-sectional area (mm<sup>2</sup>) must safely carry the load current without overheating and keep voltage drop within <strong>&le; 4%</strong> (MS IEC 60364 / Suruhanjaya Tenaga guideline).</p>
          <div class="eet-table-wrap">
            <table class="eet-table">
              <thead>
                <tr><th>Copper Cable Size</th><th>Typical MCB Rating</th><th>Approx. Safe Current (Enclosed)</th><th>Common Workshop / Building Application</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1.5 mm<sup>2</sup></strong></td><td>6 A – 10 A</td><td>~13–15 A</td><td>Lighting circuits, control panel indicator lamps &amp; PLC signals</td></tr>
                <tr><td><strong>2.5 mm<sup>2</sup></strong></td><td>16 A – 20 A</td><td>~18–24 A</td><td>13 A power socket outlets (radial/ring), small bench drills &amp; fans</td></tr>
                <tr><td><strong>4.0 mm<sup>2</sup></strong></td><td>25 A – 32 A</td><td>~25–32 A</td><td>Air-conditioning units, water heaters, small 1-phase/3-phase compressors</td></tr>
                <tr><td><strong>6.0 mm<sup>2</sup></strong></td><td>32 A – 40 A</td><td>~32–41 A</td><td>Workshop sub-distribution boards, 3-phase welders, 7.5–11 kW motors</td></tr>
                <tr><td><strong>10.0 mm<sup>2</sup></strong></td><td>50 A – 63 A</td><td>~45–57 A</td><td>Main incoming domestic/small workshop feeder, heavy 15–22 kW machinery</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- SECTION 14: PAPER-WORK UPLOAD & AUTO-CHECKER FOR ALL CIRCUIT TYPES -->
      <section id="sec-paper-check" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">14. ✍️ Paper-Work Calculation Practice &amp; Photo Upload Checker</h2>
          </div>
        </div>
        <div class="section-body">
          <div class="sim-card" style="border-color:#0B2A4A;">
            <div class="sim-header" style="background:linear-gradient(90deg, #0B2A4A, #1F5FA8);">
              <span>Select Circuit Category for Your Paper Practice</span>
              <button type="button" class="sim-btn" id="cl-new-prob" style="padding:4px 10px; font-size:0.8rem;">🎲 Generate New Question</button>
            </div>
            <div class="sim-body">
              <div class="sim-controls" style="max-width:460px;">
                <div class="sim-field">
                  <label for="cl-prob-mode">Circuit Category</label>
                  <select id="cl-prob-mode">
                    <option value="r-comb">1. Pure R (Parallel–Series / Series–Parallel)</option>
                    <option value="l-comb">2. Pure L (Series–Parallel Inductors)</option>
                    <option value="rl">3. Series R–L (AC 50 Hz)</option>
                    <option value="rc">4. Series R–C (AC 50 Hz)</option>
                    <option value="rlc">5. Series R–L–C (AC 50 Hz)</option>
                    <option value="3ph-star">6. Three-Phase STAR (Y) Load (400 V)</option>
                    <option value="3ph-delta">7. Three-Phase DELTA (&Delta;) Load (400 V)</option>
                  </select>
                </div>
              </div>

              <div id="cl-att-banner" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; background:#EFF6FB; border:1px solid #C9D3E0; border-radius:8px; padding:0.55rem 0.9rem; margin-bottom:0.85rem; font-size:0.86rem;">
                <span><strong>📌 Submission Rule:</strong> Maximum <strong>3 submissions</strong> per student. Blurry photos or unclear handwriting count as a submission and display the exact error reason.</span>
                <span id="cl-att-badge" style="background:#E0A526; color:#0B2A4A; padding:2px 10px; border-radius:999px; font-weight:800; font-size:0.8rem;">Submissions: 0 / 3</span>
              </div>

              <div id="cl-prob-box" class="we-problem" style="margin-bottom:1rem;"></div>

              <div id="cl-lock-notice" style="display:none; background:#FEE2E2; border:2px solid #DC2626; border-radius:8px; padding:0.9rem 1rem; color:#7F1D1D; font-weight:700; margin-bottom:0.85rem;">
                🔒 Maximum 3 submissions reached for Extra Notes. Blurry photos or unclear handwriting count toward the 3-submission limit. Contact your lecturer if you require a reset.
              </div>

              <div id="cl-upload-box" style="background:#FFF8E6; border:1.5px dashed #E0A526; border-radius:8px; padding:0.95rem 1rem; margin-bottom:1rem;">
                <strong style="color:#7A5308; display:block; margin-bottom:0.3rem;">📷 Step 1 (Required — Max 3 Submissions): Complete your full calculation on paper, then capture or upload a clear photo:</strong>
                <div style="font-size:0.82rem; color:#92400E; margin-bottom:0.5rem;">⚠️ <strong>Important:</strong> Each scan counts as 1 submission (including blurry/dark photos or unreadable handwriting).</div>
                <input type="file" id="cl-paper-file" accept="image/*" capture="environment" style="font-size:0.88rem;">
                <div id="cl-paper-prev" style="margin-top:0.65rem;"></div>
                <div style="margin-top:0.65rem; display:flex; gap:0.6rem; flex-wrap:wrap; align-items:center;">
                  <button type="button" class="sim-btn" id="cl-scan-btn" style="background:#1E69AA; color:#FFFFFF;" disabled>🔍 Scan Photo &amp; Submit (0/3)</button>
                  <span id="cl-scan-status" style="font-size:0.84rem; font-weight:700; color:#4A5B70;">Upload a clear photo first to enable scanning.</span>
                </div>
              </div>

              <div id="cl-ocr-box" style="margin-bottom:0.85rem;"></div>

              <strong style="color:#0B2A4A; display:block; margin-bottom:0.5rem; font-size:0.9rem;">🧮 Step 2: Confirm your final answers (auto-filled if detected by OCR) for automated verification:</strong>
              <div id="cl-prob-inputs" class="sim-controls"></div>
              <button type="button" class="sim-btn" id="cl-check-btn" style="background:#16A34A; color:#FFFFFF;">✅ Verify Answers &amp; Compare Official Working</button>
              <div id="cl-prob-result" style="margin-top:1rem;"></div>
            </div>
          </div>
        </div>
      </section>

      <div class="ref-box">
        <h3>Extra Notes Sources &amp; References (APA 7th Edition)</h3>
        <ol>
          <li>Aizura Abu Bakar, &amp; Nor Hamidah Yatim. (2025). <em>Electrical &amp; Electronic Technology (DJJ20263 Course Notes)</em>. Department of Mechanical Engineering (JKM), Politeknik Merlimau Melaka.</li>
          <li>Bird, J. (2022). <em>Bird's Electrical Circuit Theory and Technology</em> (7th ed.). Taylor &amp; Francis.</li>
          <li>Floyd, T. L., &amp; Buchla, D. M. (2021). <em>Principles of Electric Circuits: Conventional Current</em> (10th ed.). Pearson Education (US).</li>
          <li>Hambley, A. R. (2019). <em>Electrical Engineering: Principles &amp; Applications</em> (7th ed.). Pearson Education Limited.</li>
          <li>Suruhanjaya Tenaga (Energy Commission Malaysia). <em>MS IEC 60364: Electrical Installations of Buildings</em> &amp; <em>IEC 60445 Cable Colour Code</em>.</li>
          <li>Tenaga Nasional Berhad (TNB). <em>Electricity Supply Application Handbook (ESAH) &amp; Industrial Power Factor Surcharge Guidelines</em>.</li>
        </ol>
      </div>
    </main>
  </div>

  ${getFooter()}
  ${getCommonScripts()}
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      EETTracker.init();

      // === FIXED-VALUE INTERACTIVE CIRCUIT REFERENCE STUDIO (24 COMBINATIONS) ===
      const REF_STUDIO = ${JSON.stringify(REF_CASES)};
      const elRefFam = document.getElementById('ref-family');
      const elRefTopo = document.getElementById('ref-topo');
      const elRefStage = document.getElementById('ref-studio-stage');

      function renderRefStudio() {
        const key = elRefFam.value + '-' + elRefTopo.value;
        const item = REF_STUDIO[key];
        if (!item || !elRefStage) return;
        elRefStage.innerHTML = \`
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.5rem;">
            <strong style="color:#0B2A4A; font-size:1rem;">\${item.title}</strong>
            <span style="background:#DCE9F7; color:#0B2A4A; padding:2px 10px; border-radius:999px; font-size:0.78rem; font-weight:700;">\${item.badge}</span>
          </div>
          <div style="background:#F8FBFE; border:1px solid #C9D3E0; border-radius:8px; padding:0.65rem 0.9rem; font-size:0.9rem; margin-bottom:0.75rem;">
            <strong>Locked Given Values:</strong> \${item.given}
          </div>
          \${item.svg}
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin:0.85rem 0;">
            <button type="button" class="sim-btn" id="ref-btn-s1" style="background:#1E69AA; color:#FFF;">1️⃣ Show Formula</button>
            <button type="button" class="sim-btn" id="ref-btn-s2" style="background:#14304E; color:#FFF;">2️⃣ Show Substitution</button>
            <button type="button" class="sim-btn" id="ref-btn-s3" style="background:#16A34A; color:#FFF;">3️⃣ Show Final Answer</button>
            <button type="button" class="sim-btn" id="ref-btn-hide" style="background:#64748B; color:#FFF;">🙈 Hide Steps</button>
          </div>
          <div id="ref-step-1" style="display:none; background:#EFF6FB; border-left:4px solid #1E69AA; padding:0.7rem 0.95rem; border-radius:6px; margin-bottom:0.55rem; font-size:0.9rem;">
            <strong>Step 1 — Formula:</strong><br>\${item.step1}
          </div>
          <div id="ref-step-2" style="display:none; background:#F8FAFC; border-left:4px solid #14304E; padding:0.7rem 0.95rem; border-radius:6px; margin-bottom:0.55rem; font-size:0.9rem; line-height:1.6;">
            <strong>Step 2 — Substitution &amp; Working:</strong><br>\${item.step2}
          </div>
          <div id="ref-step-3" style="display:none; background:#DCFCE7; border-left:4px solid #16A34A; padding:0.7rem 0.95rem; border-radius:6px; font-size:0.9rem; line-height:1.55; color:#14532D;">
            <strong>Step 3 — Final Answer &amp; Check:</strong><br>\${item.step3}
          </div>\`;

        document.getElementById('ref-btn-s1').addEventListener('click', () => { document.getElementById('ref-step-1').style.display = 'block'; });
        document.getElementById('ref-btn-s2').addEventListener('click', () => { document.getElementById('ref-step-1').style.display = 'block'; document.getElementById('ref-step-2').style.display = 'block'; });
        document.getElementById('ref-btn-s3').addEventListener('click', () => { document.getElementById('ref-step-1').style.display = 'block'; document.getElementById('ref-step-2').style.display = 'block'; document.getElementById('ref-step-3').style.display = 'block'; });
        document.getElementById('ref-btn-hide').addEventListener('click', () => {
          document.getElementById('ref-step-1').style.display = 'none';
          document.getElementById('ref-step-2').style.display = 'none';
          document.getElementById('ref-step-3').style.display = 'none';
        });
      }
      if (elRefFam && elRefTopo) {
        elRefFam.addEventListener('change', renderRefStudio);
        elRefTopo.addEventListener('change', renderRefStudio);
        renderRefStudio();
      }

      // === LIVE 1-PHASE vs 3-PHASE (STAR / DELTA) CANVAS & CALCULATOR ===
      const phCanvas = document.getElementById('lab-3ph-canvas');
      if (phCanvas) {
        const pCtx = phCanvas.getContext('2d');
        const elPhMode = document.getElementById('ph-mode');
        const elPhVl = document.getElementById('ph-vl');
        const elPhZp = document.getElementById('ph-zp');
        const elPhPf = document.getElementById('ph-pf');
        const elPhOut = document.getElementById('lab-3ph-out');

        function render3Ph() {
          const mode = elPhMode.value;
          const VL = Math.max(10, parseFloat(elPhVl.value) || (mode === '1ph' ? 230 : 400));
          const Zp = Math.max(1, parseFloat(elPhZp.value) || 20);
          const pf = Math.max(0.1, Math.min(1, parseFloat(elPhPf.value) || 0.85));

          // Compute electrical quantities first so Y-axis reflects true physical voltage
          let Vp = VL, Ip = 0, IL = 0, P = 0;
          if (mode === '1ph') {
            Vp = VL; Ip = VL / Zp; IL = Ip; P = VL * IL * pf;
          } else if (mode === 'star') {
            Vp = VL / Math.sqrt(3); Ip = Vp / Zp; IL = Ip; P = Math.sqrt(3) * VL * IL * pf;
          } else {
            Vp = VL; Ip = Vp / Zp; IL = Math.sqrt(3) * Ip; P = Math.sqrt(3) * VL * IL * pf;
          }
          const VpPeak = Vp * Math.SQRT2;

          // Neat symmetric engineering Y-axis scale (4 divisions above & below 0 V)
          const stepOpts = [5, 10, 20, 25, 50, 100, 150, 200, 250, 500, 1000, 2000, 5000];
          const targetPeak = Math.max(10, VpPeak * 1.18);
          let yStep = Math.ceil(targetPeak / 400) * 100;
          for (let s = 0; s < stepOpts.length; s++) {
            if (stepOpts[s] * 4 >= targetPeak) { yStep = stepOpts[s]; break; }
          }
          const yMax = yStep * 4;

          const W = phCanvas.width, H = phCanvas.height;
          pCtx.clearRect(0, 0, W, H);
          pCtx.fillStyle = '#0F172A';
          pCtx.fillRect(0, 0, W, H);

          const padL = 74, padR = 24, padT = 36, padB = 56;
          const plotW = W - padL - padR;
          const plotH = H - padT - padB;
          const cy = padT + plotH / 2;

          const mapX = (deg) => padL + (deg / 540) * plotW;
          const mapY = (v) => cy - (v / yMax) * (plotH / 2);

          // Plot area background
          pCtx.fillStyle = '#0B1324';
          pCtx.fillRect(padL, padT, plotW, plotH);

          // Horizontal gridlines & Y-axis ticks (-yMax to +yMax)
          pCtx.font = '11px "Segoe UI", sans-serif';
          for (let j = -4; j <= 4; j++) {
            const val = j * yStep;
            const y = mapY(val);
            pCtx.strokeStyle = j === 0 ? '#64748B' : '#1E293B';
            pCtx.lineWidth = j === 0 ? 1.8 : 1;
            pCtx.beginPath();
            pCtx.moveTo(padL, y);
            pCtx.lineTo(padL + plotW, y);
            pCtx.stroke();

            // Left tick mark
            pCtx.strokeStyle = '#94A3B8';
            pCtx.lineWidth = 1.2;
            pCtx.beginPath();
            pCtx.moveTo(padL - 5, y);
            pCtx.lineTo(padL, y);
            pCtx.stroke();

            // Numeric Y tick label
            pCtx.fillStyle = j === 0 ? '#E2E8F0' : '#94A3B8';
            pCtx.textAlign = 'right';
            const lbl = val > 0 ? '+' + val : String(val);
            pCtx.fillText(lbl, padL - 9, y + 4);
          }

          // Vertical gridlines & X-axis ticks (0° to 540° = 0 ms to 30 ms at 50 Hz)
          for (let deg = 0; deg <= 540; deg += 60) {
            const x = mapX(deg);
            pCtx.save();
            if (deg === 360) {
              pCtx.strokeStyle = '#475569';
              pCtx.lineWidth = 1.4;
              pCtx.setLineDash([5, 4]);
            } else {
              pCtx.strokeStyle = '#1E293B';
              pCtx.lineWidth = 1;
            }
            pCtx.beginPath();
            pCtx.moveTo(x, padT);
            pCtx.lineTo(x, padT + plotH);
            pCtx.stroke();
            pCtx.restore();

            // Bottom tick mark
            pCtx.strokeStyle = '#94A3B8';
            pCtx.lineWidth = 1.2;
            pCtx.beginPath();
            pCtx.moveTo(x, padT + plotH);
            pCtx.lineTo(x, padT + plotH + 5);
            pCtx.stroke();

            // Electrical angle tick label
            pCtx.fillStyle = deg === 360 ? '#FDE047' : '#CBD5E1';
            pCtx.font = deg === 360 ? 'bold 11px "Segoe UI", sans-serif' : '11px "Segoe UI", sans-serif';
            pCtx.textAlign = 'center';
            pCtx.fillText(deg + '°', x, padT + plotH + 17);

            // Time tick label (ms at 50 Hz: 360° = 20 ms)
            if (deg % 180 === 0) {
              const tMs = (deg / 360) * 20;
              pCtx.fillStyle = '#94A3B8';
              pCtx.font = '10px "Segoe UI", sans-serif';
              pCtx.fillText(deg === 360 ? '20 ms (T)' : tMs + ' ms', x, padT + plotH + 31);
            }
          }

          // Peak voltage dashed reference lines (+Vp and -Vp)
          const yPosPk = mapY(VpPeak);
          const yNegPk = mapY(-VpPeak);
          pCtx.save();
          pCtx.strokeStyle = 'rgba(226, 232, 240, 0.28)';
          pCtx.lineWidth = 1;
          pCtx.setLineDash([5, 4]);
          pCtx.beginPath(); pCtx.moveTo(padL, yPosPk); pCtx.lineTo(padL + plotW, yPosPk); pCtx.stroke();
          pCtx.beginPath(); pCtx.moveTo(padL, yNegPk); pCtx.lineTo(padL + plotW, yNegPk); pCtx.stroke();
          pCtx.restore();

          pCtx.font = 'bold 10px "Segoe UI", sans-serif';
          pCtx.textAlign = 'right';
          pCtx.fillStyle = '#CBD5E1';
          pCtx.fillText('+Vp = +' + VpPeak.toFixed(0) + ' V', padL + plotW - 6, yPosPk - 4);
          pCtx.fillText('-Vp = -' + VpPeak.toFixed(0) + ' V', padL + plotW - 6, yNegPk + 12);

          // Plot outer frame & bold X/Y axis lines with arrowheads
          pCtx.strokeStyle = '#334155';
          pCtx.lineWidth = 1.2;
          pCtx.strokeRect(padL, padT, plotW, plotH);

          pCtx.strokeStyle = '#94A3B8';
          pCtx.lineWidth = 1.6;
          // Y-axis line + top arrow
          pCtx.beginPath(); pCtx.moveTo(padL, padT + plotH); pCtx.lineTo(padL, padT); pCtx.stroke();
          pCtx.beginPath(); pCtx.moveTo(padL - 4, padT + 7); pCtx.lineTo(padL, padT); pCtx.lineTo(padL + 4, padT + 7); pCtx.stroke();
          // X-axis bottom line & 0 V right arrow
          pCtx.beginPath(); pCtx.moveTo(padL, padT + plotH); pCtx.lineTo(padL + plotW, padT + plotH); pCtx.stroke();
          pCtx.beginPath(); pCtx.moveTo(padL + plotW - 7, cy - 4); pCtx.lineTo(padL + plotW, cy); pCtx.lineTo(padL + plotW - 7, cy + 4); pCtx.stroke();

          // Waveforms (clipped to plot region)
          const phases = mode === '1ph'
            ? [{ deg: 0, peakAt: 90, color: '#EF4444', label: 'L1 (Single-Phase, 0°)' }]
            : [
                { deg: 0, peakAt: 90, color: '#EF4444', label: 'L1 (0°)' },
                { deg: -120, peakAt: 210, color: '#E0A526', label: 'L2 (-120°)' },
                { deg: -240, peakAt: 330, color: '#38BDF8', label: 'L3 (-240°)' }
              ];

          pCtx.save();
          pCtx.beginPath();
          pCtx.rect(padL, padT, plotW, plotH);
          pCtx.clip();

          phases.forEach((ph) => {
            pCtx.strokeStyle = ph.color;
            pCtx.lineWidth = 2.6;
            pCtx.beginPath();
            for (let deg = 0; deg <= 540; deg += 1) {
              const x = mapX(deg);
              const v = VpPeak * Math.sin(((deg + ph.deg) * Math.PI) / 180);
              const y = mapY(v);
              if (deg === 0) pCtx.moveTo(x, y); else pCtx.lineTo(x, y);
            }
            pCtx.stroke();

            // Peak marker dot
            const px = mapX(ph.peakAt);
            const py = mapY(VpPeak);
            pCtx.fillStyle = ph.color;
            pCtx.beginPath();
            pCtx.arc(px, py, 4, 0, Math.PI * 2);
            pCtx.fill();
          });

          // 120° Phase-displacement annotation between L1 peak (90°) and L2 peak (210°)
          if (mode !== '1ph') {
            const x1 = mapX(90);
            const x2 = mapX(210);
            const yArr = Math.max(padT + 14, yPosPk - 11);
            pCtx.strokeStyle = '#FDE047';
            pCtx.lineWidth = 1.4;
            pCtx.beginPath(); pCtx.moveTo(x1, yArr); pCtx.lineTo(x2, yArr); pCtx.stroke();
            // Left & right arrowheads
            pCtx.beginPath(); pCtx.moveTo(x1 + 6, yArr - 3.5); pCtx.lineTo(x1, yArr); pCtx.lineTo(x1 + 6, yArr + 3.5); pCtx.stroke();
            pCtx.beginPath(); pCtx.moveTo(x2 - 6, yArr - 3.5); pCtx.lineTo(x2, yArr); pCtx.lineTo(x2 - 6, yArr + 3.5); pCtx.stroke();
            pCtx.fillStyle = '#0B1324';
            pCtx.fillRect((x1 + x2) / 2 - 52, yArr - 8, 104, 14);
            pCtx.fillStyle = '#FDE047';
            pCtx.font = 'bold 10.5px "Segoe UI", sans-serif';
            pCtx.textAlign = 'center';
            pCtx.fillText('Δφ = 120° (6.67 ms)', (x1 + x2) / 2, yArr + 3);
          }
          pCtx.restore();

          // Top Legend & Voltage Summary
          pCtx.textAlign = 'left';
          pCtx.font = 'bold 12px "Segoe UI", sans-serif';
          phases.forEach((ph, idx) => {
            pCtx.fillStyle = ph.color;
            pCtx.fillText('━ ' + ph.label, padL + idx * 126, 22);
          });
          pCtx.textAlign = 'right';
          pCtx.fillStyle = '#CBD5E1';
          pCtx.font = '600 11px "Segoe UI", sans-serif';
          pCtx.fillText('Phase RMS: ' + Vp.toFixed(1) + ' V  |  Peak: ±' + VpPeak.toFixed(1) + ' V', padL + plotW, 22);

          // X-Axis & Y-Axis Academic Titles
          pCtx.fillStyle = '#E0A526';
          pCtx.font = 'bold 12px "Segoe UI", sans-serif';
          pCtx.textAlign = 'center';
          pCtx.fillText('Electrical Angle ωt [degrees]  /  Time t [ms]  (50 Hz Supply, T = 20 ms)', padL + plotW / 2, H - 8);

          pCtx.save();
          pCtx.translate(18, padT + plotH / 2);
          pCtx.rotate(-Math.PI / 2);
          pCtx.fillText('Phase Voltage v(t) [V]', 0, 0);
          pCtx.restore();

          elPhOut.innerHTML = \`
            <div class="sim-kpi-grid">
              <div class="sim-kpi"><div class="sim-kpi-val">\${Vp.toFixed(1)} V</div><div class="sim-kpi-lbl">Phase Voltage (V<sub>P</sub> rms)</div></div>
              <div class="sim-kpi"><div class="sim-kpi-val">\${Ip.toFixed(2)} A</div><div class="sim-kpi-lbl">Phase Current (I<sub>P</sub>)</div></div>
              <div class="sim-kpi"><div class="sim-kpi-val">\${IL.toFixed(2)} A</div><div class="sim-kpi-lbl">Line Current (I<sub>L</sub>)</div></div>
              <div class="sim-kpi"><div class="sim-kpi-val">\${(P / 1000).toFixed(2)} kW</div><div class="sim-kpi-lbl">Total Real Power (P)</div></div>
            </div>\`;
        }

        elPhMode.addEventListener('change', () => {
          elPhVl.value = elPhMode.value === '1ph' ? 230 : 400;
          render3Ph();
        });
        [elPhVl, elPhZp, elPhPf].forEach(el => el.addEventListener('input', render3Ph));
        render3Ph();
      }

      // === PAPER-WORK GENERATOR & PHOTO UPLOAD CHECKER ===
      const modeSel = document.getElementById('cl-prob-mode');
      const probBox = document.getElementById('cl-prob-box');
      const inputsWrap = document.getElementById('cl-prob-inputs');
      const resBox = document.getElementById('cl-prob-result');
      const fileIn = document.getElementById('cl-paper-file');
      const prevBox = document.getElementById('cl-paper-prev');

      let activeProb = null;
      let paperImg = '';

      function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

      function makeProblem(mode) {
        if (mode === 'r-comb') {
          const V = pick([12, 24, 36]);
          const rA1 = pick([4, 6]), rA2 = pick([6, 8]);
          const rB1 = pick([5, 10]), rB2 = pick([5, 10]);
          const RA = rA1 + rA2, RB = rB1 + rB2;
          const RT = (RA * RB) / (RA + RB), IT = V / RT;
          return {
            prompt: \`<strong>[Parallel–Series Pure R]</strong> A \${V} V DC source supplies Branch A (R<sub>1</sub> = \${rA1} &Omega; in series with R<sub>2</sub> = \${rA2} &Omega;) in parallel with Branch B (R<sub>3</sub> = \${rB1} &Omega; in series with R<sub>4</sub> = \${rB2} &Omega;). Solve on paper for R<sub>T</sub> and I<sub>T</sub>.\`,
            fields: [
              { k: 'rt', label: 'Total Resistance R_T (Ω)', exp: RT, unit: 'Ω' },
              { k: 'it', label: 'Total Current I_T (A)', exp: IT, unit: 'A' }
            ],
            working: \`1. Branch A: R<sub>A</sub> = \${rA1} + \${rA2} = <strong>\${RA} &Omega;</strong><br>2. Branch B: R<sub>B</sub> = \${rB1} + \${rB2} = <strong>\${RB} &Omega;</strong><br>3. Parallel: R<sub>T</sub> = (\${RA} &times; \${RB})/(\${RA}+\${RB}) = <strong>\${RT.toFixed(2)} &Omega;</strong><br>4. Current: I<sub>T</sub> = \${V} / \${RT.toFixed(2)} = <strong>\${IT.toFixed(2)} A</strong>\`
          };
        }
        if (mode === 'l-comb') {
          const L1 = pick([10, 20, 30]);
          const [L2, L3] = pick([[30, 60], [20, 20], [40, 40], [15, 30]]);
          const LP = (L2 * L3) / (L2 + L3), LT = L1 + LP;
          return {
            prompt: \`<strong>[Series–Parallel Pure L]</strong> Inductor L<sub>1</sub> = \${L1} mH is connected in series with the parallel pair L<sub>2</sub> = \${L2} mH and L<sub>3</sub> = \${L3} mH. Calculate L<sub>P</sub> and total inductance L<sub>T</sub> (in mH).\`,
            fields: [
              { k: 'lp', label: 'Parallel Pair L_P (mH)', exp: LP, unit: 'mH' },
              { k: 'lt', label: 'Total Inductance L_T (mH)', exp: LT, unit: 'mH' }
            ],
            working: \`1. Parallel pair: L<sub>P</sub> = (\${L2} &times; \${L3})/(\${L2}+\${L3}) = <strong>\${LP.toFixed(2)} mH</strong><br>2. Total: L<sub>T</sub> = L<sub>1</sub> + L<sub>P</sub> = \${L1} + \${LP.toFixed(2)} = <strong>\${LT.toFixed(2)} mH</strong>\`
          };
        }
        if (mode === 'rl') {
          const V = pick([100, 200, 230]);
          const R = pick([30, 40, 60]);
          const XL = pick([40, 30, 80]);
          const L_mH = (XL / (2 * Math.PI * 50)) * 1000;
          const Z = Math.sqrt(R * R + XL * XL), I = V / Z;
          return {
            prompt: \`<strong>[Series R–L @ 50 Hz]</strong> A resistor R = \${R} &Omega; is in series with an inductor L = \${L_mH.toFixed(1)} mH on a \${V} V, 50 Hz AC supply. Calculate on paper: (a) X<sub>L</sub>, (b) Z, and (c) Current I.\`,
            fields: [
              { k: 'xl', label: '(a) Inductive Reactance X_L (Ω)', exp: XL, unit: 'Ω' },
              { k: 'z', label: '(b) Impedance Z (Ω)', exp: Z, unit: 'Ω' },
              { k: 'i', label: '(c) Current I (A)', exp: I, unit: 'A' }
            ],
            working: \`1. X<sub>L</sub> = 2&pi;(50)(\${(L_mH/1000).toFixed(4)}) = <strong>\${XL.toFixed(1)} &Omega;</strong><br>2. Z = &radic;(\${R}<sup>2</sup> + \${XL}<sup>2</sup>) = <strong>\${Z.toFixed(2)} &Omega;</strong><br>3. I = \${V} / \${Z.toFixed(2)} = <strong>\${I.toFixed(2)} A</strong>\`
          };
        }
        if (mode === 'rc') {
          const V = pick([100, 200, 230]);
          const R = pick([30, 60, 80]);
          const XC = pick([40, 80, 60]);
          const C_uF = (1 / (2 * Math.PI * 50 * XC)) * 1e6;
          const Z = Math.sqrt(R * R + XC * XC), I = V / Z;
          return {
            prompt: \`<strong>[Series R–C @ 50 Hz]</strong> A resistor R = \${R} &Omega; is in series with a capacitor C = \${C_uF.toFixed(2)} &mu;F on a \${V} V, 50 Hz AC supply. Calculate on paper: (a) X<sub>C</sub>, (b) Z, and (c) Current I.\`,
            fields: [
              { k: 'xc', label: '(a) Capacitive Reactance X_C (Ω)', exp: XC, unit: 'Ω' },
              { k: 'z', label: '(b) Impedance Z (Ω)', exp: Z, unit: 'Ω' },
              { k: 'i', label: '(c) Current I (A)', exp: I, unit: 'A' }
            ],
            working: \`1. X<sub>C</sub> = 1 / (2&pi; &times; 50 &times; \${C_uF.toFixed(2)}&times;10<sup>&minus;6</sup>) = <strong>\${XC.toFixed(1)} &Omega;</strong><br>2. Z = &radic;(\${R}<sup>2</sup> + \${XC}<sup>2</sup>) = <strong>\${Z.toFixed(2)} &Omega;</strong><br>3. I = \${V} / \${Z.toFixed(2)} = <strong>\${I.toFixed(2)} A</strong>\`
          };
        }
        if (mode === '3ph-star') {
          const VL = 400;
          const Zp = pick([10, 20, 25, 40]);
          const pf = pick([0.8, 0.85, 0.9]);
          const Vp = VL / Math.sqrt(3), IL = Vp / Zp, P = Math.sqrt(3) * VL * IL * pf;
          return {
            prompt: \`<strong>[Three-Phase STAR (Y) Load]</strong> Three identical coils of impedance Z<sub>P</sub> = \${Zp} &Omega; (cos&phi; = \${pf}) are connected in <strong>STAR (Y)</strong> to a 400 V, 50 Hz 3-phase supply. Solve on paper for (a) V<sub>P</sub>, (b) Line Current I<sub>L</sub>, and (c) Total Power P (W).\`,
            fields: [
              { k: 'vp', label: '(a) Phase Voltage V_P (V)', exp: Vp, unit: 'V' },
              { k: 'il', label: '(b) Line Current I_L (A)', exp: IL, unit: 'A' },
              { k: 'p', label: '(c) Total Power P (W)', exp: P, unit: 'W' }
            ],
            working: \`1. Star V<sub>P</sub> = V<sub>L</sub> / &radic;3 = 400 / 1.732 = <strong>\${Vp.toFixed(2)} V</strong><br>2. Star I<sub>L</sub> = I<sub>P</sub> = V<sub>P</sub> / Z<sub>P</sub> = \${Vp.toFixed(2)} / \${Zp} = <strong>\${IL.toFixed(2)} A</strong><br>3. Power P = &radic;3 &times; 400 &times; \${IL.toFixed(2)} &times; \${pf} = <strong>\${P.toFixed(1)} W</strong>\`
          };
        }
        if (mode === '3ph-delta') {
          const VL = 400;
          const Zp = pick([20, 25, 40, 50]);
          const pf = pick([0.8, 0.85, 0.9]);
          const Ip = VL / Zp, IL = Math.sqrt(3) * Ip, P = Math.sqrt(3) * VL * IL * pf;
          return {
            prompt: \`<strong>[Three-Phase DELTA (&Delta;) Load]</strong> Three identical coils of impedance Z<sub>P</sub> = \${Zp} &Omega; (cos&phi; = \${pf}) are connected in <strong>DELTA (&Delta;)</strong> to a 400 V, 50 Hz 3-phase supply. Solve on paper for (a) Phase Current I<sub>P</sub>, (b) Line Current I<sub>L</sub>, and (c) Total Power P (W).\`,
            fields: [
              { k: 'ip', label: '(a) Phase Current I_P (A)', exp: Ip, unit: 'A' },
              { k: 'il', label: '(b) Line Current I_L (A)', exp: IL, unit: 'A' },
              { k: 'p', label: '(c) Total Power P (W)', exp: P, unit: 'W' }
            ],
            working: \`1. Delta V<sub>P</sub> = V<sub>L</sub> = 400 V &rarr; I<sub>P</sub> = 400 / \${Zp} = <strong>\${Ip.toFixed(2)} A</strong><br>2. Delta I<sub>L</sub> = &radic;3 &times; I<sub>P</sub> = 1.732 &times; \${Ip.toFixed(2)} = <strong>\${IL.toFixed(2)} A</strong><br>3. Power P = &radic;3 &times; 400 &times; \${IL.toFixed(2)} &times; \${pf} = <strong>\${P.toFixed(1)} W</strong>\`
          };
        }
        // rlc
        const V = pick([200, 230, 250]);
        const R = pick([30, 40]);
        const XL = pick([80, 90, 100]);
        const XC = pick([40, 50, 60]);
        const Z = Math.sqrt(R * R + Math.pow(XL - XC, 2));
        const I = V / Z, P = V * I * (R / Z);
        return {
          prompt: \`<strong>[Series R–L–C @ 50 Hz]</strong> A series R–L–C circuit has R = \${R} &Omega;, X<sub>L</sub> = \${XL} &Omega;, and X<sub>C</sub> = \${XC} &Omega; on a \${V} V AC supply. Solve on paper for (a) Z, (b) I, and (c) Real Power P.\`,
          fields: [
            { k: 'z', label: '(a) Impedance Z (Ω)', exp: Z, unit: 'Ω' },
            { k: 'i', label: '(b) Current I (A)', exp: I, unit: 'A' },
            { k: 'p', label: '(c) Real Power P (W)', exp: P, unit: 'W' }
          ],
          working: \`1. Net reactance: X<sub>L</sub> &minus; X<sub>C</sub> = \${XL} &minus; \${XC} = <strong>\${XL - XC} &Omega;</strong><br>2. Z = &radic;(\${R}<sup>2</sup> + (\${XL - XC})<sup>2</sup>) = <strong>\${Z.toFixed(2)} &Omega;</strong><br>3. I = \${V} / \${Z.toFixed(2)} = <strong>\${I.toFixed(2)} A</strong><br>4. P = V &times; I &times; (R/Z) = <strong>\${P.toFixed(1)} W</strong>\`
        };
      }

      const clScanBtn = document.getElementById('cl-scan-btn');
      const clScanStatus = document.getElementById('cl-scan-status');
      const clOcrBox = document.getElementById('cl-ocr-box');
      const clAttBadge = document.getElementById('cl-att-badge');
      const clLockNotice = document.getElementById('cl-lock-notice');
      const clUploadBox = document.getElementById('cl-upload-box');
      const clCheckBtn = document.getElementById('cl-check-btn');
      const CL_SCOPE = 'extra_notes';
      let clScannedCurrent = false;

      function syncClLimitUI() {
        const used = (typeof EETCalcChecker !== 'undefined') ? EETCalcChecker.getAttemptsUsed(CL_SCOPE) : 0;
        const maxA = (typeof EETCalcChecker !== 'undefined') ? EETCalcChecker.MAX_ATTEMPTS : 3;
        const locked = used >= maxA;
        clAttBadge.textContent = \`Submissions: \${used} / \${maxA}\`;
        clAttBadge.style.background = locked ? '#DC2626' : '#E0A526';
        clAttBadge.style.color = locked ? '#FFFFFF' : '#0B2A4A';
        clLockNotice.style.display = locked ? 'block' : 'none';
        clUploadBox.style.display = locked ? 'none' : 'block';
        clCheckBtn.disabled = locked;
        if (!locked) clScanBtn.textContent = \`🔍 Scan Photo & Submit (\${used}/\${maxA})\`;
        return locked;
      }

      function loadNewProblem() {
        activeProb = makeProblem(modeSel.value);
        paperImg = '';
        clScannedCurrent = false;
        fileIn.value = '';
        prevBox.innerHTML = '';
        resBox.innerHTML = '';
        clOcrBox.innerHTML = '';
        clScanBtn.disabled = true;
        clScanStatus.style.color = '#4A5B70';
        clScanStatus.textContent = 'Upload a clear photo first to enable scanning.';
        probBox.innerHTML = activeProb.prompt;
        const locked = syncClLimitUI();
        inputsWrap.innerHTML = activeProb.fields.map(f => \`
          <div class="sim-field">
            <label for="cl-in-\${f.k}">\${f.label}</label>
            <input type="number" step="any" id="cl-in-\${f.k}" placeholder="Auto-filled by scan or confirm..." \${locked ? 'disabled' : ''}>
          </div>\`).join('');
      }

      modeSel.addEventListener('change', loadNewProblem);
      document.getElementById('cl-new-prob').addEventListener('click', loadNewProblem);

      fileIn.addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = (ev) => {
          paperImg = ev.target.result;
          prevBox.innerHTML = \`<img src="\${paperImg}" alt="Paper working" style="max-height:220px; border-radius:6px; border:1px solid #C9D3E0;">\`;
          clScanBtn.disabled = false;
          clScanStatus.style.color = '#166534';
          clScanStatus.textContent = '✓ Photo ready! Click "Scan Photo & Submit".';
        };
        r.readAsDataURL(f);
      });

      clScanBtn.addEventListener('click', async () => {
        if (!paperImg || typeof EETCalcChecker === 'undefined') return;
        if (EETCalcChecker.getAttemptsUsed(CL_SCOPE) >= EETCalcChecker.MAX_ATTEMPTS) { syncClLimitUI(); return; }

        // Always count submission (even if blurry/dark or handwriting is unclear)
        const attemptNum = EETCalcChecker.incrementAttempt(CL_SCOPE);
        const maxA = EETCalcChecker.MAX_ATTEMPTS;
        clAttBadge.textContent = \`Submissions: \${attemptNum} / \${maxA}\`;
        clScanBtn.disabled = true;
        clScanStatus.style.color = '#1E69AA';

        const scanRes = await EETCalcChecker.scanPaperPhoto(paperImg, activeProb.fields, (pct, msg) => {
          clScanStatus.textContent = \`⏳ \${msg} (\${pct}%)\`;
        });
        clScannedCurrent = true;

        scanRes.matches.forEach(m => {
          const inp = document.getElementById('cl-in-' + m.key);
          if (inp && m.detected !== null && !inp.value) inp.value = m.detected;
        });

        clOcrBox.innerHTML = EETCalcChecker.renderScanFeedbackHtml(scanRes, attemptNum);

        if (attemptNum >= maxA) {
          clAttBadge.style.background = '#DC2626';
          clAttBadge.style.color = '#FFFFFF';
          clScanBtn.disabled = true;
          fileIn.disabled = true;
          clScanBtn.textContent = \`🔒 Limit Reached (\${attemptNum}/\${maxA})\`;
          clScanStatus.style.color = '#991B1B';
          clScanStatus.textContent = \`Submission \${attemptNum}/\${maxA} recorded (final attempt used).\`;
        } else {
          clScanBtn.disabled = false;
          clScanBtn.textContent = \`🔍 Scan Photo & Submit (\${attemptNum}/\${maxA})\`;
          clScanStatus.style.color = scanRes.unclear ? '#991B1B' : '#166534';
          clScanStatus.textContent = scanRes.unclear
            ? \`✗ Unclear photo/handwriting (Submission \${attemptNum}/\${maxA} counted).\`
            : \`✓ Photo scanned (Submission \${attemptNum}/\${maxA}).\`;
        }

        if (typeof EETTracker !== 'undefined' && EETTracker.getProfile()) {
          const tag = scanRes.unclear
            ? \`Extra Notes Scan #\${attemptNum}/\${maxA} (Unclear: \${scanRes.errorReasons[0] || 'Low clarity'})\`
            : \`Extra Notes Scan #\${attemptNum}/\${maxA} (Clear)\`;
          EETTracker.sendProgressToCloud('Extra Notes', tag).catch(() => {});
        }
      });

      clCheckBtn.addEventListener('click', () => {
        if (!paperImg || !clScannedCurrent) {
          alert('Please upload a photo and click "Scan Photo & Submit" in Step 1 first!');
          return;
        }
        let okCount = 0, rows = '';
        activeProb.fields.forEach(f => {
          const val = parseFloat(document.getElementById('cl-in-' + f.k).value);
          const tol = Math.max(0.08, Math.abs(f.exp) * 0.03);
          const ok = !isNaN(val) && Math.abs(val - f.exp) <= tol;
          if (ok) okCount++;
          rows += \`<div style="padding:0.45rem 0.7rem; border-radius:6px; margin-bottom:0.4rem; background:\${ok ? '#DCFCE7' : '#FEE2E2'}; color:\${ok ? '#166534' : '#991B1B'}; font-size:0.9rem;">\${ok ? '✅' : '❌'} <strong>\${f.label}:</strong> Your answer = <em>\${isNaN(val) ? 'Empty' : val} \${f.unit}</em> | Expected = <strong>\${f.exp.toFixed(2)} \${f.unit}</strong></div>\`;
        });
        const usedNow = (typeof EETCalcChecker !== 'undefined') ? EETCalcChecker.getAttemptsUsed(CL_SCOPE) : 1;
        resBox.innerHTML = \`
          <div style="border:1.5px solid \${okCount === activeProb.fields.length ? '#16A34A' : '#E0A526'}; border-radius:10px; padding:1rem; background:#F8FBFE;">
            <div style="font-weight:800; color:#0B2A4A; margin-bottom:0.65rem;">Check Result: \${okCount} / \${activeProb.fields.length} Correct &bull; 📷 Submission \${usedNow}/3 Verified</div>
            \${rows}
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:1rem; margin-top:0.85rem;">
              <div style="background:#FFFFFF; border:1px solid #C9D3E0; border-radius:8px; padding:0.85rem;">
                <strong style="color:#0B2A4A; display:block; margin-bottom:0.4rem;">📘 Official Step-by-Step Working:</strong>
                <div style="font-size:0.9rem; line-height:1.6;">\${activeProb.working}</div>
              </div>
              <div style="background:#FFFFFF; border:1px solid #C9D3E0; border-radius:8px; padding:0.85rem;"><strong style="color:#0B2A4A; display:block; margin-bottom:0.4rem;">📷 Your Handwritten Paper Photo:</strong><img src="\${paperImg}" style="max-width:100%; max-height:260px; border-radius:6px;"></div>
            </div>
          </div>\`;
        if (typeof EETTracker !== 'undefined' && EETTracker.getProfile()) {
          EETTracker.sendProgressToCloud('Extra Notes', \`Paper Scan #\${usedNow}/3 (\${modeSel.value}): \${okCount}/\${activeProb.fields.length}\`).catch(() => {});
        }
      });

      loadNewProblem();
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, '..', 'circuits_lab.html'), html, 'utf8');
console.log('Generated circuits_lab.html successfully.');
