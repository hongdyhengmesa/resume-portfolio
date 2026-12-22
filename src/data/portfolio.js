// Central place to customize your portfolio content.
// Resume source: src/assets/images/Hong_Dyhengmesa_CV copy.pdf

import resumeUrl from '../assets/images/Hong_Dyhengmesa_CV copy.pdf?url'
import nearMeImage from '../assets/images/near_me.png'
import ccnImage from '../assets/images/ccn.png'
import eStoreImage from '../assets/images/e-store.png'
import itcLogo from '../assets/images/itc.png'
import gicLogo from '../assets/images/gic.jpeg'

export const personal = {
  name: 'Hong Dyhengmesa',
  firstName: 'Hong',
  role: 'Full-Stack Web Developer',
  shortRole: 'Full-Stack Developer',
  tagline:
    'I build reliable web applications with clean APIs, thoughtful interfaces, and practical architecture.',
  greeting: "Hello, I'm",
  availability: 'Open to new opportunities',
  about: [
    "I'm a fifth-year Information and Communication Engineering student at the Institute of Technology of Cambodia, with practical experience in backend development and academic software projects.",
    'I work across the stack with NestJS, Vue.js, Spring Boot, PostgreSQL, and REST APIs. I enjoy solving real problems, improving my craft, and building software that is dependable in use and maintainable over time.',
  ],
  email: 'mesahongdyheng@gmail.com',
  phone: '+855 81 5584 09',
  location: 'Phnom Penh, Cambodia',
  resume: resumeUrl,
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

export const skillGroups = [
  {
    title: 'Languages',
    items: ['Java', 'JavaScript', 'C/C++', 'Dart', 'SQL'],
  },
  {
    title: 'Frameworks',
    items: ['Vue.js', 'Node.js', 'Express.js', 'NestJS', 'Spring Boot', 'Flutter'],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'MySQL'],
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


export const projects = [
  {
    title: 'NeaMeSocial',
    description:
      'A location-based social platform with authentication, posts, comments, and social interactions, backed by REST APIs and PostgreSQL.',
    stack: ['Vue.js', 'NestJS', 'Pinia', 'PostgreSQL', 'Tailwind CSS'],
    initials: 'NS',
    accent: 'violet',
    featured: true,
    image: nearMeImage,
    source: 'https://nmsfrontend.vercel.app/login?redirect=/',
    live: '',
  },
  {
    title: 'Cambodian Nurse License System',
    description:
      'Backend development for a nurse licensing system, including REST APIs that support core licensing workflows.',
    stack: ['NestJS', 'REST APIs', 'Backend'],
    initials: 'CN',
    accent: 'blue',
    featured: true,
    image: ccnImage,
    source: 'https://ccn.dev.camcyber.com/#/auth',
    live: '',
  },
  {
    title: 'E-Shop',
    description:
      'An e-commerce web application with product browsing, authentication, a shopping cart, and database-backed APIs.',
    stack: ['Vue.js', 'Express.js', 'Pinia', 'Sequelize', 'Tailwind CSS'],
    initials: 'ES',
    accent: 'emerald',
    featured: true,
    image: eStoreImage,
    source: 'https://github.com/hongdyhengmesa',
    live: '',
  },
  {
    title: 'Conference Management System',
    description:
      'A Spring Boot system for event scheduling, participant registration, session management, and CRUD operations.',
    stack: ['Spring Boot', 'Java', 'Apache Tomcat', 'MySQL'],
    initials: 'CM',
    accent: 'amber',
    featured: false,
    source: 'https://github.com/hongdyhengmesa',
    live: '',
  },
  {
    title: 'ClassroomCast',
    description:
      'A classroom broadcasting platform for screen sharing and network access control over a local network, delivered in an Agile team.',
    stack: ['Scrum', 'Networking', 'Team Project'],
    initials: 'CC',
    accent: 'rose',
    featured: false,
    source: 'https://github.com/hongdyhengmesa',
    live: '',
  },
];

export const experiences = [
  {
    role: 'Backend Developer Intern',
    company: 'Cambodian Nurse License System (CNLS)',
    period: '3 months',
    description:
      'Developed the backend using NestJS and built REST APIs to support the licensing system.',
    tags: ['NestJS', 'REST APIs', 'Backend'],
  },
  {
    role: 'Scrum Master & Developer',
    company: 'ClassroomCast · Academic Project',
    period: 'University',
    description:
      'Coordinated Scrum activities and implemented platform features for a local-network classroom broadcasting system.',
    tags: ['Scrum', 'Development', 'Agile'],
  },
];

export const education = [
  {
    school: 'Institute of Technology of Cambodia',
    degree: 'Information and Communication Engineering',
    detail: 'Year 5',
    logos: [itcLogo, gicLogo],
    description:
      'Engineering studies focused on information and communication systems, with hands-on academic software projects.',
  },
  {
    school: 'Australian Centre for Education',
    degree: 'ACE General English Program',
    detail: 'Level 7B',
    description: 'English language training completed at level 7B.',
  },
];

export const languages = [
  { name: 'Khmer', level: 'Native' },
  { name: 'English', level: 'Good' },
];

export const stats = [
  { label: 'Current focus', value: 'Year 5' },
  { label: 'Projects built', value: '5+' },
  { label: 'Main stack', value: 'Full-Stack' },
];
