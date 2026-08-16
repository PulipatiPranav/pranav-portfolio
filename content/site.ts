export const site = {
  name: 'Pranav Pulipati',
  location: 'Hyderabad, India',
  email: 'pranavpulipatix@gmail.com',
  github: 'https://github.com/PulipatiPranav',
  linkedin: 'https://linkedin.com/in/pranavpulipati',
  resume: '/Pranav_Pulipati_resume.pdf',
  description:
    'Computer science undergraduate in Hyderabad. Reinforcement-learning environments, adaptive learning software, and the infrastructure underneath both.',
};

export type ArchiveEntry = {
  name: string;
  year: string;
  blurb: string;
  detail?: string;
  tags: string[];
  role?: string;
  links: { label: string; href: string }[];
  weight: 'major' | 'minor';
  image?: { src: string; alt: string; caption: string; width: number; height: number };
  evidence?: {
    src: string;
    alt: string;
    title: string;
    caption: string;
    width: number;
    height: number;
  }[];
};

export const archive: ArchiveEntry[] = [
  {
    name: 'Circular Paper Economy',
    year: '2026',
    blurb:
      'A newspaper recycling platform that runs the whole loop: subscription, scheduled pickup, digital weighing, cashback, handoff to a recycling partner, then sustainability reporting.',
    detail:
      'The largest thing I have built alone, and the one that taught me the most about operations. An API, an admin console and a Flutter app in one monorepo, deployed with Kustomize manifests, a BullMQ worker as the sole cron scheduler, resource limits and health probes. CI builds immutable images, ships to staging automatically, then holds at a manual gate before production, with database migrations as a separate gated step. Secrets never touch the repository. The README documents what is not ready to deploy alongside what is, and says plainly that the wallet is not a licensed financial instrument.',
    tags: ['TypeScript', 'Kubernetes', 'BullMQ', 'Prisma', 'OpenTelemetry', 'Flutter'],
    role: 'Solo',
    links: [{ label: 'Repository', href: 'https://github.com/PulipatiPranav/waste-management' }],
    weight: 'major',
  },
  {
    name: 'Orbital Guardian',
    year: '2026',
    blurb:
      'Collision risk for objects in low Earth orbit. It pulls live orbital elements from Celestrak, propagates them with SGP4, scans for close approaches, and recommends an avoidance burn.',
    detail:
      'Ranked 8th of 380 teams at the Thrust Tech Expo 2026 at IIT Hyderabad. The maneuver recommender is deterministic vector math rather than a model: it takes the threat direction and the satellite\'s velocity, computes a burn perpendicular to both, and scales the delta-v by how close the threat is. Close approaches are classified against named thresholds, critical under 10 km and warning under 50 km. Trajectories render in 3D in the browser.',
    tags: ['Python', 'FastAPI', 'SGP4', 'NumPy', 'Three.js', 'React'],
    role: 'With Shashaank Jain',
    links: [
      { label: 'Live site', href: 'https://orbital-guardian-2-0-1.onrender.com/' },
      { label: 'Repository', href: 'https://github.com/PulipatiPranav/Guardians-Of-The-Galaxy' },
    ],
    weight: 'major',
    image: {
      src: '/assets/orbital/live-landing.webp',
      alt: 'The Orbital Guardian interface: a 3D rendering of Earth on the left showing debris trajectories, with panels on the right for satellite search, a collision risk monitor and a maneuver advisor.',
      caption:
        'The deployed application. The header calls it physics-driven, which is accurate: there is no ML anywhere in the backend, and the maneuver advisor is vector math over SGP4 state vectors.',
      width: 1800,
      height: 1126,
    },
    evidence: [
      {
        src: '/assets/evidence/iith-expo-team.jpg',
        alt: 'Four people standing behind a table at an expo booth with an "Endurance" sign, a laptop showing the Orbital Guardian interface.',
        title: 'The booth',
        caption: 'Team Endurance at the expo, with Orbital Guardian running on the laptop.',
        width: 992,
        height: 776,
      },
      {
        src: '/assets/evidence/iith-expo-ranking.jpg',
        alt: 'A judging sheet listing teams by final score, with Endurance appearing eighth at a final score of 57.',
        title: 'Eighth of 380',
        caption: 'The judging sheet. Endurance sits eighth by final score.',
        width: 828,
        height: 642,
      },
    ],
  },
  {
    name: 'Patent reference search',
    year: '2024',
    blurb:
      'A TF-IDF and cosine-similarity search tool for finding prior art, built during my internship at Eiger Tech and handed to the QC team.',
    detail:
      'Not a complicated piece of software. It was the first thing I built that someone else\'s working day depended on, which changed how I thought about shipping. The team reported it cut their per-search time meaningfully, though those are their numbers rather than mine.',
    tags: ['Python', 'scikit-learn', 'Streamlit'],
    role: 'Internship',
    links: [{ label: 'Repository', href: 'https://github.com/PulipatiPranav/tf-idf' }],
    weight: 'minor',
  },
  {
    name: 'NoiseAI',
    year: '2025',
    blurb:
      'Zone-level urban noise forecasting for Indian cities, with a choice between an ARIMA and a random forest model, plus audio classification from the phone\'s microphone.',
    tags: ['Python', 'Flask', 'React Native', 'ARIMA', 'scikit-learn', 'librosa'],
    role: 'Team project',
    links: [{ label: 'Repository', href: 'https://github.com/PulipatiPranav/NoiseAI' }],
    weight: 'minor',
  },
  {
    name: 'Data structures and algorithms',
    year: 'Ongoing',
    blurb: 'Worked problems, kept in the open. Java and C++.',
    tags: ['Java', 'C++'],
    role: 'Solo',
    links: [{ label: 'Repository', href: 'https://github.com/PulipatiPranav/DSA-Leetcode' }],
    weight: 'minor',
  },
  {
    name: 'CounselAI',
    year: '2025',
    blurb:
      'A voice assistant for mental health support built on the Voila voice-language model. A team project where I contributed a small part of the build.',
    tags: ['Next.js', 'Voila'],
    role: 'Team project',
    links: [{ label: 'Repository', href: 'https://github.com/PulipatiPranav/CounselAI' }],
    weight: 'minor',
  },
];

