const fs = require('fs');
const path = require('path');
const { getHead, getHeader, getFooter, formatWorkedExample, formatSyncCard, formatSlideDeckBar, getCommonScripts } = require('./build_helpers');
const { svgSeries, svgParallel, svgSeriesParallel, svgParallelSeries } = require('./build_circuit_svgs');
const { topic2Html } = require('./extra_notes_sections');
const { REF_CASES } = require('./build_ref_studio_data');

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
        <li class="toc-item" style="padding-left:1.35rem; font-size:0.84rem;"><div class="toc-link-wrapper"><a href="#sec-2-4-inductor" class="toc-link">&rdsh; 2.4.7A Inductor (L) Circuits (4 Types)</a></div></li>
        <li class="toc-item" style="padding-left:1.35rem; font-size:0.84rem;"><div class="toc-link-wrapper"><a href="#sec-2-4-capacitor" class="toc-link">&rdsh; 2.4.7B Capacitor (C) Circuits (4 Types)</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-dc-vs-ac" class="toc-link">2.5 DC vs AC Behaviour (R–C, R–L, R–L–C)</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-rc-circuits" class="toc-link">2.7–2.9 R–C, R–L &amp; R–L–C (4 Topologies)</a></div></li>
        <li class="toc-item"><div class="toc-link-wrapper"><a href="#sec-live-calc" class="toc-link">2.10 🔒 Fixed-Value Reference Studio (24)</a></div></li>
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
      ${formatSlideDeckBar('topic2', 'DJJ20263_Topic_2_Electromagnetisms_Electrostatic.pdf', 'Topic 2.0 – Electromagnetisms & Electrostatic')}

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
            <li><strong>2.1.3 Electrostatic Charges:</strong> Stationary electric charges produce an electric field (triboelectric charging when two insulating surfaces rub or separate). <strong>Like charges repel</strong> (+/+ or &minus;/&minus;); <strong>unlike charges attract</strong> (+/&minus;). Electrostatic discharge can attract dust/damage electronics or ignite flammable vapours; <em>neutralization</em> occurs when excess charge is safely discharged to ground. Force follows Coulomb's Law: <em>F = k q<sub>1</sub>q<sub>2</sub> / r<sup>2</sup></em>.</li>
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

          ${formatWorkedExample({
            id: "we-2-toroid",
            title: "Toroidal Iron Ring Magnetic Circuit (H, B, Flux & Reluctance)",
            level: "Intermediate",
            problem: "A closed iron ring has a mean diameter of <strong>d = 20 cm</strong> and cross-sectional area <strong>A = 25 cm<sup>2</sup></strong>. It is wound uniformly with <strong>N = 400 turns</strong> carrying a DC current of <strong>I = 1.0 A</strong>. Given relative permeability <strong>&mu;<sub>r</sub> = 250</strong> (&mu;<sub>0</sub> = 4&pi; &times; 10<sup>&minus;7</sup> H/m), calculate: (a) mean path length <em>l</em>, (b) magnetic field strength <em>H</em>, (c) flux density <em>B</em>, (d) total flux <em>&Phi;</em>, and (e) magnetic reluctance <em>S</em>.",
            given: "<em>d</em> = 20 cm = 0.20 m, <em>A</em> = 25 cm<sup>2</sup> = 25 &times; 10<sup>&minus;4</sup> m<sup>2</sup>, <em>N</em> = 400 turns, <em>I</em> = 1.0 A, <em>&mu;<sub>r</sub></em> = 250",
            required: "(a) <em>l</em> (m), (b) <em>H</em> (At/m), (c) <em>B</em> (T), (d) <em>&Phi;</em> (Wb), (e) <em>S</em> (At/Wb)",
            formula: "<em>l = &pi; d</em> &nbsp;|&nbsp; <em>H = N I / l</em> &nbsp;|&nbsp; <em>B = &mu;<sub>0</sub> &mu;<sub>r</sub> H</em> &nbsp;|&nbsp; <em>&Phi; = B A</em> &nbsp;|&nbsp; <em>S = N I / &Phi;</em>",
            steps: "1. Mean length: <em>l</em> = &pi; &times; 0.20 = <strong>0.6283 m</strong><br>2. Field strength: <em>H</em> = (400 &times; 1.0) / 0.6283 = <strong>636.62 At/m</strong><br>3. Flux density: <em>B</em> = (4&pi; &times; 10<sup>&minus;7</sup>) &times; 250 &times; 636.62 = <strong>0.2000 T</strong> (Wb/m<sup>2</sup>)<br>4. Total flux: <em>&Phi;</em> = 0.2000 &times; (25 &times; 10<sup>&minus;4</sup>) = <strong>5.0 &times; 10<sup>&minus;4</sup> Wb = 0.50 mWb</strong><br>5. Reluctance: <em>S</em> = 400 / (5.0 &times; 10<sup>&minus;4</sup>) = <strong>800,000 At/Wb (8.0 &times; 10<sup>5</sup> At/Wb)</strong>",
            answer: "l = 0.6283 m | H = 636.62 At/m | B = 0.20 T | &Phi; = 0.50 mWb | S = 8.0 &times; 10<sup>5</sup> At/Wb",
            interpretation: "Always convert cm<sup>2</sup> to m<sup>2</sup> by multiplying by 10<sup>&minus;4</sup> (NOT 10<sup>&minus;2</sup>). High &mu;<sub>r</sub> silicon-steel cores keep reluctance S low so modest coil current produces strong magnetic flux."
          })}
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

          <!-- 2.4.7A INDUCTOR (L) CIRCUITS -->
          <h3 id="sec-2-4-inductor" style="color:#0B2A4A; margin:1.4rem 0 0.55rem;">2.4.7A Inductor (L) Circuits: Series, Parallel, Series–Parallel &amp; Parallel–Series <span class="auth-badge badge-official">Official Syllabus</span></h3>
          <p>An <strong>inductor (<em>L</em>)</strong> stores energy in a magnetic field (<em>W<sub>L</sub> = &frac12; L I<sup>2</sup></em>) and opposes changes in current (<em>v<sub>L</sub> = L di/dt</em>). Assuming <strong>non-coupled inductors</strong> (no mutual inductance between coils, <em>M = 0</em>), inductors combine using the <strong>exact same mathematical rules as resistors</strong>: series inductances add directly, while parallel inductances combine reciprocally.</p>

          <!-- 4-Panel Inductor Circuit Topologies SVG -->
          <div class="diagram-frame">
            <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="Inductor Series, Parallel, Series-Parallel, and Parallel-Series Circuits">
              <!-- Panel 1: SERIES L -->
              <rect x="6" y="8" width="174" height="229" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="93" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0B2A4A">1. SERIES (L)</text>
              <line x1="16" y1="96" x2="28" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <path d="M28 96 A5 5 0 0 1 38 96 A5 5 0 0 1 48 96 A5 5 0 0 1 58 96" fill="none" stroke="#1F5FA8" stroke-width="2.2"/>
              <text x="43" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">L1</text>
              <line x1="58" y1="96" x2="74" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <path d="M74 96 A5 5 0 0 1 84 96 A5 5 0 0 1 94 96 A5 5 0 0 1 104 96" fill="none" stroke="#1F5FA8" stroke-width="2.2"/>
              <text x="89" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">L2</text>
              <line x1="104" y1="96" x2="120" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <path d="M120 96 A5 5 0 0 1 130 96 A5 5 0 0 1 140 96 A5 5 0 0 1 150 96" fill="none" stroke="#1F5FA8" stroke-width="2.2"/>
              <text x="135" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">L3</text>
              <line x1="150" y1="96" x2="168" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <circle cx="16" cy="96" r="3" fill="#0B2A4A"/><circle cx="168" cy="96" r="3" fill="#0B2A4A"/>
              <text x="93" y="165" text-anchor="middle" font-size="10" font-weight="700" fill="#1F5FA8">Same Current (I)</text>
              <text x="93" y="185" text-anchor="middle" font-size="10" fill="#0B2A4A">L_T = L1 + L2 + L3</text>
              <text x="93" y="204" text-anchor="middle" font-size="9.5" fill="#4A5B70">v_T = v1 + v2 + v3</text>
              <text x="93" y="222" text-anchor="middle" font-size="9" fill="#5B6675">L_T &gt; largest inductor</text>

              <!-- Panel 2: PARALLEL L -->
              <rect x="190" y="8" width="174" height="229" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="277" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0B2A4A">2. PARALLEL (L)</text>
              <line x1="202" y1="96" x2="224" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="224" y1="58" x2="224" y2="134" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="328" y1="58" x2="328" y2="134" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="328" y1="96" x2="352" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <!-- Branch 1 -->
              <line x1="224" y1="58" x2="254" y2="58" stroke="#0B2A4A" stroke-width="1.8"/>
              <path d="M254 58 A5 5 0 0 1 264 58 A5 5 0 0 1 274 58 A5 5 0 0 1 284 58 A5 5 0 0 1 294 58" fill="none" stroke="#B7791F" stroke-width="2.2"/>
              <line x1="294" y1="58" x2="328" y2="58" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="274" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">L1</text>
              <!-- Branch 2 -->
              <line x1="224" y1="96" x2="254" y2="96" stroke="#0B2A4A" stroke-width="1.8"/>
              <path d="M254 96 A5 5 0 0 1 264 96 A5 5 0 0 1 274 96 A5 5 0 0 1 284 96 A5 5 0 0 1 294 96" fill="none" stroke="#B7791F" stroke-width="2.2"/>
              <line x1="294" y1="96" x2="328" y2="96" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="274" y="86" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">L2</text>
              <!-- Branch 3 -->
              <line x1="224" y1="134" x2="254" y2="134" stroke="#0B2A4A" stroke-width="1.8"/>
              <path d="M254 134 A5 5 0 0 1 264 134 A5 5 0 0 1 274 134 A5 5 0 0 1 284 134 A5 5 0 0 1 294 134" fill="none" stroke="#B7791F" stroke-width="2.2"/>
              <line x1="294" y1="134" x2="328" y2="134" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="274" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">L3</text>
              <circle cx="224" cy="96" r="3" fill="#0B2A4A"/><circle cx="328" cy="96" r="3" fill="#0B2A4A"/>
              <text x="277" y="165" text-anchor="middle" font-size="10" font-weight="700" fill="#1F5FA8">Same Voltage (v)</text>
              <text x="277" y="185" text-anchor="middle" font-size="10" fill="#0B2A4A">1/L_T = 1/L1 + 1/L2 + 1/L3</text>
              <text x="277" y="204" text-anchor="middle" font-size="9.5" fill="#4A5B70">i_T = i1 + i2 + i3</text>
              <text x="277" y="222" text-anchor="middle" font-size="9" fill="#5B6675">L_T &lt; smallest inductor</text>

              <!-- Panel 3: SERIES-PARALLEL L -->
              <rect x="374" y="8" width="174" height="229" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="461" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0B2A4A">3. SERIES–PARALLEL (L)</text>
              <line x1="382" y1="96" x2="394" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <path d="M394 96 A5 5 0 0 1 404 96 A5 5 0 0 1 414 96 A5 5 0 0 1 424 96" fill="none" stroke="#1F5FA8" stroke-width="2.2"/>
              <text x="409" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">L1</text>
              <line x1="424" y1="96" x2="444" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="444" y1="66" x2="444" y2="126" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="524" y1="66" x2="524" y2="126" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="524" y1="96" x2="540" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <!-- L2 top -->
              <line x1="444" y1="66" x2="464" y2="66" stroke="#0B2A4A" stroke-width="1.8"/>
              <path d="M464 66 A5 5 0 0 1 474 66 A5 5 0 0 1 484 66 A5 5 0 0 1 494 66" fill="none" stroke="#B7791F" stroke-width="2.2"/>
              <line x1="494" y1="66" x2="524" y2="66" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="479" y="55" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">L2</text>
              <!-- L3 bottom -->
              <line x1="444" y1="126" x2="464" y2="126" stroke="#0B2A4A" stroke-width="1.8"/>
              <path d="M464 126 A5 5 0 0 1 474 126 A5 5 0 0 1 484 126 A5 5 0 0 1 494 126" fill="none" stroke="#B7791F" stroke-width="2.2"/>
              <line x1="494" y1="126" x2="524" y2="126" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="479" y="115" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">L3</text>
              <circle cx="444" cy="96" r="3" fill="#0B2A4A"/><circle cx="524" cy="96" r="3" fill="#0B2A4A"/>
              <text x="461" y="165" text-anchor="middle" font-size="10" font-weight="700" fill="#1F5FA8">L1 + (L2 || L3)</text>
              <text x="461" y="185" text-anchor="middle" font-size="10" fill="#0B2A4A">L_P = (L2&times;L3)/(L2+L3)</text>
              <text x="461" y="204" text-anchor="middle" font-size="9.5" fill="#4A5B70">L_T = L1 + L_P</text>
              <text x="461" y="222" text-anchor="middle" font-size="9" fill="#5B6675">Solve parallel, then add L1</text>

              <!-- Panel 4: PARALLEL-SERIES L -->
              <rect x="558" y="8" width="176" height="229" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="646" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0B2A4A">4. PARALLEL–SERIES (L)</text>
              <line x1="566" y1="96" x2="580" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="580" y1="66" x2="580" y2="126" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="712" y1="66" x2="712" y2="126" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="712" y1="96" x2="726" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <!-- Branch A: L1 + L2 -->
              <line x1="580" y1="66" x2="594" y2="66" stroke="#0B2A4A" stroke-width="1.8"/>
              <path d="M594 66 A5 5 0 0 1 604 66 A5 5 0 0 1 614 66 A5 5 0 0 1 624 66" fill="none" stroke="#1F5FA8" stroke-width="2"/>
              <line x1="624" y1="66" x2="652" y2="66" stroke="#0B2A4A" stroke-width="1.8"/>
              <path d="M652 66 A5 5 0 0 1 662 66 A5 5 0 0 1 672 66 A5 5 0 0 1 682 66" fill="none" stroke="#1F5FA8" stroke-width="2"/>
              <line x1="682" y1="66" x2="712" y2="66" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="609" y="55" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">L1</text>
              <text x="667" y="55" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">L2</text>
              <!-- Branch B: L3 + L4 -->
              <line x1="580" y1="126" x2="594" y2="126" stroke="#0B2A4A" stroke-width="1.8"/>
              <path d="M594 126 A5 5 0 0 1 604 126 A5 5 0 0 1 614 126 A5 5 0 0 1 624 126" fill="none" stroke="#B7791F" stroke-width="2"/>
              <line x1="624" y1="126" x2="652" y2="126" stroke="#0B2A4A" stroke-width="1.8"/>
              <path d="M652 126 A5 5 0 0 1 662 126 A5 5 0 0 1 672 126 A5 5 0 0 1 682 126" fill="none" stroke="#B7791F" stroke-width="2"/>
              <line x1="682" y1="126" x2="712" y2="126" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="609" y="115" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">L3</text>
              <text x="667" y="115" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">L4</text>
              <circle cx="580" cy="96" r="3" fill="#0B2A4A"/><circle cx="712" cy="96" r="3" fill="#0B2A4A"/>
              <text x="646" y="165" text-anchor="middle" font-size="10" font-weight="700" fill="#1F5FA8">(L1+L2) || (L3+L4)</text>
              <text x="646" y="185" text-anchor="middle" font-size="10" fill="#0B2A4A">L_A = L1+L2, L_B = L3+L4</text>
              <text x="646" y="204" text-anchor="middle" font-size="9.5" fill="#4A5B70">L_T = (L_A&times;L_B)/(L_A+L_B)</text>
              <text x="646" y="222" text-anchor="middle" font-size="9" fill="#5B6675">Add branches, then parallel</text>
            </svg>
            <div class="diagram-caption">Figure 2.3: Four fundamental non-coupled Inductor (L) circuit topologies — Series, Parallel, Series–Parallel, and Parallel–Series.</div>
          </div>

          <div class="eet-table-wrap">
            <table class="eet-table">
              <thead>
                <tr><th>Inductor Circuit Type</th><th>Key Concept (Non-Coupled, <em>M = 0</em>)</th><th>Equivalent Inductance (<em>L<sub>T</sub></em>)</th><th>Current, Voltage &amp; Energy Equations</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Series (L)</strong></td>
                  <td>Single path; same current flows through all coils, total induced voltage adds.</td>
                  <td><em>L<sub>T</sub> = L<sub>1</sub> + L<sub>2</sub> + &hellip; + L<sub>n</sub></em></td>
                  <td><em>i<sub>T</sub> = i<sub>1</sub> = i<sub>2</sub> = i<sub>3</sub></em> | <em>v<sub>T</sub> = v<sub>1</sub> + v<sub>2</sub> + v<sub>3</sub></em><br><em>W<sub>L</sub> = &frac12; L<sub>T</sub> I<sup>2</sup></em></td>
                </tr>
                <tr>
                  <td><strong>2. Parallel (L)</strong></td>
                  <td>Shared nodes; same voltage across every coil, branch currents add.</td>
                  <td><em>1/L<sub>T</sub> = 1/L<sub>1</sub> + 1/L<sub>2</sub> + &hellip; + 1/L<sub>n</sub></em><br>2 coils: <em>L<sub>T</sub> = (L<sub>1</sub>L<sub>2</sub>)/(L<sub>1</sub>+L<sub>2</sub>)</em></td>
                  <td><em>v<sub>T</sub> = v<sub>1</sub> = v<sub>2</sub> = v<sub>3</sub></em> | <em>i<sub>T</sub> = i<sub>1</sub> + i<sub>2</sub> + i<sub>3</sub></em><br><em>L<sub>T</sub></em> is always &lt; smallest coil</td>
                </tr>
                <tr>
                  <td><strong>3. Series–Parallel (L)</strong></td>
                  <td>Series inductor <em>L<sub>1</sub></em> feeding parallel branch <em>L<sub>2</sub> &parallel; L<sub>3</sub></em>.</td>
                  <td>1. <em>L<sub>P</sub> = (L<sub>2</sub>L<sub>3</sub>)/(L<sub>2</sub>+L<sub>3</sub>)</em><br>2. <em>L<sub>T</sub> = L<sub>1</sub> + L<sub>P</sub></em></td>
                  <td>Simplify parallel group first, then add series inductor directly.</td>
                </tr>
                <tr>
                  <td><strong>4. Parallel–Series (L)</strong></td>
                  <td>Parallel branches where each branch contains inductors in series.</td>
                  <td>1. <em>L<sub>A</sub> = L<sub>1</sub> + L<sub>2</sub></em>; <em>L<sub>B</sub> = L<sub>3</sub> + L<sub>4</sub></em><br>2. <em>L<sub>T</sub> = (L<sub>A</sub>L<sub>B</sub>)/(L<sub>A</sub>+L<sub>B</sub>)</em></td>
                  <td>Sum inductors along each series branch first, then combine branches in parallel.</td>
                </tr>
              </tbody>
            </table>
          </div>

          ${formatWorkedExample({
            id: "we-2-l-series",
            title: "Inductor Case 1 — Series Inductor Circuit",
            level: "Basic",
            diagram: svgSeries({
              title: "SERIES INDUCTOR CIRCUIT (NON-COUPLED, I = 2.0 A)",
              source: { type: 'term', label: 'L_T = ?', sub: 'I = 2.0 A' },
              currentLabel: 'I = 2.0 A',
              comps: [
                { type: 'L', label: 'L1', val: '15 mH' },
                { type: 'L', label: 'L2', val: '25 mH' },
                { type: 'L', label: 'L3', val: '60 mH' }
              ],
              caption: "Schematic: Three non-coupled inductors L<sub>1</sub> = 15 mH, L<sub>2</sub> = 25 mH, L<sub>3</sub> = 60 mH connected in series carrying I = 2.0 A."
            }),
            problem: "Three non-coupled inductors L<sub>1</sub> = 15 mH, L<sub>2</sub> = 25 mH, and L<sub>3</sub> = 60 mH are connected in series and carry a steady current of I = 2.0 A. Calculate (a) total inductance L<sub>T</sub> and (b) total magnetic energy stored W<sub>L</sub>.",
            given: "<em>L<sub>1</sub></em> = 15 mH, <em>L<sub>2</sub></em> = 25 mH, <em>L<sub>3</sub></em> = 60 mH, <em>I</em> = 2.0 A",
            required: "(a) <em>L<sub>T</sub></em> (mH and H), (b) <em>W<sub>L</sub></em> (J)",
            formula: "<em>L<sub>T</sub> = L<sub>1</sub> + L<sub>2</sub> + L<sub>3</sub></em> | <em>W<sub>L</sub> = &frac12; L<sub>T</sub> I<sup>2</sup></em>",
            steps: "(a) <em>L<sub>T</sub></em> = 15 + 25 + 60 = <strong>100 mH = 0.100 H</strong><br>(b) <em>W<sub>L</sub></em> = 0.5 &times; 0.100 H &times; (2.0 A)<sup>2</sup> = 0.5 &times; 0.100 &times; 4.0 = <strong>0.20 J</strong>",
            answer: "L<sub>T</sub> = 100 mH (0.100 H) | W<sub>L</sub> = 0.20 J",
            interpretation: "Connecting inductors in series increases total inductance directly, useful in power-supply filter chokes where higher inductance is needed to smooth current ripple."
          })}

          ${formatWorkedExample({
            id: "we-2-l-parallel",
            title: "Inductor Case 2 — Parallel Inductor Circuit",
            level: "Basic",
            diagram: svgParallel({
              title: "PARALLEL INDUCTOR CIRCUIT (NON-COUPLED)",
              source: { type: 'term', label: 'L_T = ?', sub: 'Terminals A–B' },
              currentLabel: 'I_T',
              branches: [
                { type: 'L', label: 'L1', val: '12 mH', current: 'I1' },
                { type: 'L', label: 'L2', val: '24 mH', current: 'I2' },
                { type: 'L', label: 'L3', val: '8 mH', current: 'I3' }
              ],
              caption: "Schematic: Three non-coupled inductors L<sub>1</sub> = 12 mH, L<sub>2</sub> = 24 mH, and L<sub>3</sub> = 8 mH connected in parallel across terminals A–B."
            }),
            problem: "Three non-coupled inductors L<sub>1</sub> = 12 mH, L<sub>2</sub> = 24 mH, and L<sub>3</sub> = 8 mH are connected in parallel. Calculate the equivalent inductance L<sub>T</sub>.",
            given: "<em>L<sub>1</sub></em> = 12 mH, <em>L<sub>2</sub></em> = 24 mH, <em>L<sub>3</sub></em> = 8 mH",
            required: "Total equivalent inductance <em>L<sub>T</sub></em> (mH)",
            formula: "<em>1/L<sub>T</sub> = 1/L<sub>1</sub> + 1/L<sub>2</sub> + 1/L<sub>3</sub></em>",
            steps: "1. Reciprocal sum: <em>1/L<sub>T</sub></em> = 1/12 + 1/24 + 1/8 = (2 + 1 + 3) / 24 = 6 / 24 = 1/4 mH<sup>&minus;1</sup><br>2. Invert to get <em>L<sub>T</sub></em>: <em>L<sub>T</sub></em> = 24 / 6 = <strong>4.0 mH</strong>",
            answer: "L<sub>T</sub> = 4.0 mH (0.004 H)",
            interpretation: "Just like parallel resistors, parallel inductors always produce an equivalent inductance smaller than the smallest individual coil (4.0 mH &lt; 8 mH) while sharing current across branches."
          })}

          ${formatWorkedExample({
            id: "we-2-l-serpar",
            title: "Inductor Case 3 — Series–Parallel Inductor Circuit",
            level: "Intermediate",
            diagram: svgSeriesParallel({
              title: "SERIES–PARALLEL INDUCTOR CIRCUIT (I_T = 3.0 A)",
              source: { type: 'term', label: 'L_T = ?', sub: 'I_T = 3.0 A' },
              currentLabel: 'I_T = 3.0 A',
              seriesComps: [{ type: 'L', label: 'L1', val: '30 mH' }],
              parallelBranches: [
                { type: 'L', label: 'L2', val: '40 mH', current: 'I2' },
                { type: 'L', label: 'L3', val: '120 mH', current: 'I3' }
              ],
              caption: "Schematic: Inductor L<sub>1</sub> = 30 mH in series with parallel pair L<sub>2</sub> = 40 mH and L<sub>3</sub> = 120 mH."
            }),
            problem: "An inductor L<sub>1</sub> = 30 mH is connected in series with the parallel combination of L<sub>2</sub> = 40 mH and L<sub>3</sub> = 120 mH. If the total circuit current is I<sub>T</sub> = 3.0 A, calculate (a) total inductance L<sub>T</sub> and (b) total magnetic energy stored W<sub>L</sub>.",
            given: "<em>L<sub>1</sub></em> = 30 mH, <em>L<sub>2</sub></em> = 40 mH, <em>L<sub>3</sub></em> = 120 mH, <em>I<sub>T</sub></em> = 3.0 A",
            required: "(a) <em>L<sub>T</sub></em> (mH), (b) <em>W<sub>L</sub></em> (J)",
            formula: "<em>L<sub>P</sub> = (L<sub>2</sub>L<sub>3</sub>)/(L<sub>2</sub>+L<sub>3</sub>)</em> | <em>L<sub>T</sub> = L<sub>1</sub> + L<sub>P</sub></em> | <em>W<sub>L</sub> = &frac12; L<sub>T</sub> I<sub>T</sub><sup>2</sup></em>",
            steps: "(a) 1. Parallel pair: <em>L<sub>P</sub></em> = (40 &times; 120) / (40 + 120) = 4800 / 160 = <strong>30.0 mH</strong><br>&nbsp;&nbsp;&nbsp;&nbsp;2. Add series L<sub>1</sub>: <em>L<sub>T</sub></em> = 30.0 + 30.0 = <strong>60.0 mH = 0.060 H</strong><br>(b) <em>W<sub>L</sub></em> = 0.5 &times; 0.060 H &times; (3.0 A)<sup>2</sup> = 0.5 &times; 0.060 &times; 9.0 = <strong>0.27 J</strong>",
            answer: "L<sub>T</sub> = 60.0 mH (0.060 H) | W<sub>L</sub> = 0.27 J",
            interpretation: "Remember to convert mH to Henrys (&times;10<sup>&minus;3</sup>) before substituting into W<sub>L</sub> = &frac12; L I<sup>2</sup> so the answer is in Joules."
          })}

          ${formatWorkedExample({
            id: "we-2-l-parser",
            title: "Inductor Case 4 — Parallel–Series Inductor Circuit",
            level: "Intermediate",
            diagram: svgParallelSeries({
              title: "PARALLEL–SERIES INDUCTOR CIRCUIT (NON-COUPLED)",
              source: { type: 'term', label: 'L_T = ?', sub: 'Terminals A–B' },
              currentLabel: 'I_T',
              branchA: {
                name: 'Branch A (L_A = 30 mH)',
                current: 'I_A',
                c1: { type: 'L', label: 'L1', val: '10 mH' },
                c2: { type: 'L', label: 'L2', val: '20 mH' }
              },
              branchB: {
                name: 'Branch B (L_B = 60 mH)',
                current: 'I_B',
                c1: { type: 'L', label: 'L3', val: '25 mH' },
                c2: { type: 'L', label: 'L4', val: '35 mH' }
              },
              caption: "Schematic: Parallel–Series inductor network — Branch A (10 mH + 20 mH) in parallel with Branch B (25 mH + 35 mH)."
            }),
            problem: "Two parallel inductor branches are connected across a circuit: Branch A has L<sub>1</sub> = 10 mH in series with L<sub>2</sub> = 20 mH, and Branch B has L<sub>3</sub> = 25 mH in series with L<sub>4</sub> = 35 mH. Calculate (a) branch inductances L<sub>A</sub> and L<sub>B</sub>, and (b) total equivalent inductance L<sub>T</sub>.",
            given: "Branch A: <em>L<sub>1</sub></em> = 10 mH, <em>L<sub>2</sub></em> = 20 mH | Branch B: <em>L<sub>3</sub></em> = 25 mH, <em>L<sub>4</sub></em> = 35 mH",
            required: "(a) <em>L<sub>A</sub>, L<sub>B</sub></em>, (b) <em>L<sub>T</sub></em> (mH)",
            formula: "<em>L<sub>A</sub> = L<sub>1</sub>+L<sub>2</sub></em>, <em>L<sub>B</sub> = L<sub>3</sub>+L<sub>4</sub></em> | <em>L<sub>T</sub> = (L<sub>A</sub>L<sub>B</sub>)/(L<sub>A</sub>+L<sub>B</sub>)</em>",
            steps: "(a) Branch A: <em>L<sub>A</sub></em> = 10 + 20 = <strong>30 mH</strong>; Branch B: <em>L<sub>B</sub></em> = 25 + 35 = <strong>60 mH</strong><br>(b) Parallel combination: <em>L<sub>T</sub></em> = (30 &times; 60) / (30 + 60) = 1800 / 90 = <strong>20.0 mH</strong>",
            answer: "L<sub>A</sub> = 30 mH, L<sub>B</sub> = 60 mH | L<sub>T</sub> = 20.0 mH (0.020 H)",
            interpretation: "In a parallel–series inductor network, reduce each series branch by addition first, then combine the reduced branches using the parallel formula."
          })}

          <!-- 2.4.7B CAPACITOR (C) CIRCUITS -->
          <h3 id="sec-2-4-capacitor" style="color:#0B2A4A; margin:1.4rem 0 0.55rem;">2.4.7B Capacitor (C) Circuits: Series, Parallel, Series–Parallel &amp; Parallel–Series <span class="auth-badge badge-official">Official Syllabus</span></h3>
          <p>A <strong>capacitor (<em>C</em>)</strong> stores energy in an electric field (<em>W<sub>C</sub> = &frac12; C V<sup>2</sup></em>) with electric charge <em>Q = C V</em>. Because <em>C = &varepsilon;<sub>0</sub>&varepsilon;<sub>r</sub>A / d</em>, connecting capacitors in <strong>parallel</strong> increases total effective plate area <em>A</em> (so capacitances <strong>add</strong>), whereas connecting them in <strong>series</strong> increases effective dielectric thickness <em>d</em> (so capacitances combine <strong>reciprocally</strong>) — the <strong>exact opposite</strong> of resistors and inductors!</p>

          <!-- 4-Panel Capacitor Circuit Topologies SVG -->
          <div class="diagram-frame">
            <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="Capacitor Series, Parallel, Series-Parallel, and Parallel-Series Circuits">
              <!-- Panel 1: SERIES C -->
              <rect x="6" y="8" width="174" height="229" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="93" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0B2A4A">1. SERIES (C)</text>
              <line x1="16" y1="96" x2="40" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="40" y1="82" x2="40" y2="110" stroke="#1F5FA8" stroke-width="2.6"/><line x1="48" y1="82" x2="48" y2="110" stroke="#1F5FA8" stroke-width="2.6"/>
              <text x="44" y="75" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">C1</text>
              <line x1="48" y1="96" x2="86" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="86" y1="82" x2="86" y2="110" stroke="#1F5FA8" stroke-width="2.6"/><line x1="94" y1="82" x2="94" y2="110" stroke="#1F5FA8" stroke-width="2.6"/>
              <text x="90" y="75" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">C2</text>
              <line x1="94" y1="96" x2="132" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="132" y1="82" x2="132" y2="110" stroke="#1F5FA8" stroke-width="2.6"/><line x1="140" y1="82" x2="140" y2="110" stroke="#1F5FA8" stroke-width="2.6"/>
              <text x="136" y="75" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">C3</text>
              <line x1="140" y1="96" x2="168" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <circle cx="16" cy="96" r="3" fill="#0B2A4A"/><circle cx="168" cy="96" r="3" fill="#0B2A4A"/>
              <text x="93" y="165" text-anchor="middle" font-size="10" font-weight="700" fill="#C92A2A">Reciprocal Rule! Same Q</text>
              <text x="93" y="185" text-anchor="middle" font-size="10" fill="#0B2A4A">1/C_T = 1/C1 + 1/C2 + 1/C3</text>
              <text x="93" y="204" text-anchor="middle" font-size="9.5" fill="#4A5B70">V_T = V1 + V2 + V3</text>
              <text x="93" y="222" text-anchor="middle" font-size="9" fill="#5B6675">C_T &lt; smallest capacitor</text>

              <!-- Panel 2: PARALLEL C -->
              <rect x="190" y="8" width="174" height="229" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="277" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0B2A4A">2. PARALLEL (C)</text>
              <line x1="202" y1="96" x2="224" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="224" y1="56" x2="224" y2="136" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="328" y1="56" x2="328" y2="136" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="328" y1="96" x2="352" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <!-- Branch 1 -->
              <line x1="224" y1="56" x2="272" y2="56" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="272" y1="45" x2="272" y2="67" stroke="#16A34A" stroke-width="2.6"/><line x1="280" y1="45" x2="280" y2="67" stroke="#16A34A" stroke-width="2.6"/>
              <line x1="280" y1="56" x2="328" y2="56" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="256" y="49" font-size="9.5" font-weight="700" fill="#0B2A4A">C1</text>
              <!-- Branch 2 -->
              <line x1="224" y1="96" x2="272" y2="96" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="272" y1="85" x2="272" y2="107" stroke="#16A34A" stroke-width="2.6"/><line x1="280" y1="85" x2="280" y2="107" stroke="#16A34A" stroke-width="2.6"/>
              <line x1="280" y1="96" x2="328" y2="96" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="256" y="89" font-size="9.5" font-weight="700" fill="#0B2A4A">C2</text>
              <!-- Branch 3 -->
              <line x1="224" y1="136" x2="272" y2="136" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="272" y1="125" x2="272" y2="147" stroke="#16A34A" stroke-width="2.6"/><line x1="280" y1="125" x2="280" y2="147" stroke="#16A34A" stroke-width="2.6"/>
              <line x1="280" y1="136" x2="328" y2="136" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="256" y="129" font-size="9.5" font-weight="700" fill="#0B2A4A">C3</text>
              <circle cx="224" cy="96" r="3" fill="#0B2A4A"/><circle cx="328" cy="96" r="3" fill="#0B2A4A"/>
              <text x="277" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Direct Sum! Same V</text>
              <text x="277" y="187" text-anchor="middle" font-size="10" fill="#0B2A4A">C_T = C1 + C2 + C3</text>
              <text x="277" y="205" text-anchor="middle" font-size="9.5" fill="#4A5B70">Q_T = Q1 + Q2 + Q3</text>
              <text x="277" y="222" text-anchor="middle" font-size="9" fill="#5B6675">C_T &gt; largest capacitor</text>

              <!-- Panel 3: SERIES-PARALLEL C -->
              <rect x="374" y="8" width="174" height="229" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="461" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0B2A4A">3. SERIES–PARALLEL (C)</text>
              <line x1="382" y1="96" x2="404" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="404" y1="82" x2="404" y2="110" stroke="#1F5FA8" stroke-width="2.6"/><line x1="412" y1="82" x2="412" y2="110" stroke="#1F5FA8" stroke-width="2.6"/>
              <text x="408" y="75" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">C1</text>
              <line x1="412" y1="96" x2="444" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="444" y1="66" x2="444" y2="126" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="524" y1="66" x2="524" y2="126" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="524" y1="96" x2="540" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <!-- C2 top -->
              <line x1="444" y1="66" x2="480" y2="66" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="480" y1="55" x2="480" y2="77" stroke="#16A34A" stroke-width="2.6"/><line x1="488" y1="55" x2="488" y2="77" stroke="#16A34A" stroke-width="2.6"/>
              <line x1="488" y1="66" x2="524" y2="66" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="484" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">C2</text>
              <!-- C3 bottom -->
              <line x1="444" y1="126" x2="480" y2="126" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="480" y1="115" x2="480" y2="137" stroke="#16A34A" stroke-width="2.6"/><line x1="488" y1="115" x2="488" y2="137" stroke="#16A34A" stroke-width="2.6"/>
              <line x1="488" y1="126" x2="524" y2="126" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="484" y="109" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B2A4A">C3</text>
              <circle cx="444" cy="96" r="3" fill="#0B2A4A"/><circle cx="524" cy="96" r="3" fill="#0B2A4A"/>
              <text x="461" y="165" text-anchor="middle" font-size="10" font-weight="700" fill="#1F5FA8">C1 series (C2 || C3)</text>
              <text x="461" y="185" text-anchor="middle" font-size="10" fill="#0B2A4A">1) C_P = C2 + C3</text>
              <text x="461" y="204" text-anchor="middle" font-size="9.5" fill="#4A5B70">2) C_T = (C1&times;C_P)/(C1+C_P)</text>
              <text x="461" y="222" text-anchor="middle" font-size="9" fill="#5B6675">Add parallel, then series C1</text>

              <!-- Panel 4: PARALLEL-SERIES C -->
              <rect x="558" y="8" width="176" height="229" rx="8" fill="#F8FBFE" stroke="#C9D3E0"/>
              <text x="646" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0B2A4A">4. PARALLEL–SERIES (C)</text>
              <line x1="566" y1="96" x2="580" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="580" y1="66" x2="580" y2="126" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="712" y1="66" x2="712" y2="126" stroke="#0B2A4A" stroke-width="2"/>
              <line x1="712" y1="96" x2="726" y2="96" stroke="#0B2A4A" stroke-width="2"/>
              <!-- Branch A: C1 series C2 -->
              <line x1="580" y1="66" x2="612" y2="66" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="612" y1="55" x2="612" y2="77" stroke="#1F5FA8" stroke-width="2.4"/><line x1="619" y1="55" x2="619" y2="77" stroke="#1F5FA8" stroke-width="2.4"/>
              <line x1="619" y1="66" x2="670" y2="66" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="670" y1="55" x2="670" y2="77" stroke="#1F5FA8" stroke-width="2.4"/><line x1="677" y1="55" x2="677" y2="77" stroke="#1F5FA8" stroke-width="2.4"/>
              <line x1="677" y1="66" x2="712" y2="66" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="615" y="49" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">C1</text>
              <text x="674" y="49" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">C2</text>
              <!-- Branch B: C3 series C4 -->
              <line x1="580" y1="126" x2="612" y2="126" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="612" y1="115" x2="612" y2="137" stroke="#16A34A" stroke-width="2.4"/><line x1="619" y1="115" x2="619" y2="137" stroke="#16A34A" stroke-width="2.4"/>
              <line x1="619" y1="126" x2="670" y2="126" stroke="#0B2A4A" stroke-width="1.8"/>
              <line x1="670" y1="115" x2="670" y2="137" stroke="#16A34A" stroke-width="2.4"/><line x1="677" y1="115" x2="677" y2="137" stroke="#16A34A" stroke-width="2.4"/>
              <line x1="677" y1="126" x2="712" y2="126" stroke="#0B2A4A" stroke-width="1.8"/>
              <text x="615" y="109" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">C3</text>
              <text x="674" y="109" text-anchor="middle" font-size="9" font-weight="700" fill="#0B2A4A">C4</text>
              <circle cx="580" cy="96" r="3" fill="#0B2A4A"/><circle cx="712" cy="96" r="3" fill="#0B2A4A"/>
              <text x="646" y="165" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">(C1 ser C2) || (C3 ser C4)</text>
              <text x="646" y="185" text-anchor="middle" font-size="10" fill="#0B2A4A">1) C_A, C_B reciprocally</text>
              <text x="646" y="204" text-anchor="middle" font-size="9.5" fill="#4A5B70">2) C_T = C_A + C_B</text>
              <text x="646" y="222" text-anchor="middle" font-size="9" fill="#5B6675">Solve series, then add</text>
            </svg>
            <div class="diagram-caption">Figure 2.4: Four fundamental Capacitor (C) circuit topologies — Series, Parallel, Series–Parallel, and Parallel–Series (dual of R &amp; L rules).</div>
          </div>

          <div class="eet-table-wrap">
            <table class="eet-table">
              <thead>
                <tr><th>Capacitor Circuit Type</th><th>Key Concept (Opposite of R &amp; L!)</th><th>Equivalent Capacitance (<em>C<sub>T</sub></em>)</th><th>Charge, Voltage &amp; Energy Equations</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Series (C)</strong></td>
                  <td>Single path; <strong>same charge <em>Q</em></strong> on every capacitor; smaller capacitor gets larger voltage share.</td>
                  <td><em>1/C<sub>T</sub> = 1/C<sub>1</sub> + 1/C<sub>2</sub> + &hellip; + 1/C<sub>n</sub></em><br>2 caps: <em>C<sub>T</sub> = (C<sub>1</sub>C<sub>2</sub>)/(C<sub>1</sub>+C<sub>2</sub>)</em></td>
                  <td><em>Q<sub>T</sub> = Q<sub>1</sub> = Q<sub>2</sub> = Q<sub>3</sub> = C<sub>T</sub>V<sub>S</sub></em><br><em>V<sub>k</sub> = Q<sub>T</sub> / C<sub>k</sub></em> | <em>V<sub>S</sub> = V<sub>1</sub> + V<sub>2</sub> + V<sub>3</sub></em></td>
                </tr>
                <tr>
                  <td><strong>2. Parallel (C)</strong></td>
                  <td>Shared nodes; <strong>same voltage <em>V</em></strong> across every capacitor; plate areas and charges add directly.</td>
                  <td><em>C<sub>T</sub> = C<sub>1</sub> + C<sub>2</sub> + &hellip; + C<sub>n</sub></em></td>
                  <td><em>V<sub>T</sub> = V<sub>1</sub> = V<sub>2</sub> = V<sub>3</sub> = V<sub>S</sub></em><br><em>Q<sub>k</sub> = C<sub>k</sub>V<sub>S</sub></em> | <em>Q<sub>T</sub> = Q<sub>1</sub> + Q<sub>2</sub> + Q<sub>3</sub></em></td>
                </tr>
                <tr>
                  <td><strong>3. Series–Parallel (C)</strong></td>
                  <td>Series capacitor <em>C<sub>1</sub></em> connected in series with parallel group (<em>C<sub>2</sub> &parallel; C<sub>3</sub></em>).</td>
                  <td>1. <em>C<sub>P</sub> = C<sub>2</sub> + C<sub>3</sub></em><br>2. <em>C<sub>T</sub> = (C<sub>1</sub>C<sub>P</sub>)/(C<sub>1</sub>+C<sub>P</sub>)</em></td>
                  <td><em>Q<sub>T</sub> = C<sub>T</sub>V<sub>S</sub></em>; <em>V<sub>1</sub> = Q<sub>T</sub>/C<sub>1</sub></em>, <em>V<sub>P</sub> = Q<sub>T</sub>/C<sub>P</sub></em><br>Check: <em>V<sub>1</sub> + V<sub>P</sub> = V<sub>S</sub></em></td>
                </tr>
                <tr>
                  <td><strong>4. Parallel–Series (C)</strong></td>
                  <td>Parallel branches where each branch contains capacitors connected in series.</td>
                  <td>1. <em>C<sub>A</sub> = (C<sub>1</sub>C<sub>2</sub>)/(C<sub>1</sub>+C<sub>2</sub>)</em>;<br>&nbsp;&nbsp;&nbsp;<em>C<sub>B</sub> = (C<sub>3</sub>C<sub>4</sub>)/(C<sub>3</sub>+C<sub>4</sub>)</em><br>2. <em>C<sub>T</sub> = C<sub>A</sub> + C<sub>B</sub></em></td>
                  <td><em>V<sub>A</sub> = V<sub>B</sub> = V<sub>S</sub></em>; <em>Q<sub>T</sub> = C<sub>T</sub>V<sub>S</sub></em><br><em>W<sub>C</sub> = &frac12; C<sub>T</sub> V<sub>S</sub><sup>2</sup></em></td>
                </tr>
              </tbody>
            </table>
          </div>

          ${formatWorkedExample({
            id: "we-2-c-series",
            title: "Capacitor Case 1 — Series Capacitor Circuit",
            level: "Basic",
            diagram: svgSeries({
              title: "SERIES CAPACITOR CIRCUIT (24 V DC)",
              source: { type: 'dc', label: 'V_S = 24 V', sub: 'DC Supply' },
              currentLabel: 'Q_T = 48 &mu;C',
              comps: [
                { type: 'C', label: 'C1', val: '6 &mu;F', note: 'V1 = 8 V' },
                { type: 'C', label: 'C2', val: '12 &mu;F', note: 'V2 = 4 V' },
                { type: 'C', label: 'C3', val: '4 &mu;F', note: 'V3 = 12 V' }
              ],
              caption: "Schematic: Three capacitors C<sub>1</sub> = 6 &mu;F, C<sub>2</sub> = 12 &mu;F, C<sub>3</sub> = 4 &mu;F in series across 24 V DC (same charge Q<sub>T</sub> on all three)."
            }),
            problem: "Three capacitors C<sub>1</sub> = 6 &mu;F, C<sub>2</sub> = 12 &mu;F, and C<sub>3</sub> = 4 &mu;F are connected in series across a 24 V DC supply. Calculate (a) total capacitance C<sub>T</sub>, (b) total charge Q<sub>T</sub>, and (c) voltage across each capacitor (V<sub>1</sub>, V<sub>2</sub>, V<sub>3</sub>).",
            given: "<em>V<sub>S</sub></em> = 24 V, <em>C<sub>1</sub></em> = 6 &mu;F, <em>C<sub>2</sub></em> = 12 &mu;F, <em>C<sub>3</sub></em> = 4 &mu;F",
            required: "(a) <em>C<sub>T</sub></em> (&mu;F), (b) <em>Q<sub>T</sub></em> (&mu;C), (c) <em>V<sub>1</sub>, V<sub>2</sub>, V<sub>3</sub></em> (V)",
            formula: "<em>1/C<sub>T</sub> = 1/C<sub>1</sub> + 1/C<sub>2</sub> + 1/C<sub>3</sub></em> | <em>Q<sub>T</sub> = C<sub>T</sub>V<sub>S</sub></em> | <em>V<sub>k</sub> = Q<sub>T</sub>/C<sub>k</sub></em>",
            steps: "(a) <em>1/C<sub>T</sub></em> = 1/6 + 1/12 + 1/4 = (2 + 1 + 3)/12 = 6/12 = 0.50 &mu;F<sup>&minus;1</sup> &rArr; <em>C<sub>T</sub></em> = <strong>2.0 &mu;F</strong><br>(b) <em>Q<sub>T</sub></em> = <em>C<sub>T</sub> &times; V<sub>S</sub></em> = 2.0 &mu;F &times; 24 V = <strong>48.0 &mu;C</strong> (identical charge on C<sub>1</sub>, C<sub>2</sub>, and C<sub>3</sub>)<br>(c) <em>V<sub>1</sub></em> = 48 / 6 = <strong>8.0 V</strong>; <em>V<sub>2</sub></em> = 48 / 12 = <strong>4.0 V</strong>; <em>V<sub>3</sub></em> = 48 / 4 = <strong>12.0 V</strong><br>&nbsp;&nbsp;&nbsp;&nbsp;<em>KVL Check:</em> 8.0 + 4.0 + 12.0 = 24.0 V = <em>V<sub>S</sub></em> ✓",
            answer: "C<sub>T</sub> = 2.0 &mu;F | Q<sub>T</sub> = 48.0 &mu;C | V<sub>1</sub> = 8.0 V, V<sub>2</sub> = 4.0 V, V<sub>3</sub> = 12.0 V",
            interpretation: "In a series capacitor circuit, the smallest capacitor (4 &mu;F) develops the largest voltage drop (12 V) — verify its voltage rating carefully so it does not break down!"
          })}

          ${formatWorkedExample({
            id: "we-2-c-parallel",
            title: "Capacitor Case 2 — Parallel Capacitor Circuit",
            level: "Basic",
            diagram: svgParallel({
              title: "PARALLEL CAPACITOR CIRCUIT (20 V DC)",
              source: { type: 'dc', label: 'V_S = 20 V', sub: 'DC Supply' },
              currentLabel: 'Q_T = 1.00 mC',
              branches: [
                { type: 'C', label: 'C1', val: '10 &mu;F', current: 'Q1' },
                { type: 'C', label: 'C2', val: '22 &mu;F', current: 'Q2' },
                { type: 'C', label: 'C3', val: '18 &mu;F', current: 'Q3' }
              ],
              caption: "Schematic: Three parallel capacitor branches (10 &mu;F, 22 &mu;F, 18 &mu;F) across 20 V DC (same voltage across every branch)."
            }),
            problem: "Three capacitors C<sub>1</sub> = 10 &mu;F, C<sub>2</sub> = 22 &mu;F, and C<sub>3</sub> = 18 &mu;F are connected in parallel across a 20 V DC supply. Calculate (a) total capacitance C<sub>T</sub>, (b) total charge stored Q<sub>T</sub>, and (c) total stored electric energy W<sub>C</sub>.",
            given: "<em>V<sub>S</sub></em> = 20 V, <em>C<sub>1</sub></em> = 10 &mu;F, <em>C<sub>2</sub></em> = 22 &mu;F, <em>C<sub>3</sub></em> = 18 &mu;F",
            required: "(a) <em>C<sub>T</sub></em> (&mu;F), (b) <em>Q<sub>T</sub></em> (&mu;C or mC), (c) <em>W<sub>C</sub></em> (J or mJ)",
            formula: "<em>C<sub>T</sub> = C<sub>1</sub> + C<sub>2</sub> + C<sub>3</sub></em> | <em>Q<sub>T</sub> = C<sub>T</sub>V<sub>S</sub></em> | <em>W<sub>C</sub> = &frac12; C<sub>T</sub> V<sub>S</sub><sup>2</sup></em>",
            steps: "(a) <em>C<sub>T</sub></em> = 10 + 22 + 18 = <strong>50.0 &mu;F</strong> (50 &times; 10<sup>&minus;6</sup> F)<br>(b) <em>Q<sub>T</sub></em> = 50.0 &mu;F &times; 20 V = <strong>1000 &mu;C = 1.00 mC</strong><br>(c) <em>W<sub>C</sub></em> = 0.5 &times; (50 &times; 10<sup>&minus;6</sup>) &times; 20<sup>2</sup> = 0.5 &times; 50 &times; 10<sup>&minus;6</sup> &times; 400 = <strong>0.010 J = 10.0 mJ</strong>",
            answer: "C<sub>T</sub> = 50.0 &mu;F | Q<sub>T</sub> = 1.00 mC | W<sub>C</sub> = 10.0 mJ (0.010 J)",
            interpretation: "Power-supply filter banks connect capacitors in parallel to multiply total capacitance and energy storage while keeping the same voltage rating across every capacitor."
          })}

          ${formatWorkedExample({
            id: "we-2-c-serpar",
            title: "Capacitor Case 3 — Series–Parallel Capacitor Circuit",
            level: "Intermediate",
            diagram: svgSeriesParallel({
              title: "SERIES–PARALLEL CAPACITOR CIRCUIT (30 V DC)",
              source: { type: 'dc', label: 'V_S = 30 V', sub: 'DC Supply' },
              currentLabel: 'Q_T = 120 &mu;C',
              seriesComps: [{ type: 'C', label: 'C1', val: '12 &mu;F', note: 'V1 = 10 V' }],
              parallelBranches: [
                { type: 'C', label: 'C2', val: '4 &mu;F', current: 'Q2' },
                { type: 'C', label: 'C3', val: '2 &mu;F', current: 'Q3' }
              ],
              caption: "Schematic: Capacitor C<sub>1</sub> = 12 &mu;F in series with parallel pair C<sub>2</sub> = 4 &mu;F and C<sub>3</sub> = 2 &mu;F across 30 V DC."
            }),
            problem: "A capacitor C<sub>1</sub> = 12 &mu;F is connected in series with the parallel pair C<sub>2</sub> = 4 &mu;F and C<sub>3</sub> = 2 &mu;F across a 30 V DC supply. Calculate (a) total capacitance C<sub>T</sub>, (b) total charge Q<sub>T</sub>, and (c) voltages V<sub>1</sub> (across C<sub>1</sub>) and V<sub>P</sub> (across C<sub>2</sub> &parallel; C<sub>3</sub>).",
            given: "<em>V<sub>S</sub></em> = 30 V, <em>C<sub>1</sub></em> = 12 &mu;F (series); <em>C<sub>2</sub></em> = 4 &mu;F, <em>C<sub>3</sub></em> = 2 &mu;F (parallel)",
            required: "(a) <em>C<sub>T</sub></em> (&mu;F), (b) <em>Q<sub>T</sub></em> (&mu;C), (c) <em>V<sub>1</sub></em> and <em>V<sub>P</sub></em> (V)",
            formula: "<em>C<sub>P</sub> = C<sub>2</sub> + C<sub>3</sub></em> | <em>C<sub>T</sub> = (C<sub>1</sub>C<sub>P</sub>)/(C<sub>1</sub>+C<sub>P</sub>)</em> | <em>Q<sub>T</sub> = C<sub>T</sub>V<sub>S</sub></em>",
            steps: "(a) 1. Parallel pair (ADD directly): <em>C<sub>P</sub></em> = 4 + 2 = <strong>6.0 &mu;F</strong><br>&nbsp;&nbsp;&nbsp;&nbsp;2. Series with C<sub>1</sub> (reciprocal): <em>C<sub>T</sub></em> = (12 &times; 6) / (12 + 6) = 72 / 18 = <strong>4.0 &mu;F</strong><br>(b) <em>Q<sub>T</sub></em> = 4.0 &mu;F &times; 30 V = <strong>120.0 &mu;C</strong><br>(c) <em>V<sub>1</sub></em> = 120 / 12 = <strong>10.0 V</strong>; <em>V<sub>P</sub></em> = 120 / 6 = <strong>20.0 V</strong> (Check: 10 + 20 = 30 V ✓)",
            answer: "C<sub>T</sub> = 4.0 &mu;F | Q<sub>T</sub> = 120.0 &mu;C | V<sub>1</sub> = 10.0 V, V<sub>P</sub> = 20.0 V",
            interpretation: "Solve the parallel capacitor pair by addition first, then combine with the series capacitor using product-over-sum — the exact opposite sequence of a series–parallel resistor network."
          })}

          ${formatWorkedExample({
            id: "we-2-2",
            title: "Capacitor Case 4 — Parallel–Series Capacitor Circuit",
            level: "Intermediate",
            diagram: svgParallelSeries({
              title: "PARALLEL–SERIES CAPACITOR CIRCUIT (20 V DC)",
              source: { type: 'dc', label: 'V_S = 20 V', sub: 'DC Supply' },
              currentLabel: 'Q_T = 240 &mu;C',
              branchA: {
                name: 'Branch A (C_A = 4 &mu;F)',
                current: 'Q_A',
                c1: { type: 'C', label: 'C1', val: '12 &mu;F' },
                c2: { type: 'C', label: 'C2', val: '6 &mu;F' }
              },
              branchB: {
                name: 'Branch B (C_B = 8 &mu;F)',
                current: 'Q_B',
                c1: { type: 'C', label: 'C3', val: '16 &mu;F' },
                c2: { type: 'C', label: 'C4', val: '16 &mu;F' }
              },
              caption: "Schematic: Parallel–Series capacitor network — Branch A (12 &mu;F series 6 &mu;F) in parallel with Branch B (16 &mu;F series 16 &mu;F) across 20 V DC."
            }),
            problem: "Two parallel capacitor branches are connected across a 20 V DC supply. Branch A contains C<sub>1</sub> = 12 &mu;F in series with C<sub>2</sub> = 6 &mu;F. Branch B contains C<sub>3</sub> = 16 &mu;F in series with C<sub>4</sub> = 16 &mu;F. Calculate (a) branch capacitances C<sub>A</sub> and C<sub>B</sub>, (b) total equivalent capacitance C<sub>T</sub>, (c) total charge Q<sub>T</sub>, and (d) total stored energy W<sub>C</sub>.",
            given: "<em>V<sub>S</sub></em> = 20 V | Branch A: <em>C<sub>1</sub></em> = 12 &mu;F, <em>C<sub>2</sub></em> = 6 &mu;F | Branch B: <em>C<sub>3</sub></em> = 16 &mu;F, <em>C<sub>4</sub></em> = 16 &mu;F",
            required: "(a) <em>C<sub>A</sub>, C<sub>B</sub></em>, (b) <em>C<sub>T</sub></em> (&mu;F), (c) <em>Q<sub>T</sub></em> (&mu;C), (d) <em>W<sub>C</sub></em> (mJ)",
            formula: "<em>C<sub>A</sub> = (C<sub>1</sub>C<sub>2</sub>)/(C<sub>1</sub>+C<sub>2</sub>)</em>, <em>C<sub>B</sub> = (C<sub>3</sub>C<sub>4</sub>)/(C<sub>3</sub>+C<sub>4</sub>)</em> | <em>C<sub>T</sub> = C<sub>A</sub> + C<sub>B</sub></em> | <em>W<sub>C</sub> = &frac12;C<sub>T</sub>V<sub>S</sub><sup>2</sup></em>",
            steps: "(a) Branch A (series): <em>C<sub>A</sub></em> = (12 &times; 6) / (12 + 6) = 72 / 18 = <strong>4.0 &mu;F</strong><br>&nbsp;&nbsp;&nbsp;&nbsp;Branch B (series): <em>C<sub>B</sub></em> = (16 &times; 16) / (16 + 16) = 256 / 32 = <strong>8.0 &mu;F</strong><br>(b) Total capacitance (parallel branches ADD): <em>C<sub>T</sub></em> = 4.0 + 8.0 = <strong>12.0 &mu;F</strong><br>(c) <em>Q<sub>T</sub></em> = 12.0 &mu;F &times; 20 V = <strong>240.0 &mu;C</strong><br>(d) <em>W<sub>C</sub></em> = 0.5 &times; (12 &times; 10<sup>&minus;6</sup>) &times; 20<sup>2</sup> = 0.5 &times; 12 &times; 10<sup>&minus;6</sup> &times; 400 = <strong>0.0024 J = 2.40 mJ</strong>",
            answer: "C<sub>A</sub> = 4.0 &mu;F, C<sub>B</sub> = 8.0 &mu;F | C<sub>T</sub> = 12.0 &mu;F | Q<sub>T</sub> = 240.0 &mu;C | W<sub>C</sub> = 2.40 mJ",
            interpretation: "Always remember that capacitor combination rules are the exact dual (opposite) of resistor and inductor rules: solve series branches reciprocally first, then add the parallel branches."
          })}

          <!-- 2.4.8 SINGLE-PHASE TRANSFORMER -->
          <h3 id="sec-2-4-transformer" style="color:#0B2A4A; margin:1.4rem 0 0.55rem;">2.4.8 Single-Phase Transformer Operation &amp; Calculation <span class="auth-badge badge-official">Official Syllabus</span></h3>
          <div class="diagram-frame">
            <video controls playsinline preload="metadata" style="width:100%; max-width:760px; border-radius:8px; background:#0F172A; display:block; margin:0 auto; box-shadow:0 4px 14px rgba(11,42,74,0.18);">
              <source src="assets/video/001-how-single-phase-transformer-works.mp4" type="video/mp4">
              Your browser does not support HTML5 video playback. <a href="assets/video/001-how-single-phase-transformer-works.mp4" download>Download video (MP4)</a>.
            </video>
            <div class="diagram-caption">Figure 2.2: Video explanation — How a single-phase transformer works, linking primary (N<sub>1</sub>) and secondary (N<sub>2</sub>) windings via alternating magnetic flux &Phi;<sub>m</sub>.</div>
          </div>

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

      ${topic2Html}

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
        <h3>Topic 2.0 Sources &amp; References (APA 7th Edition)</h3>
        <ol>
          <li>Aizura Abu Bakar, &amp; Nor Hamidah Yatim. (2025). <em>Electrical &amp; Electronic Technology (DJJ20263 Course Notes, Chapter 2: Electromagnetisms and Electrostatic)</em>. Department of Mechanical Engineering (JKM), Politeknik Merlimau Melaka.</li>
          <li>Department of Mechanical Engineering, Politeknik Merlimau Melaka. (2025). <em>DJJ20263 Electrical and Electronic Technology — Official Signed Course Outline (04.08.2025)</em>.</li>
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

      // Fixed-Value Interactive Circuit Reference Studio (24 Topologies)
      const REF_STUDIO = ${JSON.stringify(REF_CASES)};
      const elRefFam = document.getElementById('ref-family');
      const elRefTopo = document.getElementById('ref-topo');
      const elRefStage = document.getElementById('ref-studio-stage');
      function renderRefStudio() {
        if (!elRefFam || !elRefTopo || !elRefStage) return;
        const item = REF_STUDIO[elRefFam.value + '-' + elRefTopo.value];
        if (!item) return;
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
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, '..', 'topic2.html'), html, 'utf8');
console.log('Generated topic2.html successfully.');
