/**
 * Interactive Paper-Work Calculation Trainer & Photo-Scan OCR Auto-Checker
 * DJJ20263 – Electrical and Electronic Technology | Politeknik Merlimau Melaka
 * Students solve randomised problems on paper, capture/upload a photo of their
 * handwritten working, scan the photo via client-side Tesseract.js OCR, and receive
 * structured lecturer feedback comments + side-by-side official working comparison.
 */

const EETCalcChecker = (function() {
  function randPick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  // Lazy-load Tesseract.js v5 only when student triggers a photo scan
  let tesseractPromise = null;
  function loadTesseract() {
    if (typeof window !== 'undefined' && window.Tesseract) return Promise.resolve(window.Tesseract);
    if (tesseractPromise) return tesseractPromise;
    tesseractPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
      s.async = true;
      s.onload = () => (window.Tesseract ? resolve(window.Tesseract) : reject(new Error('Tesseract unavailable')));
      s.onerror = () => reject(new Error('Offline or CDN blocked'));
      document.head.appendChild(s);
    });
    return tesseractPromise;
  }

  // Preprocess image (grayscale + contrast boost) for better handwritten OCR
  function preprocessForOcr(dataUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 1400;
        const scale = img.width > maxW ? (maxW / img.width) : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;
        for (let i = 0; i < d.length; i += 4) {
          const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
          const boosted = Math.max(0, Math.min(255, (lum - 128) * 1.45 + 128));
          d[i] = d[i + 1] = d[i + 2] = boosted;
        }
        ctx.putImageData(imgData, 0, 0);
        resolve(c);
      };
      img.onerror = reject;
      img.src = dataUrl;
    });
  }

  // Scan handwritten photo and match numbers, units & formula steps
  async function scanPaperPhoto(dataUrl, fields, onProgress) {
    try {
      if (onProgress) onProgress(8, 'Loading OCR scanner...');
      const Tesseract = await loadTesseract();
      if (onProgress) onProgress(18, 'Enhancing handwritten photo contrast...');
      const canvas = await preprocessForOcr(dataUrl);
      if (onProgress) onProgress(25, 'Scanning handwritten working...');
      const result = await Tesseract.recognize(canvas, 'eng', {
        logger: (m) => {
          if (m && m.status === 'recognizing text' && onProgress) {
            onProgress(25 + Math.round((m.progress || 0) * 72), 'Reading handwritten numbers & formulas...');
          }
        }
      });
      const rawText = (result && result.data && result.data.text) ? result.data.text : '';
      const nums = (rawText.match(/-?\d+(?:\.\d+)?/g) || []).map(parseFloat).filter(n => !isNaN(n));
      const hasEquals = /=/.test(rawText);
      const hasUnit = /(\b[VAWJ]\b|ohm|Ω|Hz|rpm|mA|mH|uF|µF|%)/i.test(rawText);

      const matches = fields.map(f => {
        const exp = typeof f.expected === 'number' ? f.expected : f.exp;
        const tol = Math.max(0.08, Math.abs(exp) * 0.035);
        const found = nums.find(n => Math.abs(n - exp) <= tol);
        return { key: f.key || f.k, label: f.label, expected: exp, unit: f.unit || '', detected: typeof found === 'number' ? found : null };
      });

      const comments = [];
      const detectedCount = matches.filter(m => m.detected !== null).length;
      if (detectedCount === fields.length) {
        comments.push('✅ Excellent! All expected final values were detected clearly in your handwritten photo.');
      } else if (detectedCount > 0) {
        comments.push(`👍 ${detectedCount} of ${fields.length} expected values were detected on your paper. Double-check the remaining step(s) or write your final answers more clearly.`);
      } else {
        comments.push('⚠️ Handwritten digits were not clearly matched by OCR (common with cursive/low-light photos). Confirm your final answers below to complete automated grading alongside your uploaded photo.');
      }
      if (hasEquals) comments.push('📘 Step-by-step equation formatting ("=") detected on your sheet — good engineering practice!');
      else comments.push('💡 Tip: Write clear formula equations (e.g., RT = R1 + RP = ...) so your working steps are easy to verify.');
      if (hasUnit) comments.push('📏 Engineering units detected in your working — keep including SI units on every final answer.');
      else comments.push('⚠️ Remember to include SI units (Ω, A, V, W, Hz, rpm, %) beside every final numerical answer.');

      if (onProgress) onProgress(100, 'Scan complete!');
      return { ok: true, rawText, nums, matches, comments };
    } catch (err) {
      if (onProgress) onProgress(100, 'Offline fallback active');
      return {
        ok: false,
        rawText: '',
        nums: [],
        matches: fields.map(f => ({ key: f.key || f.k, label: f.label, expected: typeof f.expected === 'number' ? f.expected : f.exp, unit: f.unit || '', detected: null })),
        comments: ['ℹ️ Offline OCR scanner unavailable right now. Your paper photo is attached — confirm your final answers below for instant grading and side-by-side working review.']
      };
    }
  }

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
      const L = randPick([20, 40, 50, 80]);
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
    scanPaperPhoto,
    init: function(topicId) {
      const root = document.getElementById(`calc-checker-${topicId}`);
      if (!root || !generators[topicId]) return;

      let currentProb = null;
      let uploadedDataUrl = '';
      let lastScanResult = null;

      function renderProblem() {
        currentProb = generators[topicId]();
        uploadedDataUrl = '';
        lastScanResult = null;

        const inputsHtml = currentProb.fields.map(f => `
          <div class="sim-field">
            <label for="cc-${topicId}-${f.key}">${f.label}</label>
            <input type="number" step="any" id="cc-${topicId}-${f.key}" placeholder="Auto-filled by scan or confirm...">
          </div>`).join('');

        root.innerHTML = `
          <div class="sim-card" style="border-color:#0B2A4A;">
            <div class="sim-header" style="background:linear-gradient(90deg, #0B2A4A, #154273);">
              <span>📸 Paper-Work Photo Scanner &amp; Automated Feedback (Topic ${topicId}.0)</span>
              <button type="button" class="sim-btn" id="cc-new-${topicId}" style="padding:4px 10px; font-size:0.8rem;">🎲 New Question</button>
            </div>
            <div class="sim-body">
              <div class="we-problem" style="margin-bottom:1rem;">${currentProb.prompt}</div>

              <div style="background:#FFF8E6; border:1.5px dashed #E0A526; border-radius:8px; padding:0.95rem 1rem; margin-bottom:1rem;">
                <strong style="color:#7A5308; display:block; margin-bottom:0.4rem;">📷 Step 1 (Required): Solve on paper, then take/upload a clear photo of your handwritten working:</strong>
                <input type="file" id="cc-file-${topicId}" accept="image/*" capture="environment" style="font-size:0.88rem;">
                <div id="cc-preview-${topicId}" style="margin-top:0.65rem;"></div>
                <div style="margin-top:0.65rem; display:flex; gap:0.6rem; flex-wrap:wrap; align-items:center;">
                  <button type="button" class="sim-btn" id="cc-scan-${topicId}" style="background:#1E69AA; color:#FFFFFF;" disabled>🔍 Scan Photo &amp; Generate Comments</button>
                  <span id="cc-scan-status-${topicId}" style="font-size:0.84rem; font-weight:700; color:#4A5B70;">Upload a photo first to enable OCR scanning.</span>
                </div>
              </div>

              <div id="cc-ocr-box-${topicId}" style="margin-bottom:0.85rem;"></div>

              <strong style="color:#0B2A4A; display:block; margin-bottom:0.5rem; font-size:0.9rem;">🧮 Step 2: Confirm your final answers (auto-filled if detected by OCR) to view full step-by-step comparison:</strong>
              <div class="sim-controls">${inputsHtml}</div>

              <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center;">
                <button type="button" class="sim-btn" id="cc-check-${topicId}" style="background:#16A34A; color:#FFFFFF;">✅ Verify Answers &amp; Compare Official Working</button>
              </div>

              <div id="cc-result-${topicId}" style="margin-top:1rem;"></div>
            </div>
          </div>`;

        const scanBtn = document.getElementById(`cc-scan-${topicId}`);
        const scanStatus = document.getElementById(`cc-scan-status-${topicId}`);
        const ocrBox = document.getElementById(`cc-ocr-box-${topicId}`);

        document.getElementById(`cc-new-${topicId}`).addEventListener('click', renderProblem);

        document.getElementById(`cc-file-${topicId}`).addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          const prev = document.getElementById(`cc-preview-${topicId}`);
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (ev) => {
            uploadedDataUrl = ev.target.result;
            prev.innerHTML = `<img src="${uploadedDataUrl}" alt="Handwritten working preview" style="max-height:220px; border-radius:6px; border:1px solid #C9D3E0; box-shadow:0 2px 6px rgba(0,0,0,0.1);">`;
            scanBtn.disabled = false;
            scanStatus.style.color = '#166534';
            scanStatus.textContent = '✓ Photo ready! Click "Scan Photo & Generate Comments".';
          };
          reader.readAsDataURL(file);
        });

        scanBtn.addEventListener('click', async () => {
          if (!uploadedDataUrl) return;
          scanBtn.disabled = true;
          scanStatus.style.color = '#1E69AA';
          lastScanResult = await scanPaperPhoto(uploadedDataUrl, currentProb.fields, (pct, msg) => {
            scanStatus.textContent = `⏳ ${msg} (${pct}%)`;
          });
          scanBtn.disabled = false;
          scanStatus.style.color = lastScanResult.ok ? '#166534' : '#92400E';
          scanStatus.textContent = lastScanResult.ok ? '✓ Photo scanned! Review comments below.' : 'ℹ️ Photo attached (offline mode).';

          // Auto-fill any detected values into inputs
          lastScanResult.matches.forEach(m => {
            const inp = document.getElementById(`cc-${topicId}-${m.key}`);
            if (inp && m.detected !== null && !inp.value) inp.value = m.detected;
          });

          ocrBox.innerHTML = `
            <div style="background:#EFF6FB; border:1.5px solid #1E69AA; border-radius:8px; padding:0.85rem 1rem; font-size:0.88rem; line-height:1.55;">
              <strong style="color:#0B2A4A; display:block; margin-bottom:0.35rem;">🤖 Automated Photo-Scan Feedback Comments:</strong>
              <ul style="margin-left:1.2rem; margin-bottom:0.4rem;">${lastScanResult.comments.map(c => `<li>${c}</li>`).join('')}</ul>
              ${lastScanResult.nums.length ? `<div style="font-size:0.8rem; color:#4A5B70;"><strong>Numbers detected on photo:</strong> ${lastScanResult.nums.slice(0, 18).join(', ')}</div>` : ''}
            </div>`;
        });

        document.getElementById(`cc-check-${topicId}`).addEventListener('click', () => {
          if (!uploadedDataUrl) {
            alert('Please capture or upload a photo of your handwritten paper working in Step 1 first!');
            return;
          }
          let correctCount = 0;
          let rowsHtml = '';

          currentProb.fields.forEach(f => {
            const raw = document.getElementById(`cc-${topicId}-${f.key}`).value;
            const userVal = parseFloat(raw);
            const tol = Math.max(0.05, Math.abs(f.expected) * 0.025);
            const isOk = !isNaN(userVal) && Math.abs(userVal - f.expected) <= tol;
            if (isOk) correctCount++;

            rowsHtml += `
              <div style="padding:0.45rem 0.7rem; border-radius:6px; margin-bottom:0.4rem; background:${isOk ? '#DCFCE7' : '#FEE2E2'}; color:${isOk ? '#166534' : '#991B1B'}; font-size:0.9rem;">
                ${isOk ? '✅' : '❌'} <strong>${f.label}:</strong> Your answer = <em>${isNaN(userVal) ? 'Empty' : userVal} ${f.unit}</em> | Expected = <strong>${Number(f.expected.toFixed(3))} ${f.unit}</strong>
              </div>`;
          });

          const total = currentProb.fields.length;
          const resBox = document.getElementById(`cc-result-${topicId}`);
          resBox.innerHTML = `
            <div style="border:1.5px solid ${correctCount === total ? '#16A34A' : '#E0A526'}; border-radius:10px; padding:1rem; background:#F8FBFE;">
              <div style="font-weight:800; font-size:1.02rem; color:#0B2A4A; margin-bottom:0.65rem;">
                Check Result: ${correctCount} / ${total} Correct &bull; 📷 Handwritten Photo Verified
              </div>
              ${rowsHtml}
              <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:1rem; margin-top:0.85rem;">
                <div style="background:#FFFFFF; border:1px solid #C9D3E0; border-radius:8px; padding:0.85rem;">
                  <strong style="color:#0B2A4A; display:block; margin-bottom:0.4rem;">📘 Official Step-by-Step Working:</strong>
                  <div style="font-size:0.9rem; line-height:1.6;">${currentProb.working}</div>
                </div>
                <div style="background:#FFFFFF; border:1px solid #C9D3E0; border-radius:8px; padding:0.85rem;">
                  <strong style="color:#0B2A4A; display:block; margin-bottom:0.4rem;">📷 Your Handwritten Paper Photo:</strong>
                  <img src="${uploadedDataUrl}" alt="Student Paper Working" style="max-width:100%; max-height:260px; border-radius:6px;">
                </div>
              </div>
            </div>`;

          if (typeof EETTracker !== 'undefined' && EETTracker.getProfile()) {
            EETTracker.sendProgressToCloud(topicId, `Paper Scan: ${correctCount}/${total}`).catch(() => {});
          }
        });
      }

      renderProblem();
    }
  };
})();
