// All of the site's content lives in this file.
// Edit text here; the page layout in src/pages/index.astro reads from it.

export const site = {
  name: 'Rahul Nivash',
  // How the name is drawn in the hero and nav. Screen readers and search engines still get `name`.
  displayName: { before: 'R', alpha: 'α', after: 'hul Nivash' },
  title: 'Rahul Nivash · CS & Physics student, University of Manitoba',
  description:
    'Rahul Nivash is a Computer Science & Physics undergrad at the University of Manitoba. He’s fascinated by chaos, from laser cavities to food chains, and spends a lot of time writing GPU code and ML models to understand it.',
  cv: '/Rahul_Nivash_CV.pdf',
  email: 'rxhulnivash@gmail.com',
  github: 'https://github.com/0xParze',
  githubHandle: '0xParze',
  linkedin: 'https://www.linkedin.com/in/rahulnivash/',
  linkedinHandle: 'rahulnivash',
  location: 'Winnipeg, MB',
  updated: 'November 2026',
};

// The one-line status shown in the hero. Change this as your plans firm up.
export const status = {
  text: 'Graduating December 2026 · Open to 2027 internships and research roles',
};

export const hero = {
  eyebrow: 'Computer Science × Physics · University of Manitoba',
  lede: 'I’m an undergrad who got hooked on chaos.',
  sub: 'A laser and a food chain don’t seem to have anything in common, yet the same math runs both. I use GPUs and a bit of machine learning to work out when systems like these stop behaving and turn chaotic.',
};

export const about = {
  heading: 'Hi, I’m Rahul.',
  paragraphs: [
    'I’m in my last term of Joint Honours Computer Science & Physics at the University of Manitoba, with a minor in Math. I graduate in December 2026, which still feels a little strange to write.',
    'Most of my research so far has been about nonlinear dynamics and chaos. I’ve worked on food chains, laser cavities and optical ring resonators. They look like completely different problems, but I keep running into the same two questions. When does a system turn chaotic? And how far ahead can we actually predict it? Answering them takes a lot of computation, so I’ve learned to rewrite the math, move solvers onto GPUs with CUDA and JAX, and train ML models that tell me where to look.',
    'Next up, I’m hoping to find an internship or research role in 2027 before grad school. I’m still figuring out exactly where, but photonics, quantum technology, GPU and AI acceleration, and quantitative research are all on my list.',
  ],
  facts: [
    { label: 'Based in', value: 'Winnipeg, MB' },
    { label: 'Relocating to', value: 'Toronto or Vancouver preferred' },
    { label: 'Degree', value: 'B.Sc. (Hons) Joint CS & Physics, Minor in Math' },
    { label: 'Graduating', value: 'December 2026' },
    { label: 'Works in', value: 'C++, CUDA, Python (JAX), Java' },
  ],
};

export const fit = [
  {
    area: 'Photonics & lasers',
    body: 'Two of my projects ended up being about light: class-B laser rate equations and optical turbulence in ring cavities. I’d love to see how this works in a real lab. So far I have courses in optics, circuits and electronics behind me.',
  },
  {
    area: 'Quantum & physical modeling',
    body: 'I’ve taken quantum mechanics up to QM III, along with mathematical physics, and I’m in statistical mechanics now. I like the idea of pairing that with what I’ve learned about simulating sensitive systems carefully.',
  },
  {
    area: 'GPU & AI acceleration',
    body: 'Honestly, making code fast is one of my favourite parts of research. I’ve ported solvers to C++/CUDA and JAX on HPC clusters, and my CUDA version of one parameter sweep ran about 215× faster than my 12-thread C++ version.',
  },
  {
    area: 'Quantitative research',
    body: 'A lot of what I do (Markov chains, sampling high-dimensional spaces, gradient-boosted models with active learning) shows up in quant work too, and I’m curious about it. I’m taking Advanced Algorithms and Cryptography this term.',
  },
];

export type Stat = { value: string; label: string };
export type Project = {
  id: string;
  title: string;
  role: string;
  org: string;
  dates: string;
  supervisor?: string;
  summary: string;
  bullets: string[];
  stats?: Stat[];
  tags: string[];
  links?: { label: string; href: string }[];
  outputs?: string[];
};