export type Award = {
  title: string;
  detail: string;
  body: string;
  year: string;
  project?: string;
  projectHref?: string;
};

export const awards: Award[] = [
  {
    title: 'Meta PyTorch OpenEnv Hackathon',
    detail: 'Grand Finalist',
    body: 'Team Endurance, in the top 800 finalists of more than 31,000 registered teams. Judged by Meta, PyTorch and Hugging Face.',
    year: '2026',
    project: 'AgentDebuggerEnv',
    projectHref: '/work/agentdebuggerenv/',
  },
  {
    title: 'Thrust Tech Expo, IIT Hyderabad',
    detail: 'Ranked 8th of 380 teams',
    body: 'For Orbital Guardian, a collision-risk system for objects in low Earth orbit.',
    year: '2026',
    project: 'Orbital Guardian',
    projectHref: '/archive/',
  },
  {
    title: 'INSPIRE Award',
    detail: 'Dept. of Science & Technology, Govt. of India',
    body: 'A national grant for a crash-detection device built on Arduino with GSM and GPS, which alerts emergency contacts automatically on impact.',
    year: 'Earlier',
  },
];

export const about = {
  paragraphs: [
    'I am a computer science undergraduate at Keshav Memorial Institute of Technology in Hyderabad, finishing in 2027.',
    'Most of what I build starts as a question I cannot put down. AgentDebuggerEnv began with wanting to know whether you could pay a model to reason instead of guess, and whether that would show up in a number. JoyVerse started as a games project and turned into a lesson about privacy architecture, because the moment you point a camera at a child the easy design stops being acceptable.',
    'The thread running through all of it is that I like systems that can be checked. A sandbox that grades what the code actually did. A validator that confirms all 90 bugs are genuinely broken and genuinely fixable before anyone reports a number from them. A test suite organised around the claims a reader could challenge rather than around the files. It is more satisfying to me than any individual feature.',
    'That also means being straight about what has not been proven. The results in AgentDebuggerEnv sit next to a note saying they have no held-out split and therefore demonstrate fit rather than generalisation. I would rather write that down than have someone else find it.',
    'I am less interested in collecting technologies than in understanding something well enough to build with it. Currently that is reinforcement learning, on-device inference and the infrastructure underneath both.',
  ],
  education: {
    school: 'Keshav Memorial Institute of Technology',
    degree: 'B.Tech, Computer Science',
    when: 'Expected 2027',
    place: 'Hyderabad',
  },
  experience: {
    role: 'Software Development Intern',
    org: 'Eiger Tech Knowledge Services',
    when: 'Oct to Dec 2024',
    body: 'Built an NLP patent reference search tool with TF-IDF and cosine similarity, and owned it from preprocessing through to REST integration and handoff to the QC team.',
  },
};
