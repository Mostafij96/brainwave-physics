// The whole site is organised as:  Level > Specification > Unit > Chapter > Topic (lesson)
//
// To add a new specification:
//   1. Add an entry to SPECS below (set status: 'live' once it has content).
//   2. Put its lessons in      src/content/lessons/<spec.slug>/<unit.slug>/<chapter.slug>/*.md
//   3. Put its flashcards in   src/data/flashcards/<spec.slug>/<chapter.slug>.json
//   4. Put its practice in     src/content/practice/<spec.slug>/<chapter.slug>.md

export type LevelSlug = 'o-level' | 'a-level';

export interface Chapter {
  n: number;
  slug: string; // must match the folder name
  title: string;
  emoji: string;
  color: 'sky' | 'sun' | 'mint' | 'coral' | 'grape';
  spec: string;
  blurb: string;
}

export interface Unit {
  n: number;
  slug: string;
  title: string;
  subtitle: string;
  chapters: Chapter[];
}

export interface Spec {
  level: LevelSlug;
  board: 'Edexcel' | 'Cambridge';
  slug: string; // folder name + URL part
  name: string;
  code: string;
  status: 'live' | 'soon';
  outline?: boolean; // 'soon' specs that already have a syllabus outline page
  blurb: string;
  units: Unit[];
}

export const LEVELS: Record<LevelSlug, { title: string; long: string; emoji: string; blurb: string }> = {
  'o-level': {
    title: 'O Level',
    long: 'O Level / IGCSE Physics',
    emoji: '🌱',
    blurb: 'IGCSE and O Level Physics for Edexcel and Cambridge, organised by specification.',
  },
  'a-level': {
    title: 'A Level',
    long: 'A Level Physics',
    emoji: '🚀',
    blurb: 'AS and A Level Physics for Edexcel and Cambridge, organised by specification.',
  },
};

const edexcelModularUnits: Unit[] = [
  {
    n: 1,
    slug: 'unit-1',
    title: 'Unit 1',
    subtitle: 'Modular Physics · Topics 1–4 (4WPH1)',
    chapters: [
      {
        n: 1,
        slug: 'topic-1-forces-and-motion',
        title: 'Forces and Motion',
        emoji: '🚗',
        color: 'sky',
        spec: '1.1 – 1.33P',
        blurb: 'Units, speed, acceleration, graphs, forces, Newton’s laws, momentum and moments.',
      },
      {
        n: 2,
        slug: 'topic-2-electricity',
        title: 'Electricity',
        emoji: '⚡',
        color: 'sun',
        spec: '2.1 – 2.28P',
        blurb: 'Circuits, resistance, I–V graphs, sensors, power, energy, charge and static.',
      },
      {
        n: 3,
        slug: 'topic-3-energy-resources-and-energy-transfer',
        title: 'Energy Resources and Energy Transfer',
        emoji: '🔋',
        color: 'mint',
        spec: '3.1 – 3.19P',
        blurb: 'Energy stores, pathways, conservation, efficiency and energy resources.',
      },
      {
        n: 4,
        slug: 'topic-4-solids-liquids-and-gases',
        title: 'Solids, Liquids and Gases (Part 1)',
        emoji: '🧊',
        color: 'coral',
        spec: '4.1 – 4.15P',
        blurb: 'Density, pressure, states of matter, upthrust and heat.',
      },
    ],
  },
  {
    n: 2,
    slug: 'unit-2',
    title: 'Unit 2',
    subtitle: 'Modular Physics · Topics 5–9 (4WPH2)',
    chapters: [
      {
        n: 5,
        slug: 'topic-5-waves',
        title: 'Waves',
        emoji: '🌊',
        color: 'sky',
        spec: '5.1 – 5.29P',
        blurb: 'Wave basics, the wave equation, the EM spectrum, reflection, refraction, total internal reflection and sound.',
      },
      {
        n: 6,
        slug: 'topic-6-solids-liquids-and-gases-part-2',
        title: 'Solids, Liquids and Gases (Part 2)',
        emoji: '🎈',
        color: 'mint',
        spec: '6.1 – 6.8',
        blurb: 'Kinetic theory, gas pressure, absolute zero, the Kelvin scale, the pressure law and Boyle’s law.',
      },
      {
        n: 7,
        slug: 'topic-7-magnetism-and-electromagnetism',
        title: 'Magnetism and Electromagnetism',
        emoji: '🧲',
        color: 'coral',
        spec: '7.1 – 7.20P',
        blurb: 'Magnets and fields, electromagnets, the motor effect, induction, generators and transformers.',
      },
      {
        n: 8,
        slug: 'topic-8-radioactivity-and-particles',
        title: 'Radioactivity and Particles',
        emoji: '☢️',
        color: 'sun',
        spec: '8.1 – 8.26',
        blurb: 'Atoms, isotopes, radiation, nuclear equations, half-life, fission and fusion.',
      },
      {
        n: 9,
        slug: 'topic-9-astrophysics',
        title: 'Astrophysics',
        emoji: '🔭',
        color: 'grape',
        spec: '9.1 – 9.18P',
        blurb: 'Gravity and orbits, the life cycle of stars, the HR diagram, the Big Bang and red-shift.',
      },
    ],
  },
];

