# DJJ20263 Interactive Learning Course — Workspace Rules

## HTML Generator Build Scripts (`scripts/build_*.js`)

- **Do not edit generated `.html` files directly** when a corresponding `scripts/build_*.js` script exists (`scripts/build_login.js`, `scripts/build_dashboard.js`, `scripts/build_slides.js`, `scripts/build_index_page.js`, `scripts/build_topic*.js`, `scripts/build_circuits_lab.js`, `scripts/build_glossary.js`). Edit the generator script and rebuild.
- **Escape inline `<script>` strings safely inside template literals**:
  - Never write `\'` inside a single-quoted inline JS string within a `` `...` `` template literal — Node.js strips the single backslash during generation, producing an unescaped `'` and a fatal `SyntaxError` in the generated HTML.
  - Wrap strings containing apostrophes in double quotes (`"..."`) or double-escape (`\\'`).
- **Sync initial UI state on load**: For dropdown- or tab-driven views (such as `#role-dropdown` on `login.html`), call the view-sync function on initial page load as well as on `change` events so hash routes and browser-restored form states always match the rendered section.

## Mandatory Build & Verification

- After editing any `scripts/build_*.js` script or JS asset:
  1. Rebuild the affected page(s) (e.g., `node scripts/build_login.js` or `node scripts/build_all.js`).
  2. Run `node scripts/quality_check.js` and confirm **0 failures**, including the `vm.Script` syntax check on all inline `<script>` blocks across every generated `.html` page.

## SVG Schematics & Canvas Graphs

- **No wires shorting across plates:** Never draw a single continuous `<line>` across a DC battery or capacitor symbol. Split the wire into two segments terminating cleanly at the outer faces of the plates (verified automatically by `quality_check.js`).
- **Orthogonal 90° closed-loop wiring:** Route circuit schematic wires strictly horizontally/vertically with clear junction nodes; avoid diagonal connecting wires.
- **Shared SVG helpers:** Place reusable circuit topology SVGs (Series, Parallel, Series–Parallel, Parallel–Series) in `build_circuit_svgs.js` rather than duplicating inline SVG markup.
- **Academic axes on waveform canvases:** All oscilloscope/waveform `<canvas>` plots (AC/DC, 3-phase, rectifier) must display labelled X-axis (time/angle with units) and Y-axis (voltage/current with zero-line and scale ticks).

## Content, Extra Notes & Search Index Hygiene

- **Extra Notes naming:** Display `Extra Notes` in UI navigation while keeping the filename `circuits_lab.html` for backward link compatibility.
- **Keep Search & QA in sync:** Whenever adding new sections or worked examples to any topic or `build_circuits_lab.js`, also update `build_search_index.js` and add corresponding arithmetic verification checks to `quality_check.js`.
- **100% English ILC UI & Zero Dummy Data:** Keep all website UI text, diagnostics (*"Why Doesn't This Work?"*), quizzes, and email templates in English (retain official names such as *Politeknik Merlimau Melaka* and sheet tab `Rekod_Kemajuan_Kuiz`). Never seed dummy student records/codes or plaintext passwords.

## Google Apps Script & Dashboard Contract

- **`google-sheets/Code.gs`:** Must remain 100% pure-ASCII and start directly with `var ` on line 1 (never a leading `/**` block comment).
- **Real JSON requests:** All Apps Script `POST` calls must use `Content-Type: text/plain; charset=utf-8` and parse real JSON responses — never use silent `mode: 'no-cors'`.
- **Separate Student vs. Admin/Staff tables:** In `lecturer_dashboard.html`, keep students (`studentsTbody`) strictly separated from Admin/Staff (`staffTbody`), and count only `role === 'student'` for student and class KPIs.

## Git & Multi-PC Handover Workflow

- **Exclude raw `materials/` from Git:** Keep heavy source files (`.pptx`, raw media) in local/OneDrive `materials/` only. Copy only lightweight web-ready assets (`assets/slides/*.pdf`, `assets/video/*.mp4`, `assets/img/*`) into `assets/`.
- **Update `HANDOVER_SYNC.md` after every push:** After completing changes and pushing to `origin main`, update `HANDOVER_SYNC.md` with the latest commit hash, summary of changes, and any pending items so work can resume seamlessly on any PC via `git pull origin main`.
