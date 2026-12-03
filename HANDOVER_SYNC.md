# 🔄 HANDOVER & MULTI-PC SYNC — ILC DJJ20263 (Electrical & Electronic Technology)

> **Last Updated:** 2026-12-03 23:29 (+08:00)  
> **Latest Synced Commit:** Synced all Markdown docs (`README.md`, `AGENTS.md`, `HANDOVER_SYNC.md`) with current `scripts/` architecture, Mechanical-Diploma & SVG plot guardrails, OneDrive-safe Windows Git flags, latest local workspace path, and verified live Admin (`JMHZ`) login status on `main`  
> **Project Status:** ✅ Admin-Only Dashboard & User CRUD, Collapsible Sidebar UX, Clean `scripts/` Structure, All Applied Extensions Integrated into Topics 1–5, 100% Aligned & Cited with Local eBook, 3-Submission OCR Policy Active, Live Admin Login Verified, QA `Total failures: 0`, Live on GitHub Pages

---

## 1. Quick Links & Live Endpoints

| Item | Value |
|---|---|
| **Local Workspace Path (OneDrive)** | `C:\Users\emhzx\OneDrive - Politeknik merlimau melaka\Documents\Antigravity\ILC-DJJ20263-EET` |
| **Live Website (GitHub Pages)** | `https://muhdhafizzullah.github.io/ILC-DJJ20263-EET/` |
| **GitHub Repository** | `https://github.com/muhdhafizzullah/ILC-DJJ20263-EET.git` (`main` branch) |
| **Live Google Apps Script (`/exec`)** | `https://script.google.com/macros/s/AKfycbzyqMinna8Q8riamGqnuskBXo4JR-19wZFWuN_zg6l734vY0aA67VH_0cldyS2kOUjA/exec` |
| **MQTT Live Slides Broker** | `wss://broker.emqx.io:8084/mqtt` (isolated topic: `pmm/djj20263/live/<ROOM_CODE>/...`) |
| **Primary Admin / Staff Code** | `JMHZ` (`muhdhafizzullah@pmm.edu.my`, dual `admin,staff` roles, SHA-256 hash only — never plaintext in repo) |
| **Active Class Access Code** | `DTP2C@S2-2627` (`DJJ20263-DTP2C`, active until `2026-12-09`) |

---

## 2. Current Architecture & Completed Features

