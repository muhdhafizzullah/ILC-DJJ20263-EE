/**
 * Interactive Visual Engineering Labs (HTML5 Canvas)
 * DJJ20263 – Electrical and Electronic Technology | Politeknik Merlimau Melaka
 * 1. DC & AC Waveform Oscilloscope (Sine, Square, Sawtooth, DC + custom X & Y axes)
 * 2. DC Circuit Behaviour for R, L, and C (Voltage, Current, Power vs time)
 * 3. Step-Up / Step-Down Transformer Input vs Output Waveforms
 */

document.addEventListener('DOMContentLoaded', () => {
  // Helper: Draw clean Engineering Grid & Axes on Canvas
  function drawGrid(ctx, W, H, pad, xMin, xMax, yMin, yMax, xLabel, yLabel) {
    const plotW = W - pad.l - pad.r;
    const plotH = H - pad.t - pad.b;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, W, H);

    // Plot area background
    ctx.fillStyle = '#0B1324';
    ctx.fillRect(pad.l, pad.t, plotW, plotH);

    // Grid lines (8 vertical, 6 horizontal)
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 1;
    const xTicks = 8, yTicks = 6;

    ctx.font = '11px "Segoe UI", sans-serif';
    ctx.fillStyle = '#94A3B8';

    for (let i = 0; i <= xTicks; i++) {
      const x = pad.l + (plotW * i) / xTicks;
      ctx.beginPath();
      ctx.moveTo(x, pad.t);
      ctx.lineTo(x, pad.t + plotH);
      ctx.stroke();

      const val = xMin + ((xMax - xMin) * i) / xTicks;
      ctx.textAlign = 'center';
      ctx.fillText(val.toFixed(xMax - xMin < 5 ? 1 : 0), x, pad.t + plotH + 16);
    }

    for (let j = 0; j <= yTicks; j++) {
      const y = pad.t + (plotH * j) / yTicks;
      ctx.beginPath();
      ctx.moveTo(pad.l, y);
      ctx.lineTo(pad.l + plotW, y);
      ctx.stroke();

      const val = yMax - ((yMax - yMin) * j) / yTicks;
      ctx.textAlign = 'right';
      ctx.fillText(val.toFixed(Math.abs(yMax) < 5 ? 1 : 0), pad.l - 8, y + 4);
    }

    // Zero horizontal line if in range
    if (yMin <= 0 && yMax >= 0) {
      const y0 = pad.t + (plotH * yMax) / (yMax - yMin);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(pad.l, y0);
      ctx.lineTo(pad.l + plotW, y0);
      ctx.stroke();
    }

    // Border & Axis Titles
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(pad.l, pad.t, plotW, plotH);

    ctx.fillStyle = '#E0A526';
    ctx.font = 'bold 12px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(xLabel, pad.l + plotW / 2, H - 6);

    ctx.save();
    ctx.translate(15, pad.t + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(yLabel, 0, 0);
    ctx.restore();

    return {
      plotW, plotH,
      mapX: (val) => pad.l + ((val - xMin) / (xMax - xMin)) * plotW,
      mapY: (val) => pad.t + ((yMax - val) / (yMax - yMin)) * plotH
    };
  }

  // =========================================================================
  // LAB 1: INTERACTIVE DC & AC WAVEFORM OSCILLOSCOPE (TOPIC 1.3)
  // =========================================================================
  const wfCanvas = document.getElementById('lab-wf-canvas');
  if (wfCanvas) {
    const ctx = wfCanvas.getContext('2d');
    const elType = document.getElementById('wf-type');
    const elVm = document.getElementById('wf-vm');
    const elFreq = document.getElementById('wf-freq');
    const elPhase = document.getElementById('wf-phase');
    const elOffset = document.getElementById('wf-offset');
    const elXMax = document.getElementById('wf-xmax');
    const elYMax = document.getElementById('wf-ymax');
    const elInfo = document.getElementById('lab-wf-info');

    function evalWave(type, Vm, f, phaseRad, offset, tSec) {
      if (type === 'dc') return Vm + offset;
      const w = 2 * Math.PI * f;
      const arg = w * tSec + phaseRad;
      if (type === 'sine') return offset + Vm * Math.sin(arg);
      if (type === 'square') return offset + (Math.sin(arg) >= 0 ? Vm : -Vm);
      if (type === 'sawtooth') {
        const cyc = ((arg / (2 * Math.PI)) % 1 + 1) % 1;
        return offset + Vm * (2 * cyc - 1);
      }
      return 0;
    }

    function renderWaveLab() {
      const type = elType.value;
      const Vm = parseFloat(elVm.value) || 0;
      const f = Math.max(1, parseFloat(elFreq.value) || 50);
      const phaseDeg = parseFloat(elPhase.value) || 0;
      const offset = parseFloat(elOffset.value) || 0;
      const xMaxMs = Math.max(2, parseFloat(elXMax.value) || 40);
      const yMaxV = Math.max(1, parseFloat(elYMax.value) || 400);

      const pad = { l: 58, r: 20, t: 22, b: 36 };
      const g = drawGrid(ctx, wfCanvas.width, wfCanvas.height, pad, 0, xMaxMs, -yMaxV, yMaxV, 'Time t (ms)', 'Voltage v(t) [V]');

      const phaseRad = (phaseDeg * Math.PI) / 180;
      const samples = 500;

      ctx.save();
      ctx.beginPath();
      ctx.rect(pad.l, pad.t, g.plotW, g.plotH);
      ctx.clip();

      ctx.strokeStyle = type === 'dc' ? '#E0A526' : '#38BDF8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const tMs = (xMaxMs * i) / samples;
        const v = evalWave(type, Vm, f, phaseRad, offset, tMs / 1000);
        const px = g.mapX(tMs);
        const py = g.mapY(v);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      // KPIs
      const Tms = 1000 / f;
      const omega = 2 * Math.PI * f;
      let vrms = 0;
      if (type === 'dc') vrms = Math.abs(Vm + offset);
      else if (type === 'sine') vrms = Math.sqrt(offset * offset + (Vm * Vm) / 2);
      else if (type === 'square') vrms = Math.sqrt(offset * offset + Vm * Vm);
      else if (type === 'sawtooth') vrms = Math.sqrt(offset * offset + (Vm * Vm) / 3);

      const vpp = type === 'dc' ? 0 : 2 * Math.abs(Vm);
      const eqMap = {
        dc: `V(t) = ${(Vm + offset).toFixed(1)} V (Constant DC)`,
        sine: `V(t) = ${offset ? offset + ' + ' : ''}${Vm} sin(${omega.toFixed(1)}t ${phaseDeg >= 0 ? '+' : '−'} ${Math.abs(phaseDeg)}°) V`,
        square: `Square Wave: ±${Vm} V, f = ${f} Hz (T = ${Tms.toFixed(2)} ms)`,
        sawtooth: `Sawtooth Wave: ±${Vm} V ramp, f = ${f} Hz (T = ${Tms.toFixed(2)} ms)`
      };

      elInfo.innerHTML = `
        <div style="font-weight:700; color:#0B2A4A; margin-bottom:0.5rem;">Equation: ${eqMap[type]}</div>
        <div class="sim-kpi-grid">
          <div class="sim-kpi"><div class="sim-kpi-val">${Vm.toFixed(1)} V</div><div class="sim-kpi-lbl">Peak Amplitude (V<sub>m</sub>)</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${vpp.toFixed(1)} V</div><div class="sim-kpi-lbl">Peak-to-Peak (V<sub>pp</sub>)</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${vrms.toFixed(2)} V</div><div class="sim-kpi-lbl">RMS Value (V<sub>rms</sub>)</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${type === 'dc' ? '∞' : Tms.toFixed(2) + ' ms'}</div><div class="sim-kpi-lbl">Period T = 1/f</div></div>
        </div>
      `;
    }

    [elType, elVm, elFreq, elPhase, elOffset, elXMax, elYMax].forEach(el => {
      if (el) el.addEventListener('input', renderWaveLab);
      if (el) el.addEventListener('change', renderWaveLab);
    });
    renderWaveLab();
  }

  // =========================================================================
  // LAB 2: DC CIRCUIT BEHAVIOUR FOR R, L, AND C (V, I, P vs TIME)
  // =========================================================================
  const rlcCanvas = document.getElementById('lab-rlc-canvas');
  if (rlcCanvas) {
    const ctx = rlcCanvas.getContext('2d');
    const elComp = document.getElementById('rlc-comp');
    const elVdc = document.getElementById('rlc-vdc');
    const elR = document.getElementById('rlc-r');
    const elVal = document.getElementById('rlc-val');
    const elValLbl = document.getElementById('rlc-val-label');
    const elOut = document.getElementById('lab-rlc-info');

    function renderRlcLab() {
      const comp = elComp.value; // 'R', 'L', 'C'
      const V = Math.max(1, parseFloat(elVdc.value) || 12);
      const R = Math.max(1, parseFloat(elR.value) || 100);
      const val = Math.max(1, parseFloat(elVal.value) || 100);

      if (comp === 'R') {
        elValLbl.textContent = 'Pure Resistive (No L/C)';
        elVal.disabled = true;
      } else if (comp === 'L') {
        elValLbl.textContent = 'Inductance L (mH)';
        elVal.disabled = false;
      } else {
        elValLbl.textContent = 'Capacitance C (μF)';
        elVal.disabled = false;
      }

      const Imax = V / R;
      const Pmax = V * Imax;
      let tauMs = 10;
      let storedJ = 0;

      if (comp === 'L') {
        const L = val / 1000; // H
        tauMs = (L / R) * 1000;
        storedJ = 0.5 * L * Imax * Imax;
      } else if (comp === 'C') {
        const C = val * 1e-6; // F
        tauMs = R * C * 1000;
        storedJ = 0.5 * C * V * V;
      }

      const tMaxMs = Math.max(1, 5 * tauMs);
      const pad = { l: 54, r: 22, t: 24, b: 36 };
      const g = drawGrid(ctx, rlcCanvas.width, rlcCanvas.height, pad, 0, tMaxMs, 0, 100, 'Time t (ms) [0 to 5τ]', 'Normalized Level (% of Max)');

      const samples = 240;
      const curves = [
        { name: 'Voltage v(t)', color: '#38BDF8', fn: (t) => comp === 'R' ? 100 : (comp === 'L' ? 100 * Math.exp(-t / tauMs) : 100 * (1 - Math.exp(-t / tauMs))) },
        { name: 'Current i(t)', color: '#EF4444', fn: (t) => comp === 'R' ? 100 : (comp === 'L' ? 100 * (1 - Math.exp(-t / tauMs)) : 100 * Math.exp(-t / tauMs)) },
        { name: 'Power p(t)', color: '#E0A526', fn: (t) => {
            if (comp === 'R') return 100;
            const e = Math.exp(-t / tauMs);
            // Peak transient power in L or C is 0.25*V*Imax at t = tau*ln(2) -> scale to % of V*Imax
            return 100 * e * (1 - e);
          }
        }
      ];

      curves.forEach(c => {
        ctx.strokeStyle = c.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= samples; i++) {
          const t = (tMaxMs * i) / samples;
          const y = c.fn(t);
          const px = g.mapX(t);
          const py = g.mapY(y);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      });

      // Legend
      ctx.font = 'bold 12px "Segoe UI", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#38BDF8'; ctx.fillText('━ Voltage v(t)', pad.l + 12, pad.t + 16);
      ctx.fillStyle = '#EF4444'; ctx.fillText('━ Current i(t)', pad.l + 125, pad.t + 16);
      ctx.fillStyle = '#E0A526'; ctx.fillText('━ Power p(t)', pad.l + 238, pad.t + 16);

      let explain = '';
      if (comp === 'R') {
        explain = `<strong>Resistor (R) in DC:</strong> Current jumps <em>instantly</em> to I = V/R = ${(Imax * 1000).toFixed(1)} mA and stays constant. Voltage across R stays ${V} V, and power P = ${Pmax.toFixed(2)} W is continuously dissipated as heat.`;
      } else if (comp === 'L') {
        explain = `<strong>Inductor (L) in DC (τ = L/R = ${tauMs.toFixed(2)} ms):</strong> Opposes sudden current change! At t = 0, i(0) = 0 A and v<sub>L</sub> = ${V} V. Current rises smoothly toward ${(Imax * 1000).toFixed(1)} mA while v<sub>L</sub> drops to 0 V (acts like a <em>short circuit</em> at DC steady state, storing W<sub>L</sub> = ${(storedJ * 1000).toFixed(3)} mJ in its magnetic field).`;
      } else {
        explain = `<strong>Capacitor (C) in DC (τ = RC = ${tauMs.toFixed(2)} ms):</strong> Opposes sudden voltage change! At t = 0, v<sub>C</sub> = 0 V and initial surge current is ${(Imax * 1000).toFixed(1)} mA. Voltage charges smoothly to ${V} V while current drops to 0 A (acts like an <em>open circuit</em> at DC steady state, storing W<sub>C</sub> = ${(storedJ * 1000).toFixed(3)} mJ in its electric field).`;
      }

      elOut.innerHTML = `
        <div style="margin-bottom:0.6rem; line-height:1.5;">${explain}</div>
        <div class="sim-kpi-grid">
          <div class="sim-kpi"><div class="sim-kpi-val">${(Imax * 1000).toFixed(1)} mA</div><div class="sim-kpi-lbl">Max Current (V/R)</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${comp === 'R' ? 'Instant' : tauMs.toFixed(2) + ' ms'}</div><div class="sim-kpi-lbl">Time Constant (τ)</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${Pmax.toFixed(2)} W</div><div class="sim-kpi-lbl">Max Supply Power (VI)</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${comp === 'R' ? '0 mJ (Heat)' : (storedJ * 1000).toFixed(3) + ' mJ'}</div><div class="sim-kpi-lbl">Stored Energy (W)</div></div>
        </div>
      `;
    }

    [elComp, elVdc, elR, elVal].forEach(el => {
      if (el) el.addEventListener('input', renderRlcLab);
      if (el) el.addEventListener('change', renderRlcLab);
    });
    renderRlcLab();
  }

  // =========================================================================
  // LAB 3: TRANSFORMER STEP-UP / STEP-DOWN DUAL WAVEFORM LAB (TOPIC 2.4.8)
  // =========================================================================
  const tfCanvas = document.getElementById('lab-tf-canvas');
  if (tfCanvas) {
    const ctx = tfCanvas.getContext('2d');
    const elV1 = document.getElementById('tf-v1');
    const elFreq = document.getElementById('tf-freq');
    const elN1 = document.getElementById('tf-n1');
    const elN2 = document.getElementById('tf-n2');
    const elRL = document.getElementById('tf-rl');
    const elYMax = document.getElementById('tf-ymax');
    const elInfo = document.getElementById('lab-tf-info');

    function renderTransformerLab() {
      const V1rms = Math.max(1, parseFloat(elV1.value) || 230);
      const f = Math.max(10, parseFloat(elFreq.value) || 50);
      const N1 = Math.max(1, parseFloat(elN1.value) || 800);
      const N2 = Math.max(1, parseFloat(elN2.value) || 200);
      const RL = Math.max(1, parseFloat(elRL.value) || 50);

      const V2rms = V1rms * (N2 / N1);
      const V1peak = V1rms * Math.SQRT2;
      const V2peak = V2rms * Math.SQRT2;
      const I2 = V2rms / RL;
      const I1 = I2 * (N2 / N1);
      const Power = V2rms * I2;

      const autoY = Math.ceil(Math.max(V1peak, V2peak) * 1.15 / 50) * 50;
      const yScale = parseFloat(elYMax.value) > 0 ? parseFloat(elYMax.value) : Math.max(100, autoY);
      const xMaxMs = (2 / f) * 1000; // Always show 2 full cycles

      const pad = { l: 58, r: 20, t: 24, b: 36 };
      const g = drawGrid(ctx, tfCanvas.width, tfCanvas.height, pad, 0, xMaxMs, -yScale, yScale, 'Time t (ms) [2 Cycles]', 'Voltage v(t) [V]');

      const w = 2 * Math.PI * f;
      const samples = 400;

      ctx.save();
      ctx.beginPath();
      ctx.rect(pad.l, pad.t, g.plotW, g.plotH);
      ctx.clip();

      // Primary Input Waveform (Red)
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const tMs = (xMaxMs * i) / samples;
        const v1 = V1peak * Math.sin(w * (tMs / 1000));
        if (i === 0) ctx.moveTo(g.mapX(tMs), g.mapY(v1));
        else ctx.lineTo(g.mapX(tMs), g.mapY(v1));
      }
      ctx.stroke();

      // Secondary Output Waveform (Blue/Cyan)
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const tMs = (xMaxMs * i) / samples;
        const v2 = V2peak * Math.sin(w * (tMs / 1000));
        if (i === 0) ctx.moveTo(g.mapX(tMs), g.mapY(v2));
        else ctx.lineTo(g.mapX(tMs), g.mapY(v2));
      }
      ctx.stroke();
      ctx.restore();

      // Legend
      ctx.font = 'bold 12px "Segoe UI", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#EF4444'; ctx.fillText(`━ Input Primary v₁(t) [Peak: ${V1peak.toFixed(0)} V]`, pad.l + 12, pad.t + 16);
      ctx.fillStyle = '#38BDF8'; ctx.fillText(`━ Output Secondary v₂(t) [Peak: ${V2peak.toFixed(0)} V]`, pad.l + 265, pad.t + 16);

      const mode = N2 > N1 ? 'STEP-UP TRANSFORMER (V₂ > V₁, I₂ < I₁)' : (N2 < N1 ? 'STEP-DOWN TRANSFORMER (V₂ < V₁, I₂ > I₁)' : '1:1 ISOLATION TRANSFORMER (V₂ = V₁)');
      const badgeColor = N2 > N1 ? '#B91C1C' : (N2 < N1 ? '#1F5FA8' : '#15803D');

      elInfo.innerHTML = `
        <div style="font-weight:800; color:${badgeColor}; margin-bottom:0.5rem;">${mode} • Turns Ratio N₁:N₂ = ${(N1 / N2).toFixed(2)}:1 • Frequency Constant at ${f} Hz</div>
        <div class="sim-kpi-grid">
          <div class="sim-kpi"><div class="sim-kpi-val">${V2rms.toFixed(1)} V</div><div class="sim-kpi-lbl">Output V₂ (RMS)</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${I2.toFixed(2)} A</div><div class="sim-kpi-lbl">Load Current I₂</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${I1.toFixed(2)} A</div><div class="sim-kpi-lbl">Primary Current I₁</div></div>
          <div class="sim-kpi"><div class="sim-kpi-val">${Power.toFixed(1)} W</div><div class="sim-kpi-lbl">Ideal Power (P₁ = P₂)</div></div>
        </div>
      `;
    }

    [elV1, elFreq, elN1, elN2, elRL, elYMax].forEach(el => {
      if (el) el.addEventListener('input', renderTransformerLab);
      if (el) el.addEventListener('change', renderTransformerLab);
    });
    renderTransformerLab();
  }
});