// The linear course has no units: all eight topics are examined in Papers 1P and 2P.
const edexcelLinearUnits: Unit[] = [
  {
    n: 1,
    slug: 'all-topics',
    title: 'Topics 1–8',
    subtitle: 'Linear course · Papers 1P and 2P (4PH1)',
    chapters: [
      {
        n: 1,
        slug: 'topic-1-forces-and-motion',
        title: 'Forces and Motion',
        emoji: '🚗',
        color: 'sky',
        spec: '1.1 – 1.33P',
        blurb: 'Units, speed, acceleration, graphs, forces, Newton’s laws, momentum and moments.',
      },
      {
        n: 2,
        slug: 'topic-2-electricity',
        title: 'Electricity',
        emoji: '⚡',
        color: 'sun',
        spec: '2.1 – 2.28P',
        blurb: 'Circuits, resistance, I–V graphs, sensors, power, energy, charge and static.',
      },
      {
        n: 3,
        slug: 'topic-3-waves',
        title: 'Waves',
        emoji: '🌊',
        color: 'sky',
        spec: '3.1 – 3.29P',
        blurb: 'Wave basics, the wave equation, the EM spectrum, reflection, refraction, total internal reflection and sound.',
      },
      {
        n: 4,
        slug: 'topic-4-energy-resources-and-energy-transfer',
        title: 'Energy Resources and Energy Transfer',
        emoji: '🔋',
        color: 'mint',
        spec: '4.1 – 4.19P',
        blurb: 'Energy stores, pathways, conservation, efficiency and energy resources.',
      },
      {
        n: 5,
        slug: 'topic-5-solids-liquids-and-gases',
        title: 'Solids, Liquids and Gases',
        emoji: '🧊',
        color: 'coral',
        spec: '5.1 – 5.22',
        blurb: 'Density, pressure, states of matter, upthrust, heat, kinetic theory and the gas laws.',
      },
      {
        n: 6,
        slug: 'topic-6-magnetism-and-electromagnetism',
        title: 'Magnetism and Electromagnetism',
        emoji: '🧲',
        color: 'grape',
        spec: '6.1 – 6.20P',
        blurb: 'Magnets and fields, electromagnets, the motor effect, induction, generators and transformers.',
      },
      {
        n: 7,
        slug: 'topic-7-radioactivity-and-particles',
        title: 'Radioactivity and Particles',
        emoji: '☢️',
        color: 'sun',
        spec: '7.1 – 7.26',
        blurb: 'Atoms, isotopes, radiation, nuclear equations, half-life, fission and fusion.',
      },
      {
        n: 8,
        slug: 'topic-8-astrophysics',
        title: 'Astrophysics',
        emoji: '🔭',
        color: 'sky',
        spec: '8.1 – 8.18P',
        blurb: 'Gravity and orbits, the life cycle of stars, the HR diagram, the Big Bang and red-shift.',
      },
    ],
  },
];

