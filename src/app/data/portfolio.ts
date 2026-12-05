export interface ContactLink {
  readonly label: string;
  readonly href: string;
}

export interface Role {
  readonly position: string;
  readonly company: string;
  readonly location: string;
  readonly period: string;
  readonly current?: boolean;
  /** Path to the company logo under /public, shown beside the company name. */
  readonly logo?: string;
  readonly achievements: readonly string[];
}

export interface SkillGroup {
  readonly label: string;
  readonly items: readonly string[];
}

export interface Project {
  readonly name: string;
  readonly summary: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly github: string;
}

export interface Degree {
  readonly degree: string;
  readonly institution: string;
  readonly location: string;
  readonly period: string;
}

export const profile = {
  name: 'Jonathan Lee',
  headline: 'Senior Software Engineer · Fidelity Investments',
  location: 'Galway, Ireland',
  bio: 'Passionate software engineer with a versatile skill set spanning multiple domains. Self-motivated, always seeking opportunities to grow and learn.',
  currently:
    'Currently studying System Design and re-implementing technologies from scratch — including Apache Kafka, HTTP servers, and more.',
  copyrightYear: 2026,
} as const;

export const contactLinks: readonly ContactLink[] = [
  { label: 'Email', href: 'mailto:jonathan.lee.devel@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/jonathan-lee-devel' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jonathan-lee-devel/' },
];

export const roles: readonly Role[] = [
  {
    position: 'Senior Software Engineer',
    company: 'Fidelity Investments',
    logo: '/logos/fidelity.png',
    location: 'Galway, Ireland',
    period: 'Jan 2026 — Present',
    current: true,
    achievements: [
      'Created a shared Maven/Java library to reduce code duplication across microservices.',
      'Introduced secure "view as user" functionality, letting developers debug issues from a specific person\'s perspective.',
      'Enhanced the release strategy with audiences — evaluating user attributes to gate access to features.',
    ],
  },
  {
    position: 'Software Engineer',
    company: 'Fidelity Investments',
    logo: '/logos/fidelity.png',
    location: 'Galway, Ireland',
    period: 'Nov 2023 — Dec 2025',
    achievements: [
      'Developed and maintained the internal company intranet and website hub.',
      'Shipped features and fixes spanning 20+ microservices and Angular front-ends.',
      'Implemented a rehydration orchestration pipeline using Jenkins, Maven, Docker, and Kubernetes.',
    ],
  },
  {
    position: 'Software Engineer',
    company: 'Mastercard',
    logo: '/logos/mastercard.png',
    location: 'Dublin, Ireland',
    period: 'Jan 2023 — Nov 2023',
    achievements: [
      'Developed and maintained a very large Spring Boot application with a focus on scalability and performance.',
      'Updated mutual TLS server-to-server communication code.',
      'Released features and fixes to a customer base of 1 million monthly active users.',
    ],
  },
  {
    position: 'Software Engineer',
    company: 'Ericsson',
    logo: '/logos/ericsson.png',
    location: 'Westmeath, Ireland',
    period: 'Nov 2021 — Jan 2023',
    achievements: [
      'Promoted from Graduate Software Engineer to Software Engineer within the first year.',
      'Built a Node.js Express app for an internal Kubernetes-based pipeline resource-pooling system, wired to the UI via Socket.io and REST.',
      'Wrote companion tooling, including a Python 3 CLI REST client.',
    ],
  },
  {
    position: 'Undergraduate Software Developer',
    company: 'Jaguar Land Rover',
    logo: '/logos/jaguar-land-rover.png',
    location: 'Clare, Ireland',
    period: 'Jan 2020 — Sep 2020',
    achievements: [
      'Brought an MVP to a beta audience with Spring Boot REST APIs for a next-gen vehicle cloud platform.',
      'Built a Python 3 OpenAPI generator that documented 200+ endpoints, one per vehicle signal.',
    ],
  },
];

export const skillGroups: readonly SkillGroup[] = [
  { label: 'Languages', items: ['Java', 'TypeScript', 'JavaScript', 'Python'] },
  { label: 'Frontend', items: ['Angular', 'NgRx', 'TailwindCSS'] },
  { label: 'Backend', items: ['Spring Boot', 'Node.js', 'NestJS'] },
  { label: 'Data & Storage', items: ['PostgreSQL', 'OracleSQL', 'MongoDB', 'Redis'] },
  { label: 'Cloud & DevOps', items: ['AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes'] },
  { label: 'Tools & Services', items: ['Spinnaker', 'Jenkins', 'Maven'] },
];

export const projects: readonly Project[] = [
  {
    name: 'Zenigo',
    summary: 'All-in-one software release management platform.',
    description:
      'Manage and track releases through feature flags. Absorbed and adapted the entire EchoNexus feedback platform into the Zenigo monorepo.',
    tags: ['NestJS · Angular', 'Monorepo · Microservices'],
    github: 'https://github.com/jonathanlee-io/zenigo',
  },
  {
    name: 'EchoNexus',
    summary: 'Web application feedback platform.',
    description:
      'Collect and analyse user feedback with an embeddable JavaScript widget that integrates into any website in seconds.',
    tags: ['NestJS · Angular', 'Embeddable Widget'],
    github: 'https://github.com/jonathanlee-io/echonexus',
  },
  {
    name: 'RoomyLedger',
    summary: 'Online shared ledger for roommates.',
    description: 'Manage and track shared ledger transactions between roommates.',
    tags: ['NestJS · Angular', 'Web App'],
    github: 'https://github.com/jonathan-lee-devel/roomyledger',
  },
];

export const education: readonly Degree[] = [
  {
    degree: 'B.Sc. (Honours) in Computer Science',
    institution: 'University of Galway',
    location: 'Galway, Ireland',
    period: '2017 — 2021',
  },
];
