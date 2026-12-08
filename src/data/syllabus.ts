export interface SubtopicDef {
  id: string;
  name: string;
}

export interface ChapterDef {
  id: string;
  name: string;
  subtopics: SubtopicDef[];
}

export interface SubjectDef {
  id: string;
  name: string;
  chapters: ChapterDef[];
}

export const SYLLABUS: SubjectDef[] = [
  {
    id: 'u1',
    name: 'Unit I — Electrostatics',
    chapters: [
      {
        id: 'ch1',
        name: 'Ch 1 — Electric Charges & Fields',
        subtopics: [
          { id: 'ch1-t1', name: 'Charging by friction & conservation of charge' },
          { id: 'ch1-t2', name: 'Quantisation, conservation & additivity of charge' },
          { id: 'ch1-t3', name: "Coulomb's law & superposition principle" },
          { id: 'ch1-t4', name: "Coulomb's law numericals" },
          { id: 'ch1-t5', name: 'Electric field E = F/q & point charge derivation' },
          { id: 'ch1-t6', name: 'Electric field lines & diagrams' },
          { id: 'ch1-t7', name: 'Electric flux & unit Nm²/C' },
          { id: 'ch1-t8', name: 'Electric dipole, dipole moment & molecular polarity' },
          { id: 'ch1-t9', name: 'Dipole field: axial & equatorial line derivations' },
          { id: 'ch1-t10', name: 'Point-charge field numericals in geometry' },
          { id: 'ch1-t11', name: "Gauss's theorem proof (Φ = q/ε₀)" },
          { id: 'ch1-t12', name: 'Field due to an infinite line charge' },
          { id: 'ch1-t13', name: 'Field due to an infinite plane sheet' },
          { id: 'ch1-t14', name: 'Field of a uniformly charged spherical shell' },
          { id: 'ch1-t15', name: 'Flux numericals (cube, sphere, square, dipole)' },
          { id: 'ch1-t16', name: 'Two parallel plane sheets (regions I, II, III)' },
        ],
      },
      {
        id: 'ch2',
        name: 'Ch 2 — Electrostatic Potential & Capacitance',
        subtopics: [
          { id: 'ch2-t1', name: 'Electrostatic potential energy & potential V = W/q₀' },
          { id: 'ch2-t2', name: 'Relation between field and potential (E = −dV/dr)' },
          { id: 'ch2-t3', name: 'Potential due to a point charge derivation' },
          { id: 'ch2-t4', name: 'Equipotential surfaces & properties' },
          { id: 'ch2-t5', name: 'Potential energy of a system of charges' },
          { id: 'ch2-t6', name: 'Capacitor & capacitance (C = Q/V)' },
          { id: 'ch2-t7', name: 'Parallel-plate capacitor & dielectric insertion' },
          { id: 'ch2-t8', name: 'Energy stored in a capacitor (U = ½CV²)' },
          { id: 'ch2-t9', name: 'Capacitors in series & parallel combinations' },
        ],
      },
    ],
  },
  {
    id: 'u2',
    name: 'Unit II — Current Electricity',
    chapters: [
      {
        id: 'ch3',
        name: 'Ch 3 — Current Electricity',
        subtopics: [
          { id: 'ch3-t1', name: 'Electric current (I = dQ/dt) & drift velocity (I = nAev_d)' },
          { id: 'ch3-t2', name: "Ohm's law, resistance & resistivity (R = ρL/A)" },
          { id: 'ch3-t3', name: 'Temperature dependence of resistivity' },
          { id: 'ch3-t4', name: "Kirchhoff's laws (KCL junction & KVL loop rules)" },
          { id: 'ch3-t5', name: 'Resistors in series & parallel' },
          { id: 'ch3-t6', name: 'EMF, terminal voltage & internal resistance (V = ε − Ir)' },
          { id: 'ch3-t7', name: 'Electrical power (P = VI = I²R = V²/R)' },
          { id: 'ch3-t8', name: 'Wheatstone bridge balanced condition' },
          { id: 'ch3-t9', name: 'Metre bridge & potentiometer applications' },
        ],
      },
    ],
  },
  {
    id: 'u3',
    name: 'Unit III — Magnetic Effects & Magnetism',
    chapters: [
      {
        id: 'ch4',
        name: 'Ch 4 — Moving Charges & Magnetism',
        subtopics: [
          { id: 'ch4-t1', name: 'Lorentz force & magnetic force on moving charges' },
          { id: 'ch4-t2', name: 'Circular & helical motion in a magnetic field' },
          { id: 'ch4-t3', name: 'Biot–Savart law & straight wire field' },
          { id: 'ch4-t4', name: 'Magnetic field at centre of circular loop' },
          { id: 'ch4-t5', name: 'Magnetic field of solenoid & toroid' },
          { id: 'ch4-t6', name: "Ampere's circuital law" },
          { id: 'ch4-t7', name: 'Force between two parallel current-carrying wires' },
          { id: 'ch4-t8', name: 'Galvanometer conversion to ammeter & voltmeter' },
        ],
      },
      {
        id: 'ch5',
        name: 'Ch 5 — Magnetism & Matter',
        subtopics: [
          { id: 'ch5-t1', name: 'Magnetisation & magnetic susceptibility (χ_m = M/H)' },
          { id: 'ch5-t2', name: 'Dia-, para- & ferromagnetic materials' },
          { id: 'ch5-t3', name: "Curie's law & hysteresis" },
          { id: 'ch5-t4', name: "Earth's magnetic field (declination, dip, components)" },
        ],
      },
    ],
  },
  {
    id: 'u4',
    name: 'Unit IV — EM Induction & AC',
    chapters: [
      {
        id: 'ch6',
        name: 'Ch 6 — Electromagnetic Induction',
        subtopics: [
          { id: 'ch6-t1', name: 'Magnetic flux (Φ = BA cosθ)' },
          { id: 'ch6-t2', name: "Faraday's laws of EMI & Lenz's law" },
          { id: 'ch6-t3', name: 'EMF of a rotating rectangular coil' },
          { id: 'ch6-t4', name: 'Self-inductance & mutual inductance' },
          { id: 'ch6-t5', name: 'Energy stored in an inductor (U = ½LI²)' },
        ],
      },
      {
        id: 'ch7',
        name: 'Ch 7 — Alternating Current',
        subtopics: [
          { id: 'ch7-t1', name: 'RMS values & average AC power (cosφ)' },
          { id: 'ch7-t2', name: 'Reactance (X_L, X_C) & phase relationships' },
          { id: 'ch7-t3', name: 'Series RLC impedance & phase angle' },
          { id: 'ch7-t4', name: 'Series RLC resonance & quality factor Q' },
          { id: 'ch7-t5', name: 'Transformer principle, ratio & losses' },
          { id: 'ch7-t6', name: 'Wattless current' },
        ],
      },
    ],
  },
  {
    id: 'u5',
    name: 'Unit V — Electromagnetic Waves',
    chapters: [
      {
        id: 'ch8',
        name: 'Ch 8 — Electromagnetic Waves',
        subtopics: [
          { id: 'ch8-t1', name: "Maxwell's displacement current & modified Ampere law" },
          { id: 'ch8-t2', name: 'Properties & intensity of EM waves' },
          { id: 'ch8-t3', name: 'Electromagnetic spectrum ranges, sources & uses' },
        ],
      },
    ],
  },
  {
    id: 'u6',
    name: 'Unit VI — Optics',
    chapters: [
      {
        id: 'ch9',
        name: 'Ch 9 — Ray Optics & Optical Instruments',
        subtopics: [
          { id: 'ch9-t1', name: 'Mirror formula, magnification & sign convention' },
          { id: 'ch9-t2', name: "Refraction & Snell's law" },
          { id: 'ch9-t3', name: 'Total internal reflection & critical angle' },
          { id: 'ch9-t4', name: "Thin lens formula & lens maker's equation" },
          { id: 'ch9-t5', name: 'Power of a lens & lenses in contact' },
          { id: 'ch9-t6', name: 'Simple & compound microscopes' },
          { id: 'ch9-t7', name: 'Astronomical & reflecting telescopes' },
        ],
      },
      {
        id: 'ch10',
        name: 'Ch 10 — Wave Optics',
        subtopics: [
          { id: 'ch10-t1', name: "Huygens' principle & wavefronts" },
          { id: 'ch10-t2', name: "Young's double-slit experiment (YDSE) & fringe width" },
          { id: 'ch10-t3', name: 'Single-slit diffraction pattern' },
          { id: 'ch10-t4', name: "Polarisation, Malus's law & Brewster's law" },
          { id: 'ch10-t5', name: 'YDSE vs single-slit diffraction comparison' },
        ],
      },
    ],
  },
  {
    id: 'u7',
    name: 'Unit VII — Dual Nature of Radiation & Matter',
    chapters: [
      {
        id: 'ch11',
        name: 'Ch 11 — Dual Nature',
        subtopics: [
          { id: 'ch11-t1', name: 'Photoelectric effect & photon energy (E = hν)' },
          { id: 'ch11-t2', name: 'Work function, threshold frequency & stopping potential' },
          { id: 'ch11-t3', name: "Einstein's photoelectric equation (K_max = hν − φ₀)" },
          { id: 'ch11-t4', name: 'Classical wave theory vs photon model' },
          { id: 'ch11-t5', name: 'de Broglie wavelength & accelerated electron formula' },
          { id: 'ch11-t6', name: 'Davisson–Germer electron diffraction experiment' },
        ],
      },
    ],
  },
  {
    id: 'u8',
    name: 'Unit VIII — Atoms & Nuclei',
    chapters: [
      {
        id: 'ch12',
        name: 'Ch 12 — Atoms',
        subtopics: [
          { id: 'ch12-t1', name: "Rutherford's nuclear scattering model" },
          { id: 'ch12-t2', name: "Bohr's postulates & quantised angular momentum" },
          { id: 'ch12-t3', name: 'Bohr radius & hydrogen energy levels (E_n)' },
          { id: 'ch12-t4', name: 'Hydrogen spectral series & Rydberg formula' },
        ],
      },
      {
        id: 'ch13',
        name: 'Ch 13 — Nuclei',
        subtopics: [
          { id: 'ch13-t1', name: 'Nuclear size, density & strong nuclear force' },
          { id: 'ch13-t2', name: 'Mass defect, binding energy & 1 u = 931.5 MeV' },
          { id: 'ch13-t3', name: 'Binding energy per nucleon curve (fission & fusion)' },
          { id: 'ch13-t4', name: 'Radioactive decay modes (α, β, γ)' },
          { id: 'ch13-t5', name: 'Exponential decay law, half-life & activity' },
        ],
      },
    ],
  },
  {
    id: 'u9',
    name: 'Unit IX — Electronic Devices',
    chapters: [
      {
        id: 'ch14',
        name: 'Ch 14 — Semiconductor Electronics',
        subtopics: [
          { id: 'ch14-t1', name: 'Energy bands: conductors, semiconductors & insulators' },
          { id: 'ch14-t2', name: 'Intrinsic & doped semiconductors (n-type, p-type)' },
          { id: 'ch14-t3', name: 'p–n junction, depletion region & forward/reverse bias' },
          { id: 'ch14-t4', name: 'Half-wave & full-wave bridge rectifiers' },
          { id: 'ch14-t5', name: 'Zener diode & voltage regulator' },
          { id: 'ch14-t6', name: 'BJT transistor, current gain (α, β) & CE amplifier' },
          { id: 'ch14-t7', name: 'Logic gates, truth tables & universal gates' },
          { id: 'ch14-t8', name: 'Optoelectronic devices (photodiode, LED, solar cell)' },
        ],
      },
    ],
  },
  {
    id: 'u10',
    name: 'Exam Strategy & Mastery',
    chapters: [
      {
        id: 'ch15',
        name: 'Derivations, Formulas & Past Papers',
        subtopics: [
          { id: 'ch15-t1', name: '10 must-know 5-mark derivations from memory' },
          { id: 'ch15-t2', name: 'Full formula quick-reference revision pass' },
          { id: 'ch15-t3', name: 'Previous-year solved papers (2021–2025 sets)' },
        ],
      },
    ],
  },
];