// Cambridge O Level 5054: chapters without lesson files show as "Coming soon".
const cambridge5054Units: Unit[] = [
  {
    n: 1,
    slug: 'all-topics',
    title: 'Topics 1–6 and Practical Skills',
    subtitle: 'Cambridge O Level 5054 · 2026–2028 syllabus, with practical skills',
    chapters: [
      { n: 1, slug: 'topic-1-motion-forces-and-energy', title: 'Motion, Forces and Energy', emoji: '🚗', color: 'sky', spec: '1', blurb: 'Measurement, vectors, motion, forces, momentum, energy and pressure.' },
      { n: 2, slug: 'topic-2-thermal-physics', title: 'Thermal Physics', emoji: '🌡️', color: 'coral', spec: '2', blurb: 'The particle model, gas pressure, thermal properties and energy transfer.' },
      { n: 3, slug: 'topic-3-waves', title: 'Waves', emoji: '🌊', color: 'mint', spec: '3', blurb: 'Wave properties, light, the electromagnetic spectrum and sound.' },
      { n: 4, slug: 'topic-4-electricity-and-magnetism', title: 'Electricity and Magnetism', emoji: '⚡', color: 'sun', spec: '4', blurb: 'Charge, circuits, electrical safety, magnetism and electromagnetism.' },
      { n: 5, slug: 'topic-5-nuclear-physics', title: 'Nuclear Physics', emoji: '☢️', color: 'grape', spec: '5', blurb: 'The nuclear atom and radioactivity.' },
      { n: 6, slug: 'topic-6-space-physics', title: 'Space Physics', emoji: '🔭', color: 'sky', spec: '6', blurb: 'The Earth, the Solar System, stars and the Universe.' },
      { n: 7, slug: 'topic-7-practical-skills', title: 'Practical Skills (Papers 3 and 4)', emoji: '🧪', color: 'mint', spec: 'Practical papers', blurb: 'Measurements, tables, graphs, experiments, errors, planning and practice for the Practical Test and Alternative to Practical.' },
    ],
  },
];

const cambridge0625Units: Unit[] = [
  {
    n: 1,
    slug: 'all-topics',
    title: 'Topics 1–6 and Practical Skills',
    subtitle: 'Cambridge IGCSE 0625 · Core and Supplement, with practical skills',
    chapters: [
      { n: 1, slug: 'topic-1-motion-forces-and-energy', title: 'Motion, Forces and Energy', emoji: '🚗', color: 'sky', spec: '1', blurb: 'Measurement, motion, forces, moments, momentum, energy and pressure.' },
      { n: 2, slug: 'topic-2-thermal-physics', title: 'Thermal Physics', emoji: '🌡️', color: 'coral', spec: '2', blurb: 'The particle model, thermal properties and energy transfer.' },
      { n: 3, slug: 'topic-3-waves', title: 'Waves', emoji: '🌊', color: 'mint', spec: '3', blurb: 'Wave properties, light, the electromagnetic spectrum and sound.' },
      { n: 4, slug: 'topic-4-electricity-and-magnetism', title: 'Electricity and Magnetism', emoji: '⚡', color: 'sun', spec: '4', blurb: 'Magnetism, circuits, electrical safety and electromagnetic effects.' },
      { n: 5, slug: 'topic-5-nuclear-physics', title: 'Nuclear Physics', emoji: '☢️', color: 'grape', spec: '5', blurb: 'The nuclear atom and radioactivity.' },
      { n: 6, slug: 'topic-6-space-physics', title: 'Space Physics', emoji: '🔭', color: 'sky', spec: '6', blurb: 'The Earth, the Solar System, stars and the Universe.' },
      { n: 7, slug: 'topic-7-practical-skills', title: 'Practical Skills (Papers 5 and 6)', emoji: '🧪', color: 'mint', spec: 'Practical papers', blurb: 'Readings, tables, graphs, experiments, errors, planning and practice for the Practical Test and Alternative to Practical.' },
    ],
  },
];

