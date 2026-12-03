# 🔄 HANDOVER & MULTI-PC SYNC — ILC DJJ20263 (Electrical & Electronic Technology)

> **Last Updated:** 2026-12-03 12:51 (+08:00)  
> **Latest Synced Commit:** Added Admin-only User Management (Add, Edit, Assign Role/Level, Suspend/Activate, Remove) in `lecturer_dashboard.html` & `google-sheets/Code.gs`, plus strict Admin/Staff RBAC check in `login.html` on `main`  
> **Project Status:** ✅ Admin User CRUD & RBAC, Collapsible Sidebar UX, Clean Root Structure, All Applied Extensions Integrated into Topics 1–5, 100% Aligned & Cited with Local eBook, 3-Submission OCR Policy Active, QA `Total failures: 0`, Live on GitHub Pages

---

## 1. Quick Links & Live Endpoints

| Item | Value |
|---|---|
| **Live Website (GitHub Pages)** | `https://muhdhafizzullah.github.io/ILC-DJJ20263-EET/` |
| **GitHub Repository** | `https://github.com/muhdhafizzullah/ILC-DJJ20263-EET.git` (`main` branch) |
| **Live Google Apps Script (`/exec`)** | `https://script.google.com/macros/s/AKfycbzyqMinna8Q8riamGqnuskBXo4JR-19wZFWuN_zg6l734vY0aA67VH_0cldyS2kOUjA/exec` |
| **MQTT Live Slides Broker** | `wss://broker.emqx.io:8084/mqtt` (isolated topic: `pmm/djj20263/live/<ROOM_CODE>/...`) |
| **Admin / Staff Code** | `JMHZ` (`muhdhafizzullah@pmm.edu.my`, SHA-256 hash only — never plaintext in repo) |
| **Active Class Access Code** | `DTP2C@S2-2627` (`DJJ20263-DTP2C`, active until `2026-12-09`) |

---

## 2. Current Architecture & Completed Features

### Core Pages (11 HTML Files — Generated via `node build_all.js`)
- `index.html` (`build_index_page.js`) — Official DJJ20263 Course Hub (Signed Course Outline 04.08.2025, CLO1–CLO3, Teaching Schedule, APA References, Course Outline PDF bar).
- `topic1.html` (`build_topic1.js`) — Official 1.1–1.4 + DC/AC Oscilloscope Lab + Live AC-to-DC Converter Schematic (90° orthogonal closed-loop wiring) + 4-Stage Waveforms & *"Why Doesn't This Work?"* Fault Diagnostics + DC R-L-C Transient Lab + Ohm's Law Simulator + Paper-Work Auto-Checker + 10-Q Quiz + Official Topic 1 PDF bar.
- `topic2.html` (`build_topic2.js`) — Official 2.1–2.4 + **Figure 2.2 Video (`assets/video/001-how-single-phase-transformer-works.mp4`)** + Faraday's & Lenz's Law Lab + Solenoid Flux Lab + Transformer Dual-Waveform Lab + Paper-Work Auto-Checker + 10-Q Quiz + Official Topic 2 PDF bar.
- `topic3.html` (`build_topic3.js`) — Official 3.1–3.4 + Animated 3-Phase Induction Motor Canvas Lab + Slip Calculator + Paper-Work Auto-Checker + 10-Q Quiz + Official Topic 3 PDF bar.
- `topic4.html` (`build_topic4.js`) — Official 4.1–4.4 + Interactive Logic Gate Simulator + H-Bridge Q1–Q4 Motor Driver Lab + Paper-Work Auto-Checker + 10-Q Quiz + Official Topic 4 PDF bar.
- `topic5.html` (`build_topic5.js`) — Official 5.1–5.3 (no fabricated lab sheets) + 4-Band Resistor Colour Code Decoder & DMM Safety Trainer + Paper-Work Auto-Checker + 10-Q Quiz + Official Topic 5 PDF bar.
- `circuits_lab.html` (`build_circuits_lab.js` + `build_circuit_svgs.js` + `build_ref_studio_data.js`) — **Extra Notes**: Practical 4-topology notes & SVG schematics (R, L, C, RC, RL, RLC), DC vs AC R-C/R-L/R-L-C guide, **🔒 Fixed-Value Interactive Circuit Reference Studio (24 locked preset combinations — anti-copy guided reference)**, Single-Phase vs Three-Phase (**Star Y & Delta Δ**) with academic X/Y axes, **4 Industrial Field Topics** (PFC, Protection/Earthing, DOL vs Star-Delta, VFD & Cable Sizing), and **📸 Photo-Scan OCR Paper Working Checker (Tesseract.js)**.
- `glossary.html` (`build_glossary.js`) — 32 searchable EET terms.
- `login.html` (`build_login.js`) — 100% English Unified Role Dropdown (`Student` / `Staff` / `Admin`), 3-Layer Registration (live `verify_code` before TAC + 60s resend cooldown + 6-digit Email TAC), Self-Service Password Reset (+ 60s cooldown), `?api=` auto-sync banner, and Online + Offline SHA-256 fallback for Admin/Staff.
- `lecturer_dashboard.html` (`build_dashboard.js`) — 100% English Admin/Staff-only dashboard, 4 KPI cards (students & student classes only), Google Sheets URL + `🔄 Reload All Data` + `🔗 Copy Student Registration Link`, dynamic `Access_Codes` manager (`datetime-local`), **separate `studentsTbody` (Students Only) & `staffTbody` (Admin & Staff)** tables, Quiz/Progress search & CSV export, and 1-click Copy `Code.gs`.
- `interactive_slides.html` (`build_slides.js`) — **8K-Sharp PDF.js Vector Viewer** (7680 px desktop / 3840 px mobile, 140ms crisp post-zoom re-render) loading all 6 official PDFs from `assets/slides/`, with `📄 PDF Deck` ↔ `⚡ Vector Notes` toggle (52 built-in vector slides offline fallback), `📥 PDF` download, zero-blur `transform: none` at 100%, iOS Immersive Fullscreen (`F`), and MQTT real-time classroom sync (`pmm/djj20263/live/`).

