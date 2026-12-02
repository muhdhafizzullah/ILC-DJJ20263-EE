# DJJ20263 – Electrical and Electronic Technology | Interactive Learning Course
**Politeknik Merlimau Melaka (PMM) • Department of Mechanical Engineering (JKM)**  
*Based on Official Signed Course Outline Dated 04.08.2025 (Credit Value: 3)*

---

## 📖 Overview
A mobile-first, zero-dependency **Interactive Learning Course (ILC)** built in vanilla **HTML5, CSS3, and JavaScript**, mirroring the PMM JKM ILC architecture (`ILC-DJJ40352`) for **DJJ20263 – Electrical and Electronic Technology**.

### Key Features
- **Course Hub (`index.html`)**: Official synopsis, CLO1–CLO3 & exact PLO1/PLO5/PLO11 wording, Teaching Schedule (Topics 1.0–5.0), live topic progress bars, APA 7th references, and transparent Lecturer Review Notes.
- **5 Complete Topic Modules (`topic1.html` – `topic5.html`)**:
  - Sticky Table of Contents with per-section **Mark as done** progress tracking (`localStorage`) + Student Profile & Google Sheet Cloud Sync.
  - Inline scalable **SVG technical diagrams** (10 electrical symbols, 50 Hz AC vs DC waveform, regulated DC power supply, closed-loop resistor circuit, magnetic flux patterns, transformer core, motor cross-section, H-Bridge, and V–I graph with gradient triangle).
  - **4 Live Interactive Simulators**:
    1. Topic 1: Ohm's Law, Series/Parallel Resistor & Energy Calculator
    2. Topic 2: Ideal Transformer Turns Ratio & Load Calculator
    3. Topic 3: Induction Motor Synchronous Speed, Slip & Rotor Frequency Calculator
    4. Topic 4: Interactive Logic Gate & Truth Table Simulator (AND, OR, NOT, NAND, NOR, XOR, XNOR)
  - **Step-by-step Worked Examples** (Basic, Intermediate, Challenging) with expandable solutions & engineering interpretations.
  - **50 Interactive Quiz Questions** (10 per topic) with instant feedback, full working, and retry capability.
- **Interactive Glossary (`glossary.html`)**: 32 key terms with real-time search filter.
- **Global Search (`/`)**: Instant modal search across all 5 topics, simulators, and glossary.
- **Option B Fallback (`fallback-content/`)**: Plain-text notes & Google Forms–ready quiz banks (`topic1..5-notes-and-quiz.txt`).

---

## 🚀 How to Rebuild or Host
To regenerate all HTML, search index, and fallback text files after editing any `build_*.js` script:
```bash
node build_all.js
node quality_check.js
```

### Deployment (Vercel / GitHub Pages / Google Sites Embed)
- Both `vercel.json` and `_headers` are pre-configured with `frame-ancestors 'self' https://sites.google.com https://*.google.com https://*.googleusercontent.com` so any page (`index.html`, `topic1.html`–`topic5.html`) embeds cleanly inside Google Sites via **Insert → Embed → By URL**.
