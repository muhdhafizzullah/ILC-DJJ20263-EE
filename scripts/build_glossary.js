const fs = require('fs');
const path = require('path');
const { getHead, getHeader, getFooter, getCommonScripts } = require('./build_helpers');

const terms = [
  { term: "Active-High / Active-Low", cat: "Topic 4", def: "Digital input logic conventions: Active-High triggers when signal is HIGH (1, using pull-down resistor); Active-Low triggers when signal is LOW (0, using pull-up resistor)." },
  { term: "Alternating Current (AC)", cat: "Topic 1", def: "Electric current that periodically reverses direction and amplitude (e.g., Malaysia 50 Hz mains, V(t) = V_m sin(ωt ± θ))." },
  { term: "Boolean Algebra", cat: "Topic 4", def: "Mathematical system of binary logic (0 and 1) governed by AND, OR, NOT, and De Morgan's Laws used to simplify digital control circuits." },
  { term: "Capacitor (C)", cat: "Topic 1 & 2", def: "Two conductive plates separated by a dielectric insulator that stores energy in an electric field (W_C = ½CV², unit: Farad, F)." },
  { term: "Circuit Breaker (MCB)", cat: "Topic 1", def: "Resettable automatic overcurrent protective switch that trips during overload or short-circuit faults." },
  { term: "Closed-Loop Control", cat: "Topic 4", def: "Automation system that uses a feedback sensor to continuously measure output and correct error against the desired setpoint." },
  { term: "Commutator", cat: "Topic 3", def: "Segmented copper split-ring in brushed DC machines that reverses armature current every half-revolution to maintain unidirectional torque." },
  { term: "De Morgan's Theorems", cat: "Topic 4", def: "Boolean identities stating (A·B)̄ = Ā + B̄ and (A+B)̄ = Ā · B̄ — essential for converting NAND/NOR gate logic." },
  { term: "Diode", cat: "Topic 1", def: "Two-terminal semiconductor device permitting current flow in forward bias (Anode → Cathode) and blocking reverse flow." },
  { term: "Direct Current (DC)", cat: "Topic 1", def: "Unidirectional electric current with constant polarity (e.g., batteries, solar PV, regulated bench power supplies)." },
  { term: "Electromotive Force (EMF, E)", cat: "Topic 1 & 2", def: "Total electrical energy supplied per unit charge by a source (battery, generator, or induced coil), measured in Volts (V)." },
  { term: "Faraday's Law of Induction", cat: "Topic 2", def: "The magnitude of induced EMF in a coil is proportional to the rate of change of magnetic flux linkage (e = -N dΦ/dt)." },
  { term: "Ferromagnetic Material", cat: "Topic 2", def: "Magnetic material with very high relative permeability (iron, silicon steel) used to concentrate flux in cores." },
  { term: "Fleming's Left-Hand Rule", cat: "Topic 3", def: "Motor rule: First finger = Magnetic Field (N→S), Second finger = Current (+→−), Thumb = Force/Motion direction." },
  { term: "Fleming's Right-Hand Rule", cat: "Topic 3", def: "Generator rule: Thumb = Conductor Motion, First finger = Magnetic Field (N→S), Second finger = Induced Current." },
  { term: "H-Bridge", cat: "Topic 4", def: "Four-switch (Q1–Q4) electronic driver circuit allowing forward and reverse rotation of a DC motor by switching diagonal pairs." },
  { term: "Inductor (L)", cat: "Topic 1 & 2", def: "Coil of wire that stores energy in a magnetic field (W_L = ½LI², unit: Henry, H) and opposes sudden current changes." },
  { term: "Induction Motor", cat: "Topic 3", def: "Asynchronous AC motor where the stator's rotating magnetic field induces current and torque in the rotor (runs slightly below N_s)." },
  { term: "Lenz's Law", cat: "Topic 2", def: "The direction of an induced current always opposes the change in magnetic flux that produced it." },
  { term: "Magnetomotive Force (MMF)", cat: "Topic 2", def: "Magnetic driving force produced by a current-carrying coil (F_m = N × I, unit: Ampere-turn, A-t)." },
  { term: "Microcontroller (MCU)", cat: "Topic 4", def: "Single integrated circuit combining CPU, Flash/ROM, RAM, and I/O peripherals (ADC, PWM, GPIO) for embedded control." },
  { term: "Ohm's Law", cat: "Topic 1", def: "Fundamental relationship V = I × R stating that current through an ohmic conductor is proportional to voltage at constant temperature." },
  { term: "Oscilloscope (DSO)", cat: "Topic 5", def: "Laboratory instrument displaying voltage waveforms versus time to measure peak voltage, period, and frequency." },
  { term: "PLC (Programmable Logic Controller)", cat: "Topic 4", def: "Rugged industrial digital controller with 24 V isolated I/O, commonly programmed in Ladder Diagram (LD)." },
  { term: "Relay", cat: "Topic 1", def: "Electromagnetic switch using a low-voltage coil to isolate and switch a separate high-power load circuit." },
  { term: "Reluctance (S)", cat: "Topic 2", def: "Opposition of a magnetic circuit to magnetic flux (S = l / (μA) = F_m / Φ, unit: A/Wb)." },
  { term: "Rotor Frequency (f_r)", cat: "Topic 3", def: "Frequency of induced currents in an induction motor rotor: f_r = s × f (Hz)." },
  { term: "Servo Motor", cat: "Topic 3", def: "Motor equipped with closed-loop position/velocity feedback for accurate industrial positioning." },
  { term: "Slip (s)", cat: "Topic 3", def: "Fractional speed difference between synchronous speed and rotor speed in an induction motor: s = (N_s − N_r) / N_s." },
  { term: "Slip Ring", cat: "Topic 3", def: "Continuous conductive ring transferring electrical current to/from a rotating winding without reversing polarity." },
  { term: "Synchronous Speed (N_s)", cat: "Topic 3", def: "Rotational speed of the stator's rotating magnetic field in an AC motor: N_s = 120f / P (rpm)." },
  { term: "Transformer", cat: "Topic 1 & 2", def: "Static electromagnetic machine that steps AC voltage up or down via mutual induction (V_1/V_2 = N_1/N_2 = I_2/I_1)." }
];

