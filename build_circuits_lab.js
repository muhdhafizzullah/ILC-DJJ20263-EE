const fs = require('fs');
const path = require('path');
const { getHead, getHeader, getFooter, formatWorkedExample, getCommonScripts } = require('./build_helpers');

const html = `${getHead('Fundamental Circuits: R, L, R-L, R-C & R-L-C Lab')}
<body>
  ${getHeader('circuits')}

  <div class="page-wrapper">
    <aside class="sidebar">
      <div class="sidebar-title"><span>Circuits Lab Contents</span></div>
      <ul class="toc-list">
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-topo" class="toc-link">1. Series, Parallel &amp; Combination Topologies</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-rlc-formulas" class="toc-link">2. Formulas: R, L, R–L, R–C &amp; R–L–C</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-examples" class="toc-link">3. Step-by-Step Worked Examples (5 Cases)</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-live-calc" class="toc-link">4. Interactive R / L / R-L / R-C / R-L-C Explorer</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-3phase" class="toc-link">5. Single-Phase vs 3-Phase (Star Y &amp; Delta &Delta;)</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-paper-check" class="toc-link">6. ✍️ Latihan Kertas &amp; Muat Naik Semakan</a></div></li>
      </ul>
    </aside>

    <main class="content-area">
      <div class="topic-header">
        <span class="topic-badge">Fundamental Circuits &amp; AC Impedance Lab • CLO1 (C3, PLO1)</span>
        <h1 class="topic-title">Fundamental Circuits: R, L, R–L, R–C &amp; R–L–C</h1>
        <p class="topic-meta">Series, Parallel, Series–Parallel, and Parallel–Series topologies with complete formulas, worked examples, interactive explorer, and paper-work photo upload checker.</p>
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
        </div>
      </section>

      <!-- SECTION 2: R-L, R-C, R-L-C AC FORMULAS -->
      <section id="sec-rlc-formulas" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">2. AC Impedance Formulas: R, L, R–L, R–C &amp; R–L–C <span class="auth-badge badge-supp">Supplementary AC Extension</span></h2>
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

      <!-- SECTION 3: 5 STEP-BY-STEP WORKED EXAMPLES -->
      <section id="sec-examples" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">3. Step-by-Step Worked Examples (R, L, R–L, R–C &amp; R–L–C)</h2>
          </div>
        </div>
        <div class="section-body">
          ${formatWorkedExample({
            id: "we-c-1",
            title: "Pure R — Parallel–Series Combination",
            level: "Basic",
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
            problem: "An inductor L<sub>1</sub> = 20 mH is connected in series with the parallel pair L<sub>2</sub> = 60 mH and L<sub>3</sub> = 30 mH. Find total inductance L<sub>T</sub>.",
            given: "<em>L<sub>1</sub></em> = 20 mH, <em>L<sub>2</sub></em> = 60 mH, <em>L<sub>3</sub></em> = 30 mH",
            required: "Total inductance <em>L<sub>T</sub></em> (mH)",
            formula: "<em>L<sub>P</sub> = (L<sub>2</sub> L<sub>3</sub>)/(L<sub>2</sub>+L<sub>3</sub>)</em> &nbsp;|&nbsp; <em>L<sub>T</sub> = L<sub>1</sub> + L<sub>P</sub></em>",
            steps: "1. Parallel pair: <em>L<sub>P</sub></em> = (60 &times; 30)/(60 + 30) = 1800 / 90 = <strong>20 mH</strong><br>2. Add series L<sub>1</sub>: <em>L<sub>T</sub></em> = 20 + 20 = <strong>40 mH</strong>",
            answer: "L<sub>T</sub> = 40 mH (0.040 H)",
            interpretation: "Non-coupled inductors follow the exact same series/parallel rules as resistors."
          })}

          ${formatWorkedExample({
            id: "we-c-3",
            title: "Series R–L AC Circuit (50 Hz)",
            level: "Intermediate",
            problem: "A coil with resistance R = 30 &Omega; and inductance L = 127.3 mH is connected to a 230 V, 50 Hz AC supply. Calculate (a) X<sub>L</sub>, (b) Impedance Z, (c) Current I, and (d) Power factor cos&phi;.",
            given: "<em>V</em> = 230 V, <em>f</em> = 50 Hz, <em>R</em> = 30 &Omega;, <em>L</em> = 0.1273 H",
            required: "<em>X<sub>L</sub></em>, <em>Z</em>, <em>I</em>, and <em>cos&phi;</em>",
            formula: "<em>X<sub>L</sub> = 2&pi;fL</em> | <em>Z = &radic;(R<sup>2</sup> + X<sub>L</sub><sup>2</sup>)</em> | <em>I = V/Z</em> | <em>cos&phi; = R/Z</em>",
            steps: "(a) <em>X<sub>L</sub></em> = 2&pi;(50)(0.1273) = <strong>40.0 &Omega;</strong><br>(b) <em>Z</em> = &radic;(30<sup>2</sup> + 40<sup>2</sup>) = &radic;(900 + 1600) = <strong>50.0 &Omega;</strong><br>(c) <em>I</em> = 230 / 50.0 = <strong>4.60 A</strong><br>(d) <em>cos&phi;</em> = 30 / 50 = <strong>0.60 lagging</strong>",
            answer: "X<sub>L</sub> = 40.0 &Omega; | Z = 50.0 &Omega; | I = 4.60 A | PF = 0.60 lagging",
            interpretation: "Never add R and X_L algebraically (30 + 40 = 70 is WRONG!) — they are 90&deg; out of phase and must be combined via Pythagoras."
          })}

          ${formatWorkedExample({
            id: "we-c-4",
            title: "Series R–C AC Circuit (50 Hz)",
            level: "Intermediate",
            problem: "A resistor R = 60 &Omega; is connected in series with a capacitor C = 39.79 &mu;F across a 200 V, 50 Hz AC supply. Calculate (a) X<sub>C</sub>, (b) Z, and (c) Current I.",
            given: "<em>V</em> = 200 V, <em>f</em> = 50 Hz, <em>R</em> = 60 &Omega;, <em>C</em> = 39.79 &times; 10<sup>&minus;6</sup> F",
            required: "<em>X<sub>C</sub></em>, <em>Z</em>, and <em>I</em>",
            formula: "<em>X<sub>C</sub> = 1/(2&pi;fC)</em> | <em>Z = &radic;(R<sup>2</sup> + X<sub>C</sub><sup>2</sup>)</em> | <em>I = V/Z</em>",
            steps: "(a) <em>X<sub>C</sub></em> = 1 / (2&pi; &times; 50 &times; 39.79 &times; 10<sup>&minus;6</sup>) = <strong>80.0 &Omega;</strong><br>(b) <em>Z</em> = &radic;(60<sup>2</sup> + 80<sup>2</sup>) = &radic;(3600 + 6400) = <strong>100.0 &Omega;</strong><br>(c) <em>I</em> = 200 / 100.0 = <strong>2.00 A</strong> (leading)",
            answer: "X<sub>C</sub> = 80.0 &Omega; | Z = 100.0 &Omega; | I = 2.00 A",
            interpretation: "In an R–C circuit, current LEADS supply voltage; capacitors are often used to correct lagging power factor from inductive motors."
          })}

          ${formatWorkedExample({
            id: "we-c-5",
            title: "Series R–L–C Circuit (Impedance, Current & Real Power)",
            level: "Challenging",
            problem: "A series R–L–C circuit has R = 40 &Omega;, X<sub>L</sub> = 90 &Omega;, and X<sub>C</sub> = 60 &Omega; connected to a 250 V, 50 Hz supply. Calculate (a) Total impedance Z, (b) Supply current I, (c) Power factor cos&phi;, and (d) Real power P.",
            given: "<em>V</em> = 250 V, <em>R</em> = 40 &Omega;, <em>X<sub>L</sub></em> = 90 &Omega;, <em>X<sub>C</sub></em> = 60 &Omega;",
            required: "<em>Z</em>, <em>I</em>, <em>cos&phi;</em>, and <em>P</em> (W)",
            formula: "<em>Z = &radic;(R<sup>2</sup> + (X<sub>L</sub> &minus; X<sub>C</sub>)<sup>2</sup>)</em> | <em>I = V/Z</em> | <em>P = VI cos&phi;</em>",
            steps: "1. Net reactance: <em>X<sub>L</sub> &minus; X<sub>C</sub></em> = 90 &minus; 60 = <strong>30 &Omega;</strong> (inductive)<br>2. Impedance: <em>Z</em> = &radic;(40<sup>2</sup> + 30<sup>2</sup>) = &radic;2500 = <strong>50.0 &Omega;</strong><br>3. Current: <em>I</em> = 250 / 50.0 = <strong>5.00 A</strong><br>4. Power factor: <em>cos&phi;</em> = 40 / 50 = <strong>0.80 lagging</strong><br>5. Real power: <em>P</em> = 250 &times; 5.00 &times; 0.80 = <strong>1000 W (1.0 kW)</strong>",
            answer: "Z = 50.0 &Omega; | I = 5.00 A | cos&phi; = 0.80 | P = 1000 W",
            interpretation: "Notice that X_L and X_C partially cancel each other (90 &minus; 60 = 30 &Omega;); at resonance (X_L = X_C), Z drops to its minimum equal to R."
          })}
        </div>
      </section>

      <!-- SECTION 4: INTERACTIVE R / L / R-L / R-C / R-L-C EXPLORER -->
      <section id="sec-live-calc" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">4. Interactive R, L, R–L, R–C &amp; R–L–C Circuit Calculator <span class="auth-badge badge-supp">Live Explorer</span></h2>
          </div>
        </div>
        <div class="section-body">
          <div class="sim-card">
            <div class="sim-header"><span>Universal Circuit Impedance &amp; Current Explorer</span><span>Series &amp; Parallel</span></div>
            <div class="sim-body">
              <div class="sim-controls">
                <div class="sim-field">
                  <label for="cl-type">Circuit Type</label>
                  <select id="cl-type">
                    <option value="ser-rl">Series R–L</option>
                    <option value="ser-rc">Series R–C</option>
                    <option value="ser-rlc" selected>Series R–L–C</option>
                    <option value="par-rlc">Parallel R–L–C</option>
                  </select>
                </div>
                <div class="sim-field"><label for="cl-v">Supply V (V RMS)</label><input type="number" id="cl-v" value="230" min="1" step="10"></div>
                <div class="sim-field"><label for="cl-f">Frequency f (Hz)</label><input type="number" id="cl-f" value="50" min="1" step="5"></div>
                <div class="sim-field"><label for="cl-r">Resistance R (&Omega;)</label><input type="number" id="cl-r" value="40" min="1" step="5"></div>
                <div class="sim-field"><label for="cl-l">Inductance L (mH)</label><input type="number" id="cl-l" value="200" min="1" step="10"></div>
                <div class="sim-field"><label for="cl-c">Capacitance C (&mu;F)</label><input type="number" id="cl-c" value="100" min="1" step="10"></div>
              </div>
              <div id="cl-out" class="sim-output"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 5: SINGLE-PHASE VS THREE-PHASE (STAR Y & DELTA Δ) -->
      <section id="sec-3phase" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">5. Single-Phase vs Three-Phase: Star (Y) &amp; Delta (&Delta;) Connections <span class="auth-badge badge-official">Syllabus 1.2.3 &amp; 1.3.1</span></h2>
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
            <div class="diagram-caption">Figure C.2: Three-Phase Star (Y) connection (with Neutral point N) vs Delta (&Delta;) closed-loop connection.</div>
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
                <canvas id="lab-3ph-canvas" width="760" height="240" style="width:100%; height:auto; display:block;"></canvas>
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

      <!-- SECTION 6: PAPER-WORK UPLOAD & AUTO-CHECKER FOR ALL CIRCUIT TYPES -->
      <section id="sec-paper-check" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">6. ✍️ Latihan Pengiraan Kertas &amp; Muat Naik Foto (Semakan Automatik)</h2>
          </div>
        </div>
        <div class="section-body">
          <div class="sim-card" style="border-color:#0B2A4A;">
            <div class="sim-header" style="background:linear-gradient(90deg, #0B2A4A, #1F5FA8);">
              <span>Pilih Jenis Litar untuk Latihan Kertas Anda</span>
              <button type="button" class="sim-btn" id="cl-new-prob" style="padding:4px 10px; font-size:0.8rem;">🎲 Jana Soalan Baharu</button>
            </div>
            <div class="sim-body">
              <div class="sim-controls" style="max-width:460px;">
                <div class="sim-field">
                  <label for="cl-prob-mode">Kategori Litar</label>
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

              <div id="cl-prob-box" class="we-problem" style="margin-bottom:1rem;"></div>

              <div style="background:#FFF8E6; border:1px dashed #E0A526; border-radius:8px; padding:0.9rem 1rem; margin-bottom:1rem;">
                <strong style="color:#7A5308; display:block; margin-bottom:0.4rem;">📷 Step 1: Complete your full calculation on paper, then capture or upload a photo here:</strong>
                <input type="file" id="cl-paper-file" accept="image/*" capture="environment" style="font-size:0.88rem;">
                <div id="cl-paper-prev" style="margin-top:0.65rem;"></div>
              </div>

              <strong style="color:#0B2A4A; display:block; margin-bottom:0.5rem; font-size:0.9rem;">🧮 Step 2: Enter your final answers from paper for automated verification:</strong>
              <div id="cl-prob-inputs" class="sim-controls"></div>
              <button type="button" class="sim-btn" id="cl-check-btn" style="background:#16A34A; color:#FFFFFF;">✅ Check Answers &amp; Compare Working</button>
              <div id="cl-prob-result" style="margin-top:1rem;"></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>

  ${getFooter()}
  ${getCommonScripts()}
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      EETTracker.init();

      // === LIVE UNIVERSAL R-L-C EXPLORER ===
      const elType = document.getElementById('cl-type');
      const elV = document.getElementById('cl-v');
      const elF = document.getElementById('cl-f');
      const elR = document.getElementById('cl-r');
      const elL = document.getElementById('cl-l');
      const elC = document.getElementById('cl-c');
      const elOut = document.getElementById('cl-out');

      function updateExplorer() {
        const mode = elType.value;
        const V = Math.max(1, parseFloat(elV.value) || 230);
        const f = Math.max(1, parseFloat(elF.value) || 50);
        const R = Math.max(1, parseFloat(elR.value) || 40);
        const L = Math.max(0.1, parseFloat(elL.value) || 200) / 1000;
        const C = Math.max(0.1, parseFloat(elC.value) || 100) * 1e-6;

        const XL = 2 * Math.PI * f * L;
        const XC = 1 / (2 * Math.PI * f * C);
        let Z = R, It = 0, pf = 1, P = 0, nature = 'Resistive';

        if (mode === 'ser-rl') {
          Z = Math.sqrt(R * R + XL * XL);
          It = V / Z; pf = R / Z; P = V * It * pf; nature = 'Inductive (Current Lags)';
        } else if (mode === 'ser-rc') {
          Z = Math.sqrt(R * R + XC * XC);
          It = V / Z; pf = R / Z; P = V * It * pf; nature = 'Capacitive (Current Leads)';
        } else if (mode === 'ser-rlc') {
          Z = Math.sqrt(R * R + Math.pow(XL - XC, 2));
          It = V / Z; pf = R / Z; P = V * It * pf;
          nature = XL > XC ? 'Inductive (XL > XC)' : (XC > XL ? 'Capacitive (XC > XL)' : 'Resonance (XL = XC)');
        } else {
          const IR = V / R, IL = V / XL, IC = V / XC;
          It = Math.sqrt(IR * IR + Math.pow(IL - IC, 2));
          Z = V / It; pf = IR / It; P = V * It * pf;
          nature = IL > IC ? 'Inductive (IL > IC)' : (IC > IL ? 'Capacitive (IC > IL)' : 'Parallel Resonance');
        }

        elOut.innerHTML = \`
          <div style="font-weight:700; color:#0B2A4A; margin-bottom:0.5rem;">Circuit Behaviour: \${nature} &nbsp;|&nbsp; X<sub>L</sub> = \${XL.toFixed(2)} &Omega; &nbsp;|&nbsp; X<sub>C</sub> = \${XC.toFixed(2)} &Omega;</div>
          <div class="sim-kpi-grid">
            <div class="sim-kpi"><div class="sim-kpi-val">\${Z.toFixed(2)} &Omega;</div><div class="sim-kpi-lbl">Total Impedance (Z)</div></div>
            <div class="sim-kpi"><div class="sim-kpi-val">\${It.toFixed(2)} A</div><div class="sim-kpi-lbl">Supply Current (I<sub>T</sub>)</div></div>
            <div class="sim-kpi"><div class="sim-kpi-val">\${pf.toFixed(3)}</div><div class="sim-kpi-lbl">Power Factor (cos&phi;)</div></div>
            <div class="sim-kpi"><div class="sim-kpi-val">\${P.toFixed(1)} W</div><div class="sim-kpi-lbl">Real Power (P = VI cos&phi;)</div></div>
          </div>\`;
      }
      [elType, elV, elF, elR, elL, elC].forEach(el => { el.addEventListener('input', updateExplorer); el.addEventListener('change', updateExplorer); });
      updateExplorer();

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

          const W = phCanvas.width, H = phCanvas.height;
          pCtx.clearRect(0, 0, W, H);
          pCtx.fillStyle = '#0F172A';
          pCtx.fillRect(0, 0, W, H);

          const padL = 52, padR = 20, padT = 26, padB = 28;
          const plotW = W - padL - padR, plotH = H - padT - padB;
          const cy = padT + plotH / 2;

          // Zero axis & grid
          pCtx.strokeStyle = '#334155'; pCtx.lineWidth = 1.2;
          pCtx.beginPath(); pCtx.moveTo(padL, cy); pCtx.lineTo(W - padR, cy); pCtx.stroke();
          pCtx.strokeRect(padL, padT, plotW, plotH);

          const ampPx = plotH * 0.42;
          const phases = mode === '1ph'
            ? [{ deg: 0, color: '#EF4444', label: 'L1 (Single-Phase)' }]
            : [
                { deg: 0, color: '#EF4444', label: 'L1 (0°)' },
                { deg: -120, color: '#E0A526', label: 'L2 (-120°)' },
                { deg: -240, color: '#38BDF8', label: 'L3 (-240°)' }
              ];

          phases.forEach((ph, idx) => {
            pCtx.strokeStyle = ph.color;
            pCtx.lineWidth = 2.8;
            pCtx.beginPath();
            for (let i = 0; i <= 360; i++) {
              const x = padL + (plotW * i) / 360;
              const rad = ((i * 1.5) + ph.deg) * Math.PI / 180; // 1.5 cycles
              const y = cy - ampPx * Math.sin(rad);
              if (i === 0) pCtx.moveTo(x, y); else pCtx.lineTo(x, y);
            }
            pCtx.stroke();
            pCtx.fillStyle = ph.color;
            pCtx.font = 'bold 12px "Segoe UI", sans-serif';
            pCtx.fillText('━ ' + ph.label, padL + 10 + idx * 135, padT - 8);
          });

          let Vp = VL, Ip = 0, IL = 0, P = 0;
          if (mode === '1ph') {
            Vp = VL; Ip = VL / Zp; IL = Ip; P = VL * IL * pf;
          } else if (mode === 'star') {
            Vp = VL / Math.sqrt(3); Ip = Vp / Zp; IL = Ip; P = Math.sqrt(3) * VL * IL * pf;
          } else {
            Vp = VL; Ip = Vp / Zp; IL = Math.sqrt(3) * Ip; P = Math.sqrt(3) * VL * IL * pf;
          }

          elPhOut.innerHTML = \`
            <div class="sim-kpi-grid">
              <div class="sim-kpi"><div class="sim-kpi-val">\${Vp.toFixed(1)} V</div><div class="sim-kpi-lbl">Phase Voltage (V<sub>P</sub>)</div></div>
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

      function loadNewProblem() {
        activeProb = makeProblem(modeSel.value);
        paperImg = '';
        fileIn.value = '';
        prevBox.innerHTML = '';
        resBox.innerHTML = '';
        probBox.innerHTML = activeProb.prompt;
        inputsWrap.innerHTML = activeProb.fields.map(f => \`
          <div class="sim-field">
            <label for="cl-in-\${f.k}">\${f.label}</label>
            <input type="number" step="any" id="cl-in-\${f.k}" placeholder="Your paper answer...">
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
        };
        r.readAsDataURL(f);
      });

      document.getElementById('cl-check-btn').addEventListener('click', () => {
        let okCount = 0, rows = '';
        activeProb.fields.forEach(f => {
          const val = parseFloat(document.getElementById('cl-in-' + f.k).value);
          const tol = Math.max(0.08, Math.abs(f.exp) * 0.03);
          const ok = !isNaN(val) && Math.abs(val - f.exp) <= tol;
          if (ok) okCount++;
          rows += \`<div style="padding:0.45rem 0.7rem; border-radius:6px; margin-bottom:0.4rem; background:\${ok ? '#DCFCE7' : '#FEE2E2'}; color:\${ok ? '#166534' : '#991B1B'}; font-size:0.9rem;">\${ok ? '✅' : '❌'} <strong>\${f.label}:</strong> Your answer = <em>\${isNaN(val) ? 'Empty' : val} \${f.unit}</em> | Expected = <strong>\${f.exp.toFixed(2)} \${f.unit}</strong></div>\`;
        });
        resBox.innerHTML = \`
          <div style="border:1.5px solid \${okCount === activeProb.fields.length ? '#16A34A' : '#E0A526'}; border-radius:10px; padding:1rem; background:#F8FBFE;">
            <div style="font-weight:800; color:#0B2A4A; margin-bottom:0.65rem;">Check Result: \${okCount} / \${activeProb.fields.length} Correct \${paperImg ? '&bull; 📷 Paper Photo Uploaded' : ''}</div>
            \${rows}
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:1rem; margin-top:0.85rem;">
              <div style="background:#FFFFFF; border:1px solid #C9D3E0; border-radius:8px; padding:0.85rem;">
                <strong style="color:#0B2A4A; display:block; margin-bottom:0.4rem;">📘 Official Step-by-Step Working:</strong>
                <div style="font-size:0.9rem; line-height:1.6;">\${activeProb.working}</div>
              </div>
              \${paperImg ? \`<div style="background:#FFFFFF; border:1px solid #C9D3E0; border-radius:8px; padding:0.85rem;"><strong style="color:#0B2A4A; display:block; margin-bottom:0.4rem;">📷 Your Paper Working Photo:</strong><img src="\${paperImg}" style="max-width:100%; max-height:260px; border-radius:6px;"></div>\` : ''}
            </div>
          </div>\`;
      });

      loadNewProblem();
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'circuits_lab.html'), html, 'utf8');
console.log('Generated circuits_lab.html successfully.');
