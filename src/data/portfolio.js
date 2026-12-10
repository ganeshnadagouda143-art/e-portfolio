/**
 * Portfolio Content Configuration
 * --------------------------------
 * Edit this file to customize all text, links, skills, education,
 * certifications, projects, and contact details across the site.
 */
export const portfolioData = {
  meta: {
    title: 'Ganesh Nadagouda — Second-Year CSE (AI & ML) Student | Portfolio',
    description:
      'Personal portfolio of Ganesh Nadagouda, a second-year B.Tech Computer Science and Engineering (AI & ML) student at REVA University.',
  },

  brand: {
    initials: 'GN',
    name: 'Ganesh Nadagouda',
  },

  hero: {
    status: 'REVA University • Second Year',
    heading: 'Ganesh Nadagouda',
    role: 'Second-Year CSE (AI & ML) Student',
    intro:
      'Pursuing a B.Tech in Computer Science and Engineering (Artificial Intelligence and Machine Learning) at REVA University.',
    primaryCta: {
      label: 'View Projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Contact Me',
      href: '#contact',
    },
  },

  about: {
    eyebrow: 'About & Skills',
    title: 'Second-Year CSE (AI & ML) Student',
    paragraphs: [
      'I am a second-year engineering student pursuing a B.Tech in Computer Science and Engineering (Artificial Intelligence and Machine Learning) at REVA University.',
      'I enjoy watching technology sessions and playing outdoor games, especially cricket.',
    ],
    skillGroups: [
      {
        category: 'Skills',
        items: ['C', 'Python', 'HTML', 'CSS', 'JavaScript'],
      },
    ],
  },

  projects: {
    eyebrow: 'Projects',
    title: 'Projects',
    subtitle: 'Featured build showcasing AI-guided project discovery.',
    emptyTitle: 'Projects coming soon',
    emptyDescription: 'This section will be updated as projects are added.',
    items: [
      {
        title: 'AI-Powered Project Idea Recommender (IdeaForge AI)',
        description:
          'A 5-step project discovery web application ("IdeaForge AI") that turns a user\'s selected domains, project type, technical profile, resources, and requirements into a tailored project idea and practical build plan.',
        image: './images/ideaforge-home.jpg',
        imageAlt: 'IdeaForge AI landing page showing From idea to first build hero and sample project match card',
        secondaryImage: './images/ideaforge-discovery.jpg',
        secondaryImageAlt: 'IdeaForge AI Step 1 of 5 Project Discovery domain selection interface',
        tags: ['AI', 'Project Discovery', 'Web App'],
        // Add links when hosted/published, e.g.:
        // links: [{ label: 'Live Demo', href: 'https://...', external: true }]
        links: [],
      },
    ],
  },

  education: {
    eyebrow: 'Education',
    title: 'Education',
    subtitle: 'Academic background and current studies.',
    items: [
      {
        period: 'Currently pursuing',
        role: 'B.Tech in Computer Science and Engineering (AI & ML)',
        organization: 'REVA University',
      },
      {
        period: '96.15%',
        role: 'PUC',
        organization: 'Best PU College, Talikote',
      },
    ],
  },

  certifications: {
    eyebrow: 'Certifications',
    title: 'Certifications',
    subtitle: 'Verified learning and foundational coursework.',
    items: [
      {
        title: 'IBM Certificate: Python for Data Science',
      },
      {
        title: 'AI',
      },
      {
        title: 'Generative AI',
      },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Get in Touch',
    description:
      'Connect with me via email, phone, LinkedIn, or GitHub.',
    email: 'ganeshnadgouda143@gmail.com',
    phone: '8073464816',
    socials: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/ganesh-nadagouda-183245448/',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/ganeshnadagouda143-art',
      },
    ],
  },

  footer: {
    copyrightName: 'Ganesh Nadagouda',
  },
};
