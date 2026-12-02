const fs = require('fs');
const path = require('path');

let allGood = true;
function check(cond, msg) {
  if (cond) console.log(`✓ ${msg}`);
  else { console.error(`✗ FAIL: ${msg}`); allGood = false; }
}

console.log('=== 1. VERIFYING GENERATED HTML PAGES ===');
const pages = ['index.html', 'topic1.html', 'topic2.html', 'topic3.html', 'topic4.html', 'topic5.html', 'circuits_lab.html', 'glossary.html', 'login.html', 'lecturer_dashboard.html', 'interactive_slides.html'];
pages.forEach(p => {
  const full = path.join(__dirname, p);
  if (!fs.existsSync(full)) { check(false, `${p} missing`); return; }
  const html = fs.readFileSync(full, 'utf8');
  const size = fs.statSync(full).size;
  check(size > 3000, `${p} exists (${size} bytes)`);
  check(html.includes('DJJ20263'), `${p} contains DJJ20263 branding`);
  check(html.includes('assets/img/pmm-logo.png'), `${p} references official PMM logo`);
  check(!html.includes('\\frac{'), `${p} contains no raw LaTeX \\frac{}`);
});

console.log('\n=== 2. VERIFYING ASSETS & OPTION B FALLBACKS ===');
['assets/css/style.css', 'assets/css/components.css', 'assets/css/eet-extras.css',
 'assets/js/app.js', 'assets/js/quiz.js', 'assets/js/tracker.js', 'assets/js/simulators.js', 'assets/js/labs-canvas.js', 'assets/js/calc-checker.js',
 'assets/js/search-data.js', 'assets/img/pmm-logo.png', 'google-sheets/Code.gs', 'vercel.json', '_headers'].forEach(f => {
  check(fs.existsSync(path.join(__dirname, f)), `Asset ${f} exists`);
});
for (let t = 1; t <= 5; t++) {
  const fb = `fallback-content/topic${t}-notes-and-quiz.txt`;
  check(fs.existsSync(path.join(__dirname, fb)), `Fallback ${fb} exists`);
}

console.log('\n=== 3. RE-VERIFYING WORKED EXAMPLE ARITHMETIC IN CODE ===');
// Topic 1
check(Math.abs(12 / 0.50 - 24) < 1e-9 && Math.abs(12 * 0.50 - 6.0) < 1e-9, 'T1 WE1: R=24 ohm, P=6.0 W');
const rp1 = (6 * 12) / (6 + 12), rt1 = 4 + rp1, it1 = 24 / rt1, vp1 = it1 * rp1, i2_1 = vp1 / 6;
check(Math.abs(rt1 - 8) < 1e-9 && Math.abs(it1 - 3) < 1e-9 && Math.abs(i2_1 - 2) < 1e-9, 'T1 WE2: RT=8 ohm, IT=3.0 A, I2=2.0 A');
const e1_kwh = 3 * 2.0 * 5 * 22, e1_mj = e1_kwh * 3.6, cost1 = e1_kwh * 0.509;
check(Math.abs(e1_kwh - 660) < 1e-9 && Math.abs(e1_mj - 2376) < 1e-9 && Math.abs(cost1 - 335.94) < 1e-6, 'T1 WE3: 660 kWh, 2376 MJ, RM 335.94');
const vpSec = 12 * Math.SQRT2, vpRect = vpSec - 1.4, vrpp = 0.12 / (2 * 50 * 1e-3), vdc = vpRect - vrpp / 2;
check(Math.abs(vpSec - 16.9706) < 0.01 && Math.abs(vpRect - 15.5706) < 0.01 && Math.abs(vrpp - 1.20) < 1e-9 && Math.abs(vdc - 14.9706) < 0.01, 'T1 WE-ACDC: VpSec=16.97V, VpRect=15.57V, Vrpp=1.20V, Vdc=14.97V');

// Topic 2
check(Math.abs(0.5 * 0.05 * 16 - 0.40) < 1e-9 && Math.abs(0.5 * 1e-3 * 576 - 0.288) < 1e-9, 'T2 WE1: WL=0.40 J, WC=0.288 J');
check(Math.abs((12 * 6) / (12 + 6) + 8 - 12) < 1e-9, 'T2 WE2: CT=12.0 uF');
const n2 = 800 * (23 / 230), i1 = 5.0 * (23 / 230), phim = 230 / (4.44 * 50 * 800);
check(Math.abs(n2 - 80) < 1e-9 && Math.abs(i1 - 0.50) < 1e-9 && Math.abs(phim * 1000 - 1.295045) < 0.01, 'T2 WE3: N2=80, I1=0.50 A, Phi_m=1.30 mWb');

// Topic 3
check(Math.abs((120 * 50) / 6 - 1000) < 1e-9, 'T3 WE1: Ns=1000 rpm');
const s32 = (1500 - 1425) / 1500;
check(Math.abs(s32 - 0.05) < 1e-9 && Math.abs(s32 * 50 - 2.5) < 1e-9, 'T3 WE2: s=5.0%, fr=2.5 Hz');
const nr33 = 1500 * (1 - 0.04), t33 = (60 * 3750) / (2 * Math.PI * nr33), eff33 = (3750 / 4400) * 100;
check(Math.abs(nr33 - 1440) < 1e-9 && Math.abs(t33 - 24.868) < 0.01 && Math.abs(eff33 - 85.227) < 0.01, 'T3 WE3: Nr=1440 rpm, T=24.87 Nm, eff=85.23%');

// Topic 5
const rexp = 6.0 / 0.024, err5 = (Math.abs(rexp - 240) / 240) * 100;
check(Math.abs(rexp - 250) < 1e-9 && Math.abs(err5 - 4.1667) < 0.01, 'T5 WE1: Rexp=250.0 ohm, %Error=4.17%');

console.log('\n=== SUMMARY ===');
if (allGood) {
  console.log('ALL QUALITY CHECKS PASSED!');
  process.exit(0);
} else {
  console.error('SOME CHECKS FAILED!');
  process.exit(1);
}
