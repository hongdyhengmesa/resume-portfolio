// Single source of truth for the portfolio website AND the generated CV.
// Edit this file, bump resumeMeta.version/updated, then run:
//   npm run cv:build   (regenerates public/cv.html + public/Hong_Dyhengmesa_CV.pdf)
//   npm run cv:check   (verifies the CV matches this file)
// See RESUME_CHANGELOG.md for the history of changes.

export const resumeMeta = {
  version: '1.2.2',
  updated: '2026-12-24',
  filename: 'Hong_Dyhengmesa_CV.pdf',
  // Hand-made CV PDF to serve at /Hong_Dyhengmesa_CV.pdf (copied by npm run cv:build).
  source: 'src/assets/images/Hong_Dyhengmesa_resume.pdf',
};

const summary =
  'Fifth-year Information and Communication Engineering student at ITC with practical experience in backend development and academic software projects. Passionate about full-stack development, with hands-on experience in NestJS, Vue.js, PostgreSQL and REST APIs. Eager to apply technical skills, solve real-world problems and build reliable software.';

export const personal = {
  name: 'Hong Dyhengmesa',
  firstName: 'Hong',
  role: 'Web Developer',
  shortRole: 'Web Developer',
  tagline:
    'I build reliable web applications with clean APIs, thoughtful interfaces, and practical architecture.',
  greeting: "Hello, I'm",
  availability: 'Open to new opportunities',
  summary,
  about: [
    summary,
    'I work across the stack with Vue.js, NestJS, Express.js, PostgreSQL, and REST APIs. I enjoy solving real problems, improving my craft, and building software that is dependable in use and maintainable over time.',
  ],
  email: 'mesahongdyheng@gmail.com',
  phone: '+855 81 5584 09',
  location: 'Phnom Penh, Cambodia',
  resume: `/${resumeMeta.filename}`,
  socials: {
    github: 'https://github.com/hongdyhengmesa',
    linkedin: 'https://www.linkedin.com/in/hong-dyhengmesa',
    twitter: '',
  },
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

// Every item here is printed on the CV under "Technical Skills".
export const skillGroups = [
  {
    title: 'Frontend',
    items: ['Vue.js', 'Tailwind CSS', 'Pinia'],
  },
  {
    title: 'Backend',
    items: ['NestJS', 'Node.js', 'Express.js'],
  },
  {
    title: 'Database',
    items: ['PostgreSQL', 'MySQL', 'Sequelize ORM'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'Docker', 'Postman'],
  },
];

// Kept for any component that expects a flat skill list.
export const skills = skillGroups.flatMap((group) =>
  group.items.map((name) => ({ name, category: group.title })),
);

// `includeInCV` controls whether a project is printed on the CV.
// `cvTitle` overrides the heading on the CV only.
export const projects = [
  {
    title: 'NeaMeSocial',
    description:
      'A location-based social platform with authentication, posts, comments, and social interactions, backed by REST APIs and PostgreSQL.',
    stack: ['Vue.js', 'NestJS', 'Pinia', 'PostgreSQL', 'Tailwind CSS'],
    highlights: [
      'Built a location-based social networking platform.',
      'Developed REST APIs with NestJS and PostgreSQL.',
      'Implemented authentication, posts, comments and social interactions.',
      'Worked in an Agile team using Git and GitHub.',
    ],
    initials: 'NS',
    accent: 'violet',
    featured: true,
    image: new URL('../assets/images/near_me.png', import.meta.url).href,
    source: 'https://github.com/hongdyhengmesa',
    live: 'https://nmsfrontend.vercel.app/login?redirect=/',
    includeInCV: true,
  },
  {
    title: 'E-Shop',
    cvTitle: 'E-Shop: E-commerce Web Application',
    description:
      'An e-commerce web application with product browsing, authentication, a shopping cart, and database-backed APIs.',
    stack: ['Vue.js', 'Express.js', 'Pinia', 'Tailwind CSS', 'Sequelize ORM'],
    highlights: [
      'Built product browsing, authentication and a shopping cart.',
      'Developed REST APIs and managed the database with Express.js and Sequelize ORM.',
    ],
    initials: 'ES',
    accent: 'emerald',
    featured: true,
    image: new URL('../assets/images/e-store.png', import.meta.url).href,
    source: 'https://github.com/hongdyhengmesa',
    live: 'https://ecommerce-e-stores.netlify.app/',
    includeInCV: true,
  },
  {
    title: 'ClassroomCast',
    description:
      'A classroom broadcasting platform for screen sharing and network access control over a local network, delivered in an Agile team.',
    stack: ['Scrum', 'Team Project'],
    highlights: [
      'A classroom broadcasting platform for screen sharing and network access control over a local network.',
      'Coordinated Scrum activities as Scrum Master in a team project.',
      'Implemented features in the codebase as a developer.',
    ],
    initials: 'CC',
    accent: 'rose',
    featured: false,
    source: 'https://github.com/hongdyhengmesa',
    live: '',
    includeInCV: true,
  },
  {
    title: 'Cambodian Nurse License System',
    description:
      'Backend development for a nurse licensing system, including REST APIs that support core licensing workflows.',
    stack: ['NestJS', 'REST APIs', 'Backend'],
    initials: 'CN',
    accent: 'blue',
    featured: true,
    image: new URL('../assets/images/ccn.png', import.meta.url).href,
    source: 'https://github.com/hongdyhengmesa',
    live: 'https://ccn.dev.camcyber.com/#/auth',
    includeInCV: false,
  },
];

// `includeInCV` items are printed under "Work Experiences" on the CV.
export const experiences = [
  {
    role: 'Backend Developer Intern',
    company: 'CNLS',
    period: 'July 2026 – October 2026',
    description:
      'Developed the backend of the Cambodian Nurse License System (CNLS) using NestJS. Built REST APIs to support the licensing system.',
    highlights: [
      'Developed the backend of the Cambodian Nurse License System (CNLS) using NestJS.',
      'Built REST APIs to support the licensing system.',
    ],
    tags: ['NestJS', 'REST APIs', 'Backend'],
    includeInCV: true,
  },
  {
    role: 'Scrum Master & Developer',
    company: 'ClassroomCast · Academic Project',
    period: 'University',
    description:
      'Coordinated Scrum activities and implemented platform features for a local-network classroom broadcasting system.',
    tags: ['Scrum', 'Development', 'Agile'],
    includeInCV: false,
  },
];

export const education = [
  {
    school: 'Institute of Technology of Cambodia',
    shortName: 'ITC',
    degree: 'Information and Communication Engineering',
    detail: 'Year 5',
    logos: [
      new URL('../assets/images/itc.png', import.meta.url).href,
      new URL('../assets/images/gic.jpeg', import.meta.url).href,
    ],
    description:
      'Engineering studies focused on information and communication systems, with hands-on academic software projects.',
    includeInCV: true,
  },
  {
    school: 'Australian Centre for Education',
    degree: 'ACE General English Program',
    detail: 'Level 7B',
    description: 'English language training completed at level 7B.',
    includeInCV: true,
  },
];

export const languages = [
  { name: 'Khmer', level: 'Native' },
  { name: 'English', level: 'Good' },
];

export const stats = [
  { label: 'Current focus', value: 'Year 5' },
  { label: 'Projects built', value: '5+' },
  { label: 'Role', value: 'Web Developer' },
];
