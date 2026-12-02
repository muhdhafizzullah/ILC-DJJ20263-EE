const fs = require('fs');
const path = require('path');
const { getHead, getHeader, getFooter, formatWorkedExample, formatSyncCard, getCommonScripts } = require('./build_helpers');

const topic2Quiz = [
  {
    tag: "2.1",
    question: "Which type of magnetic material has very high relative permeability (&mu;_r >> 1) and is used for transformer and motor cores?",
    options: ["Diamagnetic (e.g., copper)", "Paramagnetic (e.g., aluminium)", "Ferromagnetic (e.g., silicon steel)", "Insulating dielectric"],
    correct: 2,
    explanation: "Ferromagnetic materials such as soft iron and silicon steel strongly concentrate magnetic flux lines (&mu;_r in the hundreds to thousands)."
  },
  {
    tag: "2.1",
    question: "Why is soft iron preferred over hardened steel for an electromagnet core?",
    options: [
      "Soft iron retains magnetism permanently",
      "Soft iron magnetises easily and loses magnetism quickly when current is switched off",
      "Soft iron is non-magnetic",
      "Soft iron has infinite reluctance"
    ],
    correct: 1,
    explanation: "Temporary magnets (relays, solenoids) need low retentivity so the core releases its armature immediately when de-energised."
  },
  {
    tag: "2.2",
    question: "According to Lenz's Law, the direction of an induced EMF always:",
    options: [
      "Aids the change in magnetic flux that produced it",
      "Opposes the change in magnetic flux that produced it",
      "Remains constant regardless of flux rate of change",
      "Flows only in DC circuits"
    ],
    correct: 1,
    explanation: "Lenz's Law (the minus sign in e = -N dΦ/dt) expresses conservation of energy: induced current opposes the flux change causing it."
  },
  {
    tag: "2.2",
    question: "A coil of 400 turns carries a current of 2.5 A on a core of mean length 0.50 m. Calculate the magnetomotive force (MMF) and magnetic field strength H.",
    options: ["MMF = 1000 A-t, H = 2000 A/m", "MMF = 160 A-t, H = 320 A/m", "MMF = 1000 A-t, H = 500 A/m", "MMF = 200 A-t, H = 400 A/m"],
    correct: 0,
    explanation: "MMF = N × I = 400 × 2.5 = 1000 A-t (or A). Field strength H = MMF / l = 1000 / 0.50 = 2000 A/m."
  },
  {
    tag: "2.2",
    question: "What is the SI unit of magnetic flux density B?",
    options: ["Weber (Wb)", "Tesla (T)", "Henry (H)", "Farad (F)"],
    correct: 1,
    explanation: "Magnetic flux Φ is in Webers (Wb), and flux density B = Φ / A is in Tesla (T), where 1 T = 1 Wb/m²."
  },
  {
    tag: "2.3",
    question: "Two parallel conductors carry electric current in the SAME direction. What magnetic force acts between them?",
    options: ["They repel each other", "They attract each other", "No force acts between them", "They rotate continuously"],
    correct: 1,
    explanation: "Flux lines between two conductors carrying current in the same direction cancel out, creating a weaker field between them so the conductors attract."
  },
  {
    tag: "2.4",
    question: "Calculate the energy stored in a 0.4 H inductor carrying a steady current of 5 A.",
    options: ["1.0 J", "2.0 J", "5.0 J", "10.0 J"],
    correct: 2,
    explanation: "W_L = ½ L I² = 0.5 × 0.4 × 5² = 0.5 × 0.4 × 25 = 5.0 J."
  },
  {
    tag: "2.4",
    question: "Two capacitors of 6 &mu;F and 3 &mu;F are connected in SERIES. What is their equivalent capacitance C_T?",
    options: ["9 &mu;F", "4.5 &mu;F", "2 &mu;F", "1.5 &mu;F"],
    correct: 2,
    explanation: "Capacitors in series combine reciprocally: C_T = (C1 × C2) / (C1 + C2) = (6 × 3) / (6 + 3) = 18 / 9 = 2 &mu;F."
  },
  {
    tag: "2.4",
    question: "An ideal step-down transformer has N1 = 1000 turns and N2 = 100 turns. If V1 = 230 V AC, what is the secondary voltage V2?",
    options: ["2300 V", "23 V", "115 V", "2.3 V"],
    correct: 1,
    explanation: "Using V2 / V1 = N2 / N1: V2 = 230 × (100 / 1000) = 23 V AC."
  },
  {
    tag: "2.4",
    question: "Why is a transformer core constructed from thin insulated laminations of silicon steel rather than a solid iron block?",
    options: [
      "To increase eddy current losses",
      "To reduce eddy current losses and improve efficiency",
      "To allow DC voltage transformation",
      "To eliminate the need for secondary windings"
    ],
    correct: 1,
    explanation: "Thin insulated laminations break up circulating eddy current paths inside the core, significantly reducing I²R core heating."
  }
];

