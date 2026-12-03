/**
 * Fixed-Value Interactive Circuit Reference Studio Dataset (24 Combinations)
 * 6 Circuit Types (R, L, C, R-C, R-L, R-L-C) x 4 Topologies (Series, Parallel, Series-Parallel, Parallel-Series)
 * Lecturer-locked preset values ONLY (students use as guided reference, never as a homework copy-calculator).
 */
const { svgSeries, svgParallel, svgSeriesParallel, svgParallelSeries } = require('./build_circuit_svgs');

const REF_CASES = {
  // === 1. RESISTOR (R) ===
  'R-series': {
    title: 'Series Resistor (R) Circuit — Fixed Reference Example',
    badge: 'DC 24 V • Locked Preset Values',
    given: 'V = 24 V DC, R₁ = 4 Ω, R₂ = 8 Ω, R₃ = 12 Ω',
    svg: svgSeries({
      source: { type: 'dc', label: '24 V', sub: 'DC' },
      comps: [
        { type: 'R', label: 'R1', val: '4 Ω' },
        { type: 'R', label: 'R2', val: '8 Ω' },
        { type: 'R', label: 'R3', val: '12 Ω' }
      ],
      currentLabel: 'IT',
      title: 'FIXED REFERENCE: SERIES R CIRCUIT',
      caption: 'Preset values locked by lecturer — study the step-by-step method, then solve your own problem on paper.'
    }),
    step1: 'R<sub>T</sub> = R<sub>1</sub> + R<sub>2</sub> + R<sub>3</sub> &nbsp;|&nbsp; I<sub>T</sub> = V / R<sub>T</sub> &nbsp;|&nbsp; V<sub>n</sub> = I<sub>T</sub> &times; R<sub>n</sub>',
    step2: '1. R<sub>T</sub> = 4 + 8 + 12 = <strong>24.0 &Omega;</strong><br>2. I<sub>T</sub> = 24 / 24 = <strong>1.00 A</strong> (same current in all resistors)<br>3. V<sub>1</sub> = 4 V, V<sub>2</sub> = 8 V, V<sub>3</sub> = 12 V (Check: 4 + 8 + 12 = 24 V)',
    step3: '<strong>R<sub>T</sub> = 24.0 &Omega; | I<sub>T</sub> = 1.00 A | P<sub>T</sub> = 24.0 W</strong><br><em>Engineering Check:</em> In series, total resistance is always larger than the largest single resistor.'
  },
  'R-parallel': {
    title: 'Parallel Resistor (R) Circuit — Fixed Reference Example',
    badge: 'DC 12 V • Locked Preset Values',
    given: 'V = 12 V DC, R₁ = 6 Ω, R₂ = 12 Ω, R₃ = 4 Ω',
    svg: svgParallel({
      source: { type: 'dc', label: '12 V', sub: 'DC' },
      branches: [
        { type: 'R', label: 'R1', val: '6 Ω', current: 'I1' },
        { type: 'R', label: 'R2', val: '12 Ω', current: 'I2' },
        { type: 'R', label: 'R3', val: '4 Ω', current: 'I3' }
      ],
      currentLabel: 'IT',
      title: 'FIXED REFERENCE: PARALLEL R CIRCUIT',
      caption: 'Same voltage (12 V) appears across every branch; branch currents add to IT.'
    }),
    step1: '1/R<sub>T</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + 1/R<sub>3</sub> &nbsp;|&nbsp; I<sub>n</sub> = V / R<sub>n</sub> &nbsp;|&nbsp; I<sub>T</sub> = I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub>',
    step2: '1. 1/R<sub>T</sub> = 1/6 + 1/12 + 1/4 = 6/12 = 0.5 &rarr; R<sub>T</sub> = <strong>2.00 &Omega;</strong><br>2. I<sub>1</sub> = 12/6 = 2 A, I<sub>2</sub> = 12/12 = 1 A, I<sub>3</sub> = 12/4 = 3 A<br>3. I<sub>T</sub> = 2 + 1 + 3 = <strong>6.00 A</strong> (Check: 12 / 2 = 6 A)',
    step3: '<strong>R<sub>T</sub> = 2.00 &Omega; | I<sub>T</sub> = 6.00 A | P<sub>T</sub> = 72.0 W</strong><br><em>Engineering Check:</em> Parallel R<sub>T</sub> (2 &Omega;) is always smaller than the smallest branch resistor (4 &Omega;).'
  },
  'R-sp': {
    title: 'Series–Parallel Resistor (R) Circuit — Fixed Reference Example',
    badge: 'DC 24 V • Locked Preset Values',
    given: 'V = 24 V DC, R₁ = 4 Ω (series) with R₂ = 6 Ω || R₃ = 12 Ω',
    svg: svgSeriesParallel({
      source: { type: 'dc', label: '24 V', sub: 'DC' },
      seriesComps: [{ type: 'R', label: 'R1', val: '4 Ω' }],
      parallelBranches: [
        { type: 'R', label: 'R2', val: '6 Ω', current: 'I2' },
        { type: 'R', label: 'R3', val: '12 Ω', current: 'I3' }
      ],
      currentLabel: 'IT',
      title: 'FIXED REFERENCE: SERIES–PARALLEL R CIRCUIT',
      caption: 'Always reduce the parallel pair first, then add the series resistor.'
    }),
    step1: 'R<sub>P</sub> = (R<sub>2</sub> &times; R<sub>3</sub>) / (R<sub>2</sub> + R<sub>3</sub>) &nbsp;|&nbsp; R<sub>T</sub> = R<sub>1</sub> + R<sub>P</sub> &nbsp;|&nbsp; I<sub>T</sub> = V / R<sub>T</sub>',
    step2: '1. R<sub>P</sub> = (6 &times; 12) / (6 + 12) = 72 / 18 = <strong>4.00 &Omega;</strong><br>2. R<sub>T</sub> = 4 + 4 = <strong>8.00 &Omega;</strong><br>3. I<sub>T</sub> = 24 / 8 = <strong>3.00 A</strong>; V<sub>P</sub> = 3 &times; 4 = 12 V &rarr; I<sub>2</sub> = 12/6 = 2.0 A, I<sub>3</sub> = 12/12 = 1.0 A',
    step3: '<strong>R<sub>T</sub> = 8.00 &Omega; | I<sub>T</sub> = 3.00 A | I<sub>2</sub> = 2.00 A, I<sub>3</sub> = 1.00 A</strong><br><em>Engineering Check:</em> KCL check at node: I<sub>2</sub> + I<sub>3</sub> = 2.0 + 1.0 = 3.0 A = I<sub>T</sub>.'
  },
  'R-ps': {
    title: 'Parallel–Series Resistor (R) Circuit — Fixed Reference Example',
    badge: 'DC 36 V • Locked Preset Values',
    given: 'V = 36 V DC, Branch A: R₁ = 6 Ω + R₂ = 12 Ω || Branch B: R₃ = 4 Ω + R₄ = 5 Ω',
    svg: svgParallelSeries({
      source: { type: 'dc', label: '36 V', sub: 'DC' },
      branchA: { name: 'Branch A', c1: { type: 'R', label: 'R1', val: '6 Ω' }, c2: { type: 'R', label: 'R2', val: '12 Ω' }, current: 'IA' },
      branchB: { name: 'Branch B', c1: { type: 'R', label: 'R3', val: '4 Ω' }, c2: { type: 'R', label: 'R4', val: '5 Ω' }, current: 'IB' },
      currentLabel: 'IT',
      title: 'FIXED REFERENCE: PARALLEL–SERIES R CIRCUIT',
      caption: 'Sum each series branch first (RA and RB), then combine RA || RB.'
    }),
    step1: 'R<sub>A</sub> = R<sub>1</sub> + R<sub>2</sub>, R<sub>B</sub> = R<sub>3</sub> + R<sub>4</sub> &nbsp;|&nbsp; R<sub>T</sub> = (R<sub>A</sub> &times; R<sub>B</sub>)/(R<sub>A</sub> + R<sub>B</sub>)',
    step2: '1. R<sub>A</sub> = 6 + 12 = 18 &Omega;; R<sub>B</sub> = 4 + 5 = 9 &Omega;<br>2. R<sub>T</sub> = (18 &times; 9) / (18 + 9) = 162 / 27 = <strong>6.00 &Omega;</strong><br>3. I<sub>A</sub> = 36 / 18 = 2.0 A; I<sub>B</sub> = 36 / 9 = 4.0 A &rarr; I<sub>T</sub> = <strong>6.00 A</strong>',
    step3: '<strong>R<sub>T</sub> = 6.00 &Omega; | I<sub>T</sub> = 6.00 A | V<sub>R2</sub> = I<sub>A</sub> &times; R<sub>2</sub> = 24.0 V</strong><br><em>Engineering Check:</em> Lower-resistance Branch B (9 &Omega;) carries twice the current of Branch A (18 &Omega;).'
  },

  // === 2. INDUCTOR (L) ===
  'L-series': {
    title: 'Series Inductor (L) Circuit — Fixed Reference Example',
    badge: 'DC Steady Current 2 A • Locked Preset Values',
    given: 'L₁ = 15 mH, L₂ = 25 mH, L₃ = 60 mH (non-coupled), I = 2.0 A',
    svg: svgSeries({
      source: { type: 'dc', label: 'I = 2 A', sub: 'DC' },
      comps: [
        { type: 'L', label: 'L1', val: '15 mH' },
        { type: 'L', label: 'L2', val: '25 mH' },
        { type: 'L', label: 'L3', val: '60 mH' }
      ],
      currentLabel: 'I = 2 A',
      title: 'FIXED REFERENCE: SERIES L CIRCUIT',
      caption: 'Inductors combine just like resistors: series inductances add directly.'
    }),
    step1: 'L<sub>T</sub> = L<sub>1</sub> + L<sub>2</sub> + L<sub>3</sub> &nbsp;|&nbsp; W<sub>L</sub> = &frac12; L<sub>T</sub> I<sup>2</sup>',
    step2: '1. L<sub>T</sub> = 15 + 25 + 60 = <strong>100 mH = 0.100 H</strong><br>2. W<sub>L</sub> = 0.5 &times; 0.100 &times; (2.0)<sup>2</sup> = 0.5 &times; 0.100 &times; 4 = <strong>0.20 J</strong>',
    step3: '<strong>L<sub>T</sub> = 100 mH | Stored Magnetic Energy W<sub>L</sub> = 0.20 J</strong><br><em>Engineering Check:</em> Always convert mH (&times;10<sup>&minus;3</sup>) to Henry (H) before computing energy in Joules.'
  },
  'L-parallel': {
    title: 'Parallel Inductor (L) Circuit — Fixed Reference Example',
    badge: 'AC 50 Hz • Locked Preset Values',
    given: 'L₁ = 12 mH, L₂ = 24 mH, L₃ = 8 mH in parallel (non-coupled)',
    svg: svgParallel({
      source: { type: 'ac', label: 'AC', sub: '50 Hz' },
      branches: [
        { type: 'L', label: 'L1', val: '12 mH', current: 'I1' },
        { type: 'L', label: 'L2', val: '24 mH', current: 'I2' },
        { type: 'L', label: 'L3', val: '8 mH', current: 'I3' }
      ],
      currentLabel: 'IT',
      title: 'FIXED REFERENCE: PARALLEL L CIRCUIT',
      caption: 'Parallel inductors follow the reciprocal rule, just like parallel resistors.'
    }),
    step1: '1/L<sub>T</sub> = 1/L<sub>1</sub> + 1/L<sub>2</sub> + 1/L<sub>3</sub> &nbsp;|&nbsp; X<sub>L</sub> = 2&pi; f L<sub>T</sub>',
    step2: '1. 1/L<sub>T</sub> = 1/12 + 1/24 + 1/8 = (2 + 1 + 3)/24 = 6/24 = 1/4 &rarr; L<sub>T</sub> = <strong>4.00 mH</strong><br>2. At 50 Hz: X<sub>L</sub> = 2&pi;(50)(0.004) = <strong>1.26 &Omega;</strong>',
    step3: '<strong>L<sub>T</sub> = 4.00 mH | X<sub>L</sub> (50 Hz) = 1.26 &Omega;</strong><br><em>Engineering Check:</em> Parallel L<sub>T</sub> (4 mH) is smaller than the smallest branch inductor (8 mH).'
  },
  'L-sp': {
    title: 'Series–Parallel Inductor (L) Circuit — Fixed Reference Example',
    badge: 'I = 3 A • Locked Preset Values',
    given: 'L₁ = 30 mH (series) with L₂ = 40 mH || L₃ = 120 mH, I = 3.0 A',
    svg: svgSeriesParallel({
      source: { type: 'dc', label: 'I = 3 A', sub: 'DC' },
      seriesComps: [{ type: 'L', label: 'L1', val: '30 mH' }],
      parallelBranches: [
        { type: 'L', label: 'L2', val: '40 mH' },
        { type: 'L', label: 'L3', val: '120 mH' }
      ],
      currentLabel: 'I = 3 A',
      title: 'FIXED REFERENCE: SERIES–PARALLEL L CIRCUIT',
      caption: 'Reduce parallel inductors L2 || L3 first, then add series inductor L1.'
    }),
    step1: 'L<sub>P</sub> = (L<sub>2</sub> &times; L<sub>3</sub>)/(L<sub>2</sub> + L<sub>3</sub>) &nbsp;|&nbsp; L<sub>T</sub> = L<sub>1</sub> + L<sub>P</sub> &nbsp;|&nbsp; W<sub>L</sub> = &frac12; L<sub>T</sub> I<sup>2</sup>',
    step2: '1. L<sub>P</sub> = (40 &times; 120) / (40 + 120) = 4800 / 160 = <strong>30.0 mH</strong><br>2. L<sub>T</sub> = 30 + 30 = <strong>60.0 mH = 0.060 H</strong><br>3. W<sub>L</sub> = 0.5 &times; 0.060 &times; 3<sup>2</sup> = <strong>0.27 J</strong>',
    step3: '<strong>L<sub>T</sub> = 60.0 mH | Stored Energy W<sub>L</sub> = 0.27 J</strong><br><em>Engineering Check:</em> Same reduction sequence as Series–Parallel resistors.'
  },
  'L-ps': {
    title: 'Parallel–Series Inductor (L) Circuit — Fixed Reference Example',
    badge: 'AC 50 Hz • Locked Preset Values',
    given: 'Branch A: L₁ = 10 mH + L₂ = 20 mH || Branch B: L₃ = 25 mH + L₄ = 35 mH',
    svg: svgParallelSeries({
      source: { type: 'ac', label: 'AC', sub: '50 Hz' },
      branchA: { name: 'Branch A', c1: { type: 'L', label: 'L1', val: '10 mH' }, c2: { type: 'L', label: 'L2', val: '20 mH' } },
      branchB: { name: 'Branch B', c1: { type: 'L', label: 'L3', val: '25 mH' }, c2: { type: 'L', label: 'L4', val: '35 mH' } },
      currentLabel: 'IT',
      title: 'FIXED REFERENCE: PARALLEL–SERIES L CIRCUIT',
      caption: 'Add inductors in each series branch first, then combine Branch A || Branch B.'
    }),
    step1: 'L<sub>A</sub> = L<sub>1</sub> + L<sub>2</sub>, L<sub>B</sub> = L<sub>3</sub> + L<sub>4</sub> &nbsp;|&nbsp; L<sub>T</sub> = (L<sub>A</sub> &times; L<sub>B</sub>)/(L<sub>A</sub> + L<sub>B</sub>)',
    step2: '1. L<sub>A</sub> = 10 + 20 = 30 mH; L<sub>B</sub> = 25 + 35 = 60 mH<br>2. L<sub>T</sub> = (30 &times; 60) / (30 + 60) = 1800 / 90 = <strong>20.0 mH</strong>',
    step3: '<strong>L<sub>T</sub> = 20.0 mH (0.020 H)</strong><br><em>Engineering Check:</em> L<sub>T</sub> (20 mH) is smaller than both branch totals (30 mH and 60 mH).'
  },

  // === 3. CAPACITOR (C) ===
  'C-series': {
    title: 'Series Capacitor (C) Circuit — Fixed Reference Example',
    badge: 'DC 24 V • Locked Preset Values',
    given: 'V = 24 V DC, C₁ = 6 µF, C₂ = 12 µF, C₃ = 4 µF in series',
    svg: svgSeries({
      source: { type: 'dc', label: '24 V', sub: 'DC' },
      comps: [
        { type: 'C', label: 'C1', val: '6 µF' },
        { type: 'C', label: 'C2', val: '12 µF' },
        { type: 'C', label: 'C3', val: '4 µF' }
      ],
      title: 'FIXED REFERENCE: SERIES C CIRCUIT',
      caption: 'Capacitors in series use the RECIPROCAL rule; same charge Q sits on every capacitor!'
    }),
    step1: '1/C<sub>T</sub> = 1/C<sub>1</sub> + 1/C<sub>2</sub> + 1/C<sub>3</sub> &nbsp;|&nbsp; Q<sub>T</sub> = C<sub>T</sub> &times; V &nbsp;|&nbsp; V<sub>n</sub> = Q<sub>T</sub> / C<sub>n</sub>',
    step2: '1. 1/C<sub>T</sub> = 1/6 + 1/12 + 1/4 = 6/12 = 0.5 &rarr; C<sub>T</sub> = <strong>2.00 &mu;F</strong><br>2. Q<sub>T</sub> = 2 &mu;F &times; 24 V = <strong>48.0 &mu;C</strong><br>3. V<sub>1</sub> = 48/6 = 8 V, V<sub>2</sub> = 48/12 = 4 V, V<sub>3</sub> = 48/4 = 12 V (Check: 8 + 4 + 12 = 24 V)',
    step3: '<strong>C<sub>T</sub> = 2.00 &mu;F | Q<sub>T</sub> = 48.0 &mu;C | V<sub>1</sub>=8V, V<sub>2</sub>=4V, V<sub>3</sub>=12V</strong><br><em>Engineering Check:</em> The smallest capacitor (4 &mu;F) always drops the LARGEST voltage (12 V)!'
  },
  'C-parallel': {
    title: 'Parallel Capacitor (C) Circuit — Fixed Reference Example',
    badge: 'DC 20 V • Locked Preset Values',
    given: 'V = 20 V DC, C₁ = 10 µF, C₂ = 22 µF, C₃ = 18 µF in parallel',
    svg: svgParallel({
      source: { type: 'dc', label: '20 V', sub: 'DC' },
      branches: [
        { type: 'C', label: 'C1', val: '10 µF' },
        { type: 'C', label: 'C2', val: '22 µF' },
        { type: 'C', label: 'C3', val: '18 µF' }
      ],
      title: 'FIXED REFERENCE: PARALLEL C CIRCUIT',
      caption: 'Capacitors in parallel ADD directly because plate areas add together.'
    }),
    step1: 'C<sub>T</sub> = C<sub>1</sub> + C<sub>2</sub> + C<sub>3</sub> &nbsp;|&nbsp; Q<sub>T</sub> = C<sub>T</sub> V &nbsp;|&nbsp; W<sub>C</sub> = &frac12; C<sub>T</sub> V<sup>2</sup>',
    step2: '1. C<sub>T</sub> = 10 + 22 + 18 = <strong>50.0 &mu;F</strong><br>2. Q<sub>T</sub> = 50 &mu;F &times; 20 V = <strong>1000 &mu;C (1.0 mC)</strong><br>3. W<sub>C</sub> = 0.5 &times; (50 &times; 10<sup>&minus;6</sup>) &times; 20<sup>2</sup> = <strong>0.010 J (10.0 mJ)</strong>',
    step3: '<strong>C<sub>T</sub> = 50.0 &mu;F | Q<sub>T</sub> = 1000 &mu;C | W<sub>C</sub> = 10.0 mJ</strong><br><em>Engineering Check:</em> Remember capacitor combination rules are the EXACT OPPOSITE of resistors!'
  },
  'C-sp': {
    title: 'Series–Parallel Capacitor (C) Circuit — Fixed Reference Example',
    badge: 'DC 30 V • Locked Preset Values',
    given: 'V = 30 V DC, C₁ = 12 µF (series) with C₂ = 4 µF || C₃ = 2 µF',
    svg: svgSeriesParallel({
      source: { type: 'dc', label: '30 V', sub: 'DC' },
      seriesComps: [{ type: 'C', label: 'C1', val: '12 µF' }],
      parallelBranches: [
        { type: 'C', label: 'C2', val: '4 µF' },
        { type: 'C', label: 'C3', val: '2 µF' }
      ],
      title: 'FIXED REFERENCE: SERIES–PARALLEL C CIRCUIT',
      caption: 'Add parallel pair C2 + C3 first, then apply product-over-sum with series C1.'
    }),
    step1: 'C<sub>P</sub> = C<sub>2</sub> + C<sub>3</sub> &nbsp;|&nbsp; C<sub>T</sub> = (C<sub>1</sub> &times; C<sub>P</sub>)/(C<sub>1</sub> + C<sub>P</sub>) &nbsp;|&nbsp; Q<sub>T</sub> = C<sub>T</sub> V',
    step2: '1. C<sub>P</sub> = 4 + 2 = <strong>6.00 &mu;F</strong><br>2. C<sub>T</sub> = (12 &times; 6) / (12 + 6) = 72 / 18 = <strong>4.00 &mu;F</strong><br>3. Q<sub>T</sub> = 4 &mu;F &times; 30 V = <strong>120 &mu;C</strong> &rarr; V<sub>1</sub> = 120/12 = 10 V, V<sub>P</sub> = 120/6 = 20 V',
    step3: '<strong>C<sub>T</sub> = 4.00 &mu;F | Q<sub>T</sub> = 120 &mu;C | V<sub>1</sub> = 10 V, V<sub>P</sub> = 20 V</strong><br><em>Engineering Check:</em> KVL check: 10 V + 20 V = 30 V supply.'
  },
  'C-ps': {
    title: 'Parallel–Series Capacitor (C) Circuit — Fixed Reference Example',
    badge: 'DC 20 V • Locked Preset Values',
    given: 'V = 20 V DC, Branch A: C₁ = 12 µF & C₂ = 6 µF (series) || Branch B: C₃ = 16 µF & C₄ = 16 µF (series)',
    svg: svgParallelSeries({
      source: { type: 'dc', label: '20 V', sub: 'DC' },
      branchA: { name: 'Branch A', c1: { type: 'C', label: 'C1', val: '12 µF' }, c2: { type: 'C', label: 'C2', val: '6 µF' } },
      branchB: { name: 'Branch B', c1: { type: 'C', label: 'C3', val: '16 µF' }, c2: { type: 'C', label: 'C4', val: '16 µF' } },
      title: 'FIXED REFERENCE: PARALLEL–SERIES C CIRCUIT',
      caption: 'Compute series capacitance of each branch first, then ADD CA + CB.'
    }),
    step1: 'C<sub>A</sub> = (C<sub>1</sub>C<sub>2</sub>)/(C<sub>1</sub>+C<sub>2</sub>), C<sub>B</sub> = (C<sub>3</sub>C<sub>4</sub>)/(C<sub>3</sub>+C<sub>4</sub>) &nbsp;|&nbsp; C<sub>T</sub> = C<sub>A</sub> + C<sub>B</sub>',
    step2: '1. C<sub>A</sub> = (12 &times; 6)/(12 + 6) = 4.0 &mu;F; C<sub>B</sub> = (16 &times; 16)/(16 + 16) = 8.0 &mu;F<br>2. C<sub>T</sub> = 4.0 + 8.0 = <strong>12.0 &mu;F</strong><br>3. Q<sub>T</sub> = 12 &mu;F &times; 20 V = <strong>240 &mu;C</strong>; W<sub>C</sub> = 0.5 &times; 12&times;10<sup>&minus;6</sup> &times; 400 = <strong>2.40 mJ</strong>',
    step3: '<strong>C<sub>T</sub> = 12.0 &mu;F | Q<sub>T</sub> = 240 &mu;C | W<sub>C</sub> = 2.40 mJ</strong><br><em>Engineering Check:</em> Two equal series capacitors (16 &mu;F &amp; 16 &mu;F) always halve to 8 &mu;F.'
  },

  // === 4. R-C CIRCUITS (AC) ===
  'RC-series': {
    title: 'Series R–C (AC) Circuit — Fixed Reference Example',
    badge: 'AC 200 V, 50 Hz • Locked Preset Values',
    given: 'V = 200 V AC (50 Hz), R = 60 Ω, X_C = 80 Ω (C ≈ 39.8 µF)',
    svg: svgSeries({
      source: { type: 'ac', label: '200 V', sub: '50 Hz' },
      comps: [
        { type: 'R', label: 'R', val: '60 Ω' },
        { type: 'C', label: 'XC', val: '80 Ω' }
      ],
      currentLabel: 'I',
      title: 'FIXED REFERENCE: SERIES R–C (AC) CIRCUIT',
      caption: 'In AC R–C circuits, R and XC are 90° out of phase — use Pythagoras (never R + XC!).'
    }),
    step1: 'Z = &radic;(R<sup>2</sup> + X<sub>C</sub><sup>2</sup>) &nbsp;|&nbsp; I = V / Z &nbsp;|&nbsp; PF = cos&phi; = R / Z (Leading) &nbsp;|&nbsp; P = V I cos&phi;',
    step2: '1. Z = &radic;(60<sup>2</sup> + 80<sup>2</sup>) = &radic;10000 = <strong>100.0 &Omega;</strong><br>2. I = 200 / 100 = <strong>2.00 A</strong><br>3. PF = 60 / 100 = <strong>0.60 leading</strong>; P = 200 &times; 2 &times; 0.60 = <strong>240 W</strong>',
    step3: '<strong>Z = 100.0 &Omega; | I = 2.00 A | PF = 0.60 (Leading) | P = 240 W</strong><br><em>Engineering Check:</em> Capacitive current LEADS supply voltage.'
  },
  'RC-parallel': {
    title: 'Parallel R–C (AC) Circuit — Fixed Reference Example',
    badge: 'AC 120 V, 50 Hz • Locked Preset Values',
    given: 'V = 120 V AC, R = 40 Ω || X_C = 30 Ω',
    svg: svgParallel({
      source: { type: 'ac', label: '120 V', sub: '50 Hz' },
      branches: [
        { type: 'R', label: 'R', val: '40 Ω', current: 'IR' },
        { type: 'C', label: 'XC', val: '30 Ω', current: 'IC' }
      ],
      currentLabel: 'IT',
      title: 'FIXED REFERENCE: PARALLEL R–C (AC) CIRCUIT',
      caption: 'Compute branch currents IR and IC separately, then combine vectorially: IT = √(IR² + IC²).'
    }),
    step1: 'I<sub>R</sub> = V / R, I<sub>C</sub> = V / X<sub>C</sub> &nbsp;|&nbsp; I<sub>T</sub> = &radic;(I<sub>R</sub><sup>2</sup> + I<sub>C</sub><sup>2</sup>) &nbsp;|&nbsp; Z<sub>T</sub> = V / I<sub>T</sub>',
    step2: '1. I<sub>R</sub> = 120 / 40 = 3.00 A; I<sub>C</sub> = 120 / 30 = 4.00 A<br>2. I<sub>T</sub> = &radic;(3<sup>2</sup> + 4<sup>2</sup>) = <strong>5.00 A</strong><br>3. Z<sub>T</sub> = 120 / 5 = <strong>24.0 &Omega;</strong>; PF = I<sub>R</sub>/I<sub>T</sub> = 3/5 = <strong>0.60 leading</strong>',
    step3: '<strong>I<sub>T</sub> = 5.00 A | Z<sub>T</sub> = 24.0 &Omega; | PF = 0.60 (Leading) | P = 360 W</strong><br><em>Engineering Check:</em> Never add 3 A + 4 A = 7 A! I<sub>R</sub> and I<sub>C</sub> are 90&deg; apart.'
  },
  'RC-sp': {
    title: 'Series–Parallel R–C (AC) Circuit — Fixed Reference Example',
    badge: 'AC 200 V, 50 Hz • Locked Preset Values',
    given: 'V = 200 V AC, X_C = 40 Ω (series) with R₁ = 60 Ω || R₂ = 60 Ω',
    svg: svgSeriesParallel({
      source: { type: 'ac', label: '200 V', sub: '50 Hz' },
      seriesComps: [{ type: 'C', label: 'XC', val: '40 Ω' }],
      parallelBranches: [
        { type: 'R', label: 'R1', val: '60 Ω' },
        { type: 'R', label: 'R2', val: '60 Ω' }
      ],
      currentLabel: 'IT',
      title: 'FIXED REFERENCE: SERIES–PARALLEL R–C CIRCUIT',
      caption: 'Reduce parallel resistors R1 || R2 to RP first, then combine with series XC.'
    }),
    step1: 'R<sub>P</sub> = (R<sub>1</sub>R<sub>2</sub>)/(R<sub>1</sub>+R<sub>2</sub>) &nbsp;|&nbsp; Z<sub>T</sub> = &radic;(R<sub>P</sub><sup>2</sup> + X<sub>C</sub><sup>2</sup>) &nbsp;|&nbsp; I<sub>T</sub> = V / Z<sub>T</sub>',
    step2: '1. R<sub>P</sub> = (60 &times; 60) / (60 + 60) = <strong>30.0 &Omega;</strong><br>2. Z<sub>T</sub> = &radic;(30<sup>2</sup> + 40<sup>2</sup>) = <strong>50.0 &Omega;</strong><br>3. I<sub>T</sub> = 200 / 50 = <strong>4.00 A</strong>; PF = 30/50 = 0.60 leading; P = 200 &times; 4 &times; 0.60 = <strong>480 W</strong>',
    step3: '<strong>R<sub>P</sub> = 30.0 &Omega; | Z<sub>T</sub> = 50.0 &Omega; | I<sub>T</sub> = 4.00 A | P = 480 W</strong><br><em>Engineering Check:</em> Real power P is dissipated ONLY in resistors (P = I<sub>T</sub><sup>2</sup> R<sub>P</sub> = 16 &times; 30 = 480 W).'
  },
  'RC-ps': {
    title: 'Parallel–Series R–C (AC) Circuit — Fixed Reference Example',
    badge: 'AC 120 V, 50 Hz • Locked Preset Values',
    given: 'V = 120 V AC, Branch A: R₁=20Ω + R₂=20Ω (40Ω) || Branch B: XC1=10Ω + XC2=20Ω (30Ω)',
    svg: svgParallelSeries({
      source: { type: 'ac', label: '120 V', sub: '50 Hz' },
      branchA: { name: 'Resistive Branch', c1: { type: 'R', label: 'R1', val: '20 Ω' }, c2: { type: 'R', label: 'R2', val: '20 Ω' }, current: 'IA' },
      branchB: { name: 'Capacitive Branch', c1: { type: 'C', label: 'XC1', val: '10 Ω' }, c2: { type: 'C', label: 'XC2', val: '20 Ω' }, current: 'IB' },
      currentLabel: 'IT',
      title: 'FIXED REFERENCE: PARALLEL–SERIES R–C CIRCUIT',
      caption: 'Sum each branch first (RA = 40 Ω, XCB = 30 Ω), then combine branch currents vectorially.'
    }),
    step1: 'I<sub>A</sub> = V / (R<sub>1</sub>+R<sub>2</sub>), I<sub>B</sub> = V / (X<sub>C1</sub>+X<sub>C2</sub>) &nbsp;|&nbsp; I<sub>T</sub> = &radic;(I<sub>A</sub><sup>2</sup> + I<sub>B</sub><sup>2</sup>)',
    step2: '1. R<sub>A</sub> = 40 &Omega; &rarr; I<sub>A</sub> = 120 / 40 = 3.00 A; X<sub>CB</sub> = 30 &Omega; &rarr; I<sub>B</sub> = 120 / 30 = 4.00 A<br>2. I<sub>T</sub> = &radic;(3<sup>2</sup> + 4<sup>2</sup>) = <strong>5.00 A</strong><br>3. Z<sub>T</sub> = 120 / 5 = <strong>24.0 &Omega;</strong>; P = I<sub>A</sub><sup>2</sup> R<sub>A</sub> = 9 &times; 40 = <strong>360 W</strong>',
    step3: '<strong>I<sub>T</sub> = 5.00 A | Z<sub>T</sub> = 24.0 &Omega; | P = 360 W</strong><br><em>Engineering Check:</em> Capacitive reactances in series add directly (X<sub>CB</sub> = X<sub>C1</sub> + X<sub>C2</sub>).'
  },

  // === 5. R-L CIRCUITS (AC) ===
  'RL-series': {
    title: 'Series R–L (AC) Circuit — Fixed Reference Example',
    badge: 'AC 230 V, 50 Hz • Locked Preset Values',
    given: 'V = 230 V AC (50 Hz), R = 30 Ω, X_L = 40 Ω (L ≈ 127.3 mH)',
    svg: svgSeries({
      source: { type: 'ac', label: '230 V', sub: '50 Hz' },
      comps: [
        { type: 'R', label: 'R', val: '30 Ω' },
        { type: 'L', label: 'XL', val: '40 Ω' }
      ],
      currentLabel: 'I',
      title: 'FIXED REFERENCE: SERIES R–L (AC) CIRCUIT',
      caption: 'Models an industrial motor coil or solenoid: resistance R in series with inductive reactance XL.'
    }),
    step1: 'Z = &radic;(R<sup>2</sup> + X<sub>L</sub><sup>2</sup>) &nbsp;|&nbsp; I = V / Z &nbsp;|&nbsp; PF = R / Z (Lagging) &nbsp;|&nbsp; P = V I cos&phi;',
    step2: '1. Z = &radic;(30<sup>2</sup> + 40<sup>2</sup>) = <strong>50.0 &Omega;</strong><br>2. I = 230 / 50 = <strong>4.60 A</strong><br>3. PF = 30 / 50 = <strong>0.60 lagging</strong>; P = 230 &times; 4.60 &times; 0.60 = <strong>634.8 W</strong>',
    step3: '<strong>Z = 50.0 &Omega; | I = 4.60 A | PF = 0.60 (Lagging) | P = 634.8 W</strong><br><em>Engineering Check:</em> Inductive current LAGS supply voltage.'
  },
  'RL-parallel': {
    title: 'Parallel R–L (AC) Circuit — Fixed Reference Example',
    badge: 'AC 240 V, 50 Hz • Locked Preset Values',
    given: 'V = 240 V AC, R = 60 Ω || X_L = 80 Ω',
    svg: svgParallel({
      source: { type: 'ac', label: '240 V', sub: '50 Hz' },
      branches: [
        { type: 'R', label: 'R', val: '60 Ω', current: 'IR' },
        { type: 'L', label: 'XL', val: '80 Ω', current: 'IL' }
      ],
      currentLabel: 'IT',
      title: 'FIXED REFERENCE: PARALLEL R–L (AC) CIRCUIT',
      caption: 'Find IR and IL separately, then combine vectorially: IT = √(IR² + IL²).'
    }),
    step1: 'I<sub>R</sub> = V / R, I<sub>L</sub> = V / X<sub>L</sub> &nbsp;|&nbsp; I<sub>T</sub> = &radic;(I<sub>R</sub><sup>2</sup> + I<sub>L</sub><sup>2</sup>) &nbsp;|&nbsp; Z<sub>T</sub> = V / I<sub>T</sub>',
    step2: '1. I<sub>R</sub> = 240 / 60 = 4.00 A; I<sub>L</sub> = 240 / 80 = 3.00 A<br>2. I<sub>T</sub> = &radic;(4<sup>2</sup> + 3<sup>2</sup>) = <strong>5.00 A</strong><br>3. Z<sub>T</sub> = 240 / 5 = <strong>48.0 &Omega;</strong>; PF = 4/5 = <strong>0.80 lagging</strong>',
    step3: '<strong>I<sub>T</sub> = 5.00 A | Z<sub>T</sub> = 48.0 &Omega; | PF = 0.80 (Lagging) | P = 960 W</strong><br><em>Engineering Check:</em> Power P = V &times; I<sub>R</sub> = 240 &times; 4 = 960 W.'
  },
  'RL-sp': {
    title: 'Series–Parallel R–L (AC) Circuit — Fixed Reference Example',
    badge: 'AC 200 V, 50 Hz • Locked Preset Values',
    given: 'V = 200 V AC, X_L = 40 Ω (series) with R₁ = 60 Ω || R₂ = 60 Ω',
    svg: svgSeriesParallel({
      source: { type: 'ac', label: '200 V', sub: '50 Hz' },
      seriesComps: [{ type: 'L', label: 'XL', val: '40 Ω' }],
      parallelBranches: [
        { type: 'R', label: 'R1', val: '60 Ω' },
        { type: 'R', label: 'R2', val: '60 Ω' }
      ],
      currentLabel: 'IT',
      title: 'FIXED REFERENCE: SERIES–PARALLEL R–L CIRCUIT',
      caption: 'Reduce parallel resistive loads first (RP = 30 Ω), then combine with series XL = 40 Ω.'
    }),
    step1: 'R<sub>P</sub> = (R<sub>1</sub>R<sub>2</sub>)/(R<sub>1</sub>+R<sub>2</sub>) &nbsp;|&nbsp; Z<sub>T</sub> = &radic;(R<sub>P</sub><sup>2</sup> + X<sub>L</sub><sup>2</sup>) &nbsp;|&nbsp; I<sub>T</sub> = V / Z<sub>T</sub>',
    step2: '1. R<sub>P</sub> = (60 &times; 60)/(60 + 60) = <strong>30.0 &Omega;</strong><br>2. Z<sub>T</sub> = &radic;(30<sup>2</sup> + 40<sup>2</sup>) = <strong>50.0 &Omega;</strong><br>3. I<sub>T</sub> = 200 / 50 = <strong>4.00 A</strong>; P = I<sub>T</sub><sup>2</sup> R<sub>P</sub> = 16 &times; 30 = <strong>480 W</strong>',
    step3: '<strong>R<sub>P</sub> = 30.0 &Omega; | Z<sub>T</sub> = 50.0 &Omega; | I<sub>T</sub> = 4.00 A | P = 480 W</strong><br><em>Engineering Check:</em> PF = R<sub>P</sub> / Z<sub>T</sub> = 30 / 50 = 0.60 lagging.'
  },
  'RL-ps': {
    title: 'Parallel–Series R–L (AC) Circuit — Fixed Reference Example',
    badge: 'AC 240 V, 50 Hz • Locked Preset Values',
    given: 'V = 240 V AC, Branch A: R₁=25Ω + R₂=35Ω (60Ω) || Branch B: XL1=30Ω + XL2=50Ω (80Ω)',
    svg: svgParallelSeries({
      source: { type: 'ac', label: '240 V', sub: '50 Hz' },
      branchA: { name: 'Resistive Branch', c1: { type: 'R', label: 'R1', val: '25 Ω' }, c2: { type: 'R', label: 'R2', val: '35 Ω' }, current: 'IA' },
      branchB: { name: 'Inductive Branch', c1: { type: 'L', label: 'XL1', val: '30 Ω' }, c2: { type: 'L', label: 'XL2', val: '50 Ω' }, current: 'IB' },
      currentLabel: 'IT',
      title: 'FIXED REFERENCE: PARALLEL–SERIES R–L CIRCUIT',
      caption: 'Sum each branch first (RA = 60 Ω, XLB = 80 Ω), then combine currents vectorially.'
    }),
    step1: 'I<sub>A</sub> = V / R<sub>A</sub>, I<sub>B</sub> = V / X<sub>LB</sub> &nbsp;|&nbsp; I<sub>T</sub> = &radic;(I<sub>A</sub><sup>2</sup> + I<sub>B</sub><sup>2</sup>) &nbsp;|&nbsp; Z<sub>T</sub> = V / I<sub>T</sub>',
    step2: '1. R<sub>A</sub> = 60 &Omega; &rarr; I<sub>A</sub> = 240/60 = 4.00 A; X<sub>LB</sub> = 80 &Omega; &rarr; I<sub>B</sub> = 240/80 = 3.00 A<br>2. I<sub>T</sub> = &radic;(4<sup>2</sup> + 3<sup>2</sup>) = <strong>5.00 A</strong><br>3. Z<sub>T</sub> = 240 / 5 = <strong>48.0 &Omega;</strong>; P = 240 &times; 4 = <strong>960 W</strong>',
    step3: '<strong>I<sub>T</sub> = 5.00 A | Z<sub>T</sub> = 48.0 &Omega; | P = 960 W</strong><br><em>Engineering Check:</em> PF = I<sub>A</sub> / I<sub>T</sub> = 4 / 5 = 0.80 lagging.'
  },

  // === 6. R-L-C CIRCUITS (AC) ===
  'RLC-series': {
    title: 'Series R–L–C (AC) Circuit — Fixed Reference Example',
    badge: 'AC 250 V, 50 Hz • Locked Preset Values',
    given: 'V = 250 V AC, R = 40 Ω, X_L = 90 Ω, X_C = 60 Ω',
    svg: svgSeries({
      source: { type: 'ac', label: '250 V', sub: '50 Hz' },
      comps: [
        { type: 'R', label: 'R', val: '40 Ω' },
        { type: 'L', label: 'XL', val: '90 Ω' },
        { type: 'C', label: 'XC', val: '60 Ω' }
      ],
      currentLabel: 'I',
      title: 'FIXED REFERENCE: SERIES R–L–C (AC) CIRCUIT',
      caption: 'XL and XC oppose each other (180° apart): net reactance X = XL − XC.'
    }),
    step1: 'X = X<sub>L</sub> &minus; X<sub>C</sub> &nbsp;|&nbsp; Z = &radic;(R<sup>2</sup> + (X<sub>L</sub> &minus; X<sub>C</sub>)<sup>2</sup>) &nbsp;|&nbsp; I = V / Z',
    step2: '1. Net reactance: X = 90 &minus; 60 = <strong>+30.0 &Omega; (Inductive)</strong><br>2. Z = &radic;(40<sup>2</sup> + 30<sup>2</sup>) = <strong>50.0 &Omega;</strong><br>3. I = 250 / 50 = <strong>5.00 A</strong>; PF = 40/50 = <strong>0.80 lagging</strong>; P = 250 &times; 5 &times; 0.80 = <strong>1000 W</strong>',
    step3: '<strong>Z = 50.0 &Omega; | I = 5.00 A | PF = 0.80 (Lagging) | P = 1000 W</strong><br><em>Engineering Check:</em> Since X<sub>L</sub> &gt; X<sub>C</sub>, circuit is net inductive. At resonance (X<sub>L</sub> = X<sub>C</sub>), Z = R!'
  },
  'RLC-parallel': {
    title: 'Parallel R–L–C (AC) Circuit — Fixed Reference Example',
    badge: 'AC 240 V, 50 Hz • Locked Preset Values',
    given: 'V = 240 V AC, R = 60 Ω || X_L = 40 Ω || X_C = 80 Ω',
    svg: svgParallel({
      source: { type: 'ac', label: '240 V', sub: '50 Hz' },
      branches: [
        { type: 'R', label: 'R', val: '60 Ω', current: 'IR' },
        { type: 'L', label: 'XL', val: '40 Ω', current: 'IL' },
        { type: 'C', label: 'XC', val: '80 Ω', current: 'IC' }
      ],
      currentLabel: 'IT',
      title: 'FIXED REFERENCE: PARALLEL R–L–C (AC) CIRCUIT',
      caption: 'Reactive branch currents IL and IC cancel each other: net reactive current = |IL − IC|.'
    }),
    step1: 'I<sub>R</sub>=V/R, I<sub>L</sub>=V/X<sub>L</sub>, I<sub>C</sub>=V/X<sub>C</sub> &nbsp;|&nbsp; I<sub>T</sub> = &radic;(I<sub>R</sub><sup>2</sup> + (I<sub>L</sub> &minus; I<sub>C</sub>)<sup>2</sup>)',
    step2: '1. I<sub>R</sub> = 240/60 = 4.0 A; I<sub>L</sub> = 240/40 = 6.0 A; I<sub>C</sub> = 240/80 = 3.0 A<br>2. Net reactive current: I<sub>L</sub> &minus; I<sub>C</sub> = 6.0 &minus; 3.0 = <strong>3.0 A (Inductive)</strong><br>3. I<sub>T</sub> = &radic;(4<sup>2</sup> + 3<sup>2</sup>) = <strong>5.00 A</strong>; Z<sub>T</sub> = 240 / 5 = <strong>48.0 &Omega;</strong>',
    step3: '<strong>I<sub>T</sub> = 5.00 A | Z<sub>T</sub> = 48.0 &Omega; | PF = 0.80 (Lagging) | P = 960 W</strong><br><em>Engineering Check:</em> Adding C reduced net reactive current from 6 A to 3 A — this is Power Factor Correction!'
  },
  'RLC-sp': {
    title: 'Series–Parallel R–L–C (AC) Circuit — Fixed Reference Example',
    badge: 'AC 250 V, 50 Hz • Locked Preset Values',
    given: 'V = 250 V AC, X_L = 90 Ω & X_C = 60 Ω (series) with R₁ = 80 Ω || R₂ = 80 Ω',
    svg: svgSeriesParallel({
      source: { type: 'ac', label: '250 V', sub: '50 Hz' },
      seriesComps: [
        { type: 'L', label: 'XL', val: '90 Ω' },
        { type: 'C', label: 'XC', val: '60 Ω' }
      ],
      parallelBranches: [
        { type: 'R', label: 'R1', val: '80 Ω' },
        { type: 'R', label: 'R2', val: '80 Ω' }
      ],
      currentLabel: 'IT',
      title: 'FIXED REFERENCE: SERIES–PARALLEL R–L–C CIRCUIT',
      caption: 'Reduce parallel resistive load RP first, find net reactance (XL − XC), then ZT.'
    }),
    step1: 'R<sub>P</sub> = (R<sub>1</sub>R<sub>2</sub>)/(R<sub>1</sub>+R<sub>2</sub>) &nbsp;|&nbsp; Z<sub>T</sub> = &radic;(R<sub>P</sub><sup>2</sup> + (X<sub>L</sub> &minus; X<sub>C</sub>)<sup>2</sup>)',
    step2: '1. R<sub>P</sub> = (80 &times; 80)/(80 + 80) = <strong>40.0 &Omega;</strong><br>2. Net X = 90 &minus; 60 = 30.0 &Omega; &rarr; Z<sub>T</sub> = &radic;(40<sup>2</sup> + 30<sup>2</sup>) = <strong>50.0 &Omega;</strong><br>3. I<sub>T</sub> = 250 / 50 = <strong>5.00 A</strong>; P = I<sub>T</sub><sup>2</sup> R<sub>P</sub> = 25 &times; 40 = <strong>1000 W</strong>',
    step3: '<strong>R<sub>P</sub> = 40.0 &Omega; | Z<sub>T</sub> = 50.0 &Omega; | I<sub>T</sub> = 5.00 A | P = 1000 W</strong><br><em>Engineering Check:</em> PF = 40 / 50 = 0.80 lagging.'
  },
  'RLC-ps': {
    title: 'Parallel–Series R–L–C (AC) Circuit — Fixed Reference Example',
    badge: 'AC 240 V, 50 Hz • Locked Preset Values',
    given: 'V = 240 V AC, Branch A: R₁=30Ω + R₂=30Ω (60Ω) || Branch B: XL=120Ω + XC=40Ω (net 80Ω)',
    svg: svgParallelSeries({
      source: { type: 'ac', label: '240 V', sub: '50 Hz' },
      branchA: { name: 'Resistive Branch', c1: { type: 'R', label: 'R1', val: '30 Ω' }, c2: { type: 'R', label: 'R2', val: '30 Ω' }, current: 'IA' },
      branchB: { name: 'L-C Branch', c1: { type: 'L', label: 'XL', val: '120 Ω' }, c2: { type: 'C', label: 'XC', val: '40 Ω' }, current: 'IB' },
      currentLabel: 'IT',
      title: 'FIXED REFERENCE: PARALLEL–SERIES R–L–C CIRCUIT',
      caption: 'Branch A is pure resistive (60 Ω); Branch B net reactance is |XL − XC| = 80 Ω.'
    }),
    step1: 'R<sub>A</sub> = R<sub>1</sub>+R<sub>2</sub>, X<sub>B</sub> = |X<sub>L</sub> &minus; X<sub>C</sub>| &nbsp;|&nbsp; I<sub>T</sub> = &radic;(I<sub>A</sub><sup>2</sup> + I<sub>B</sub><sup>2</sup>)',
    step2: '1. R<sub>A</sub> = 60 &Omega; &rarr; I<sub>A</sub> = 240/60 = 4.00 A; X<sub>B</sub> = 120 &minus; 40 = 80 &Omega; &rarr; I<sub>B</sub> = 240/80 = 3.00 A<br>2. I<sub>T</sub> = &radic;(4<sup>2</sup> + 3<sup>2</sup>) = <strong>5.00 A</strong><br>3. Z<sub>T</sub> = 240 / 5 = <strong>48.0 &Omega;</strong>; PF = 4/5 = <strong>0.80 lagging</strong>',
    step3: '<strong>I<sub>T</sub> = 5.00 A | Z<sub>T</sub> = 48.0 &Omega; | PF = 0.80 (Lagging) | P = 960 W</strong><br><em>Engineering Check:</em> Subtract X<sub>L</sub> and X<sub>C</sub> inside Branch B before dividing into 240 V.'
  }
};

module.exports = { REF_CASES };