export const research: Project[] = [
  {
    id: 'usra',
    title: 'Mapping regime shifts with ML surrogates',
    role: 'Undergraduate Research Fellow (Faculty of Science USRA)',
    org: 'Department of Mathematics, University of Manitoba',
    dates: 'Summer 2026',
    supervisor: 'Dr. Christopher Heggerud',
    summary:
      'Where does a 9-dimensional ecosystem model switch between chaos, limit cycles and steady states? Simulating every possible setting would take forever, so I tried teaching a model to find the boundaries for me.',
    bullets: [
      'Wrote a GPU solver in JAX and ran it on HPC clusters to integrate trajectories of the 9D system.',
      'Computed full Lyapunov spectra with QR decomposition to tell whether each run was chaotic, periodic or steady.',
      'Used Latin Hypercube Sampling to spread runs across the parameter space and pick out where the regimes change.',
      'Trained an XGBoost surrogate with active learning to find the transitions. It needed orders of magnitude less simulation time than brute force.',
    ],
    tags: ['JAX', 'HPC', 'XGBoost', 'Active learning', 'Latin Hypercube Sampling', 'QR Lyapunov spectra'],
    outputs: [
      'Manuscript in preparation',
      'Funded poster, MMI HQP Summit',
      'Posters at SURE and the Undergraduate Research Showcase',
    ],
  },
  {
    id: 'mxml',
    title: 'Laser dynamics meets population ecology',
    role: 'Undergraduate Researcher (MATH 4920)',
    org: 'Manitoba eXperimental Mathematics Laboratory (MXML), University of Manitoba',
    dates: 'Winter 2026',
    supervisor: 'Dr. Christopher Heggerud',
    summary:
      'What could a laser possibly have in common with a food chain? Quite a lot, it turns out. I showed that the rate equations of a class-B laser are dynamically equivalent to the Hastings–Powell food chain, a three-species model known for transient chaos.',
    bullets: [
      'Integrated both systems with high-order adaptive Runge–Kutta methods in SciPy, since their strange attractors are very sensitive.',
      'Used finite-time Lyapunov exponents to measure how far ahead each system can be predicted, and Markov chains to model how it moves between states.',
      'Made Poincaré maps and estimated fractal dimension with a spatial neighbour search.',
      'Presented the results to faculty in the department.',
    ],
    tags: ['Python', 'SciPy', 'Hastings–Powell', 'Runge–Kutta', 'Markov chains', 'Poincaré maps'],
    links: [{ label: 'Report (PDF)', href: '/docs/Nivash_MATH4920_Report.pdf' }],
  },
  {
    id: 'ikeda',
    title: 'Optical turbulence in nonlinear ring cavities',
    role: 'Independent research project',
    org: 'Department of Physics & Astronomy, University of Manitoba',
    dates: 'Jan – Jun 2026',
    summary:
      'This started as an assignment on the Ikeda map in computational physics (PHYS 4250), and I just didn’t want to stop. It turned into a project on how light in a ring cavity becomes chaotic, and why that happens long before steady-state theory says it should.',
    bullets: [
      'Rewrote the complex-valued map as a 2D real system and ported the solver to C++ and CUDA. The GPU sweeps ran 11.6× (FP64) to 215× (FP32) faster than my 12-thread C++ version.',
      'Derived the Jacobian by hand for the Lyapunov exponents, and used Newton continuation to follow the period-doubling route to chaos. Getting Feigenbaum’s constant back to within 0.1% was a very good day.',
      'Estimated the attractor’s fractal dimension by box counting and checked that it converged as the scaling laws predict.',
      'Wrote 40 tests to check my numbers against exact identities, published values and an OpenMP reference version.',
    ],
    tags: ['C++20', 'CUDA', 'OpenMP', 'Nonlinear optics', 'Newton continuation'],
    links: [
      { label: 'Code: ikeda-cuda', href: 'https://github.com/0xParze/ikeda-cuda' },
      { label: 'Theory Canada slides (PDF)', href: '/docs/Nivash_Theory-Canada-18_Ikeda-slides.pdf' },
    ],
    outputs: ['Contributed talk, Theory Canada 18', 'Poster, CUPC 2026'],
  },
];

export const publication = {
  authors: [{ name: 'Nivash, R.', me: true }, { name: 'Heggerud, C.' }],
  title:
    'Machine Learning Surrogate Modeling for Mapping Transient and Asymptotic Regimes in High-Dimensional Dynamical Systems',
  status: 'Manuscript in preparation · expected submission December 2026',
};

export type Talk = {
  date: string;
  venue: string;
  place: string;
  kind: 'Oral' | 'Poster';
  note?: string;
  title: string;
  coauthor?: boolean;
  // Slides or poster PDFs: put the file in public/docs/ and link it as '/docs/<file>.pdf'
  links?: { label: string; href: string }[];
};