const cambridge9702Units: Unit[] = [
  {
    n: 1,
    slug: 'as-level',
    title: 'AS Level (Topics 1–11)',
    subtitle: 'Cambridge AS Level 9702 · Papers 1, 2 and 3',
    chapters: [
      { n: 1, slug: 'topic-1-physical-quantities-and-units', title: "Physical Quantities and Units", emoji: '📏', color: 'sky', spec: '1', blurb: "SI units, estimates, errors and uncertainties, scalars and vectors." },
      { n: 2, slug: 'topic-2-kinematics', title: "Kinematics", emoji: '🚗', color: 'mint', spec: '2', blurb: "Motion graphs, equations of motion, free fall and projectiles." },
      { n: 3, slug: 'topic-3-dynamics', title: "Dynamics", emoji: '🏋️', color: 'coral', spec: '3', blurb: "Newton's laws, momentum, collisions and terminal velocity." },
      { n: 4, slug: 'topic-4-forces-density-and-pressure', title: "Forces, Density and Pressure", emoji: '⚖️', color: 'sun', spec: '4', blurb: "Turning effects, equilibrium, density, pressure and upthrust." },
      { n: 5, slug: 'topic-5-work-energy-and-power', title: "Work, Energy and Power", emoji: '🔋', color: 'grape', spec: '5', blurb: "Work, energy conservation, efficiency and power." },
      { n: 6, slug: 'topic-6-deformation-of-solids', title: "Deformation of Solids", emoji: '🪢', color: 'sky', spec: '6', blurb: "Stress, strain, the Young modulus, elastic and plastic behaviour." },
      { n: 7, slug: 'topic-7-waves', title: "Waves", emoji: '🌊', color: 'mint', spec: '7', blurb: "Progressive waves, the Doppler effect, electromagnetic waves and polarisation." },
      { n: 8, slug: 'topic-8-superposition', title: "Superposition", emoji: '〰️', color: 'coral', spec: '8', blurb: "Stationary waves, diffraction, interference and gratings." },
      { n: 9, slug: 'topic-9-electricity', title: "Electricity", emoji: '⚡', color: 'sun', spec: '9', blurb: "Current, potential difference, resistance and resistivity." },
      { n: 10, slug: 'topic-10-dc-circuits', title: "D.C. Circuits", emoji: '🔌', color: 'grape', spec: '10', blurb: "Internal resistance, Kirchhoff's laws and potential dividers." },
      { n: 11, slug: 'topic-11-particle-physics', title: "Particle Physics", emoji: '⚛️', color: 'sky', spec: '11', blurb: "Atoms, nuclei, radioactive emissions and fundamental particles." },
    ],
  },
  {
    n: 2,
    slug: 'a2-level',
    title: 'A Level (Topics 12–25)',
    subtitle: 'Cambridge A Level 9702 · Papers 4 and 5',
    chapters: [
      { n: 12, slug: 'topic-12-motion-in-a-circle', title: "Motion in a Circle", emoji: '🎡', color: 'mint', spec: '12', blurb: "Angular speed, centripetal acceleration and force." },
      { n: 13, slug: 'topic-13-gravitational-fields', title: "Gravitational Fields", emoji: '🪐', color: 'coral', spec: '13', blurb: "Gravitational field, orbits and gravitational potential." },
      { n: 14, slug: 'topic-14-temperature', title: "Temperature", emoji: '🌡️', color: 'sun', spec: '14', blurb: "Thermal equilibrium, temperature scales, heat capacity and latent heat." },
      { n: 15, slug: 'topic-15-ideal-gases', title: "Ideal Gases", emoji: '🎈', color: 'grape', spec: '15', blurb: "The mole, the equation of state and kinetic theory." },
      { n: 16, slug: 'topic-16-thermodynamics', title: "Thermodynamics", emoji: '🔥', color: 'sky', spec: '16', blurb: "Internal energy and the first law of thermodynamics." },
      { n: 17, slug: 'topic-17-oscillations', title: "Oscillations", emoji: '🕰️', color: 'mint', spec: '17', blurb: "Simple harmonic motion, energy, damping and resonance." },
      { n: 18, slug: 'topic-18-electric-fields', title: "Electric Fields", emoji: '🧲', color: 'coral', spec: '18', blurb: "Uniform fields, Coulomb's law and electric potential." },
      { n: 19, slug: 'topic-19-capacitance', title: "Capacitance", emoji: '🔋', color: 'sun', spec: '19', blurb: "Capacitors, energy stored, combinations and discharge." },
      { n: 20, slug: 'topic-20-magnetic-fields', title: "Magnetic Fields", emoji: '🧲', color: 'grape', spec: '20', blurb: "Forces on currents and charges, fields due to currents, induction." },
      { n: 21, slug: 'topic-21-alternating-currents', title: "Alternating Currents", emoji: '🔁', color: 'sky', spec: '21', blurb: "r.m.s. values, rectification and smoothing." },
      { n: 22, slug: 'topic-22-quantum-physics', title: "Quantum Physics", emoji: '💡', color: 'mint', spec: '22', blurb: "Photons, the photoelectric effect, wave-particle duality and energy levels." },
      { n: 23, slug: 'topic-23-nuclear-physics', title: "Nuclear Physics", emoji: '☢️', color: 'coral', spec: '23', blurb: "Mass defect, binding energy, fission, fusion and decay." },
      { n: 24, slug: 'topic-24-medical-physics', title: "Medical Physics", emoji: '🩺', color: 'sun', spec: '24', blurb: "Ultrasound, X-rays, CT and PET scanning." },
      { n: 25, slug: 'topic-25-astronomy-and-cosmology', title: "Astronomy and Cosmology", emoji: '🔭', color: 'grape', spec: '25', blurb: "Luminosity, stellar radii, Hubble's law and the Big Bang." },
    ],
  },
];