const html = `${getHead('Topic 2.0: Electromagnetisms and Electrostatic')}
<body>
  ${getHeader('topic2')}

  <div class="page-wrapper">
    <aside class="sidebar">
      <div class="sidebar-title"><span>Topic 2 Contents</span></div>
      <div class="sidebar-progress">
        <div class="progress-header"><span>Topic 2 Progress</span><span id="progress-text-2">0%</span></div>
        <div class="progress-bar-bg"><div id="progress-bar-2" class="progress-bar-fill"></div></div>
      </div>
      <ul class="toc-list">
        <li class="toc-item"><div class="toc-link-wrapper"><input type="checkbox" id="toc-chk-sec-2-1" class="section-chk" data-topic="2" data-section="sec-2-1"><a href="#sec-2-1" class="toc-link">2.1 Magnets &amp; Electrostatic Charges</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><input type="checkbox" id="toc-chk-sec-2-2" class="section-chk" data-topic="2" data-section="sec-2-2"><a href="#sec-2-2" class="toc-link">2.2 Magnetic Quantities, Faraday's &amp; Lenz's Law</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><input type="checkbox" id="toc-chk-sec-2-3" class="section-chk" data-topic="2" data-section="sec-2-3"><a href="#sec-2-3" class="toc-link">2.3 Magnetic Flux from Current</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><input type="checkbox" id="toc-chk-sec-2-4" class="section-chk" data-topic="2" data-section="sec-2-4"><a href="#sec-2-4" class="toc-link">2.4 Inductance, Capacitors &amp; Transformers</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><input type="checkbox" id="toc-chk-sec-2-sim" class="section-chk" data-topic="2" data-section="sec-2-sim"><a href="#sec-2-sim" class="toc-link">⚡ Interactive Transformer Simulator</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><input type="checkbox" id="toc-chk-sec-2-quiz" class="section-chk" data-topic="2" data-section="sec-2-quiz"><a href="#sec-2-quiz" class="toc-link">📝 Reinforcement Quiz (10 Qs)</a></div></li>
      </ul>
    </aside>

    <main class="content-area">
      <div class="topic-header">
        <span class="topic-badge">Topic 2.0 • W4–W6 • 5.5h Lecture, 3h Tutorial • Quiz 1 &amp; Test 1</span>
        <h1 class="topic-title">Electromagnetisms and Electrostatic</h1>
        <p class="topic-meta">Aligned to <strong>CLO1 (C3, PLO1)</strong>: Apply electromagnetisms and electrostatics principles to inductors, capacitors, and transformers.</p>
      </div>

      <!-- SECTION 2.1 -->
      <section id="sec-2-1" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">2.1 Explain Electromagnetisms and Electrostatic <span class="auth-badge badge-official">Official Syllabus</span></h2>
          </div>
          <label class="section-done-control"><input type="checkbox" class="section-chk" data-topic="2" data-section="sec-2-1"><span>Mark as done</span></label>
        </div>
        <div class="section-body">
          <ul>
            <li><strong>2.1.1 Permanent vs Temporary Magnet:</strong> Permanent magnets (hardened steel, Alnico, Neodymium NdFeB) retain magnetism continuously without power. Temporary magnets (electromagnets with soft iron cores) become strongly magnetised only while current flows through their coil—essential for relays, lifting cranes, and contactors.</li>
            <li><strong>2.1.2 Characteristics of Magnetic Materials:</strong>
              <ul>
                <li><em>Ferromagnetic</em> (iron, nickel, cobalt, silicon steel): very high permeability (&mu;<sub>r</sub> &gg; 1), strongly attracted.</li>
                <li><em>Paramagnetic</em> (aluminium, platinum): slightly attracted (&mu;<sub>r</sub> slightly &gt; 1).</li>
                <li><em>Diamagnetic</em> (copper, bismuth, water): weakly repelled (&mu;<sub>r</sub> slightly &lt; 1).</li>
              </ul>
            </li>
            <li><strong>2.1.3 Electrostatic Charges:</strong> Stationary electric charges produce an electric field. <strong>Like charges repel</strong> (+/+ or &minus;/&minus;); <strong>unlike charges attract</strong> (+/&minus;). Electrostatic force follows Coulomb's Law: <em>F = k q<sub>1</sub>q<sub>2</sub> / r<sup>2</sup></em>. Used in capacitors, laser printers, and electrostatic paint spraying.</li>
          </ul>
        </div>
      </section>

      <!-- SECTION 2.2 -->
      <section id="sec-2-2" class="topic-section">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">2.2 Basic Magnetic Quantities, Faraday's &amp; Lenz's Law <span class="auth-badge badge-official">Official Syllabus</span></h2>
          </div>
          <label class="section-done-control"><input type="checkbox" class="section-chk" data-topic="2" data-section="sec-2-2"><span>Mark as done</span></label>
        </div>
        <div class="section-body">
          <ul>
            <li><strong>2.2.1 North–South Polarity:</strong> Magnetic flux lines form closed loops—leaving the <strong>North (N)</strong> pole and entering the <strong>South (S)</strong> pole outside the magnet, and returning S &rarr; N inside.</li>
            <li><strong>2.2.2 Faraday's Law &amp; Lenz's Law:</strong> Faraday's Law states that the magnitude of induced EMF is proportional to the rate of change of magnetic flux linkage (<em>e = &minus;N d&Phi;/dt</em>). Lenz's Law supplies the negative sign: the induced current always opposes the flux change causing it.</li>
            <li><strong>2.2.3 Factors Affecting Electromagnetic Strength:</strong> (1) Magnitude of current <em>I</em>, (2) Number of coil turns <em>N</em>, (3) Core material permeability <em>&mu;</em>, and (4) Core length <em>l</em> / air gap.</li>
          </ul>

          <!-- INTERACTIVE LAB 5B: FARADAY'S & LENZ'S LAW VISUAL INDUCTION SIMULATOR -->
          <div class="sim-card">
            <div class="sim-header"><span>🧲 Interactive Faraday's &amp; Lenz's Law Lab (Magnetic Field &amp; Induced Current)</span><span>Topic 2.2 Visual Simulator</span></div>
            <div class="sim-body">
              <p style="font-size:0.9rem; color:#4A5B70; margin-bottom:0.85rem;">Drag the bar magnet (or click <strong>Push IN</strong> / <strong>Pull OUT</strong>) to see the magnetic field lines, Lenz's opposing pole, induced current direction, and live Galvanometer needle deflection:</p>
              <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.85rem;">
                <button type="button" class="sim-btn far-preset" data-act="in" style="background:#16A34A; color:#FFF;">▶️ Push Magnet IN</button>
                <button type="button" class="sim-btn far-preset" data-act="out" style="background:#1F5FA8; color:#FFF;">◀️ Pull Magnet OUT</button>
                <button type="button" class="sim-btn" id="far-flip" style="background:#E0A526; color:#0B2A4A;">🔄 Magnet: S — N (North faces coil)</button>
              </div>
              <div class="sim-controls">
                <div class="sim-field"><label for="far-pos">Drag Magnet Position (Left &harr; Inside Coil)</label><input type="range" id="far-pos" min="0" max="100" value="20" step="1"></div>
                <div class="sim-field"><label for="far-turns">Coil Turns N</label><input type="number" id="far-turns" value="300" min="100" max="600" step="100"></div>
              </div>
              <div style="border-radius:8px; overflow:hidden; border:1px solid #334155; background:#0F172A;">
                <canvas id="lab-faraday-canvas" width="760" height="250" style="width:100%; height:auto; display:block;"></canvas>
              </div>
              <div id="lab-faraday-info" class="sim-output"></div>
            </div>
          </div>

          <h3 style="color:#0B2A4A; margin:1rem 0 0.5rem;">2.2.4 Magnetic Quantities, Symbols &amp; SI Units</h3>
          <div class="eet-table-wrap">
            <table class="eet-table">
              <thead><tr><th>Quantity</th><th>Symbol</th><th>Formula</th><th>SI Unit</th></tr></thead>
              <tbody>
                <tr><td>Magnetomotive Force (MMF)</td><td><em>F<sub>m</sub></em></td><td><em>F<sub>m</sub> = N &times; I</em></td><td>Ampere-turn (A-t) or A</td></tr>
                <tr><td>Magnetic Field Strength</td><td><em>H</em></td><td><em>H = N I / l</em></td><td>A/m</td></tr>
                <tr><td>Magnetic Flux</td><td><em>&Phi;</em></td><td><em>&Phi; = B &times; A = F<sub>m</sub> / S</em></td><td>Weber (Wb)</td></tr>
                <tr><td>Magnetic Flux Density</td><td><em>B</em></td><td><em>B = &Phi; / A = &mu; H</em></td><td>Tesla (T = Wb/m<sup>2</sup>)</td></tr>
                <tr><td>Permeability</td><td><em>&mu;</em></td><td><em>&mu; = &mu;<sub>0</sub> &mu;<sub>r</sub></em> (&mu;<sub>0</sub> = 4&pi; &times; 10<sup>&minus;7</sup> H/m)</td><td>H/m</td></tr>
                <tr><td>Reluctance</td><td><em>S</em> (or &real;)</td><td><em>S = l / (&mu; A) = F<sub>m</sub> / &Phi;</em></td><td>A/Wb (or H<sup>&minus;1</sup>)</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- SECTION 2.3 -->
      <section id="sec-2-3" class="topic-section">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">2.3 Magnetic Flux Resulting from Current <span class="auth-badge badge-official">Official Syllabus</span></h2>
          </div>
          <label class="section-done-control"><input type="checkbox" class="section-chk" data-topic="2" data-section="sec-2-3"><span>Mark as done</span></label>
        </div>
        <div class="section-body">
          <ul>
            <li><strong>2.3.1 Single Conductor:</strong> Current produces concentric circular magnetic flux around the wire. Use the <strong>Right-Hand Grip Rule</strong>: thumb points along conventional current (+ to &minus;), curled fingers show flux direction.</li>
            <li><strong>2.3.2 Two Parallel Conductors:</strong> Currents in the <em>same direction</em> produce cancelling flux between the wires &rarr; <strong>attraction</strong>. Currents in <em>opposite directions</em> reinforce flux between the wires &rarr; <strong>repulsion</strong>.</li>
            <li><strong>2.3.3 Solenoid:</strong> Winding wire into a helix concentrates flux into a strong, uniform internal field resembling a bar magnet. Right-hand fingers curl with coil current; thumb points to the <strong>North</strong> pole.</li>
          </ul>

          <div class="diagram-frame">
            <svg viewBox="0 0 640 165" width="640" height="165" role="img" aria-label="Magnetic Flux of Single Conductor, Two Conductors, and Solenoid">
              <!-- Single Conductor -->
              <rect x="10" y="10" width="185" height="145" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="102" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#0B2A4A">2.3.1 Single Conductor</text>
              <circle cx="102" cy="88" r="44" fill="none" stroke="#1F5FA8" stroke-width="1.6" stroke-dasharray="4,3"/>
              <circle cx="102" cy="88" r="28" fill="none" stroke="#1F5FA8" stroke-width="2"/>
              <circle cx="102" cy="88" r="10" fill="#FFF4D6" stroke="#0B2A4A" stroke-width="2"/>
              <circle cx="102" cy="88" r="3" fill="#C92A2A"/>
              <text x="102" y="146" text-anchor="middle" font-size="11" fill="#5B6675">Dot (•) = Current OUT (CCW flux)</text>

              <!-- Two Conductors -->
              <rect x="215" y="10" width="195" height="145" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="312" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#0B2A4A">2.3.2 Two Conductors (Same I)</text>
              <circle cx="275" cy="88" r="11" fill="#FFF4D6" stroke="#0B2A4A" stroke-width="2"/><text x="275" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#C92A2A">&times;</text>
              <circle cx="350" cy="88" r="11" fill="#FFF4D6" stroke="#0B2A4A" stroke-width="2"/><text x="350" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#C92A2A">&times;</text>
              <ellipse cx="312" cy="88" rx="68" ry="38" fill="none" stroke="#1F5FA8" stroke-width="2"/>
              <line x1="288" y1="88" x2="305" y2="88" stroke="#16A34A" stroke-width="2.5"/>
              <line x1="337" y1="88" x2="320" y2="88" stroke="#16A34A" stroke-width="2.5"/>
              <text x="312" y="146" text-anchor="middle" font-size="11" fill="#166534" font-weight="700">Force: ATTRACT (&rarr; &larr;)</text>

              <!-- Solenoid -->
              <rect x="430" y="10" width="200" height="145" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="530" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#0B2A4A">2.3.3 Current-Carrying Solenoid</text>
              <rect x="470" y="68" width="120" height="36" rx="4" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="2"/>
              <path d="M485 68 L485 104 M505 68 L505 104 M525 68 L525 104 M545 68 L545 104 M565 68 L565 104" stroke="#E0A526" stroke-width="3"/>
              <text x="454" y="91" font-size="14" font-weight="800" fill="#1F5FA8">S</text>
              <text x="598" y="91" font-size="14" font-weight="800" fill="#C92A2A">N</text>
              <path d="M590 78 C625 42, 435 42, 470 78" fill="none" stroke="#1F5FA8" stroke-width="1.6" stroke-dasharray="4,3"/>
              <text x="530" y="146" text-anchor="middle" font-size="11" fill="#5B6675">Uniform internal flux (S &rarr; N)</text>
            </svg>
            <div class="diagram-caption">Figure 2.1: Magnetic flux patterns around a single conductor, two parallel conductors carrying same-direction current, and a solenoid.</div>
          </div>

          <!-- INTERACTIVE LAB 5: SOLENOID & TWO-CONDUCTOR FLUX LAB -->
          <div class="sim-card">
            <div class="sim-header"><span>🧲 Interactive Solenoid &amp; Two-Conductor Magnetic Flux Lab</span><span>Topic 2.2 &amp; 2.3 Visual Lab</span></div>
            <div class="sim-body">
              <div class="sim-controls">
                <div class="sim-field">
                  <label for="mag-mode">Experiment Mode</label>
                  <select id="mag-mode">
                    <option value="solenoid">Solenoid Electromagnet (N–S Polarity)</option>
                    <option value="same">Two Wires: Same Current Direction (Attract)</option>
                    <option value="opp">Two Wires: Opposite Current Direction (Repel)</option>
                  </select>
                </div>
                <div class="sim-field"><label for="mag-turns">Coil Turns N</label><input type="number" id="mag-turns" value="200" min="50" max="1000" step="50"></div>
                <div class="sim-field"><label for="mag-curr">Current I (A, negative flips poles)</label><input type="number" id="mag-curr" value="2" min="-10" max="10" step="1"></div>
                <div class="sim-field">
                  <label for="mag-core">Core Material (&mu;<sub>r</sub>)</label>
                  <select id="mag-core">
                    <option value="1">Air Core (&mu;r = 1)</option>
                    <option value="500" selected>Soft Iron Core (&mu;r = 500)</option>
                  </select>
                </div>
              </div>
              <div style="border-radius:8px; overflow:hidden; border:1px solid #334155; background:#0F172A;">
                <canvas id="lab-mag-canvas" width="760" height="250" style="width:100%; height:auto; display:block;"></canvas>
              </div>
              <div id="lab-mag-info" class="sim-output"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 2.4 -->
      <section id="sec-2-4" class="topic-section">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">2.4 Electromagnetic Inductance, Capacitors &amp; Transformers <span class="auth-badge badge-official">Official Syllabus</span></h2>
          </div>
          <label class="section-done-control"><input type="checkbox" class="section-chk" data-topic="2" data-section="sec-2-4"><span>Mark as done</span></label>
        </div>
        <div class="section-body">
          <ul>
            <li><strong>2.4.1 Self-Inductance (<em>L</em>):</strong> Property of a coil to oppose current changes in itself by inducing a back-EMF: <em>e = &minus;L (dI/dt)</em>.</li>
            <li><strong>2.4.2 Mutual Inductance (<em>M</em>):</strong> Changing current in Coil 1 induces EMF in nearby Coil 2: <em>M = k&radic;(L<sub>1</sub>L<sub>2</sub>)</em> (transformer principle).</li>
            <li><strong>2.4.3–2.4.5 Construction:</strong>
              <ul>
                <li><em>Inductor:</em> Insulated copper wire wound around an air, ferrite, or laminated iron core.</li>
                <li><em>Transformer:</em> Primary (<em>N<sub>1</sub></em>) and secondary (<em>N<sub>2</sub></em>) windings magnetically coupled via a laminated silicon-steel core (reduces eddy current losses).</li>
                <li><em>Capacitor:</em> Two conductive plates separated by a dielectric insulator (ceramic, polyester, electrolytic): <em>C = &varepsilon;<sub>0</sub>&varepsilon;<sub>r</sub>A / d</em>.</li>
              </ul>
            </li>
          </ul>

          <div class="formula-grid">
            <div class="formula-card">
              <div class="formula-label">Stored Energy (2.4.6)</div>
              <div class="formula-math"><var>W</var><sub>L</sub> = &frac12;<var>LI</var><sup>2</sup> &nbsp;|&nbsp; <var>W</var><sub>C</sub> = &frac12;<var>CV</var><sup>2</sup></div>
              <div class="formula-units">Energy in Joules (J); <em>L</em> in H, <em>I</em> in A, <em>C</em> in F, <em>V</em> in V.</div>
            </div>
            <div class="formula-card">
              <div class="formula-label">Series &amp; Parallel L and C (2.4.7)</div>
              <div class="formula-math"><var>L</var><sub>S</sub> = <var>L</var><sub>1</sub>+<var>L</var><sub>2</sub> &nbsp;|&nbsp; <var>C</var><sub>P</sub> = <var>C</var><sub>1</sub>+<var>C</var><sub>2</sub></div>
              <div class="formula-units">Inductors follow resistor rules; Capacitors are the <strong>exact opposite</strong> (parallel adds, series is reciprocal).</div>
            </div>
            <div class="formula-card">
              <div class="formula-label">Ideal Transformer &amp; EMF (2.4.8)</div>
              <div class="formula-math"><span class="frac"><span><var>V</var><sub>1</sub></span><span><var>V</var><sub>2</sub></span></span> = <span class="frac"><span><var>N</var><sub>1</sub></span><span><var>N</var><sub>2</sub></span></span> = <span class="frac"><span><var>I</var><sub>2</sub></span><span><var>I</var><sub>1</sub></span></span></div>
              <div class="formula-units">EMF equation: <em>E = 4.44 f N &Phi;<sub>m</sub></em> (V).</div>
            </div>
          </div>

          <!-- Transformer Construction SVG -->
          <div class="diagram-frame">
            <svg viewBox="0 0 540 190" width="540" height="190" role="img" aria-label="Single-Phase Ideal Transformer Diagram">
              <!-- Core -->
              <rect x="165" y="25" width="210" height="140" fill="#DCE9F7" stroke="#0B2A4A" stroke-width="2.5"/>
              <rect x="205" y="60" width="130" height="70" fill="#FFFFFF" stroke="#0B2A4A" stroke-width="2"/>
              <text x="270" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#0B2A4A">Laminated Silicon-Steel Core (&Phi;_m)</text>
              <!-- Primary Winding -->
              <path d="M90 50 L165 50 M90 140 L165 140" stroke="#0B2A4A" stroke-width="2"/>
              <path d="M165 55 C148 55, 148 72, 165 72 C148 72, 148 89, 165 89 C148 89, 148 106, 165 106 C148 106, 148 123, 165 123 C148 123, 148 140, 165 140" fill="none" stroke="#C92A2A" stroke-width="3"/>
              <text x="45" y="98" font-size="13" font-weight="700" fill="#C92A2A">V1 (AC)</text>
              <text x="115" y="42" font-size="12" font-weight="700" fill="#C92A2A">I1 &rarr;</text>
              <text x="122" y="160" font-size="11" font-weight="700" fill="#0B2A4A">Primary (N1)</text>
              <!-- Secondary Winding -->
              <path d="M375 55 L455 55 M375 135 L455 135" stroke="#0B2A4A" stroke-width="2"/>
              <path d="M375 55 C392 55, 392 80, 375 80 C392 80, 392 105, 375 105 C392 105, 392 135, 375 135" fill="none" stroke="#1F5FA8" stroke-width="3"/>
              <text x="462" y="98" font-size="13" font-weight="700" fill="#1F5FA8">V2 (Load)</text>
              <text x="400" y="47" font-size="12" font-weight="700" fill="#1F5FA8">I2 &rarr;</text>
              <text x="385" y="160" font-size="11" font-weight="700" fill="#0B2A4A">Secondary (N2)</text>
            </svg>
            <div class="diagram-caption">Figure 2.2: Single-phase transformer linking primary (N<sub>1</sub>) and secondary (N<sub>2</sub>) windings via alternating magnetic flux &Phi;<sub>m</sub>.</div>
          </div>

          ${formatWorkedExample({
            id: "we-2-1",
            title: "Energy Stored in an Inductor & Capacitor",
            level: "Basic",
            problem: "Calculate the energy stored in (a) a 50 mH inductor carrying 4.0 A, and (b) a 1000 &mu;F smoothing capacitor charged to 24 V.",
            given: "(a) <em>L</em> = 50 mH = 0.050 H, <em>I</em> = 4.0 A<br>(b) <em>C</em> = 1000 &mu;F = 1.0 &times; 10<sup>&minus;3</sup> F, <em>V</em> = 24 V",
            required: "Stored energy <em>W<sub>L</sub></em> and <em>W<sub>C</sub></em> (in Joules)",
            formula: "<em>W<sub>L</sub> = &frac12; L I<sup>2</sup></em><br><em>W<sub>C</sub> = &frac12; C V<sup>2</sup></em>",
            steps: "(a) <em>W<sub>L</sub></em> = 0.5 &times; 0.050 &times; 4.0<sup>2</sup> = 0.5 &times; 0.050 &times; 16 = <strong>0.40 J</strong><br>(b) <em>W<sub>C</sub></em> = 0.5 &times; (1.0 &times; 10<sup>&minus;3</sup>) &times; 24<sup>2</sup> = 0.5 &times; 0.001 &times; 576 = <strong>0.288 J</strong>",
            answer: "W<sub>L</sub> = 0.40 J | W<sub>C</sub> = 0.288 J",
            interpretation: "Even a small 1000 &mu;F capacitor stores appreciable energy; high-voltage power-supply capacitors must always be safely discharged before servicing."
          })}

          ${formatWorkedExample({
            id: "we-2-2",
            title: "Series-Parallel Capacitor Network",
            level: "Intermediate",
            problem: "Two capacitors C<sub>1</sub> = 12 &mu;F and C<sub>2</sub> = 6 &mu;F are connected in series, and this combination is connected in parallel with C<sub>3</sub> = 8 &mu;F. Find the total equivalent capacitance C<sub>T</sub>.",
            given: "<em>C<sub>1</sub></em> = 12 &mu;F, <em>C<sub>2</sub></em> = 6 &mu;F (series); <em>C<sub>3</sub></em> = 8 &mu;F (parallel)",
            required: "Total capacitance <em>C<sub>T</sub></em> (&mu;F)",
            formula: "<em>C<sub>S</sub> = (C<sub>1</sub> C<sub>2</sub>) / (C<sub>1</sub> + C<sub>2</sub>)</em><br><em>C<sub>T</sub> = C<sub>S</sub> + C<sub>3</sub></em>",
            steps: "1. Series pair: <em>C<sub>S</sub></em> = (12 &times; 6) / (12 + 6) = 72 / 18 = <strong>4.0 &mu;F</strong><br>2. Add parallel branch: <em>C<sub>T</sub></em> = 4.0 + 8.0 = <strong>12.0 &mu;F</strong>",
            answer: "C<sub>T</sub> = 12.0 &mu;F",
            interpretation: "Always remember that capacitor combination rules are the exact dual (opposite) of resistor combination rules."
          })}

          ${formatWorkedExample({
            id: "we-2-3",
            title: "Single-Phase Transformer Turns Ratio, Current & Peak Flux",
            level: "Challenging",
            problem: "A 230 V / 23 V, 50 Hz ideal single-phase transformer has 800 primary turns and supplies a secondary load current of 5.0 A. Calculate (a) secondary turns N<sub>2</sub>, (b) primary current I<sub>1</sub>, and (c) maximum core flux &Phi;<sub>m</sub>.",
            given: "<em>V<sub>1</sub></em> = 230 V, <em>V<sub>2</sub></em> = 23 V, <em>f</em> = 50 Hz, <em>N<sub>1</sub></em> = 800 turns, <em>I<sub>2</sub></em> = 5.0 A",
            required: "(a) <em>N<sub>2</sub></em>, (b) <em>I<sub>1</sub></em> (A), (c) <em>&Phi;<sub>m</sub></em> (Wb or mWb)",
            formula: "<em>N<sub>2</sub> = N<sub>1</sub> (V<sub>2</sub>/V<sub>1</sub>)</em><br><em>I<sub>1</sub> = I<sub>2</sub> (V<sub>2</sub>/V<sub>1</sub>)</em><br><em>E<sub>1</sub> = 4.44 f N<sub>1</sub> &Phi;<sub>m</sub></em>",
            steps: "(a) <em>N<sub>2</sub></em> = 800 &times; (23 / 230) = <strong>80 turns</strong><br>(b) <em>I<sub>1</sub></em> = 5.0 &times; (23 / 230) = <strong>0.50 A</strong><br>(c) <em>&Phi;<sub>m</sub></em> = 230 / (4.44 &times; 50 &times; 800) = 230 / 177600 = <strong>0.001295 Wb = 1.30 mWb</strong>",
            answer: "N<sub>2</sub> = 80 turns | I<sub>1</sub> = 0.50 A | &Phi;<sub>m</sub> = 1.30 mWb",
            interpretation: "Because this is a 10:1 step-down transformer, voltage decreases 10-fold while current increases 10-fold, conserving apparent power (230 V &times; 0.50 A = 23 V &times; 5.0 A = 115 VA)."
          })}

          <div class="mistake-box">
            <h4>⚠️ Common Student Mistakes in Topic 2.0</h4>
            <ul>
              <li><strong>Using resistor formulas for capacitors:</strong> Capacitors in parallel ADD (<em>C<sub>P</sub> = C<sub>1</sub> + C<sub>2</sub></em>); capacitors in series use the reciprocal rule.</li>
              <li><strong>Inverting transformer current ratio:</strong> Voltage is directly proportional to turns (<em>V<sub>1</sub>/V<sub>2</sub> = N<sub>1</sub>/N<sub>2</sub></em>), but current is <em>inversely</em> proportional (<em>I<sub>1</sub>/I<sub>2</sub> = N<sub>2</sub>/N<sub>1</sub></em>).</li>
              <li><strong>Forgetting unit prefixes:</strong> Always convert mH (&times;10<sup>&minus;3</sup>) and &mu;F (&times;10<sup>&minus;6</sup>) to base SI units before calculating energy in Joules.</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- INTERACTIVE TRANSFORMER SIMULATOR -->
      <section id="sec-2-sim" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">⚡ Interactive Ideal Transformer Simulator <span class="auth-badge badge-supp">Interactive Lab</span></h2>
          </div>
          <label class="section-done-control"><input type="checkbox" class="section-chk" data-topic="2" data-section="sec-2-sim"><span>Mark as done</span></label>
        </div>
        <div class="section-body">
          <div class="sim-card">
            <div class="sim-header"><span>Transformer Turns Ratio &amp; Load Explorer</span><span>Topic 2.4.8 Live Calculator</span></div>
            <div class="sim-body">
              <div class="sim-controls">
                <div class="sim-field"><label for="t2-v1">Primary Voltage V<sub>1</sub> (V AC)</label><input type="number" id="t2-v1" value="230" step="10"></div>
                <div class="sim-field"><label for="t2-n1">Primary Turns N<sub>1</sub></label><input type="number" id="t2-n1" value="800" step="50"></div>
                <div class="sim-field"><label for="t2-n2">Secondary Turns N<sub>2</sub></label><input type="number" id="t2-n2" value="80" step="10"></div>
                <div class="sim-field"><label for="t2-i2">Secondary Load Current I<sub>2</sub> (A)</label><input type="number" id="t2-i2" value="5" step="0.5"></div>
              </div>
              <button type="button" class="sim-btn" id="sim-t2-calc">Calculate Transformer Output</button>
              <div id="sim-t2-out" class="sim-output"></div>
            </div>
          </div>

          <!-- INTERACTIVE LAB 3: TRANSFORMER STEP-UP / STEP-DOWN INPUT & OUTPUT WAVEFORMS -->
          <div class="sim-card">
            <div class="sim-header"><span>📈 Transformer Input vs Output Waveform Lab (Step-Up / Step-Down)</span><span>Dual-Trace Oscilloscope</span></div>
            <div class="sim-body">
              <p style="font-size:0.9rem; color:#4A5B70; margin-bottom:0.85rem;">Adjust primary turns (N<sub>1</sub>) and secondary turns (N<sub>2</sub>) to compare the <strong>Input Primary Waveform v<sub>1</sub>(t) (Red)</strong> and <strong>Output Secondary Waveform v<sub>2</sub>(t) (Blue)</strong> in real time. Notice how amplitude scales with N<sub>2</sub>/N<sub>1</sub> while frequency stays unchanged!</p>
              <div class="sim-controls">
                <div class="sim-field"><label for="tf-v1">Input V<sub>1</sub> (V RMS)</label><input type="number" id="tf-v1" value="230" min="10" step="10"></div>
                <div class="sim-field"><label for="tf-freq">Frequency f (Hz)</label><input type="number" id="tf-freq" value="50" min="10" step="10"></div>
                <div class="sim-field"><label for="tf-n1">Primary Turns N<sub>1</sub></label><input type="number" id="tf-n1" value="800" min="10" step="50"></div>
                <div class="sim-field"><label for="tf-n2">Secondary Turns N<sub>2</sub></label><input type="number" id="tf-n2" value="200" min="10" step="50"></div>
                <div class="sim-field"><label for="tf-rl">Load Resistance R<sub>L</sub> (&Omega;)</label><input type="number" id="tf-rl" value="50" min="1" step="5"></div>
                <div class="sim-field"><label for="tf-ymax">Y-Axis Scale (&plusmn;V, 0 = Auto)</label><input type="number" id="tf-ymax" value="0" min="0" step="50"></div>
              </div>
              <div style="border-radius:8px; overflow:hidden; border:1px solid #334155; background:#0F172A;">
                <canvas id="lab-tf-canvas" width="760" height="290" style="width:100%; height:auto; display:block;"></canvas>
              </div>
              <div id="lab-tf-info" class="sim-output"></div>
            </div>
          </div>

          <div id="calc-checker-2"></div>
        </div>
      </section>

      <!-- QUIZ -->
      <section id="sec-2-quiz" class="topic-section open">
        <div class="section-header">
          <div class="section-title-wrap">
            <span class="section-toggle-icon">▶</span>
            <h2 class="section-title">📝 Topic 2.0 Reinforcement Quiz (10 Questions)</h2>
          </div>
          <label class="section-done-control"><input type="checkbox" class="section-chk" data-topic="2" data-section="sec-2-quiz"><span>Mark as done</span></label>
        </div>
        <div class="section-body">
          <div id="quiz-container-2" class="quiz-container"></div>
          ${formatSyncCard(2)}
        </div>
      </section>

      <div class="ref-box">
        <h3>Topic 2.0 References (APA 7th Edition)</h3>
        <ol>
          <li>Bird, J. (2022). <em>Bird's Electrical Circuit Theory and Technology</em> (7th ed.). Taylor &amp; Francis.</li>
          <li>Hambley, A. R. (2019). <em>Electrical Engineering: Principles &amp; Applications</em> (7th ed.). Pearson Education Limited.</li>
        </ol>
      </div>
    </main>
  </div>

  ${getFooter()}
  ${getCommonScripts()}
  <script>
    const topic2QuizData = ${JSON.stringify(topic2Quiz)};
    document.addEventListener('DOMContentLoaded', () => {
      EETTracker.init('2');
      EETQuiz.init('2', topic2QuizData);
      EETCalcChecker.init(2);
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'topic2.html'), html, 'utf8');
console.log('Generated topic2.html successfully.');