### Key Modular Assets & Backend
- `AGENTS.md` — Persistent workspace rules (HTML generator discipline, SVG no-shorting & orthogonal wiring, academic X/Y axes, Extra Notes/search/QA sync, pure-ASCII `Code.gs`, and `HANDOVER_SYNC.md` updates).
- `build_circuit_svgs.js` — Shared SVG schematic builder for 4-topology R, L, C, RC, RL, and RLC circuits.
- `assets/js/auth-config.js` & `assets/js/auth.js` — Zero-flash pre-paint auth gate loaded in `<head>` on all pages.
- `assets/js/tracker.js` — Real JSON `POST` (`Content-Type: text/plain; charset=utf-8`, zero `mode: 'no-cors'`), 100% English status bar & cloud progress sync.
- `google-sheets/Code.gs` — 100% pure-ASCII, starts directly with `var ADMIN_EMAIL` at line 1, auto-creates 4 tabs (`Users`, `TAC_Codes`, `Access_Codes`, `Rekod_Kemajuan_Kuiz`), live and verified.
- `assets/slides/*.pdf` — All 6 official PDF decks (~5.95 MB total).
- `assets/video/001-how-single-phase-transformer-works.mp4` — Embedded in Topic 2 Figure 2.2 (4.16 MB).
- `fallback-content/topic1..5-notes-and-quiz.txt` — Option B Google Sites/Forms plain-text fallback.

---

## 3. Rules & Guardrails (Always Enforce on Any PC)

1. **Zero Removal Rule:** Never delete or dilute existing DJJ20263 notes, formulas, Canvas labs, Paper-Work Auto-Checkers, quizzes, or `fallback-content/`.
2. **Zero Dummy Data & Zero Plaintext Passwords:** Never seed dummy student accounts/records/codes or store plaintext passwords anywhere in the repo.
3. **100% English ILC UI:** Keep all website UI text, diagnostics, quizzes, login, dashboard, and email templates in clean English (official names like *Politeknik Merlimau Melaka* and sheet tab `Rekod_Kemajuan_Kuiz` stay unchanged).
4. **GitHub Pages Only:** Pure static HTML5/CSS3/Vanilla JS — no build frameworks, no Streamlit, no `vercel.json`.
5. **Keep Heavy Source Files Out of Git:** `materials/` (large `.pptx` files) stays local/OneDrive only and is excluded from Git commits. Only lightweight web assets (`assets/slides/*.pdf`, `assets/video/*.mp4`, `assets/img/*`) are committed.
6. **Always Rebuild & Run QA Before Pushing:**
   ```powershell
   git pull origin main
   node scripts/build_all.js
   node scripts/quality_check.js   # Must report: Total failures: 0
   git add <changed-files>
   git commit -m "your message"
   git push origin main
   ```

---

## 4. Ready-to-Paste Prompt to Continue on Another PC

Copy and paste this prompt into Antigravity on any other PC after running `git pull origin main`:

```markdown
Read `HANDOVER_SYNC.md` in the `ILC-DJJ20263-EET` folder first to restore full project context.
Follow all rules in `HANDOVER_SYNC.md` (Zero Removal, Zero Dummy Data, 100% English ILC UI, GitHub Pages only, run `node build_all.js` + `node quality_check.js` with 0 failures before pushing, and update `HANDOVER_SYNC.md` after finishing).

My next task is: [DESCRIBE YOUR NEXT TASK HERE]
```

---

## 5. Pending / Future Ideas (Optional)
- `materials/image/` is currently empty — if new custom diagrams/photos are added there later, copy optimized web images to `assets/img/` and embed them in the corresponding `build_topic*.js`.
- If additional videos are added to `materials/video/`, copy to `assets/video/` with clean lowercase URL-safe filenames and embed with `<video controls playsinline preload="metadata">`.