const edexcel9PH0Units: Unit[] = [
  {
    n: 1,
    slug: 'all-topics',
    title: 'All topics',
    subtitle: 'Pearson Edexcel A Level 9PH0 · Topics 1–13',
    chapters: [
      { n: 1, slug: 'topic-1-working-as-a-physicist', title: 'Working as a Physicist', emoji: '📏', color: 'sky', spec: '1', blurb: 'Quantities, units, estimates, uncertainty and science in society.' },
      { n: 2, slug: 'topic-2-mechanics', title: 'Mechanics', emoji: '🚗', color: 'mint', spec: '2', blurb: 'Motion, forces, momentum, moments, work, energy and power.' },
      { n: 3, slug: 'topic-3-electric-circuits', title: 'Electric Circuits', emoji: '⚡', color: 'sun', spec: '3', blurb: 'Current, resistance, resistivity, potential dividers and e.m.f.' },
      { n: 4, slug: 'topic-4-materials', title: 'Materials', emoji: '🪢', color: 'coral', spec: '4', blurb: 'Fluids, viscosity, Hooke’s law and the Young modulus.' },
      { n: 5, slug: 'topic-5-waves-and-particle-nature-of-light', title: 'Waves and Particle Nature of Light', emoji: '🌊', color: 'grape', spec: '5', blurb: 'Waves, optics, diffraction, photons and energy levels.' },
      { n: 6, slug: 'topic-6-further-mechanics', title: 'Further Mechanics', emoji: '🎡', color: 'sky', spec: '6', blurb: 'Impulse, collisions and circular motion.' },
      { n: 7, slug: 'topic-7-electric-and-magnetic-fields', title: 'Electric and Magnetic Fields', emoji: '🧲', color: 'mint', spec: '7', blurb: 'Coulomb’s law, capacitors, magnetic forces and induction.' },
      { n: 8, slug: 'topic-8-nuclear-and-particle-physics', title: 'Nuclear and Particle Physics', emoji: '⚛️', color: 'sun', spec: '8', blurb: 'The nuclear atom, accelerators, quarks and leptons.' },
      { n: 9, slug: 'topic-9-thermodynamics', title: 'Thermodynamics', emoji: '🌡️', color: 'coral', spec: '9', blurb: 'Heat capacity, latent heat, ideal gases and black-body radiation.' },
      { n: 10, slug: 'topic-10-space', title: 'Space', emoji: '🔭', color: 'grape', spec: '10', blurb: 'Luminosity, stellar distances, H–R diagrams and redshift.' },
      { n: 11, slug: 'topic-11-nuclear-radiation', title: 'Nuclear Radiation', emoji: '☢️', color: 'sky', spec: '11', blurb: 'Binding energy, fission, fusion and radioactive decay.' },
      { n: 12, slug: 'topic-12-gravitational-fields', title: 'Gravitational Fields', emoji: '🪐', color: 'mint', spec: '12', blurb: 'Newton’s law of gravitation, potential and orbits.' },
      { n: 13, slug: 'topic-13-oscillations', title: 'Oscillations', emoji: '〰️', color: 'sun', spec: '13', blurb: 'Simple harmonic motion, resonance and damping.' },
    ],
  },
];