// Newest first.
export const talks: Talk[] = [
  {
    date: 'Oct 22, 2026',
    venue: 'Undergraduate Research Showcase',
    place: 'University of Manitoba',
    kind: 'Poster',
    title: 'Studying Regime Shifts in Nonlinear Ecosystems: Mapping Topological Boundaries in a 9D Hyperspace Explicitly and with Machine Learning',
    coauthor: true,
  },
  {
    date: 'Oct 15–19, 2026',
    venue: 'Canadian Undergraduate Physics Conference (CUPC)',
    place: 'McMaster University, Hamilton',
    kind: 'Poster',
    title: 'Optical Turbulence and Chaos in the Ikeda Map: High-Performance Computational Modeling of Discrete-Time Chaos',
  },
  {
    date: 'Sep 14, 2026',
    venue: 'Math Biology Research Group',
    place: 'University of Manitoba',
    kind: 'Oral',
    title: 'Regime Shifts in Non-Linear Ecosystems: Topological Mapping with Machine Learning',
    coauthor: true,
  },
  {
    date: 'Aug 19, 2026',
    venue: 'SURE Poster Session',
    place: 'University of Manitoba',
    kind: 'Poster',
    title: 'Studying Regime Shifts in Nonlinear Ecosystems: Mapping Topological Boundaries in a 9D Hyperspace Explicitly and with Machine Learning',
    coauthor: true,
  },
  {
    date: 'Aug 14–16, 2026',
    venue: 'Maud Menten Institute HQP Summit',
    place: 'University of Victoria',
    kind: 'Poster',
    note: 'Funded presenter',
    title: 'Studying Regime Shifts in Nonlinear Ecosystems: Mapping Topological Boundaries in a 9D Hyperspace Explicitly and with Machine Learning',
    coauthor: true,
  },
  {
    date: 'Jun 19–20, 2026',
    venue: 'Theory Canada 18',
    place: 'Université de Montréal',
    kind: 'Oral',
    note: 'Contributed talk',
    title: 'High-Performance Computational Modeling of Optical Turbulence and Discrete-Time Chaos in the Ikeda Map',
    links: [{ label: 'Slides (PDF)', href: '/docs/Nivash_Theory-Canada-18_Ikeda-slides.pdf' }],
  },
];

export const skills = [
  { group: 'Languages', items: ['C/C++', 'CUDA', 'Python', 'Java'] },
  {
    group: 'Dynamical systems',
    items: ['Hastings–Powell Food Chain', 'Ikeda Map', 'Class-B laser equations'],
  },
  { group: 'Scientific computing', items: ['JAX', 'NumPy', 'SciPy', 'XGBoost', 'OpenMP'] },
  {
    group: 'HPC',
    items: ['GPU simulation pipelines', 'Parallel numerical solvers', 'Vectorized parameter sweeps', 'Linux clusters'],
  },
  {
    group: 'Numerical methods',
    items: ['Adaptive ODE solvers', 'Lyapunov spectra', 'Poincaré maps', 'Newton continuation', 'Latin Hypercube Sampling'],
  },
  {
    group: 'Scientific ML',
    items: ['Surrogate modeling', 'Gradient boosting', 'Gaussian processes', 'MLPs', 'Active learning'],
  },
  {
    group: 'Physics',
    items: ['Nonlinear optical cavities', 'Laser rate equations', 'Wave & stability dynamics', 'Circuits & electronics'],
  },
  { group: 'Tools', items: ['Linux', 'Git', 'CMake', 'LaTeX'] },
];

export const education = {
  school: 'University of Manitoba',
  place: 'Winnipeg, MB',
  degree: 'B.Sc. (Honours) Joint Computer Science & Physics, Minor in Mathematics',
  dates: 'Expected December 2026',
  honours: ['Dean’s Honour List, Winter 2025 (term GPA 4.00 / 4.50)'],
  coursework: [
    {
      group: 'Physics',
      items: [
        'Optics',
        'Circuit Theory & Electronics',
        'Waves & Modern Physics',
        'Electro- & Magnetostatics',
        'Classical Mechanics',
        'Mathematical Physics I & II',
        'Quantum Mechanics II & III',
        'Medical Physics',
      ],
    },
    {
      group: 'Computing',
      items: ['Computational Physics', 'Data Structures & Algorithms', 'Computer Organization', 'Computer Graphics'],
    },
    {
      group: 'Mathematics',
      items: ['Multivariable Calculus', 'Vector Geometry & Linear Algebra', 'Undergraduate Research in Mathematics'],
    },
  ],
  inProgress: ['Advanced Algorithms', 'Statistical Mechanics', 'Cryptography & Cryptosystems', 'Computer Graphics 2'],
};

export const service = [
  {
    role: 'Founder & Lead Instructor',
    org: 'SpeakUp! Learning',
    dates: 'Jan 2026 – present',
    body: 'I started SpeakUp! to teach conversational English to learners internationally. I run it with a team of instructors and designed the two-week fluency program we teach.',
  },
  {
    role: 'Private STEM Tutor',
    org: 'TutorBright',
    dates: 'Nov 2025 – present',
    body: 'I tutor university math, physics and chemistry one-on-one. I try to focus on why a method works, not just the steps.',
  },
  {
    role: 'Academic Consultant, Mathematics',
    org: 'Independent practice',
    dates: 'Mar – May 2026',
    body: 'Helped students prepare for the University of Waterloo Gauss Mathematics Competition: combinatorics, probability and lots of problem solving.',
  },
  {
    role: 'Ski Patroller (Volunteer)',
    org: 'Canadian Ski Patrol, Red River Zone',
    dates: 'Sep 2025 – Apr 2026',
    body: 'Volunteered on the hill, responding to injuries and emergencies. Certified in Advanced First Aid and CPR (BLS).',
  },
];

export const contact = {
  heading: 'Say hi!',
  body: 'I’m looking for internships and research positions for 2027, and I’m open to full-time roles too. Photonics, quantum technology, GPU and ML systems, or quantitative research would be amazing. I’m in Winnipeg right now and happy to move, with Toronto and Vancouver at the top of my list. If you’re working on something interesting, or just want to chat about chaos, I’d love to hear from you.',
};