let termsHtml = '';
terms.forEach(t => {
  termsHtml += `
    <div class="topic-section open glossary-item" data-term="${(t.term + ' ' + t.cat + ' ' + t.def).toLowerCase()}" style="margin-bottom:0.9rem;">
      <div class="section-header" style="cursor:default; background:#F4F7FB;">
        <div class="section-title-wrap">
          <strong style="color:#0B2A4A; font-size:1.05rem;">${t.term}</strong>
        </div>
        <span style="font-size:0.74rem; background:#1F5FA8; color:#FFF; padding:2px 9px; border-radius:10px; font-weight:700;">${t.cat}</span>
      </div>
      <div class="section-body" style="display:block; padding:0.9rem 1.2rem;">
        <p style="margin:0; line-height:1.55;">${t.def}</p>
      </div>
    </div>`;
});

const html = `${getHead('Course Glossary')}
<body>
  ${getHeader('glossary')}

  <main style="max-width: 1000px; width: 100%; margin: 1.75rem auto; padding: 0 1.25rem; flex: 1;">
    <div class="topic-header">
      <span class="topic-badge">A–Z Reference • Topics 1.0–5.0</span>
      <h1 class="topic-title">DJJ20263 Course Glossary</h1>
      <p class="topic-meta">Filter ${terms.length} key electrical, magnetic, machine, automation, and laboratory terms in real time.</p>
    </div>

    <div style="margin-bottom:1.25rem;">
      <input type="text" id="glossary-filter" placeholder="Type to filter glossary terms (e.g., slip, transformer, De Morgan, H-bridge)..." style="width:100%; padding:0.75rem 1rem; border:2px solid #C9D3E0; border-radius:8px; font-size:1rem;">
    </div>

    <div id="glossary-list">${termsHtml}</div>
  </main>

  ${getFooter()}
  ${getCommonScripts()}
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      EETTracker.init();
      const input = document.getElementById('glossary-filter');
      const items = document.querySelectorAll('.glossary-item');
      if (input) {
        input.addEventListener('input', (e) => {
          const q = e.target.value.trim().toLowerCase();
          items.forEach(el => {
            el.style.display = el.getAttribute('data-term').includes(q) ? 'block' : 'none';
          });
        });
      }
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, '..', 'glossary.html'), html, 'utf8');
console.log('Generated glossary.html successfully.');
