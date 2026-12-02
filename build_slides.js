const fs = require('fs');
const path = require('path');

const slideDecks = {
  outline: {
    name: "Course Outline (6 slides)",
    slides: [
      {
        type: "cover",
        badge: "OFFICIAL COURSE OUTLINE • SIGNED 04.08.2025",
        title: "DJJ20263 – Electrical and Electronic Technology",
        subtitle: "Department of Mechanical Engineering • Politeknik Merlimau Melaka (PMM)",
        meta: "Credit Value: 3  |  Prerequisite: None  |  CA 50% + FE 50%"
      },
      {
        title: "Course Synopsis",
        tag: "Official Syllabus",
        bullets: [
          "Exposes Diploma Mechanical Engineering students to basic electrical circuit concepts and electronic components.",
          "Covers application of electromagnetism in electrical machines, transformers, and usage of renewable energy.",
          "Focuses on types of electrical circuits, voltage–current–resistance relationships, and electronic component functions.",
          "Develops hands-on laboratory skills through practical demonstrations and SOP-compliant group experiments."
        ]
      },
      {
        title: "Course Learning Outcomes (CLO) & PLO Mapping",
        tag: "Official Syllabus",
        table: {
          headers: ["CLO", "Official Statement", "Domain / PLO"],
          rows: [
            ["CLO1", "Apply fundamental knowledge in electricity, electronic, electromagnetisms and Electrostatics in motor and generator control systems to solve related problems.", "C3, PLO1 (DK1–DK4)"],
            ["CLO2", "Organize appropriate experiments in groups according to Standard Operating Procedure.", "P4, PLO5 (DK2, DK6)"],
            ["CLO3", "Demonstrate continuous learning and information management skills while engaging in independent acquisition of new knowledge and skills in laboratory report.", "A3, PLO11 (DK8)"]
          ]
        }
      },
      {
        title: "Official Teaching Schedule & Assessment",
        tag: "Official Syllabus",
        table: {
          headers: ["Topic", "Title", "Contact Hours", "Assessment", "Weeks"],
          rows: [
            ["1.0", "Introduction to Electrical & Electronic", "6h Lec, 3h Tut", "Test 1", "W1–W3"],
            ["2.0", "Electromagnetisms & Electrostatic", "5.5h Lec, 3h Tut", "Quiz 1, Test 1", "W4–W6"],
            ["3.0", "Motor & Generator", "7h Lec, 3h Tut", "Test 2", "W7–W10"],
            ["4.0", "Automation Control System", "7h Lec, 5h Tut", "Test 2", "W10–W14"],
            ["5.0", "Practical", "10h Practical", "Task 1(P), 2(P), 3(P), 3(A)", "W3, W6–9, W11"]
          ]
        }
      },
      {
        title: "Assessment Breakdown & Totals",
        tag: "Official Course Outline",
        cards: [
          { head: "Continuous Assessment (CA)", val: "50%", desc: "Quiz 1, Test 1, Test 2, Practical Tasks 1(P), 2(P), 3(P) & 3(A)." },
          { head: "Final Examination (FE)", val: "50%", desc: "Comprehensive written assessment covering CLO1 across Topics 1.0–4.0." },
          { head: "Total Contact Hours", val: "49.5 h", desc: "25.5 h Lecture • 14 h Tutorial • 10 h Practical." }
        ]
      },
      {
        title: "Official References (APA 7th Edition)",
        tag: "Official Course Outline",
        bullets: [
          "Main: Bird, J. (2022). Bird's Electrical Circuit Theory and Technology (7th ed.). Taylor & Francis.",
          "Additional: Floyd, T. L., & Buchla, D. M. (2021). Principles of Electric Circuits: Conventional Current (10th ed.). Pearson.",
          "Additional: Bird, J. (2021/2022). Bird's Electrical and Electronic Principles and Technology (7th ed.). Routledge.",
          "Additional: Hambley, A. R. (2019). Electrical Engineering: Principles & Applications (7th ed.). Pearson.",
          "Additional: Wang, M. (2019). Understandable Electric Circuits: Key concepts (2nd ed.). IET."
        ]
      }
    ]
  },
  topic1: {
    name: "Topic 1.0: Intro to Electrical & Electronic (10 slides)",
    slides: [
      {
        type: "cover",
        badge: "TOPIC 1.0 • W1–W3 • 6h LEC / 3h TUT • TEST 1",
        title: "Introduction to Electrical and Electronic",
        subtitle: "Components • Energy Sources & Grid • DC vs AC • Ohm's Law, Power & Resistor Circuits",
        meta: "CLO1 (C3, PLO1) • DJJ20263"
      },
      {
        title: "1.1 Passive & Protective Components",
        tag: "Official Syllabus 1.1",
        table: {
          headers: ["Component", "Symbol / Unit", "Primary Function"],
          rows: [
            ["Resistor (R)", "Rectangle / Ω", "Limits current and divides voltage in a circuit."],
            ["Inductor (L)", "Coil loops / H", "Stores energy in a magnetic field; opposes current change."],
            ["Capacitor (C)", "Parallel plates / F", "Stores energy in an electric field; smooths voltage."],
            ["Switch (SW)", "Break contact", "Opens or closes an electrical circuit manually/mechanically."],
            ["Fuse & MCB", "Box / Breaker", "Overcurrent protection (Fuse melts; MCB trips & resets)."]
          ]
        }
      },
      {
        title: "1.1 Active, Switching & Magnetic Components",
        tag: "Official Syllabus 1.1",
        table: {
          headers: ["Component", "Key Characteristic", "Typical Application"],
          rows: [
            ["Diode (D)", "One-way current flow (Anode → Cathode)", "AC-to-DC bridge rectifiers, flyback protection."],
            ["Transistor (BJT)", "Small base current controls large collector current", "Digital electronic switch, signal amplifier."],
            ["Relay (RL)", "Electromagnetic coil isolates & switches load", "Motor starters, PLC outputs, automotive circuits."],
            ["Transformer (T)", "Steps AC voltage up/down via mutual induction", "National Grid substations, 230 V → 12 V adapters."]
          ]
        }
      },
      {
        title: "1.2.1 Electric Energy Source Technologies",
        tag: "Official Syllabus 1.2.1",
        bullets: [
          "Electromagnetic Induction: Hydro, wind, biomass (renewable); coal, gas, diesel turbines (non-renewable).",
          "Photoelectric Effect: Solar PV panels convert sunlight photons directly into DC electricity.",
          "Electrochemistry: Batteries (Li-ion, lead-acid) and hydrogen fuel cells.",
          "Thermoelectric (Seebeck): Temperature gradient across dissimilar metals (thermocouples).",
          "Piezoelectricity: Mechanical stress on crystals produces voltage (igniters, vibration sensors).",
          "Static Electricity & Nuclear ('nucleus transformation'): Triboelectric charge; uranium fission plants."
        ]
      },
      {
        title: "1.2.2–1.2.3 Transmission, National Grid & Cable Colours",
        tag: "Updated Malaysian Info",
        bullets: [
          "Conductor Resistance: R = ρl / A (increases with length l and temperature; decreases with larger area A).",
          "Peninsular Malaysia National Grid (TNB): 500 kV / 275 kV / 132 kV transmission → 33 / 22 / 11 kV distribution → 400 V (3-phase) & 230 V (1-phase) at 50 Hz ±1%.",
          "High transmission voltage lowers current I, drastically reducing I²R heat losses.",
          "Cable Colour Code (IEC 60445 transition): Live = Brown (was Red) | 3-Phase = Brown/Black/Grey (was Red/Yellow/Blue) | Neutral = Blue (was Black) | Earth = Green-Yellow."
        ]
      },
      {
        title: "1.3 Direct Current (DC) vs Alternate Current (AC)",
        tag: "Official Syllabus 1.3",
        formula: "V(t) = V sin(ωt ± θ)   |   ω = 2πf   |   V_rms = V_m / √2",
        bullets: [
          "DC flows in one constant polarity (batteries, solar PV, regulated bench supplies).",
          "AC reverses direction periodically: Malaysia mains f = 50 Hz, Period T = 1/f = 20 ms, V_rms = 230 V, Peak V_m ≈ 325 V.",
          "Linear AC-to-DC Power Supply stages: Step-Down Transformer → Bridge Rectifier → Filter Capacitor → Voltage Regulator."
        ]
      },
      {
        title: "1.4 Fundamental Electrical Quantities & Ohm's Law",
        tag: "Official Syllabus 1.4",
        formula: "V = I × R   |   P = VI = I²R = V²/R   |   E = P × t",
        cards: [
          { head: "Voltage (V) & EMF (E)", val: "Volt (V)", desc: "Energy per unit charge (1 V = 1 J/C)." },
          { head: "Current (I)", val: "Ampere (A)", desc: "Rate of charge flow (1 A = 1 C/s)." },
          { head: "Resistance (R)", val: "Ohm (Ω)", desc: "Opposition to current flow." },
          { head: "Energy Units", val: "J, kWh, cal", desc: "1 kWh = 3.6 MJ | 1 cal = 4.184 J." }
        ]
      },
      {
        title: "1.4.4 Series, Parallel & Combination Resistors",
        tag: "Official Syllabus 1.4.4",
        formula: "Series: R_S = R₁ + R₂   |   Parallel: 1/R_P = 1/R₁ + 1/R₂",
        bullets: [
          "Series Circuit: Same current I through all resistors; voltages divide (V_T = V₁ + V₂); R_T > largest resistor.",
          "Parallel Circuit: Same voltage V across all branches; currents divide (I_T = I₁ + I₂); R_P < smallest resistor.",
          "Two-Resistor Shortcut: R_P = (R₁ × R₂) / (R₁ + R₂)."
        ]
      },
      {
        title: "Worked Example: Series-Parallel DC Circuit",
        tag: "Lecturer-Created Example",
        bullets: [
          "Problem: A 24 V DC source supplies R₁ = 4 Ω in series with (R₂ = 6 Ω || R₃ = 12 Ω). Find R_T, I_T, and I₂.",
          "Step 1 (Parallel pair): R_P = (6 × 12) / (6 + 12) = 72 / 18 = 4 Ω.",
          "Step 2 (Total resistance): R_T = R₁ + R_P = 4 + 4 = 8 Ω.",
          "Step 3 (Total current): I_T = V / R_T = 24 / 8 = 3.0 A.",
          "Step 4 (Branch current): V_P = 3.0 × 4 = 12 V  →  I₂ = 12 / 6 = 2.0 A (and I₃ = 1.0 A)."
        ]
      },
      {
        title: "Topic 1.0 Quick Revision & Common Mistakes",
        tag: "Revision",
        bullets: [
          "Never add parallel resistors directly — always verify R_P is smaller than the smallest branch.",
          "Match units for energy: Watts × seconds = Joules; kW × hours = kWh.",
          "Complete the 10-question Topic 1 Quiz and Ohm's Law Simulator on topic1.html!"
        ]
      }
    ]
  },
  topic2: {
    name: "Topic 2.0: Electromagnetisms & Electrostatic (10 slides)",
    slides: [
      {
        type: "cover",
        badge: "TOPIC 2.0 • W4–W6 • 5.5h LEC / 3h TUT • QUIZ 1 & TEST 1",
        title: "Electromagnetisms and Electrostatic",
        subtitle: "Magnets & Electrostatics • Magnetic Quantities • Flux • Inductance, Capacitors & Transformers",
        meta: "CLO1 (C3, PLO1) • DJJ20263"
      },
      {
        title: "2.1 Permanent vs Temporary Magnets & Materials",
        tag: "Official Syllabus 2.1",
        bullets: [
          "Permanent Magnets (hardened steel, NdFeB): Retain magnetism continuously without electrical power.",
          "Temporary Magnets (soft iron core electromagnets): Magnetise strongly when current flows and release immediately when OFF.",
          "Ferromagnetic (iron, silicon steel): μ_r >> 1, strongly concentrates magnetic flux.",
          "Paramagnetic (aluminium): Weakly attracted. Diamagnetic (copper, water): Weakly repelled.",
          "Electrostatics: Like charges repel, unlike charges attract (Coulomb's Law: F = k q₁q₂ / r²)."
        ]
      },
      {
        title: "2.2.1–2.2.3 Polarity, Faraday's & Lenz's Law",
        tag: "Official Syllabus 2.2",
        formula: "Faraday's & Lenz's Law:  e = −N (dΦ / dt)",
        bullets: [
          "Flux lines form closed loops: North → South outside the magnet, South → North inside.",
          "Faraday's Law: Induced EMF magnitude is proportional to rate of change of flux linkage.",
          "Lenz's Law (minus sign): Induced current always OPPOSES the flux change producing it.",
          "Electromagnet strength increases with: higher current I, more turns N, higher core permeability μ, shorter length l."
        ]
      },
      {
        title: "2.2.4 Magnetic Quantities, Formulas & Units",
        tag: "Official Syllabus 2.2.4",
        table: {
          headers: ["Quantity", "Symbol", "Formula", "SI Unit"],
          rows: [
            ["Magnetomotive Force (MMF)", "F_m", "F_m = N × I", "A-t (or A)"],
            ["Magnetic Field Strength", "H", "H = NI / l", "A/m"],
            ["Magnetic Flux", "Φ", "Φ = B × A = F_m / S", "Weber (Wb)"],
            ["Flux Density", "B", "B = Φ / A = μH", "Tesla (T)"],
            ["Permeability", "μ", "μ = μ₀ μ_r (μ₀ = 4π×10⁻⁷)", "H/m"],
            ["Reluctance", "S", "S = l / (μA) = F_m / Φ", "A/Wb"]
          ]
        }
      },
      {
        title: "2.3 Magnetic Flux from Electric Current",
        tag: "Official Syllabus 2.3",
        cards: [
          { head: "2.3.1 Single Conductor", val: "Grip Rule", desc: "Thumb = Current (+ to −); curled fingers = circular flux direction." },
          { head: "2.3.2 Two Conductors", val: "Attract / Repel", desc: "Same current direction → ATTRACT. Opposite directions → REPEL." },
          { head: "2.3.3 Solenoid", val: "Bar Magnet", desc: "Helical coil concentrates uniform internal flux (fingers = I, thumb = N pole)." }
        ]
      },
      {
        title: "2.4.1–2.4.5 Inductance & Construction",
        tag: "Official Syllabus 2.4",
        bullets: [
          "Self-Inductance (L): Coil opposes its own current changes (e = −L dI/dt, unit: Henry).",
          "Mutual Inductance (M): Changing current in Coil 1 induces EMF in Coil 2 (M = k√(L₁L₂)).",
          "Transformer Core: Thin insulated silicon-steel laminations reduce circulating eddy-current heat losses.",
          "Capacitor: Two plates separated by a dielectric insulator (C = ε₀ ε_r A / d, unit: Farad)."
        ]
      },
      {
        title: "2.4.6–2.4.7 Stored Energy & Series/Parallel L and C",
        tag: "Official Syllabus 2.4",
        formula: "W_L = ½ L I²   |   W_C = ½ C V²",
        bullets: [
          "Inductors combine LIKE resistors: Series L_S = L₁ + L₂ | Parallel 1/L_P = 1/L₁ + 1/L₂.",
          "Capacitors combine OPPOSITE to resistors: Parallel C_P = C₁ + C₂ | Series 1/C_S = 1/C₁ + 1/C₂.",
          "Always convert prefixes (mH = 10⁻³, μF = 10⁻⁶) to SI base units before finding energy in Joules."
        ]
      },
      {
        title: "2.4.8 Ideal Transformer Equations",
        tag: "Official Syllabus 2.4.8",
        formula: "V₁ / V₂ = N₁ / N₂ = I₂ / I₁   |   E = 4.44 f N Φ_m",
        bullets: [
          "Step-Up Transformer: N₂ > N₁ → V₂ > V₁ and I₂ < I₁.",
          "Step-Down Transformer: N₂ < N₁ → V₂ < V₁ and I₂ > I₁.",
          "Transformers operate ONLY on AC (constant DC produces dΦ/dt = 0 and zero secondary EMF)."
        ]
      },
      {
        title: "Worked Example: 230 V / 23 V Ideal Transformer",
        tag: "Lecturer-Created Example",
        bullets: [
          "Given: V₁ = 230 V, V₂ = 23 V, f = 50 Hz, N₁ = 800 turns, I₂ = 5.0 A.",
          "(a) Secondary turns: N₂ = N₁ × (V₂ / V₁) = 800 × (23 / 230) = 80 turns.",
          "(b) Primary current: I₁ = I₂ × (V₂ / V₁) = 5.0 × (23 / 230) = 0.50 A.",
          "(c) Peak flux: Φ_m = 230 / (4.44 × 50 × 800) = 0.001295 Wb = 1.30 mWb."
        ]
      },
      {
        title: "Topic 2.0 Quick Revision & Common Mistakes",
        tag: "Revision",
        bullets: [
          "Capacitors in parallel ADD; capacitors in series use reciprocal formula.",
          "Transformer current ratio is INVERSE to voltage/turns ratio (I₁/I₂ = N₂/N₁).",
          "Test different turns ratios in the Interactive Transformer Simulator on topic2.html!"
        ]
      }
    ]
  },
  topic3: {
    name: "Topic 3.0: Motor & Generator (9 slides)",
    slides: [
      {
        type: "cover",
        badge: "TOPIC 3.0 • W7–W10 • 7h LEC / 3h TUT • TEST 2",
        title: "Motor & Generator",
        subtitle: "Machine Types • 8 Basic Components • Fleming's Rules • Induction Motor Speed & Slip",
        meta: "CLO1 (C3, PLO1) • DJJ20263"
      },
      {
        title: "3.1 Definitions of Generators & Motors",
        tag: "Official Syllabus 3.1",
        table: {
          headers: ["Machine", "Core Principle / Distinguishing Feature"],
          rows: [
            ["Generator", "Converts mechanical rotation into electrical energy (induction)."],
            ["DC / AC Motor", "Converts DC or AC electrical energy into mechanical shaft torque."],
            ["Induction Motor", "Asynchronous AC motor; rotor current induced magnetically (runs below N_s)."],
            ["Synchronous Motor", "Rotor locks onto exact synchronous speed (N_r = N_s, zero slip)."],
            ["Stepper / BLDC / Servo", "Stepper: discrete pulses | BLDC: electronic commutation | Servo: closed-loop encoder."]
          ]
        }
      },
      {
        title: "3.2 Eight Basic Components of an Electrical Motor",
        tag: "Official Syllabus 3.2",
        bullets: [
          "Stator (stationary magnetic frame) & Rotor (rotating inner core).",
          "Coil / Winding (insulated copper turns creating magnetic fields / carrying current).",
          "Shaft (transmits mechanical torque to load) & Bearings (low-friction support maintaining air gap).",
          "Brushes (sliding carbon contacts), Commutator (split-ring reversing DC current), Slip Ring (continuous AC contact without reversing polarity)."
        ]
      },
      {
        title: "3.3.1 Fleming's Right-Hand & Left-Hand Rules",
        tag: "Official Syllabus 3.3.1",
        table: {
          headers: ["Rule", "Used For", "Thumb", "First Finger", "Second Finger"],
          rows: [
            ["Right-Hand Rule", "GENERATOR", "Motion (Force)", "Magnetic Field (N→S)", "Induced Current"],
            ["Left-Hand Rule", "MOTOR", "Force / Motion", "Magnetic Field (N→S)", "Supplied Current"]
          ]
        }
      },
      {
        title: "3.3.2 Torque, Speed & Motor Efficiency",
        tag: "Official Syllabus 3.3.2",
        formula: "P_out = (2π N T) / 60   |   η = (P_out / P_in) × 100%",
        bullets: [
          "Torque T (N·m) is rotational turning effort at the motor shaft.",
          "Efficiency η compares useful mechanical shaft output power P_out against electrical input power P_in.",
          "Losses = P_in − P_out (copper I²R loss, iron core loss, bearing friction & windage)."
        ]
      },
      {
        title: "3.3.3–3.3.4 DC Motor vs AC Induction Motor",
        tag: "Official Syllabus 3.3",
        table: {
          headers: ["Criteria", "Brushed DC Motor", "3-Phase AC Induction Motor"],
          rows: [
            ["Commutation", "Mechanical brushes + commutator", "No brushes (rotating stator field)"],
            ["Speed Control", "Simple voltage / PWM control", "Variable Frequency Drive (VFD)"],
            ["Maintenance", "Higher (brush wear)", "Very low, rugged industrial life"],
            ["Applications", "EVs, hoists, battery drills", "Pumps, lathes, conveyors, HVAC"]
          ]
        }
      },
      {
        title: "3.4 Induction Motor Speed, Slip & Rotor Frequency",
        tag: "Official Syllabus 3.4",
        formula: "N_s = 120f / P   |   s = (N_s − N_r)/N_s   |   N_r = N_s(1 − s)   |   f_r = s × f",
        bullets: [
          "At 50 Hz: 2 poles → 3000 rpm | 4 poles → 1500 rpm | 6 poles → 1000 rpm | 8 poles → 750 rpm.",
          "An induction motor MUST have slip (N_r < N_s) to induce rotor EMF and torque.",
          "Typical full-load slip is 2% to 6% (s = 0.02 to 0.06)."
        ]
      },
      {
        title: "Worked Example: 4-Pole 50 Hz Induction Motor",
        tag: "Lecturer-Created Example",
        bullets: [
          "Given: P = 4 poles, f = 50 Hz, measured rotor speed N_r = 1425 rpm.",
          "(a) Synchronous speed: N_s = (120 × 50) / 4 = 1500 rpm.",
          "(b) Slip: s = (1500 − 1425) / 1500 = 75 / 1500 = 0.05 (5.0%).",
          "(c) Rotor frequency: f_r = s × f = 0.05 × 50 Hz = 2.5 Hz."
        ]
      },
      {
        title: "Topic 3.0 Quick Revision & Common Mistakes",
        tag: "Revision",
        bullets: [
          "P in N_s = 120f/P is TOTAL poles (e.g., 4), NOT pole pairs!",
          "Convert % slip to decimal before computing f_r = s × f or N_r = N_s(1 − s).",
          "Explore live slip curves using the Induction Motor Simulator on topic3.html!"
        ]
      }
    ]
  },
  topic4: {
    name: "Topic 4.0: Automation Control System (10 slides)",
    slides: [
      {
        type: "cover",
        badge: "TOPIC 4.0 • W10–W14 • 7h LEC / 5h TUT • TEST 2",
        title: "Automation Control System",
        subtitle: "Control Loops & Diagrams • Logic Gates & Boolean Algebra • I/O & H-Bridge • PLC/MCU/MPU",
        meta: "CLO1 (C3, PLO1) • DJJ20263"
      },
      {
        title: "4.1.1–4.1.3 Control Loops, Diagrams & Signals",
        tag: "Official Syllabus 4.1",
        bullets: [
          "Open-Loop: No feedback sensor (e.g., timed toaster). Closed-Loop: Uses feedback to compare actual output with setpoint and correct error (e.g., air-con thermostat, CNC servo).",
          "6 Engineering Diagrams: Block, Schematic, Terminal, Layout/Wiring, Ladder (PLC), and Flowchart.",
          "Analogue Signals: Continuous values (0–10 V, 4–20 mA). Digital Signals: Discrete binary 0 (LOW) and 1 (HIGH)."
        ]
      },
      {
        title: "4.1.4 Seven Standard Logic Gates",
        tag: "Official Syllabus 4.1.4",
        table: {
          headers: ["Gate", "Expression", "Rule (Inputs A, B)", "(00, 01, 10, 11)"],
          rows: [
            ["AND / NAND", "A·B  /  (A·B)̄", "AND: 1 if all 1 | NAND: inverse", "0,0,0,1  /  1,1,1,0"],
            ["OR / NOR", "A+B  /  (A+B)̄", "OR: 1 if any 1 | NOR: inverse", "0,1,1,1  /  1,0,0,0"],
            ["NOT", "Ā", "Inverts single input", "0→1, 1→0"],
            ["XOR / XNOR", "A⊕B  /  (A⊕B)̄", "XOR: 1 if different | XNOR: 1 if equal", "0,1,1,0  /  1,0,0,1"]
          ]
        }
      },
      {
        title: "4.1.5 Binary System & Laws of Boolean Algebra",
        tag: "Official Syllabus 4.1.5",
        formula: "De Morgan's Laws:  (A · B)̄ = Ā + B̄   |   (A + B)̄ = Ā · B̄",
        bullets: [
          "4-bit Binary Weights: 8 – 4 – 2 – 1 (Example: 1011₂ = 8 + 0 + 2 + 1 = 11₁₀).",
          "Identity: A + 0 = A, A · 1 = A  |  Null: A + 1 = 1, A · 0 = 0.",
          "Complement: A + Ā = 1, A · Ā = 0  |  Idempotent: A + A = A, A · A = A."
        ]
      },
      {
        title: "4.2.1–4.2.2 Input Switches, Sensors & Transducers",
        tag: "Official Syllabus 4.2",
        bullets: [
          "Switches: Push-button (NO for Start, NC for E-Stop), Toggle (SPST/SPDT), Limit Switch, Selector.",
          "Sensors & Transducers convert physical quantities into electrical signals:",
          "Temperature (LM35, Thermocouple) • Proximity (Inductive for metal, Capacitive) • Ultrasonic (distance/level) • Optical/LDR."
        ]
      },
      {
        title: "4.2.3 Interfacing: Transistor Switch, Active-High/Low & H-Bridge",
        tag: "Official Syllabus 4.2.3",
        bullets: [
          "(a) Transistor Digital Switch: MCU pin drives NPN base into saturation (ON) or cut-off (OFF) to switch 12 V relays/motors; always add a reverse flyback diode across coils.",
          "(b) Active-High (pull-down resistor, 1 when pressed) vs Active-Low (pull-up resistor, 0 when pressed).",
          "(c) H-Bridge (Q1–Q4): Q1+Q4 ON = Forward | Q2+Q3 ON = Reverse | NEVER turn on Q1+Q3 or Q2+Q4 (shoot-through short circuit!)."
        ]
      },
      {
        title: "4.3 Programming Levels, Memory & Controllers",
        tag: "Official Syllabus 4.3",
        table: {
          headers: ["Controller / Memory", "Key Characteristic & Role"],
          rows: [
            ["ROM vs RAM vs Register", "ROM: non-volatile firmware | RAM: volatile runtime data | Register: ultra-fast inside CPU."],
            ["PLC", "Rugged industrial 24 V I/O controller programmed in Ladder Diagram (LD)."],
            ["Microcontroller (MCU)", "Single chip (CPU + Flash + RAM + ADC/PWM/GPIO) for embedded C control."],
            ["Microprocessor (MPU)", "High-speed CPU core requiring external RAM/ROM/I/O (PCs, HMIs)."]
          ]
        }
      },
      {
        title: "4.4 Digital Gate Logic Design (Max 3 Inputs)",
        tag: "Official Syllabus 4.4",
        bullets: [
          "Step 1: Identify inputs (A, B, C) and output (Y) with active states (0 or 1).",
          "Step 2: Build Truth Table (4 rows for 2 inputs; 8 rows for 3 inputs).",
          "Step 3: Write Boolean equation from rows where Y = 1 (or directly from logic statement).",
          "Step 4: Draw clean Logic Gate Schematic (NOT → AND → OR)."
        ]
      },
      {
        title: "Case Study: 3-Input Boiler Over-Temp Alarm",
        tag: "Lecturer-Created Example",
        formula: "Y = A · (B + C)",
        bullets: [
          "Condition: Alarm (Y = 1) triggers when System Enabled (A = 1) AND (High Temp B = 1 OR High Pressure C = 1).",
          "Active Truth Table Rows (A, B, C): (1, 0, 1), (1, 1, 0), and (1, 1, 1).",
          "Hardware: 1 two-input OR gate (inputs B, C) feeding 1 two-input AND gate (with input A)."
        ]
      },
      {
        title: "Topic 4.0 Live Classroom Demo",
        tag: "Interactive Lab",
        bullets: [
          "Use the Interactive Logic Gate & Truth Table Simulator on topic4.html to toggle A & B live in class!",
          "Complete all 10 reinforcement quiz questions to prepare for Test 2."
        ]
      }
    ]
  },
  topic5: {
    name: "Topic 5.0: Practical & Laboratory Skills (7 slides)",
    slides: [
      {
        type: "cover",
        badge: "TOPIC 5.0 • 10h PRACTICAL • CLO2 (P4) & CLO3 (A3)",
        title: "Practical & Laboratory Skills",
        subtitle: "Lab Safety & SOP • Equipment Mastery • Data & Graph Analysis • CLO3 Lab Reports",
        meta: "Tasks 1(P) W3 • 2(P) W6–W7 • 3(P) W8–W9 • 3(A) W11"
      },
      {
        title: "Official Scope Notice",
        tag: "Honesty & Authority Rule",
        bullets: [
          "Official Practical Task 1(P), 2(P), 3(P), and 3(A) sheets were not attached to the Course Outline.",
          "This deck covers official syllabus competencies 5.1–5.3: safety, SOP, equipment, data analysis, and CLO3 reporting.",
          "Any sample experiment shown is strictly Supplementary — always follow the official Practical Task sheets issued in lab."
        ]
      },
      {
        title: "5.1 Mandatory Electrical Lab Safety & SOP",
        tag: "Official Syllabus 5.1",
        bullets: [
          "Wear covered insulated shoes; remove metal jewellery; keep liquids away from benches.",
          "ALWAYS switch OFF power before wiring, modifying, or dismantling any circuit.",
          "Verify component polarity, multimeter socket selection (V/Ω vs mA/10A), and set PSU current limit before power-on.",
          "Group SOP Roles (CLO2): Circuit Builder, Instrument Operator, Data Recorder, Safety Checker."
        ]
      },
      {
        title: "5.3 Core Laboratory Equipment Rules",
        tag: "Official Syllabus 5.3",
        table: {
          headers: ["Instrument", "Critical Operating Rule"],
          rows: [
            ["Digital Multimeter (DMM)", "Voltage = PARALLEL | Current = SERIES (break loop) | Resistance = POWER OFF."],
            ["DC Power Supply", "Set voltage and safe current limit BEFORE connecting load."],
            ["Oscilloscope (DSO)", "Measure V_pp = div × (V/div) and T = div × (s/div); mind earth ground clip."],
            ["Breadboard", "Inner 5-hole strips connect horizontally; outer power rails run vertically."]
          ]
        }
      },
      {
        title: "5.2 Data Analysis, Graphs & Percentage Error",
        tag: "Official Syllabus 5.2",
        formula: "% Error = (|Measured − Theoretical| / |Theoretical|) × 100%",
        bullets: [
          "Tabulate raw data clearly with SI units in column headers (e.g., V [V], I [mA]).",
          "Plot V (y-axis) vs I (x-axis) with numbered ticks, grid, best-fit straight line, and large gradient triangle (R = ΔV / ΔI).",
          "Discuss realistic physical error sources: ±5% resistor tolerance, breadboard contact resistance, meter loading."
        ]
      },
      {
        title: "CLO3 (A3, PLO11): Independent Lab Report Structure",
        tag: "CLO3 Assessment Guide",
        bullets: [
          "1. Title & Objectives  •  2. Theory with independent APA 7th citations (textbooks, datasheets, IEC/MS standards).",
          "3. Apparatus & Schematic  •  4. Procedure (past passive voice)  •  5. Tables, V–I Graphs & Sample Calculations.",
          "6. Discussion & Error Analysis (compare theoretical vs experimental)  •  7. Conclusion & References."
        ]
      },
      {
        title: "Topic 5.0 Lab Readiness Checklist",
        tag: "Revision",
        bullets: [
          "Before entering lab: review circuit schematic, calculate theoretical expected values, and know DMM modes.",
          "Complete the 10-question Lab Safety & Equipment Quiz on topic5.html!"
        ]
      }
    ]
  }
};

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Smart Classroom Interactive Slide Viewer • DJJ20263</title>
  <script>
    (function() {
      try {
        var raw = localStorage.getItem('djj20263_student_profile');
        var p = raw ? JSON.parse(raw) : null;
        if (!p || (!p.matric && p.role !== 'admin' && p.role !== 'staff')) {
          document.documentElement.style.display = 'none';
          var target = (window.location.pathname.split('/').pop() || 'interactive_slides.html') + window.location.search + window.location.hash;
          window.location.replace('login.html?next=' + encodeURIComponent(target));
        }
      } catch (e) {
        document.documentElement.style.display = 'none';
        window.location.replace('login.html');
      }
    })();
  </script>
  <style>
    :root {
      --bg-dark: #0F172A;
      --panel-bg: #1E293B;
      --text-light: #F8FAFC;
      --accent-blue: #38BDF8;
      --accent-gold: #E0A526;
      --eet-navy: #0B2A4A;
      --eet-blue: #1F5FA8;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', Calibri, system-ui, sans-serif; }
    body { background-color: var(--bg-dark); color: var(--text-light); height: 100vh; display: flex; flex-direction: column; overflow: hidden; }

    /* Control Toolbar (Matching DJJ40352 Smart Classroom) */
    .viewer-toolbar {
      background: var(--panel-bg);
      border-bottom: 2px solid #334155;
      padding: 9px 18px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      z-index: 100;
    }
    .toolbar-group { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .select-topic {
      background: #0F172A; color: #FFFFFF; border: 1px solid #475569;
      padding: 7px 11px; border-radius: 6px; font-size: 0.88rem; cursor: pointer;
    }
    .tool-btn {
      background: #334155; color: #FFFFFF; border: 1px solid #475569;
      padding: 7px 12px; border-radius: 6px; font-size: 0.85rem; font-weight: 600;
      cursor: pointer; display: inline-flex; align-items: center; gap: 5px;
      transition: all 0.2s ease; text-decoration: none; user-select: none;
    }
    .tool-btn:hover { background: #475569; }
    .tool-btn.active { background: var(--accent-blue); color: #0F172A; border-color: var(--accent-blue); box-shadow: 0 0 10px rgba(56,189,248,0.45); }
    .color-picker { width: 30px; height: 30px; border-radius: 50%; border: 2px solid #FFFFFF; cursor: pointer; padding: 0; background: none; }
    .page-indicator { font-size: 0.88rem; font-weight: 700; color: #CBD5E1; min-width: 98px; text-align: center; }
    .jump-input { width: 48px; background: #0F172A; color: #FFFFFF; border: 1px solid #475569; border-radius: 4px; padding: 5px; text-align: center; font-size: 0.84rem; }

    /* Stage & Zoom Container */
    .presentation-container {
      flex: 1; position: relative; display: flex; justify-content: center; align-items: center;
      overflow: auto; background-color: #020617; padding: 14px;
    }
    .zoom-stage {
      transform-origin: center center;
      transition: transform 0.18s ease-out;
      display: flex; justify-content: center; align-items: center;
    }
    .canvas-wrapper {
      position: relative;
      width: min(1120px, calc((100vh - 135px) * 16 / 9), 96vw);
      aspect-ratio: 16 / 9;
      background: #FFFFFF;
      color: #1B2430;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 14px 40px rgba(0,0,0,0.75);
      display: flex;
      flex-direction: column;
    }

    /* Live Broadcast / Student Sync Sub-Bar */
    .live-sync-bar {
      background: #0B192C;
      border-bottom: 1px solid #334155;
      padding: 6px 18px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 0.84rem;
      z-index: 95;
    }
    .role-pill {
      padding: 3px 10px; border-radius: 999px; font-weight: 800; font-size: 0.76rem;
      display: inline-flex; align-items: center; gap: 5px;
    }
    .role-pill.admin { background: #E0A526; color: #0B2A4A; }
    .role-pill.student { background: #1E3A5F; color: #93C5FD; border: 1px solid #3B82F6; }
    .room-input {
      background: #0F172A; color: #FFFFFF; border: 1px solid #475569;
      border-radius: 6px; padding: 5px 9px; font-size: 0.84rem; width: 155px;
      text-transform: uppercase; font-weight: 700;
    }
    .live-status-pill {
      padding: 4px 11px; border-radius: 999px; font-weight: 700; font-size: 0.8rem;
      background: #1E293B; color: #94A3B8; border: 1px solid #475569;
    }
    .live-status-pill.online { background: #14532D; color: #86EFAC; border-color: #22C55E; }
    .live-status-pill.error { background: #7F1D1D; color: #FCA5A5; border-color: #EF4444; }
    .zoom-badge {
      font-size: 0.82rem; font-weight: 700; color: #E2E8F0; min-width: 48px; text-align: center;
    }
    .hidden-ctrl { display: none !important; }

    /* Native 16:9 Slide Layout */
    #slide-stage {
      width: 100%; height: 100%;
      display: flex; flex-direction: column;
      position: relative;
      user-select: none;
    }
    .slide-cover {
      flex: 1;
      background: linear-gradient(135deg, #0B2A4A 0%, #1F5FA8 100%);
      color: #FFFFFF;
      padding: 6% 7%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      border-bottom: 8px solid #E0A526;
      position: relative;
    }
    .slide-logo-top {
      position: absolute; top: 16px; right: 20px; height: 42px;
      background: #FFFFFF; padding: 4px 8px; border-radius: 6px; object-fit: contain;
      box-shadow: 0 2px 8px rgba(0,0,0,0.18);
    }
    .cover-badge {
      display: inline-block; align-self: flex-start;
      background: rgba(224,165,38,0.22); border: 1px solid #E0A526; color: #FFE6A8;
      padding: 5px 14px; border-radius: 20px; font-size: 0.85rem; font-weight: 700; margin-bottom: 1rem;
    }
    .cover-title { font-size: clamp(1.7rem, 3.2vw, 2.7rem); font-weight: 800; line-height: 1.2; margin-bottom: 0.8rem; max-width: 85%; }
    .cover-sub { font-size: clamp(1rem, 1.5vw, 1.3rem); color: #DCE9F7; margin-bottom: 1.5rem; max-width: 85%; }
    .cover-meta { font-size: 0.95rem; font-weight: 700; color: #E0A526; border-top: 1px solid rgba(255,255,255,0.2); padding-top: 0.9rem; }

    .slide-header-bar {
      background: #0B2A4A; color: #FFFFFF;
      padding: 16px 24px;
      border-bottom: 4px solid #E0A526;
      display: flex; align-items: center; justify-content: space-between;
      min-height: 74px;
    }
    .slide-h-title { font-size: clamp(1.15rem, 2.1vw, 1.7rem); font-weight: 800; padding-right: 120px; }
    .slide-tag {
      display: inline-block; font-size: 0.72rem; background: #E0A526; color: #0B2A4A;
      padding: 2px 9px; border-radius: 999px; font-weight: 800; margin-left: 8px; vertical-align: middle; text-transform: uppercase;
    }
    .slide-body {
      flex: 1; padding: 22px 32px; overflow: hidden; display: flex; flex-direction: column; justify-content: center; gap: 14px;
    }
    .slide-formula {
      background: #F4F7FB; border: 1px solid #C9D3E0; border-left: 5px solid #1F5FA8;
      padding: 12px 18px; border-radius: 6px;
      font-family: "Cambria Math", Georgia, serif; font-size: clamp(1.05rem, 1.8vw, 1.45rem);
      font-weight: 700; color: #0B2A4A; text-align: center;
    }
    .slide-bullets { margin-left: 1.4rem; display: flex; flex-direction: column; gap: 10px; }
    .slide-bullets li { font-size: clamp(0.95rem, 1.45vw, 1.22rem); line-height: 1.45; color: #1B2430; }
    .slide-table { width: 100%; border-collapse: collapse; font-size: clamp(0.8rem, 1.15vw, 0.98rem); }
    .slide-table th { background: #1F5FA8; color: #FFFFFF; padding: 8px 10px; text-align: left; }
    .slide-table td { padding: 8px 10px; border-bottom: 1px solid #C9D3E0; }
    .slide-table tr:nth-child(even) td { background: #F4F7FB; }
    .slide-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
    .slide-card { background: #F4F7FB; border: 1px solid #C9D3E0; border-top: 4px solid #1F5FA8; border-radius: 8px; padding: 14px; }
    .slide-card h4 { color: #1F5FA8; font-size: 0.9rem; margin-bottom: 4px; }
    .slide-card .val { font-size: 1.5rem; font-weight: 800; color: #0B2A4A; margin-bottom: 4px; }
    .slide-card p { font-size: 0.86rem; color: #4A5B70; line-height: 1.4; }

    .slide-footer {
      background: #F4F7FB; border-top: 1px solid #C9D3E0; color: #5B6675;
      padding: 7px 22px; font-size: 0.78rem; font-weight: 600;
      display: flex; justify-content: space-between; align-items: center;
    }

    /* Annotation Canvas & Laser Pointer */
    #drawing-canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 20; touch-action: none; }
    #laser-pointer {
      position: absolute; width: 20px; height: 20px;
      background: radial-gradient(circle, #FF2E2E 35%, rgba(255,46,46,0.8) 60%, rgba(255,46,46,0) 100%);
      border-radius: 50%; pointer-events: none; transform: translate(-50%, -50%);
      box-shadow: 0 0 16px 5px rgba(255,46,46,0.95); display: none; z-index: 30;
    }
  </style>
</head>
<body>
  <header class="viewer-toolbar">
    <div class="toolbar-group">
      <a href="index.html" class="tool-btn" style="background:#0B2A4A; border-color:#E0A526; color:#FFE6A8;">🏠 Course Hub</a>
      <label for="topicSelect" style="font-size:0.82rem; color:#94A3B8; font-weight:700;">DECK:</label>
      <select id="topicSelect" class="select-topic">
        <option value="outline">Course Outline (6 slides)</option>
        <option value="topic1" selected>Topic 1.0: Intro to Electrical &amp; Electronic (10 slides)</option>
        <option value="topic2">Topic 2.0: Electromagnetisms &amp; Electrostatic (10 slides)</option>
        <option value="topic3">Topic 3.0: Motor &amp; Generator (9 slides)</option>
        <option value="topic4">Topic 4.0: Automation Control System (10 slides)</option>
        <option value="topic5">Topic 5.0: Practical &amp; Lab Skills (7 slides)</option>
      </select>
    </div>

    <div class="toolbar-group">
      <button id="prevBtn" class="tool-btn">◀ Prev</button>
      <span id="pageIndicator" class="page-indicator">Slide 1 / 10</span>
      <button id="nextBtn" class="tool-btn">Next ▶</button>
      <input type="number" id="jumpInput" class="jump-input" min="1" max="10" value="1" title="Jump to slide">
    </div>

    <div class="toolbar-group">
      <button id="zoomOutBtn" class="tool-btn" title="Zoom Out (-)">🔍−</button>
      <span id="zoomLabel" class="zoom-badge">100%</span>
      <button id="zoomInBtn" class="tool-btn" title="Zoom In (+)">🔍+</button>
      <button id="zoomResetBtn" class="tool-btn" title="Reset Zoom (0)">1:1</button>
    </div>

    <div class="toolbar-group" id="presenterToolsGroup">
      <button id="laserBtn" class="tool-btn" title="Shortcut: L (Admin/Staf)">🔴 Laser</button>
      <button id="penBtn" class="tool-btn" title="Shortcut: P (Admin/Staf)">✏️ Conteng</button>
      <input type="color" id="penColor" class="color-picker" value="#EF4444" title="Pen Color">
      <button id="clearPenBtn" class="tool-btn">🗑️ Clear</button>
      <button id="fullscreenBtn" class="tool-btn">⛶ Full</button>
    </div>
  </header>

  <!-- Live Sync Bar (Role-Based: Admin/Staf = Host Broadcast, Pelajar = Live Follower) -->
  <div class="live-sync-bar">
    <div class="toolbar-group">
      <span id="roleBadge" class="role-pill student">👤 Mod Pelajar</span>
      <span style="color:#94A3B8;">Kod Bilik:</span>
      <input type="text" id="roomCodeInput" class="room-input" value="PMM-EET-2026" placeholder="KOD BILIK">

      <!-- Admin / Staf Host Controls -->
      <button id="startLiveBtn" class="tool-btn hidden-ctrl" style="background:#16A34A; border-color:#22C55E;">📡 Start Live Class</button>
      <button id="copyLinkBtn" class="tool-btn hidden-ctrl" style="background:#1F5FA8; border-color:#38BDF8;">🔗 Copy Link Pelajar</button>

      <!-- Student Join Controls -->
      <button id="joinLiveBtn" class="tool-btn" style="background:#1F5FA8; border-color:#38BDF8;">👀 Join Live Class</button>
      <button id="leaveLiveBtn" class="tool-btn hidden-ctrl" style="background:#991B1B; border-color:#EF4444;">⏹ Keluar Live</button>
      <a href="login.html#staff" id="staffLoginShortcut" class="tool-btn" style="background:#E0A526; color:#0B2A4A; border-color:#F59E0B;">🛡️ Login Staf / Admin</a>
    </div>
    <div class="toolbar-group">
      <span id="liveStatusPill" class="live-status-pill">⚪ Offline (Paparan Tempatan)</span>
    </div>
  </div>

  <main class="presentation-container" id="presentationContainer">
    <div class="zoom-stage" id="zoomStage">
      <div class="canvas-wrapper" id="canvasWrapper">
        <div id="slide-stage"></div>
        <canvas id="drawing-canvas"></canvas>
        <div id="laser-pointer"></div>
      </div>
    </div>
  </main>

  <script src="assets/js/tracker.js"></script>
  <script src="https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js"></script>
  <script>
    const DECKS = ${JSON.stringify(slideDecks)};
    const stage = document.getElementById('slide-stage');
    const wrapper = document.getElementById('canvasWrapper');
    const zoomStage = document.getElementById('zoomStage');
    const drawCanvas = document.getElementById('drawing-canvas');
    const drawCtx = drawCanvas.getContext('2d');
    const laser = document.getElementById('laser-pointer');
    const topicSelect = document.getElementById('topicSelect');
    const pageIndicator = document.getElementById('pageIndicator');
    const jumpInput = document.getElementById('jumpInput');
    const zoomLabel = document.getElementById('zoomLabel');

    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomOutBtn = document.getElementById('zoomOutBtn');
    const zoomResetBtn = document.getElementById('zoomResetBtn');
    const laserBtn = document.getElementById('laserBtn');
    const penBtn = document.getElementById('penBtn');
    const penColorInput = document.getElementById('penColor');
    const clearPenBtn = document.getElementById('clearPenBtn');
    const fullscreenBtn = document.getElementById('fullscreenBtn');

    const roleBadge = document.getElementById('roleBadge');
    const roomCodeInput = document.getElementById('roomCodeInput');
    const startLiveBtn = document.getElementById('startLiveBtn');
    const copyLinkBtn = document.getElementById('copyLinkBtn');
    const joinLiveBtn = document.getElementById('joinLiveBtn');
    const leaveLiveBtn = document.getElementById('leaveLiveBtn');
    const staffLoginShortcut = document.getElementById('staffLoginShortcut');
    const liveStatusPill = document.getElementById('liveStatusPill');

    const isAdminOrStaff = (typeof EETTracker !== 'undefined') && EETTracker.isStaffOrAdmin();
    const profile = (typeof EETTracker !== 'undefined') ? EETTracker.getProfile() : null;

    let currentDeck = 'topic1';
    let currentSlide = 1;
    let currentZoom = 1.0;
    let currentMode = 'normal';
    let isDrawing = false;
    let lastNormPt = null;
    let penColor = '#EF4444';
    let strokeSegments = []; // [{x1,y1,x2,y2,color}] in normalized 0..1 coords

    // Live WebRTC (PeerJS) State
    let peer = null;
    let hostConnections = [];
    let studentConn = null;
    let isHostingLive = false;
    let isFollowingLive = false;

    // Configure UI by Role (Admin/Staf vs Student)
    function applyRoleUI() {
      if (isAdminOrStaff) {
        roleBadge.className = 'role-pill admin';
        roleBadge.textContent = \`🛡️ \${profile.role === 'admin' ? 'ADMIN' : 'STAF'}: \${profile.name}\`;
        startLiveBtn.classList.remove('hidden-ctrl');
        joinLiveBtn.classList.add('hidden-ctrl');
        staffLoginShortcut.classList.add('hidden-ctrl');
      } else {
        roleBadge.className = 'role-pill student';
        roleBadge.textContent = profile && profile.name ? \`👤 Pelajar: \${profile.name}\` : '👤 Mod Pelajar (Baca Sahaja)';
        // Lock presenter-only annotation & laser tools for students
        laserBtn.classList.add('hidden-ctrl');
        penBtn.classList.add('hidden-ctrl');
        penColorInput.classList.add('hidden-ctrl');
        clearPenBtn.classList.add('hidden-ctrl');
      }
    }
    applyRoleUI();

    function setLiveStatus(text, stateClass = '') {
      liveStatusPill.textContent = text;
      liveStatusPill.className = 'live-status-pill ' + stateClass;
    }

    function broadcast(msg) {
      if (!isHostingLive || hostConnections.length === 0) return;
      hostConnections = hostConnections.filter(c => c && c.open);
      hostConnections.forEach(c => {
        try { c.send(msg); } catch (e) {}
      });
    }

    function updateHostCount() {
      const count = hostConnections.filter(c => c && c.open).length;
      setLiveStatus(\`🟢 LIVE BROADCAST • 👥 \${count} Pelajar Bersambung\`, 'online');
    }

    function sanitizeRoomId(code) {
      return 'djj20263-live-' + (code || 'PMM-EET-2026').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
    }

    // === ADMIN / STAF: START LIVE BROADCAST ===
    startLiveBtn.addEventListener('click', () => {
      if (!isAdminOrStaff) return;
      if (isHostingLive) {
        if (peer) peer.destroy();
        peer = null; hostConnections = []; isHostingLive = false;
        startLiveBtn.textContent = '📡 Start Live Class';
        startLiveBtn.style.background = '#16A34A';
        copyLinkBtn.classList.add('hidden-ctrl');
        setLiveStatus('⚪ Live Dihentikan (Paparan Tempatan)');
        return;
      }
      if (typeof Peer === 'undefined') {
        setLiveStatus('✗ PeerJS tidak dapat dimuat (semak internet)', 'error');
        return;
      }
      const roomId = sanitizeRoomId(roomCodeInput.value);
      setLiveStatus('⏳ Memulakan bilik Live...');
      peer = new Peer(roomId);
      peer.on('open', () => {
        isHostingLive = true;
        startLiveBtn.textContent = '⏹ Stop Live';
        startLiveBtn.style.background = '#991B1B';
        copyLinkBtn.classList.remove('hidden-ctrl');
        updateHostCount();
      });
      peer.on('connection', (conn) => {
        hostConnections.push(conn);
        conn.on('open', () => {
          updateHostCount();
          // Immediately sync late-joining student to current slide, zoom & ink
          conn.send({
            type: 'full_sync',
            deck: currentDeck,
            slide: currentSlide,
            zoom: currentZoom,
            strokes: strokeSegments
          });
        });
        conn.on('close', updateHostCount);
        conn.on('error', updateHostCount);
      });
      peer.on('error', (err) => {
        setLiveStatus('✗ Ralat Live: ' + (err.type || err.message), 'error');
      });
    });

    copyLinkBtn.addEventListener('click', () => {
      const code = roomCodeInput.value.trim().toUpperCase();
      const url = window.location.origin + window.location.pathname + '?room=' + encodeURIComponent(code);
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
          copyLinkBtn.textContent = '✓ Link Disalin!';
          setTimeout(() => { copyLinkBtn.textContent = '🔗 Copy Link Pelajar'; }, 2200);
        });
      } else {
        prompt('Salin pautan ini untuk pelajar:', url);
      }
    });

    // === STUDENT: JOIN LIVE CLASS ===
    function joinLiveRoom(code) {
      if (typeof Peer === 'undefined') {
        setLiveStatus('✗ Tiada sambungan internet untuk Live Sync', 'error');
        return;
      }
      const roomId = sanitizeRoomId(code);
      setLiveStatus('⏳ Menyambung ke pensyarah...');
      if (peer) peer.destroy();
      peer = new Peer();
      peer.on('open', () => {
        studentConn = peer.connect(roomId, { reliable: true });
        studentConn.on('open', () => {
          isFollowingLive = true;
          joinLiveBtn.classList.add('hidden-ctrl');
          leaveLiveBtn.classList.remove('hidden-ctrl');
          setStudentFollowLock(true);
          setLiveStatus(\`🟢 LIVE: Mengikuti Pensyarah (\${code.toUpperCase()})\`, 'online');
        });
        studentConn.on('data', handleLiveMessage);
        studentConn.on('close', () => {
          isFollowingLive = false;
          setStudentFollowLock(false);
          joinLiveBtn.classList.remove('hidden-ctrl');
          leaveLiveBtn.classList.add('hidden-ctrl');
          setLiveStatus('⚪ Sesi Live Pensyarah telah tamat.');
        });
      });
      peer.on('error', () => {
        setLiveStatus('✗ Bilik Live belum aktif. Pastikan pensyarah telah klik Start Live.', 'error');
      });
    }

    function setStudentFollowLock(locked) {
      topicSelect.disabled = locked;
      prevBtn.disabled = locked;
      nextBtn.disabled = locked;
      jumpInput.disabled = locked;
      zoomInBtn.disabled = locked;
      zoomOutBtn.disabled = locked;
      zoomResetBtn.disabled = locked;
    }

    joinLiveBtn.addEventListener('click', () => joinLiveRoom(roomCodeInput.value));
    leaveLiveBtn.addEventListener('click', () => {
      if (studentConn) studentConn.close();
      if (peer) peer.destroy();
      isFollowingLive = false;
      setStudentFollowLock(false);
      laser.style.display = 'none';
      leaveLiveBtn.classList.add('hidden-ctrl');
      joinLiveBtn.classList.remove('hidden-ctrl');
      setLiveStatus('⚪ Offline (Paparan Tempatan)');
    });

    function handleLiveMessage(msg) {
      if (!msg || !msg.type) return;
      if (msg.type === 'full_sync') {
        currentDeck = msg.deck;
        topicSelect.value = currentDeck;
        renderSlide(msg.slide, true);
        applyZoom(msg.zoom || 1.0, true);
        strokeSegments = msg.strokes || [];
        redrawAllStrokes();
      } else if (msg.type === 'slide') {
        currentDeck = msg.deck;
        topicSelect.value = currentDeck;
        renderSlide(msg.slide, true);
      } else if (msg.type === 'zoom') {
        applyZoom(msg.zoom, true);
      } else if (msg.type === 'laser') {
        if (msg.visible) {
          laser.style.display = 'block';
          laser.style.left = (msg.nx * wrapper.clientWidth) + 'px';
          laser.style.top = (msg.ny * wrapper.clientHeight) + 'px';
        } else {
          laser.style.display = 'none';
        }
      } else if (msg.type === 'stroke') {
        strokeSegments.push(msg.seg);
        drawSegment(msg.seg);
      } else if (msg.type === 'clear_ink') {
        strokeSegments = [];
        drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
      }
    }

    // === CANVAS & DRAWING ===
    function syncCanvas() {
      drawCanvas.width = wrapper.clientWidth;
      drawCanvas.height = wrapper.clientHeight;
      redrawAllStrokes();
    }
    window.addEventListener('resize', syncCanvas);

    function drawSegment(seg) {
      drawCtx.strokeStyle = seg.color || '#EF4444';
      drawCtx.lineWidth = 4;
      drawCtx.lineCap = 'round';
      drawCtx.lineJoin = 'round';
      drawCtx.beginPath();
      drawCtx.moveTo(seg.x1 * drawCanvas.width, seg.y1 * drawCanvas.height);
      drawCtx.lineTo(seg.x2 * drawCanvas.width, seg.y2 * drawCanvas.height);
      drawCtx.stroke();
    }

    function redrawAllStrokes() {
      drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
      strokeSegments.forEach(drawSegment);
    }

    function clearDrawings(fromRemote = false) {
      strokeSegments = [];
      drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
      if (!fromRemote && isHostingLive) broadcast({ type: 'clear_ink' });
    }

    // === ZOOM CONTROLS ===
    function applyZoom(val, fromRemote = false) {
      currentZoom = Math.max(0.6, Math.min(2.0, Math.round(val * 10) / 10));
      zoomStage.style.transform = \`scale(\${currentZoom})\`;
      zoomLabel.textContent = Math.round(currentZoom * 100) + '%';
      if (!fromRemote && isHostingLive) broadcast({ type: 'zoom', zoom: currentZoom });
    }
    zoomInBtn.addEventListener('click', () => { if (!isFollowingLive) applyZoom(currentZoom + 0.1); });
    zoomOutBtn.addEventListener('click', () => { if (!isFollowingLive) applyZoom(currentZoom - 0.1); });
    zoomResetBtn.addEventListener('click', () => { if (!isFollowingLive) applyZoom(1.0); });

    // === SLIDE RENDERER ===
    function renderSlide(num, fromRemote = false) {
      const slides = DECKS[currentDeck].slides;
      const total = slides.length;
      if (num < 1) num = 1;
      if (num > total) num = total;
      currentSlide = num;
      const s = slides[num - 1];

      if (s.type === 'cover') {
        stage.innerHTML = \`
          <div class="slide-cover">
            <img src="assets/img/pmm-logo.png" alt="PMM Logo" class="slide-logo-top">
            <div class="cover-badge">\${s.badge}</div>
            <div class="cover-title">\${s.title}</div>
            <div class="cover-sub">\${s.subtitle}</div>
            <div class="cover-meta">\${s.meta}</div>
          </div>
          <div class="slide-footer">
            <span>DJJ20263 – Electrical and Electronic Technology | Politeknik Merlimau Melaka</span>
            <span>Slide \${num} / \${total}</span>
          </div>\`;
      } else {
        let body = '';
        if (s.formula) body += \`<div class="slide-formula">\${s.formula}</div>\`;
        if (s.cards) {
          body += '<div class="slide-cards">' + s.cards.map(c => \`<div class="slide-card"><h4>\${c.head}</h4><div class="val">\${c.val}</div><p>\${c.desc}</p></div>\`).join('') + '</div>';
        }
        if (s.table) {
          const th = s.table.headers.map(h => \`<th>\${h}</th>\`).join('');
          const tr = s.table.rows.map(r => '<tr>' + r.map(c => \`<td>\${c}</td>\`).join('') + '</tr>').join('');
          body += \`<table class="slide-table"><thead><tr>\${th}</tr></thead><tbody>\${tr}</tbody></table>\`;
        }
        if (s.bullets) {
          body += '<ul class="slide-bullets">' + s.bullets.map(b => \`<li>\${b}</li>\`).join('') + '</ul>';
        }
        stage.innerHTML = \`
          <div class="slide-header-bar">
            <div class="slide-h-title">\${s.title} \${s.tag ? \`<span class="slide-tag">\${s.tag}</span>\` : ''}</div>
            <img src="assets/img/pmm-logo.png" alt="PMM Logo" class="slide-logo-top" style="top:13px;">
          </div>
          <div class="slide-body">\${body}</div>
          <div class="slide-footer">
            <span>DJJ20263 – Electrical and Electronic Technology | Politeknik Merlimau Melaka</span>
            <span>Slide \${num} / \${total}</span>
          </div>\`;
      }

      pageIndicator.textContent = \`Slide \${num} / \${total}\`;
      jumpInput.max = total;
      jumpInput.value = num;
      strokeSegments = [];
      syncCanvas();
      if (!fromRemote && isHostingLive) {
        broadcast({ type: 'slide', deck: currentDeck, slide: currentSlide });
      }
    }

    function setMode(mode) {
      if (!isAdminOrStaff) return;
      currentMode = mode;
      laserBtn.classList.toggle('active', mode === 'laser');
      penBtn.classList.toggle('active', mode === 'pen');
      laser.style.display = mode === 'laser' ? 'block' : 'none';
      drawCanvas.style.cursor = mode === 'laser' ? 'none' : (mode === 'pen' ? 'crosshair' : 'default');
      if (mode !== 'laser' && isHostingLive) broadcast({ type: 'laser', visible: false });
    }

    prevBtn.addEventListener('click', () => { if (!isFollowingLive) renderSlide(currentSlide - 1); });
    nextBtn.addEventListener('click', () => { if (!isFollowingLive) renderSlide(currentSlide + 1); });
    jumpInput.addEventListener('change', (e) => { if (!isFollowingLive) renderSlide(parseInt(e.target.value, 10) || 1); });
    topicSelect.addEventListener('change', (e) => { if (!isFollowingLive) { currentDeck = e.target.value; renderSlide(1); } });
    laserBtn.addEventListener('click', () => setMode(currentMode === 'laser' ? 'normal' : 'laser'));
    penBtn.addEventListener('click', () => setMode(currentMode === 'pen' ? 'normal' : 'pen'));
    penColorInput.addEventListener('input', (e) => penColor = e.target.value);
    clearPenBtn.addEventListener('click', () => clearDrawings(false));
    fullscreenBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
      else document.exitFullscreen().catch(() => {});
    });

    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || isFollowingLive) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); renderSlide(currentSlide + 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); renderSlide(currentSlide - 1); }
      else if (e.key === '+' || e.key === '=') applyZoom(currentZoom + 0.1);
      else if (e.key === '-') applyZoom(currentZoom - 0.1);
      else if (e.key === '0') applyZoom(1.0);
      else if (isAdminOrStaff && (e.key === 'l' || e.key === 'L')) setMode(currentMode === 'laser' ? 'normal' : 'laser');
      else if (isAdminOrStaff && (e.key === 'p' || e.key === 'P')) setMode(currentMode === 'pen' ? 'normal' : 'pen');
    });

    function getNormPos(e) {
      const rect = drawCanvas.getBoundingClientRect();
      const pt = e.touches ? e.touches[0] : e;
      return {
        nx: Math.max(0, Math.min(1, (pt.clientX - rect.left) / rect.width)),
        ny: Math.max(0, Math.min(1, (pt.clientY - rect.top) / rect.height))
      };
    }

    drawCanvas.addEventListener('mousedown', (e) => {
      if (!isAdminOrStaff || currentMode !== 'pen') return;
      isDrawing = true;
      lastNormPt = getNormPos(e);
    });
    drawCanvas.addEventListener('mousemove', (e) => {
      if (!isAdminOrStaff) return;
      const p = getNormPos(e);
      if (currentMode === 'laser') {
        laser.style.left = (p.nx * wrapper.clientWidth) + 'px';
        laser.style.top = (p.ny * wrapper.clientHeight) + 'px';
        if (isHostingLive) broadcast({ type: 'laser', visible: true, nx: p.nx, ny: p.ny });
      } else if (currentMode === 'pen' && isDrawing && lastNormPt) {
        const seg = { x1: lastNormPt.nx, y1: lastNormPt.ny, x2: p.nx, y2: p.ny, color: penColor };
        strokeSegments.push(seg);
        drawSegment(seg);
        if (isHostingLive) broadcast({ type: 'stroke', seg });
        lastNormPt = p;
      }
    });
    drawCanvas.addEventListener('mouseleave', () => {
      if (isAdminOrStaff && currentMode === 'laser' && isHostingLive) {
        broadcast({ type: 'laser', visible: false });
      }
    });
    window.addEventListener('mouseup', () => { isDrawing = false; lastNormPt = null; });

    drawCanvas.addEventListener('touchstart', (e) => {
      if (!isAdminOrStaff || currentMode !== 'pen') return;
      e.preventDefault();
      isDrawing = true;
      lastNormPt = getNormPos(e);
    }, { passive: false });
    drawCanvas.addEventListener('touchmove', (e) => {
      if (!isAdminOrStaff || currentMode !== 'pen' || !isDrawing || !lastNormPt) return;
      e.preventDefault();
      const p = getNormPos(e);
      const seg = { x1: lastNormPt.nx, y1: lastNormPt.ny, x2: p.nx, y2: p.ny, color: penColor };
      strokeSegments.push(seg);
      drawSegment(seg);
      if (isHostingLive) broadcast({ type: 'stroke', seg });
      lastNormPt = p;
    }, { passive: false });
    drawCanvas.addEventListener('touchend', () => { isDrawing = false; lastNormPt = null; });

    renderSlide(1, true);

    // Auto-join if student opened shared ?room=CODE link
    const urlParams = new URLSearchParams(window.location.search);
    const sharedRoom = urlParams.get('room');
    if (sharedRoom) {
      roomCodeInput.value = sharedRoom.toUpperCase();
      if (!isAdminOrStaff) {
        setTimeout(() => joinLiveRoom(sharedRoom), 500);
      }
    }
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'interactive_slides.html'), html, 'utf8');
console.log('Generated interactive_slides.html (52 slides across 6 decks) successfully.');
