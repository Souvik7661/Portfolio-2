export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  github?: string;
  live?: string;
  upcoming?: boolean;
}

export const projectsData: Project[] = [
  {
    id: 1,
    title: 'CARX',
    category: 'AI Vehicle Intelligence',
    description: 'AI-powered vehicle intelligence platform that analyzes vehicle history, service records, damage risks, and fair market value with explainable BUY, NEGOTIATE, or AVOID recommendations.',
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'AI Diagnostics', 'Lenis'],
    image: '/images/carx.jpg',
    github: 'https://github.com/Souvik7661/CARX',
    live: 'https://drive-sense-nine.vercel.app',
  },
  {
    id: 2,
    title: 'CareFlow',
    category: 'AI Healthcare Platform',
    description: 'Intelligent hospital management platform streamlining patient registration, symptom-driven doctor triage, appointment scheduling, and real-time queue flow telemetry.',
    technologies: ['React 19', 'TypeScript', 'Node.js', 'Express', 'Vite', 'Framer Motion'],
    image: '/images/careflow.jpg',
    github: 'https://github.com/Souvik7661/CareFlow',
    live: 'https://care-flow-iota.vercel.app/',
  },
  {
    id: 3,
    title: 'XLM Arena',
    category: 'Web3 Esports Prediction',
    description: 'Decentralized esports prediction market built on the Stellar network using Soroban smart contracts, Freighter wallet integration, and automated on-chain payouts in XLM.',
    technologies: ['Stellar SDK', 'Freighter API', 'Soroban', 'React', 'Vite', 'Web3'],
    image: '/images/xlm-arena.jpg',
    github: 'https://github.com/Souvik7661/XLM-Arena',
    live: 'https://play-chain-plum.vercel.app',
  },
];

// Alias export for components expecting `projects`
export const projects = projectsData;