### Core Pages (11 HTML Files — Generated via `node scripts/build_all.js`)
- `index.html` (`scripts/build_index_page.js`) — Official DJJ20263 Course Hub (Signed Course Outline 04.08.2025, CLO1–CLO3, Teaching Schedule, APA 7th References including local eBook citation, Course Outline PDF bar; no Extra Notes nav link).
- `topic1.html` (`scripts/build_topic1.js`) — Official 1.1–1.4 + DC/AC Oscilloscope Lab + Live AC-to-DC Converter Schematic (90° orthogonal closed-loop wiring) + DC R–L–C Transient Lab + Ohm's Law Simulator + **Integrated 1.5 Three-Phase Star/Delta (live 120° Canvas) & 1.6 Power Factor Correction (PFC)** + 3-Submission OCR Checker + 10-Q Quiz + Official Topic 1 PDF bar.
- `topic2.html` (`scripts/build_topic2.js`) — Official 2.1–2.4 + **Figure 2.2 Video (`assets/video/001-how-single-phase-transformer-works.mp4`)** + Faraday's/Lenz's & Solenoid Flux Labs + Transformer Dual-Waveform Lab + **Integrated 2.5–2.9 DC vs AC R–C/R–L/R–L–C & 2.10 🔒 Fixed-Value 24-Topology Interactive Circuit Reference Studio** + 3-Submission OCR Checker + 10-Q Quiz + Official Topic 2 PDF bar.
- `topic3.html` (`scripts/build_topic3.js`) — Official 3.1–3.4 + Animated 3-Phase Induction Motor Canvas Lab + Slip Calculator + **Integrated 3.5 DOL vs Star–Delta Starting & 3.6 VFD & Affinity Laws** + 3-Submission OCR Checker + 10-Q Quiz + Official Topic 3 PDF bar.
- `topic4.html` (`scripts/build_topic4.js`) — Official 4.1–4.4 + Interactive Logic Gate Simulator + H-Bridge Q1–Q4 Motor Driver Lab + 3-Submission OCR Checker + 10-Q Quiz + Official Topic 4 PDF bar.
- `topic5.html` (`scripts/build_topic5.js`) — Official 5.1–5.3 + 4-Band Resistor Colour Code Decoder & DMM Safety Trainer + **Integrated 5.4 Electrical Protection & Earthing & 5.5 Malaysian Cable Sizing** + 3-Submission OCR Checker + 10-Q Quiz + Official Topic 5 PDF bar.
- `circuits_lab.html` (`scripts/build_circuits_lab.js`) — Lightweight 7 KB redirect directory pointing legacy bookmarks to the integrated sections inside Topics 1, 2, 3, and 5.
- `glossary.html` (`scripts/build_glossary.js`) — 32 searchable EET terms.
- `login.html` (`scripts/build_login.js`) — 100% English Unified Role Dropdown (`Student` / `Staff` / `Admin`), 3-Layer Registration (live `verify_code` before TAC + 60s resend cooldown + 6-digit Email TAC), Self-Service Password Reset, `?api=` auto-sync banner, strict RBAC role verification on Staff/Admin login, and Offline SHA-256 fallback for `JMHZ`.
- `lecturer_dashboard.html` (`scripts/build_dashboard.js`) — **🛡️ Admin Dashboard (Admin-Only Access)**: gated by `EETAuth.isAdmin()`, 4 KPI cards (students & student classes only), Google Sheets URL + `🔄 Reload All Data` + `🔗 Copy Student Registration Link`, dynamic `Access_Codes` manager, **Full Admin User CRUD Modal** (Add User, Edit Details, Assign Role `student`/`staff`/`admin`/`admin,staff`, Suspend/Activate, Remove with primary-admin & self protection), separate `studentsTbody` & `staffTbody` tables, Quiz/Progress search & CSV export, and 1-click Copy `Code.gs`.
- `interactive_slides.html` (`scripts/build_slides.js`) — **8K-Sharp PDF.js Vector Viewer** (7680 px desktop / 3840 px mobile, 140ms crisp post-zoom re-render) loading all 6 official PDFs from `assets/slides/`, with `📄 PDF Deck` ↔ `⚡ Vector Notes` toggle (52 built-in vector slides offline fallback), `📥 PDF` download, zero-blur `transform: none` at 100%, iOS Immersive Fullscreen (`F`), and MQTT real-time classroom sync (`pmm/djj20263/live/`).

