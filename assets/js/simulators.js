/**
 * Interactive Electrical & Electronic Calculators & Simulators
 * DJJ20263 – Electrical and Electronic Technology | Politeknik Merlimau Melaka
 */

document.addEventListener('DOMContentLoaded', () => {
  // === TOPIC 1: OHM'S LAW, POWER, ENERGY & RESISTOR COMBINATION ===
  const t1Btn = document.getElementById('sim-t1-calc');
  if (t1Btn) {
    const runT1 = () => {
      const V = parseFloat(document.getElementById('t1-v').value) || 0;
      const R1 = parseFloat(document.getElementById('t1-r1').value) || 0;
      const R2 = parseFloat(document.getElementById('t1-r2').value) || 0;
      const mode = document.getElementById('t1-mode').value;
      const hrs = parseFloat(document.getElementById('t1-hrs').value) || 1;
      const out = document.getElementById('sim-t1-out');

      let RT = 0;
      if (mode === 'series') {
        RT = R1 + R2;
      } else {
        RT = (R1 > 0 && R2 > 0) ? (R1 * R2) / (R1 + R2) : 0;
      }
      if (RT <= 0) {
        out.innerHTML = '<span style="color:#991B1B;">Please enter positive resistance values (&gt; 0 &Omega;).</span>';
        return;
      }
      const I = V / RT;
      const P = V * I;
      const E_kWh = (P * hrs) / 1000;
      const E_J = P * hrs * 3600;

      out.innerHTML = `
        <div class="sim-kpi-grid">
          <div class="sim-kpi"><div class="sim-kpi-val">${RT.toFixed(2)} &Omega;</div><div class="sim-kpi-lbl">Total Resistance (R<sub>T</sub>)</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${I.toFixed(3)} A</div><div class="sim-kpi-lbl">Supply Current (I = V/R<sub>T</sub>)</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${P.toFixed(2)} W</div><div class="sim-kpi-lbl">Electrical Power (P = VI)</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${E_kWh.toFixed(4)} kWh</div><div class="sim-kpi-lbl">Energy (${E_J.toFixed(0)} J)</div></div>
        </div>
      `;
    };
    t1Btn.addEventListener('click', runT1);
    runT1();
  }

  // === TOPIC 2: TRANSFORMER & STORED ENERGY SIMULATOR ===
  const t2Btn = document.getElementById('sim-t2-calc');
  if (t2Btn) {
    const runT2 = () => {
      const V1 = parseFloat(document.getElementById('t2-v1').value) || 0;
      const N1 = parseFloat(document.getElementById('t2-n1').value) || 1;
      const N2 = parseFloat(document.getElementById('t2-n2').value) || 1;
      const I2 = parseFloat(document.getElementById('t2-i2').value) || 0;
      const out = document.getElementById('sim-t2-out');

      if (N1 <= 0 || N2 <= 0) {
        out.innerHTML = '<span style="color:#991B1B;">Turns N<sub>1</sub> and N<sub>2</sub> must be greater than 0.</span>';
        return;
      }
      const ratio = N1 / N2;
      const V2 = V1 * (N2 / N1);
      const I1 = I2 * (N2 / N1);
      const type = N2 > N1 ? 'Step-Up Transformer' : (N2 < N1 ? 'Step-Down Transformer' : 'Isolation (1:1) Transformer');
      const S_VA = V1 * I1;

      out.innerHTML = `
        <div style="margin-bottom:0.5rem; font-weight:700; color:#0B2A4A;">Classification: ${type} (Turns ratio N<sub>1</sub>:N<sub>2</sub> = ${ratio.toFixed(2)}:1)</div>
        <div class="sim-kpi-grid">
          <div class="sim-kpi"><div class="sim-kpi-val">${V2.toFixed(2)} V</div><div class="sim-kpi-lbl">Secondary Voltage (V<sub>2</sub>)</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${I1.toFixed(3)} A</div><div class="sim-kpi-lbl">Primary Current (I<sub>1</sub>)</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${S_VA.toFixed(1)} VA</div><div class="sim-kpi-lbl">Apparent Power (Ideal)</div></div>
        </div>
      `;
    };
    t2Btn.addEventListener('click', runT2);
    runT2();
  }

  // === TOPIC 3: INDUCTION MOTOR SPEED, SLIP & ROTOR FREQUENCY ===
  const t3Btn = document.getElementById('sim-t3-calc');
  if (t3Btn) {
    const runT3 = () => {
      const f = parseFloat(document.getElementById('t3-f').value) || 50;
      const P = parseFloat(document.getElementById('t3-p').value) || 4;
      const Nr = parseFloat(document.getElementById('t3-nr').value) || 1440;
      const out = document.getElementById('sim-t3-out');

      if (P <= 0 || P % 2 !== 0) {
        out.innerHTML = '<span style="color:#991B1B;">Number of poles (P) must be a positive even integer (2, 4, 6, 8...).</span>';
        return;
      }
      const Ns = (120 * f) / P;
      if (Nr > Ns) {
        out.innerHTML = `<span style="color:#991B1B;">Rotor speed (${Nr} rpm) cannot exceed synchronous speed (${Ns.toFixed(0)} rpm) in motoring mode.</span>`;
        return;
      }
      const s = (Ns - Nr) / Ns;
      const sPct = s * 100;
      const fr = s * f;

      out.innerHTML = `
        <div class="sim-kpi-grid">
          <div class="sim-kpi"><div class="sim-kpi-val">${Ns.toFixed(1)} rpm</div><div class="sim-kpi-lbl">Synchronous Speed (N<sub>s</sub> = 120f/P)</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${sPct.toFixed(2)} %</div><div class="sim-kpi-lbl">Slip (s = ${s.toFixed(4)})</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${Nr.toFixed(1)} rpm</div><div class="sim-kpi-lbl">Rotor Speed (N<sub>r</sub>)</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${fr.toFixed(2)} Hz</div><div class="sim-kpi-lbl">Rotor Frequency (f<sub>r</sub> = s &times; f)</div></div>
        </div>
      `;
    };
    t3Btn.addEventListener('click', runT3);
    runT3();
  }

  // === TOPIC 4: INTERACTIVE LOGIC GATE SIMULATOR ===
  const gateSelect = document.getElementById('t4-gate-select');
  const btnA = document.getElementById('t4-in-a');
  const btnB = document.getElementById('t4-in-b');
  if (gateSelect && btnA && btnB) {
    let valA = 0, valB = 0;

    function evalGate(gate, a, b) {
      switch (gate) {
        case 'AND': return a & b;
        case 'OR': return a | b;
        case 'NOT': return a ? 0 : 1;
        case 'NAND': return (a & b) ? 0 : 1;
        case 'NOR': return (a | b) ? 0 : 1;
        case 'XOR': return a ^ b;
        case 'XNOR': return (a ^ b) ? 0 : 1;
        default: return 0;
      }
    }

    function updateGateUI() {
      const gate = gateSelect.value;
      btnA.textContent = `Input A = ${valA}`;
      btnA.classList.toggle('high', valA === 1);
      btnB.textContent = `Input B = ${valB}`;
      btnB.classList.toggle('high', valB === 1);
      btnB.style.display = gate === 'NOT' ? 'none' : 'inline-block';

      const y = evalGate(gate, valA, valB);
      const led = document.getElementById('t4-led-out');
      const exprMap = {
        AND: 'Y = A &middot; B',
        OR: 'Y = A + B',
        NOT: 'Y = A&#773; (Inverter)',
        NAND: 'Y = (A &middot; B)&#773;',
        NOR: 'Y = (A + B)&#773;',
        XOR: 'Y = A &oplus; B',
        XNOR: 'Y = (A &oplus; B)&#773;'
      };
      led.classList.toggle('on', y === 1);
      led.innerHTML = `${y === 1 ? '🟢' : '⚪'} Output Y = ${y} (${y === 1 ? 'HIGH / ON' : 'LOW / OFF'})`;
      document.getElementById('t4-gate-expr').innerHTML = `<strong>Boolean Expression:</strong> ${exprMap[gate]}`;

      // Render Truth Table
      const tb = document.getElementById('t4-tt-body');
      let rows = '';
      if (gate === 'NOT') {
        [0, 1].forEach(a => {
          const out = evalGate(gate, a, 0);
          const active = (a === valA) ? 'style="background:#FFF4D6; font-weight:700;"' : '';
          rows += `<tr ${active}><td>${a}</td><td>&ndash;</td><td>${out}</td></tr>`;
        });
      } else {
        [[0,0],[0,1],[1,0],[1,1]].forEach(([a,b]) => {
          const out = evalGate(gate, a, b);
          const active = (a === valA && b === valB) ? 'style="background:#FFF4D6; font-weight:700;"' : '';
          rows += `<tr ${active}><td>${a}</td><td>${b}</td><td>${out}</td></tr>`;
        });
      }
      tb.innerHTML = rows;
    }

    btnA.addEventListener('click', () => { valA = valA ? 0 : 1; updateGateUI(); });
    btnB.addEventListener('click', () => { valB = valB ? 0 : 1; updateGateUI(); });
    gateSelect.addEventListener('change', updateGateUI);
    updateGateUI();
  }
});
