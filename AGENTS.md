# DJJ20263 Interactive Learning Course — Workspace Rules

## HTML Generator Build Scripts (`build_*.js`)

- **Do not edit generated `.html` files directly** when a corresponding `build_*.js` script exists (`build_login.js`, `build_dashboard.js`, `build_slides.js`, `build_index_page.js`, `build_topic*.js`, `build_circuits_lab.js`, `build_glossary.js`). Edit the generator script and rebuild.
- **Escape inline `<script>` strings safely inside template literals**:
  - Never write `\'` inside a single-quoted inline JS string within a `` `...` `` template literal — Node.js strips the single backslash during generation, producing an unescaped `'` and a fatal `SyntaxError` in the generated HTML.
  - Wrap strings containing apostrophes in double quotes (`"..."`) or double-escape (`\\'`).
- **Sync initial UI state on load**: For dropdown- or tab-driven views (such as `#role-dropdown` on `login.html`), call the view-sync function on initial page load as well as on `change` events so hash routes and browser-restored form states always match the rendered section.

## Mandatory Build & Verification

- After editing any `build_*.js` script or JS asset:
  1. Rebuild the affected page(s) (e.g., `node build_login.js` or `node build_all.js`).
  2. Run `node quality_check.js` and confirm **0 failures**, including the `vm.Script` syntax check on all inline `<script>` blocks across every generated `.html` page.
