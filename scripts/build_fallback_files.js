const fs = require('fs');
const path = require('path');

const topics = [
  {
    id: 1,
    title: "TOPIC 1.0: INTRODUCTION TO ELECTRICAL AND ELECTRONIC (W1–W3 | Test 1)",
    summary: [
      "1.1 Components & Symbols: Resistor, Inductor, Capacitor, Switch, Fuse, Circuit Breaker (MCB), Diode, Transistor, Relay, Transformer.",
      "1.2 Energy Sources & Grid: Renewable ('Renewal') & Non-renewable (Electromagnetic induction, Electrochemistry, Photoelectric, Thermoelectric, Piezoelectric, Static, Nuclear/'nucleus transformation'). R = rho*l/A. TNB Grid: 500/275/132 kV -> 33/22/11 kV -> 400/230 V, 50 Hz. Cable colours transitioning to IEC 60445.",
      "1.3 DC & AC: Single-phase (230 V) & Three-phase (400 V). V(t) = V sin(wt ± theta) [standard peak V_m]. AC-to-DC supply: Transformer -> Bridge Rectifier -> Filter -> Regulator.",
      "1.4 Quantities & Circuits: V, E, I, R; Ohm's Law V = IR; Power P = VI = I²R = V²/R; Energy E = P*t (1 kWh = 3.6 MJ, 1 cal = 4.184 J); Resistor Circuits (Series R_T = R1+R2+R3, Parallel 1/R_T = 1/R1+1/R2+1/R3, Series-Parallel R_T = R1 + (R2||R3), Parallel-Series R_T = (R1+R2)||(R3+R4))."
    ],
    questions: [
      "Q1. Which component allows current in one direction only? A) Resistor B) Diode* C) Inductor D) Relay",
      "Q2. Difference between fuse and MCB? A) Voltage vs current B) Fuse is replaced; MCB is reset* C) DC only D) Energy storage",
      "Q3. Principle used by solar PV panels? A) Thermoelectric B) Piezoelectric C) Photoelectric* D) Electrochemistry",
      "Q4. If conductor area A doubles, resistance R: A) Doubles B) Halves* C) Unchanged D) Quadruples",
      "Q5. Current MS IEC 60038 nominal LV in Malaysia (50 Hz): A) 110/220 V B) 230/400 V* C) 12/24 V D) 500/275 kV",
      "Q6. Frequency of v(t) = 325 sin(314.16t) V: A) 25 Hz B) 50 Hz* C) 60 Hz D) 314 Hz",
      "Q7. Linear DC power supply order: A) Rect->Trans->Reg->Filt B) Transformer->Rectifier->Filter->Regulator* C) Filt->Reg->Trans->Rect D) Reg->Filt->Rect->Trans",
      "Q8. 24 V across 120 ohm resistor: A) 0.20 A, 4.8 W* B) 5.0 A, 120 W C) 0.20 A, 24 W D) 2.0 A, 48 W",
      "Q9. 30 ohm || 60 ohm equivalent resistance: A) 90 ohm B) 45 ohm C) 20 ohm* D) 18 ohm",
      "Q10. 1.5 kW heater for 4 hours energy: A) 6.0 kWh (21.6 MJ)* B) 3.75 kWh C) 6.0 MJ D) 0.375 kWh"
    ]
  },
  {
    id: 2,
    title: "TOPIC 2.0: ELECTROMAGNETISMS AND ELECTROSTATIC (W4–W6 | Quiz 1 & Test 1)",
    summary: [
      "2.1 Permanent vs Temporary magnets; Ferromagnetic, Paramagnetic, Diamagnetic materials; Electrostatic charges (like repel, unlike attract).",
      "2.2 N-S polarity; Faraday's Law (e = -N dPhi/dt) & Lenz's Law; MMF = NI, H = NI/l, Phi = BA, B = mu*H, Reluctance S = l/(mu*A).",
      "2.3 Magnetic flux from current: Single conductor (Right-Hand Grip Rule), Two parallel conductors (same direction attract, opposite repel), Solenoid.",
      "2.4 Self & Mutual inductance; W_L = 0.5*L*I²; W_C = 0.5*C*V²; Inductor (L) & Capacitor (C) Circuits across all 4 topologies (Series, Parallel, Series-Parallel, Parallel-Series — C rules are exact opposite of R & L); Transformer V1/V2 = N1/N2 = I2/I1, E = 4.44*f*N*Phi_m."
    ],
    questions: [
      "Q1. High-permeability core material: A) Diamagnetic B) Paramagnetic C) Ferromagnetic* D) Insulator",
      "Q2. Why soft iron for electromagnets? A) Permanent magnetism B) Easily magnetised & demagnetised* C) Non-magnetic D) Infinite reluctance",
      "Q3. Lenz's Law states induced EMF: A) Aids flux change B) Opposes flux change* C) Constant D) DC only",
      "Q4. 400 turns, 2.5 A, length 0.50 m -> MMF & H: A) 1000 A-t, 2000 A/m* B) 160 A-t, 320 A/m C) 1000 A-t, 500 A/m D) 200 A-t, 400 A/m",
      "Q5. SI unit of magnetic flux density B: A) Weber B) Tesla* C) Henry D) Farad",
      "Q6. Two parallel wires with current in SAME direction: A) Repel B) Attract* C) No force D) Rotate",
      "Q7. Energy in 0.4 H inductor at 5 A: A) 1.0 J B) 2.0 J C) 5.0 J* D) 10.0 J",
      "Q8. 6 uF and 3 uF capacitors in SERIES: A) 9 uF B) 4.5 uF C) 2 uF* D) 1.5 uF",
      "Q9. Ideal transformer N1=1000, N2=100, V1=230 V -> V2: A) 2300 V B) 23 V* C) 115 V D) 2.3 V",
      "Q10. Why laminate transformer cores? A) Increase eddy currents B) Reduce eddy current losses* C) Allow DC D) Remove secondary"
    ]
  },
  {
    id: 3,
    title: "TOPIC 3.0: MOTOR & GENERATOR (W7–W10 | Test 2)",
    summary: [
      "3.1 Definitions: Generator, DC motor, AC motor, Induction, Synchronous, Stepper, Brushless (BLDC), Servo motor.",
      "3.2 Basic components: Rotor, Stator, Coil, Shaft, Bearing, Brush, Commutator (DC), Slip ring (AC).",
      "3.3 Fleming's Right-Hand Rule (Generator) & Left-Hand Rule (Motor); Torque T = 60*P/(2*pi*N); Efficiency = (P_out/P_in)*100%; DC vs AC comparison.",
      "3.4 Induction motor formulas: N_s = 120*f/P; s = (N_s - N_r)/N_s; N_r = N_s*(1 - s); f_r = s*f."
    ],
    questions: [
      "Q1. Motor rotating in discrete digital steps: A) Induction B) Stepper* C) Synchronous D) Universal",
      "Q2. Key feature of Servo Motor: A) No stator B) Closed-loop feedback sensor* C) 50 Hz only D) Slip rings",
      "Q3. Commutator function in DC motor: A) Reduce friction B) Reverse armature current every half-turn* C) Change frequency D) Cooling",
      "Q4. Transfers current without reversing polarity: A) Commutator B) Slip ring* C) Bearing D) Stator",
      "Q5. Hand rule for motor force direction: A) Fleming's Right-Hand B) Fleming's Left-Hand* C) Solenoid D) Lenz",
      "Q6. P_in = 5.0 kW, P_out = 4.25 kW -> Efficiency: A) 75% B) 80% C) 85%* D) 90%",
      "Q7. 4-pole, 50 Hz synchronous speed N_s: A) 1000 rpm B) 1440 rpm C) 1500 rpm* D) 3000 rpm",
      "Q8. 4-pole, 50 Hz motor at N_r = 1440 rpm -> % slip: A) 2% B) 4%* C) 5% D) 6%",
      "Q9. 50 Hz motor at 4% slip -> rotor frequency f_r: A) 2.0 Hz* B) 4.0 Hz C) 48 Hz D) 50 Hz",
      "Q10. Why induction motor cannot run at N_r = N_s under load: A) Bearings B) Zero relative motion -> zero induced rotor EMF/torque* C) Slip rings D) Zero supply f"
    ]
  },
  {
    id: 4,
    title: "TOPIC 4.0: AUTOMATION CONTROL SYSTEM (W10–W14 | Test 2)",
    summary: [
      "4.1 Open-loop vs Closed-loop; Diagrams (Block, Schematic, Terminal, Layout/Wiring, Ladder, Flowchart); Analogue vs Digital; AND, OR, NOT, NAND, NOR, XOR, XNOR; Binary & Boolean Algebra.",
      "4.2 Switches, Sensors & Transducers; Interfacing: (a) Transistor digital switch, (b) Active-High & Active-Low, (c) H-Bridge forward-reverse DC motor circuit.",
      "4.3 Programming levels; ROM, RAM, Register; PLC vs Microcontroller (MCU) vs Microprocessor (MPU).",
      "4.4 Max 3-input digital gate logic: Situation -> Truth Table -> Boolean Equation -> Logic Gate Schematic."
    ],
    questions: [
      "Q1. Distinguishes closed-loop from open-loop: A) Bigger PSU B) Feedback sensor comparing output to setpoint* C) No actuator D) Manual switch",
      "Q2. Gate outputting 1 ONLY when inputs differ: A) AND B) NAND C) XOR* D) XNOR",
      "Q3. De Morgan equivalent of (A + B)_bar: A) A_bar + B_bar B) A_bar * B_bar* C) A*B D) A+B",
      "Q4. Decimal value of binary 1011_2: A) 9 B) 10 C) 11* D) 13",
      "Q5. Active-Low switch logic level when PRESSED: A) Logic 1 B) Logic 0 (LOW)* C) Floating D) AC",
      "Q6. H-Bridge transistors ON for FORWARD: A) Q1+Q3 B) Q1+Q4* C) Q2+Q4 D) All four",
      "Q7. Purpose of flyback diode across relay coil: A) More current B) Suppress inductive voltage spike* C) DC to AC D) Slow clock",
      "Q8. Volatile runtime memory: A) ROM B) RAM* C) Flash D) HDD",
      "Q9. Rugged 24 V factory controller using Ladder Logic: A) PLC* B) Desktop MPU C) 7-seg D) Regulator",
      "Q10. Guard A AND (Left B OR Foot C): A) A + B*C B) A*(B + C)* C) A*B*C D) (A+B)*C"
    ]
  },
  {
    id: 5,
    title: "TOPIC 5.0: PRACTICAL & LABORATORY SKILLS (10h Practical | CLO2 & CLO3)",
    summary: [
      "5.1 Lab Safety & SOP: PPE, dry hands, de-energise before wiring, verify polarity & current limit before power-on, group roles.",
      "5.2 Data Analysis: % Error = |Measured - Theoretical|/|Theoretical| * 100%, V-I graph best-fit line & gradient R = dV/dI, tolerance discussion.",
      "5.3 Lab Equipment: DMM (Voltage parallel, Current series, Resistance power-OFF), Bench DC PSU, Oscilloscope, Function Generator, Breadboard.",
      "CLO3 Report: Objectives, Theory (APA 7th), Apparatus, Procedure, Results/Graphs, Error Discussion, Conclusion."
    ],
    questions: [
      "Q1. First step before powering on breadboard: A) Max voltage B) Check polarity, shorts & current limit* C) Touch IC D) Measure ohms live",
      "Q2. DMM connection for VOLTAGE: A) Series B) Parallel* C) Power OFF D) Earth only",
      "Q3. DMM connection for CURRENT: A) Parallel B) Series (break loop)* C) Power OFF D) Neutral-earth",
      "Q4. Power supply state when measuring RESISTANCE: A) ON 12 V B) OFF & isolated* C) AC 230 V D) With ammeter",
      "Q5. Oscilloscope 4.0 div peak-to-peak at 2 V/div -> Peak V_m: A) 8.0 V B) 4.0 V* C) 2.0 V D) 1.0 V",
      "Q6. Breadboard inner rows a1-e1: A) Isolated B) Shorted horizontally in 5-hole strip* C) Vertical rails D) Need 5 V",
      "Q7. Theoretical 25.0 mA, Measured 24.0 mA -> % Error: A) 1.0% B) 4.0%* C) 4.17% D) 2.5%",
      "Q8. Gradient dV/dI of V vs I graph represents: A) Power B) Resistance (Ohm)* C) Conductance D) Frequency",
      "Q9. Valid reason for ~3% lab error: A) Ohm's Law failed B) Resistor tolerance, contact & meter resistance* C) Missing date D) Gravity",
      "Q10. CLO assessing lab report independent learning & info management: A) CLO1 B) CLO2 C) CLO3 (A3, PLO11)* D) None"
    ]
  }
];

const outDir = path.join(__dirname, '..', 'fallback-content');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

topics.forEach(t => {
  const txt = `====================================================================
DJJ20263 – ELECTRICAL AND ELECTRONIC TECHNOLOGY
Politeknik Merlimau Melaka (PMM) • Department of Mechanical Engineering
${t.title}
====================================================================

[OPTION B – PLAIN-TEXT SUMMARY FOR GOOGLE SITES]
${t.summary.map(s => '- ' + s).join('\n')}

[OPTION B – QUIZ BANK READY FOR GOOGLE FORMS (* = Correct Answer)]
${t.questions.join('\n')}
`;
  fs.writeFileSync(path.join(outDir, `topic${t.id}-notes-and-quiz.txt`), txt, 'utf8');
});
console.log('Generated fallback-content/topic1..5-notes-and-quiz.txt successfully.');