export const SPECS: Spec[] = [
  // ---------- O Level ----------
  {
    level: 'o-level',
    board: 'Edexcel',
    slug: 'edexcel-igcse-modular',
    name: 'Edexcel IGCSE Physics (Modular)',
    code: '4XPH1',
    status: 'live',
    blurb: 'Two units that are examined separately: Unit 1 covers Topics 1–4 and Unit 2 covers Topics 5–9.',
    units: edexcelModularUnits,
  },
  {
    level: 'o-level',
    board: 'Edexcel',
    slug: 'edexcel-igcse-physics-4ph1',
    name: 'Edexcel IGCSE Physics (Linear)',
    code: '4PH1',
    status: 'live',
    blurb: 'All eight topics are examined together at the end of the course, in Papers 1P and 2P.',
    units: edexcelLinearUnits,
  },
  {
    level: 'o-level',
    board: 'Cambridge',
    slug: 'cambridge-igcse-physics-0625',
    name: 'Cambridge IGCSE Physics',
    code: '0625',
    status: 'live',
    blurb: 'Core and Supplement notes for six topics, plus practical skills for Papers 5 and 6.',
    units: cambridge0625Units,
  },
  {
    level: 'o-level',
    board: 'Cambridge',
    slug: 'cambridge-o-level-physics-5054',
    name: 'Cambridge O Level Physics',
    code: '5054',
    status: 'live',
    blurb: 'Six theory topics plus practical skills: notes for Papers 1 to 4.',
    units: cambridge5054Units,
  },
  // ---------- A Level ----------
  {
    level: 'a-level',
    board: 'Edexcel',
    slug: 'pearson-edexcel-a-level-physics-9ph0',
    name: 'Pearson Edexcel A Level Physics',
    code: '9PH0',
    status: 'live',
    blurb: 'Lesson notes for all 13 topics.',
    units: edexcel9PH0Units,
  },
  {
    level: 'a-level',
    board: 'Edexcel',
    slug: 'edexcel-international-a-level-physics',
    name: 'Edexcel International A Level Physics',
    code: '',
    status: 'soon',
    blurb: 'Edexcel International AS and A Level Physics.',
    units: [],
  },
  {
    level: 'a-level',
    board: 'Cambridge',
    slug: 'cambridge-a-level-physics-9702',
    name: 'Cambridge International AS & A Level Physics',
    code: '9702',
    status: 'live',
    blurb: 'Lesson notes for all 25 topics: AS Level (1–11) and A Level (12–25).',
    units: cambridge9702Units,
  },
];

// ---------- helpers ----------
export const specLabel = (spec: string) => (/^\d/.test(spec) ? `Spec ${spec}` : spec);
export const BOARDS = ['Edexcel', 'Cambridge'] as const;
export const specsFor = (level: LevelSlug) => SPECS.filter((s) => s.level === level);
export const findSpec = (slug: string) => SPECS.find((s) => s.slug === slug);
export const specPath = (s: Spec) => `${s.level}/${s.slug}`;
export const liveSpecs = () => SPECS.filter((s) => s.status === 'live');

export const findChapter = (specSlug: string, unitSlug: string, chapterSlug: string) => {
  const spec = findSpec(specSlug);
  const unit = spec?.units.find((u) => u.slug === unitSlug);
  const chapter = unit?.chapters.find((c) => c.slug === chapterSlug);
  return spec && unit && chapter ? { spec, unit, chapter } : undefined;
};

// Every (spec, unit, chapter) triple of the live specifications.
export const allChapters = () =>
  liveSpecs().flatMap((spec) => spec.units.flatMap((unit) => unit.chapters.map((chapter) => ({ spec, unit, chapter }))));

// Tailwind classes per colour (written out in full so Tailwind keeps them).
export const COLORS = {
  sky: { soft: 'bg-sky-soft', text: 'text-sky', badge: 'bg-sky text-white' },
  sun: { soft: 'bg-sun-soft', text: 'text-amber-600', badge: 'bg-sun text-ink' },
  mint: { soft: 'bg-mint-soft', text: 'text-emerald-700', badge: 'bg-mint text-white' },
  coral: { soft: 'bg-coral-soft', text: 'text-coral', badge: 'bg-coral text-white' },
  grape: { soft: 'bg-grape-soft', text: 'text-violet-700', badge: 'bg-grape text-white' },
} as const;