### Key Modular Assets, Scripts & Backend
- `AGENTS.md` — Persistent workspace rules (HTML generator discipline, SVG no-shorting & orthogonal wiring, academic X/Y axes, integrated curriculum, Admin-only RBAC, pure-ASCII `Code.gs`, and `HANDOVER_SYNC.md` updates).
- `scripts/build_circuit_svgs.js` & `scripts/build_ref_studio_data.js` — Shared orthogonal SVG schematic builder and 24-combination anti-copy Fixed-Value Reference Studio dataset.
- `scripts/extra_notes_sections.js` — Modular applied industrial extension sections injected into Topics 1, 2, 3, and 5.
- `assets/js/auth-config.js` & `assets/js/auth.js` — Zero-flash pre-paint auth gate (`isAdmin()` gates `lecturer_dashboard.html`; `isStaffOrAdmin()` for Staff/Admin features).
- `assets/js/tracker.js` — Real JSON `POST` (`Content-Type: text/plain; charset=utf-8`, zero `mode: 'no-cors'`), 100% English status bar (shows `🛡️ Admin Dashboard` exclusively for `admin`, `📡 Live Slides` for `admin` & `staff`).
- `assets/js/app.js` & `assets/css/eet-extras.css` — Collapsible left **Topic Contents** sidebar (`❮ Hide` / `☰ Show Topic Contents ❯`) with `localStorage` persistence (`djj20263_sidebar_collapsed`).
- `assets/js/calc-checker.js` — Tesseract.js v5 client-side OCR photo scanner with strict **3-submission limit** (`MAX_ATTEMPTS = 3`) and explicit image-quality/handwriting error diagnostics.
- `google-sheets/Code.gs` — 100% pure-ASCII, starts directly with `var ADMIN_EMAIL` at line 1, auto-creates 4 tabs (`Users`, `TAC_Codes`, `Access_Codes`, `Rekod_Kemajuan_Kuiz`), includes server-side `isAdminActor_` guarded endpoints (`admin_add_user`, `admin_edit_user`, `admin_set_role`, `admin_delete_user`), live and verified.
- `assets/slides/*.pdf` (6 official PDF decks, ~5.95 MB) & `assets/video/001-how-single-phase-transformer-works.mp4` (4.16 MB).
- `fallback-content/topic1..5-notes-and-quiz.txt` — Option B Google Sites/Forms plain-text fallback.

---

## 3. Rules & Guardrails (Always Enforce on Any PC)

1. **Zero Removal Rule:** Never delete or dilute existing DJJ20263 notes, formulas, Canvas labs, Paper-Work Auto-Checkers, quizzes, or `fallback-content/`.
2. **Zero Dummy Data & Zero Plaintext Passwords:** Never seed dummy student accounts/records/codes or store plaintext passwords anywhere in the repo.
3. **100% English ILC UI:** Keep all website UI text, diagnostics, quizzes, login, dashboard, and email templates in clean English (official names like *Politeknik Merlimau Melaka* and sheet tab `Rekod_Kemajuan_Kuiz` stay unchanged).
4. **GitHub Pages Only:** Pure static HTML5/CSS3/Vanilla JS — no build frameworks, no Streamlit, no `vercel.json`, no `_headers`.
5. **Keep Heavy Source Files Out of Git:** `materials/` (large `.pptx`, raw video, and local `materials/ebook/NOTA DJJ20263.pdf`) stays local/OneDrive only and is excluded from Git commits. Only lightweight web assets (`assets/slides/*.pdf`, `assets/video/*.mp4`, `assets/img/*`) are committed.
6. **Always Rebuild & Run QA Before Pushing (OneDrive-Safe Git on Windows):**
   ```powershell
   git pull origin main
   node scripts/build_all.js
   node scripts/quality_check.js   # Must report: Total failures: 0
   git add <changed-files>
   git -c windows.appendAtomically=false commit -m "your message"
   git -c windows.appendAtomically=false push origin main
   ```

---

## 4. Ready-to-Paste Prompt to Continue on Another PC

Copy and paste this prompt into Antigravity on any other PC after running `git pull origin main`:

```markdown
Read `HANDOVER_SYNC.md` in the `ILC-DJJ20263-EET` folder first to restore full project context.
Follow all rules in `HANDOVER_SYNC.md` (Zero Removal, Zero Dummy Data, 100% English ILC UI, GitHub Pages only, run `node scripts/build_all.js` + `node scripts/quality_check.js` with 0 failures before pushing, and update `HANDOVER_SYNC.md` after finishing).

My next task is: [DESCRIBE YOUR NEXT TASK HERE]
```

---

## 5. Pending / Future Ideas (Optional)
- `materials/image/` is currently empty — if new custom diagrams/photos are added there later, copy optimized web images to `assets/img/` and embed them in the corresponding `scripts/build_topic*.js`.
- If additional videos are added to `materials/video/`, copy to `assets/video/` with clean lowercase URL-safe filenames and embed with `<video controls playsinline preload="metadata">`.
