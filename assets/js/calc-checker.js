/**
 * Interactive Paper-Work Calculation Trainer & Auto-Answer Checker
 * DJJ20263 – Electrical and Electronic Technology | Politeknik Merlimau Melaka
 * Students solve randomised problems on paper, upload a photo of their handwritten
 * working, enter their final answers, and receive instant automated grading +
 * side-by-side comparison against the official step-by-step solution.
 */

const EETCalcChecker = (function() {
  function randPick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  // Randomised Problem Generators per Topic (1..5)
  const generators = {
    1: function() {
      const V = randPick([12, 18, 24, 30, 36]);
      const R1 = randPick([4, 6, 8, 10]);
      const pairs = [[6, 12], [10, 10], [12, 24], [15, 30], [20, 20]];
      const [R2, R3] = randPick(pairs);
      const Rp = (R2 * R3) / (R2 + R3);
      const Rt = R1 + Rp;
      const It = V / Rt;
      const P = V * It;
      return {
        prompt: `A <strong>${V} V</strong> DC supply is connected to <strong>R<sub>1</sub> = ${R1} &Omega;</strong> in series with a parallel pair <strong>R<sub>2</sub> = ${R2} &Omega;</strong> and <strong>R<sub>3</sub> = ${R3} &Omega;</strong>. Solve on paper to find: (a) Total resistance R<sub>T</sub>, (b) Total current I<sub>T</sub>, and (c) Total power P.`,
        fields: [
          { key: 'rt', label: '(a) Total Resistance R_T (Ω)', expected: Rt, unit: 'Ω' },
          { key: 'it', label: '(b) Total Current I_T (A)', expected: It, unit: 'A' },
          { key: 'p', label: '(c) Total Power P (W)', expected: P, unit: 'W' }
        ],
        working: `
          1. Parallel pair: R<sub>P</sub> = (${R2} &times; ${R3}) / (${R2} + ${R3}) = <strong>${Rp.toFixed(2)} &Omega;</strong><br>
          2. Total resistance: R<sub>T</sub> = R<sub>1</sub> + R<sub>P</sub> = ${R1} + ${Rp.toFixed(2)} = <strong>${Rt.toFixed(2)} &Omega;</strong><br>
          3. Total current: I<sub>T</sub> = V / R<sub>T</sub> = ${V} / ${Rt.toFixed(2)} = <strong>${It.toFixed(2)} A</strong><br>
          4. Total power: P = V &times; I<sub>T</sub> = ${V} &times; ${It.toFixed(2)} = <strong>${P.toFixed(2)} W</strong>`
      };
    },
    2: function() {
      const V1 = randPick([230, 240, 400]);
      const N1 = randPick([600, 800, 1000]);
      const N2 = randPick([100, 200, 400, 1200]);
      const I2 = randPick([2, 4, 5, 8]);
      const V2 = V1 * (N2 / N1);
      const I1 = I2 * (N2 / N1);
      const L = randPick([20, 40, 50, 80]); // mH
      const WL = 0.5 * (L / 1000) * I2 * I2;
      return {
        prompt: `An ideal 50 Hz transformer has <strong>V<sub>1</sub> = ${V1} V</strong>, <strong>N<sub>1</sub> = ${N1} turns</strong>, <strong>N<sub>2</sub> = ${N2} turns</strong>, and supplies a secondary load current <strong>I<sub>2</sub> = ${I2} A</strong>. Also, an inductor of <strong>L = ${L} mH</strong> carries ${I2} A. Solve on paper for (a) V<sub>2</sub>, (b) I<sub>1</sub>, and (c) Inductor stored energy W<sub>L</sub>.`,
        fields: [
          { key: 'v2', label: '(a) Secondary Voltage V_2 (V)', expected: V2, unit: 'V' },
          { key: 'i1', label: '(b) Primary Current I_1 (A)', expected: I1, unit: 'A' },
          { key: 'wl', label: '(c) Stored Energy W_L (J)', expected: WL, unit: 'J' }
        ],
        working: `
          1. Secondary voltage: V<sub>2</sub> = V<sub>1</sub> &times; (N<sub>2</sub>/N<sub>1</sub>) = ${V1} &times; (${N2}/${N1}) = <strong>${V2.toFixed(2)} V</strong><br>
          2. Primary current: I<sub>1</sub> = I<sub>2</sub> &times; (N<sub>2</sub>/N<sub>1</sub>) = ${I2} &times; (${N2}/${N1}) = <strong>${I1.toFixed(2)} A</strong><br>
          3. Stored energy: W<sub>L</sub> = &frac12; L I<sup>2</sup> = 0.5 &times; ${(L / 1000).toFixed(3)} &times; ${I2}<sup>2</sup> = <strong>${WL.toFixed(3)} J</strong>`
      };
    },
    3: function() {
      const f = randPick([50, 60]);
      const P = randPick([2, 4, 6]);
      const Ns = (120 * f) / P;
      const slipPct = randPick([3, 4, 5, 6]);
      const s = slipPct / 100;
      const Nr = Ns * (1 - s);
      const fr = s * f;
      return {
        prompt: `A <strong>${P}-pole</strong>, 3-phase induction motor operates on a <strong>${f} Hz</strong> AC supply at a measured full-load rotor speed of <strong>N<sub>r</sub> = ${Nr.toFixed(0)} rpm</strong>. Solve on paper to calculate: (a) Synchronous speed N<sub>s</sub>, (b) Percentage slip (%s), and (c) Rotor frequency f<sub>r</sub>.`,
        fields: [
          { key: 'ns', label: '(a) Synchronous Speed N_s (rpm)', expected: Ns, unit: 'rpm' },
          { key: 'sp', label: '(b) Percentage Slip (%)', expected: slipPct, unit: '%' },
          { key: 'fr', label: '(c) Rotor Frequency f_r (Hz)', expected: fr, unit: 'Hz' }
        ],
        working: `
          1. Synchronous speed: N<sub>s</sub> = (120 &times; ${f}) / ${P} = <strong>${Ns.toFixed(0)} rpm</strong><br>
          2. Percentage slip: %s = [(${Ns.toFixed(0)} &minus; ${Nr.toFixed(0)}) / ${Ns.toFixed(0)}] &times; 100% = <strong>${slipPct.toFixed(1)}%</strong> (s = ${s.toFixed(2)})<br>
          3. Rotor frequency: f<sub>r</sub> = s &times; f = ${s.toFixed(2)} &times; ${f} = <strong>${fr.toFixed(2)} Hz</strong>`
      };
    },
    4: function() {
      const dec = randPick([5, 9, 10, 11, 13, 14]);
      const bin = dec.toString(2).padStart(4, '0');
      const a = randPick([0, 1]), b = randPick([0, 1]), c = randPick([0, 1]);
      const y = a & (b | c);
      return {
        prompt: `(a) Convert the 4-bit binary number <strong>${bin}<sub>2</sub></strong> to Decimal.<br>(b) For the control logic equation <strong>Y = A &middot; (B + C)</strong>, evaluate output <strong>Y</strong> (0 or 1) when <strong>A = ${a}, B = ${b}, C = ${c}</strong>. Show your full truth-table / binary weights working on paper!`,
        fields: [
          { key: 'dec', label: '(a) Decimal Value of ' + bin + '₂', expected: dec, unit: '(base 10)' },
          { key: 'y', label: '(b) Logic Output Y (0 or 1)', expected: y, unit: '' }
        ],
        working: `
          1. Binary weights (8–4–2–1) for ${bin}<sub>2</sub>: (${bin[0]}&times;8) + (${bin[1]}&times;4) + (${bin[2]}&times;2) + (${bin[3]}&times;1) = <strong>${dec}</strong><br>
          2. Substitute A=${a}, B=${b}, C=${c} into Y = A &middot; (B + C):<br>
             &nbsp;&nbsp;&nbsp;First OR: (B + C) = (${b} + ${c}) = ${b | c}<br>
             &nbsp;&nbsp;&nbsp;Then AND: Y = ${a} &middot; ${b | c} = <strong>${y}</strong>`
      };
    },
    5: function() {
      const V = randPick([6, 9, 12]);
      const Rnom = randPick([200, 240, 300, 470]);
      const Rexp = Math.round(Rnom * randPick([0.96, 1.04, 1.05]));
      const ImA = (V / Rexp) * 1000;
      const errPct = (Math.abs(Rexp - Rnom) / Rnom) * 100;
      return {
        prompt: `[Supplementary Lab Practice] During a lab experiment, a nominal <strong>${Rnom} &Omega; (&plusmn;5%)</strong> resistor is tested at <strong>V = ${V}.0 V</strong> and the DMM measures a current of <strong>I = ${ImA.toFixed(2)} mA</strong>. Solve on paper to find: (a) Experimental resistance R<sub>exp</sub> (&Omega;), and (b) Percentage Error (%).`,
        fields: [
          { key: 'rexp', label: '(a) Experimental Resistance R_exp (Ω)', expected: Rexp, unit: 'Ω' },
          { key: 'err', label: '(b) Percentage Error (%)', expected: errPct, unit: '%' }
        ],
        working: `
          1. Convert current: I = ${ImA.toFixed(2)} mA = ${(ImA / 1000).toFixed(5)} A<br>
          2. Experimental resistance: R<sub>exp</sub> = V / I = ${V} / ${(ImA / 1000).toFixed(5)} = <strong>${Rexp.toFixed(1)} &Omega;</strong><br>
          3. Percentage error: % Error = (|${Rexp.toFixed(1)} &minus; ${Rnom}| / ${Rnom}) &times; 100% = <strong>${errPct.toFixed(2)}%</strong>`
      };
    }
  };

  return {
    init: function(topicId) {
      const root = document.getElementById(`calc-checker-${topicId}`);
      if (!root || !generators[topicId]) return;

      let currentProb = null;
      let uploadedDataUrl = '';

      function renderProblem() {
        currentProb = generators[topicId]();
        uploadedDataUrl = '';

        const inputsHtml = currentProb.fields.map(f => `
          <div class="sim-field">
            <label for="cc-${topicId}-${f.key}">${f.label}</label>
            <input type="number" step="any" id="cc-${topicId}-${f.key}" placeholder="Jawapan kertas anda...">
          </div>`).join('');

        root.innerHTML = `
          <div class="sim-card" style="border-color:#0B2A4A;">
            <div class="sim-header" style="background:linear-gradient(90deg, #0B2A4A, #154273);">
              <span>✍️ Latihan Pengiraan Kertas &amp; Semakan Automatik (Topic ${topicId}.0)</span>
              <button type="button" class="sim-btn" id="cc-new-${topicId}" style="padding:4px 10px; font-size:0.8rem;">🎲 Soalan Baharu</button>
            </div>
            <div class="sim-body">
              <div class="we-problem" style="margin-bottom:1rem;">${currentProb.prompt}</div>

              <div style="background:#FFF8E6; border:1px dashed #E0A526; border-radius:8px; padding:0.9rem 1rem; margin-bottom:1rem;">
                <strong style="color:#7A5308; display:block; margin-bottom:0.4rem;">📷 Langkah 1: Selesaikan di atas kertas, kemudian muat naik / tangkap gambar jalan kerja anda:</strong>
                <input type="file" id="cc-file-${topicId}" accept="image/*" capture="environment" style="font-size:0.88rem;">
                <div id="cc-preview-${topicId}" style="margin-top:0.65rem;"></div>
              </div>

              <strong style="color:#0B2A4A; display:block; margin-bottom:0.5rem; font-size:0.9rem;">🧮 Langkah 2: Masukkan jawapan akhir daripada kertas anda untuk semakan automatik:</strong>
              <div class="sim-controls">${inputsHtml}</div>

              <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center;">
                <button type="button" class="sim-btn" id="cc-check-${topicId}" style="background:#16A34A; color:#FFFFFF;">✅ Semak Jawapan &amp; Jalan Kerja</button>
              </div>

              <div id="cc-result-${topicId}" style="margin-top:1rem;"></div>
            </div>
          </div>`;

        document.getElementById(`cc-new-${topicId}`).addEventListener('click', renderProblem);

        document.getElementById(`cc-file-${topicId}`).addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          const prev = document.getElementById(`cc-preview-${topicId}`);
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (ev) => {
            uploadedDataUrl = ev.target.result;
            prev.innerHTML = `<img src="${uploadedDataUrl}" alt="Handwritten working preview" style="max-height:220px; border-radius:6px; border:1px solid #C9D3E0; box-shadow:0 2px 6px rgba(0,0,0,0.1);">`;
          };
          reader.readAsDataURL(file);
        });

        document.getElementById(`cc-check-${topicId}`).addEventListener('click', () => {
          let correctCount = 0;
          let rowsHtml = '';

          currentProb.fields.forEach(f => {
            const raw = document.getElementById(`cc-${topicId}-${f.key}`).value;
            const userVal = parseFloat(raw);
            const tol = Math.max(0.05, Math.abs(f.expected) * 0.025); // ±2.5% rounding tolerance
            const isOk = !isNaN(userVal) && Math.abs(userVal - f.expected) <= tol;
            if (isOk) correctCount++;

            rowsHtml += `
              <div style="padding:0.45rem 0.7rem; border-radius:6px; margin-bottom:0.4rem; background:${isOk ? '#DCFCE7' : '#FEE2E2'}; color:${isOk ? '#166534' : '#991B1B'}; font-size:0.9rem;">
                ${isOk ? '✅' : '❌'} <strong>${f.label}:</strong> Jawapan anda = <em>${isNaN(userVal) ? 'Kosong' : userVal} ${f.unit}</em> | Jawapan tepat = <strong>${Number(f.expected.toFixed(3))} ${f.unit}</strong>
              </div>`;
          });

          const total = currentProb.fields.length;
          const resBox = document.getElementById(`cc-result-${topicId}`);
          resBox.innerHTML = `
            <div style="border:1.5px solid ${correctCount === total ? '#16A34A' : '#E0A526'}; border-radius:10px; padding:1rem; background:#F8FBFE;">
              <div style="font-weight:800; font-size:1.02rem; color:#0B2A4A; margin-bottom:0.65rem;">
                Keputusan Semakan: ${correctCount} / ${total} Tepat ${uploadedDataUrl ? '• 📷 Bukti Kertas Dimuat Naik' : '• (Tip: Muat naik foto kertas kerja anda untuk semakan sebelah-menyebelah)'}
              </div>
              ${rowsHtml}
              <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:1rem; margin-top:0.85rem;">
                <div style="background:#FFFFFF; border:1px solid #C9D3E0; border-radius:8px; padding:0.85rem;">
                  <strong style="color:#0B2A4A; display:block; margin-bottom:0.4rem;">📘 Jalan Kerja Rasmi (Semak Langkah Anda):</strong>
                  <div style="font-size:0.9rem; line-height:1.6;">${currentProb.working}</div>
                </div>
                ${uploadedDataUrl ? `
                <div style="background:#FFFFFF; border:1px solid #C9D3E0; border-radius:8px; padding:0.85rem;">
                  <strong style="color:#0B2A4A; display:block; margin-bottom:0.4rem;">📷 Foto Kertas Kerja Anda:</strong>
                  <img src="${uploadedDataUrl}" alt="Student Paper Working" style="max-width:100%; max-height:260px; border-radius:6px;">
                </div>` : ''}
              </div>
            </div>`;

          if (typeof EETTracker !== 'undefined' && EETTracker.getProfile()) {
            EETTracker.sendProgressToCloud(topicId, `Latihan Kertas: ${correctCount}/${total}`).catch(() => {});
          }
        });
      }

      renderProblem();
    }
  };
})();
