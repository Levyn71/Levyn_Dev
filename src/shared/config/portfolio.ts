/**
 * @module portfolio.config
 * @description Portfolio data configuration with Zod validation
 * @performance Static data, tree-shakeable exports
 */

import { PortfolioSchema, type PortfolioData } from '@/types';

export const portfolioData: PortfolioData = PortfolioSchema.parse({
  name: 'Levyn Benjamin',
  role: 'Software Developer & Full-Stack Engineer',
  roles: ['Software Developer', 'Product Designer', '& Tech Entrepreneur'],
  tagline: 'Crafting immersive digital experiences at the intersection of code and design',
  bio: [
    "I'm a software developer who builds web applications end to end — from data models and APIs through to the interfaces people actually use. My core stack is React, TypeScript, and Next.js on the front end, with Node.js, Express, and relational databases such as PostgreSQL and MySQL behind it.",
    "I work across the full development lifecycle: clarifying requirements, designing the architecture and schema, implementing features, reviewing and debugging, then shipping through structured Git workflows. I optimize for performance, accessible interfaces, and modular code that stays maintainable long after launch.",
    "Alongside product work, I specialize in interactive 3D and WebGL — Three.js, React Three Fiber, and custom shaders — which I've applied to architectural visualization, real-time data experiences, and e-commerce configurators. I'm currently freelancing remotely and open to full-stack engineering roles and product collaborations.",
  ],
  focusAreas: [
    {
      title: 'Full-Stack Development',
      description:
        'Production web applications built with React, TypeScript, and Next.js, backed by Node.js, Express, and relational databases.',
    },
    {
      title: 'AI Automations & Workflows',
      description:
        'Practical AI integrations — LLM assistants, RAG-backed knowledge tools, and automated workflows that remove manual steps from day-to-day operations.',
    },
    {
      title: 'API & Data Architecture',
      description:
        'REST services, Prisma schemas, and normalized data models designed around clear contracts, data integrity, and predictable queries.',
    },
    {
      title: 'Product & Delivery',
      description:
        'Requirements to release — interfaces designed in Figma, built with Tailwind CSS, verified in the browser, and versioned with Git.',
    },
  ],
  skills: [
    // Frontend
    { name: 'React', level: 92, category: 'frontend', color: '#61DAFB' },
    { name: 'TypeScript', level: 90, category: 'frontend', color: '#3178C6' },
    { name: 'Next.js', level: 84, category: 'frontend', color: '#fff' },
    { name: 'Tailwind CSS', level: 90, category: 'frontend', color: '#38BDF8' },
    // Backend
    { name: 'Node.js', level: 88, category: 'backend', color: '#339933' },
    { name: 'Laravel', level: 82, category: 'backend', color: '#FF2D20' },
    { name: 'MySQL', level: 85, category: 'backend', color: '#4479A1' },
    { name: 'PostgreSQL', level: 82, category: 'backend', color: '#4169E1' },
    { name: 'Prisma', level: 88, category: 'backend', color: '#fff' },
    // AI & Emerging Workflow
    { name: 'AI Automation', level: 85, category: 'ai', color: '#6366F1' },
    { name: 'Generative AI Workflows', level: 84, category: 'ai', color: '#A855F7' },
    { name: 'Agentic Coding', level: 82, category: 'ai', color: '#06B6D4' },
    { name: 'LLMs', level: 85, category: 'ai', color: '#F472B6' },
    { name: 'Prompt Engineering', level: 87, category: 'ai', color: '#FB923C' },
    { name: 'RAG', level: 78, category: 'ai', color: '#38BDF8' },
    { name: 'Knowledge Base', level: 80, category: 'ai', color: '#22D3EE' },
    // Design
    { name: 'Figma', level: 88, category: 'design', color: '#F24E1E' },
    { name: 'Adobe Creative Suite', level: 78, category: 'design', color: '#FF0000' },
    // Deployment & Tools
    { name: 'Git', level: 90, category: 'tools', color: '#F05032' },
    { name: 'GitHub', level: 90, category: 'tools', color: '#fff' },
    { name: 'Docker', level: 80, category: 'tools', color: '#2496ED' },
    { name: 'Vite', level: 88, category: 'tools', color: '#646CFF' },
    { name: 'Vercel', level: 88, category: 'tools', color: '#fff' },
    { name: 'Railway', level: 82, category: 'tools', color: '#A855F7' },
    { name: 'Render', level: 85, category: 'tools', color: '#46E3B7' },
    { name: 'Cloudflare', level: 85, category: 'tools', color: '#F38020' },
    { name: 'Clerk', level: 81, category: 'tools', color: '#6C47FF' },
    { name: 'Better Auth', level: 81, category: 'tools', color: '#fff' },
  ],
  projects: [
    {
      id: 'agrigrid',
      title: 'AgriGrid',
      description: 'AgriGrid is a cross-border agricultural intelligence & trade infrastructure platform connecting farmers, buyers, and transporters across the continent.',
      thumbnail: '/projects/AgriGrid.png',
      tags: ['React', 'Node.js', 'PostgreSQL', 'Python', 'Tailwind', 'Data Analytics', 'AI & ML'],
      links: {
        demo: 'https://agrigrid.vercel.app/',
        github: 'https://github.com/levyn/agrigrid',
      },
      featured: true,
      year: 2025,
    },
    {
      id: 'primestone',
      title: 'Primestone Real Estate',
      description: 'A modern real estate listing platform with advanced search filters, virtual property tours, and lead management system. Connects buyers, sellers, and agents in a seamless marketplace experience.',
      thumbnail: '/projects/Primestonerealestate.png',
      tags: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'Mapbox', 'PHP'],
      links: {
        demo: 'https://primestonerealestate.netlify.app/',
        github: 'https://github.com/levyn/primestone',
      },
      featured: true,
      year: 2025,
    },
    {
      id: 'mwangaza-crm',
      title: 'Mwangaza CRM',
      description:
        'A CRM for growing businesses that brings contacts, sales pipelines, and follow-ups into one workspace, with AI summaries and suggested next actions.',
      thumbnail: '/projects/Mwangaza%20CRM.png',
      tags: ['React', 'TypeScript', 'Next.js', 'PostgreSQL', 'TailwindCSS', 'AI Automation'],
      links: {
        demo: 'https://mwangaza-crm.vercel.app/',
        github: 'https://github.com/Levyn71/mwangaza-crm',
      },
      featured: true,
      year: 2026,
    },
    {
      id: 'ecoprint-operation-hub',
      title: 'Ecoprint Operation Hub - ERP',
      description:
        'An ERP for a printing business that centralises job intake, production tracking, quoting, and delivery status in one real-time dashboard.',
      thumbnail: '/projects/Ecoprint%20Operations%20Hub%20-%20ERP.png',
      tags: ['React', 'TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'TailwindCSS', 'Clerk Auth'],
      links: {
        demo: 'https://ecoprint-operations-hub.vercel.app/',
        github: 'https://github.com/Levyn71/ecoprint-erp',
      },
      featured: true,
      year: 2026,
    },
    {
      id: 'instant-quote',
      title: 'Instant Quote',
      description:
        'A quoting tool that turns project details into a priced, shareable quotation in seconds, with reusable templates, line-item costing, and PDF export.',
      thumbnail: '/projects/InstantQoute.png',
      tags: ['React', 'TypeScript', 'Next.js', 'TailwindCSS', 'MySQL', 'PDF'],
      links: {
        demo: 'https://instant-quote-beta.vercel.app/',
        github: 'https://github.com/Levyn71/instant-quote',
      },
      featured: true,
      year: 2026,
    },
    {
      id: 'boutique-ai',
      title: 'Boutique AI',
      description:
        'An AI-powered platform for boutique retailers that brings product discovery, customer conversations, and day-to-day store operations into a single dashboard.',
      thumbnail: '/projects/Boutique%20AI.png',
      tags: [
        'React',
        'TypeScript',
        'Next.js',
        'Laravel',
        'PostgreSQL',
        'TailwindCSS',
        'Generative AI',
        'LLM',
        'RAG',
      ],
      links: {
        demo: 'https://boutiqueai.vercel.app/',
        github: 'https://github.com/Levyn71/boutique-ai',
      },
      featured: true,
      year: 2026,
    },
    {
      id: 'ella-ai',
      title: 'Ella AI',
      description:
        'A conversational AI assistant that answers questions from a curated knowledge base, pairing retrieval-augmented generation with a fast, accessible chat experience.',
      thumbnail: '/projects/Ella%20AI.png',
      tags: ['React', 'Next.js', 'TypeScript', 'Python', 'TailwindCSS', 'RAG', 'LLM'],
      links: {
        demo: 'https://ella-personal-assistant.vercel.app/login',
        github: 'https://github.com/Levyn71/ella-ai',
      },
      featured: true,
      year: 2026,
    },
    {
      id: 'swamall',
      title: 'Swamall',
      description:
        "An e-commerce platform built on the Swahili Coast's legacy — every blend and snack carries recipes passed down through generations along the Indian Ocean spice trade.",
      thumbnail: '/projects/Swamall.png',
      tags: ['React', 'TypeScript', 'Next.js', 'Laravel', 'MySQL', 'TailwindCSS'],
      links: {
        demo: 'https://swa-mall.vercel.app/',
        github: 'https://github.com/Levyn71/swamall',
      },
      featured: true,
      year: 2026,
    },
    {
      id: 'attendease',
      title: 'AttendEase',
      description: 'A comprehensive event management platform that simplifies registration, ticketing, and attendee tracking. Features QR code check-ins, real-time analytics, and seamless integration with payment gateways.',
      thumbnail: '/projects/AttendEase.png',
      tags: ['React', 'TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'TailwindCSS', 'Geofencing'],
      links: {
        demo: 'https://attendease-demo.vercel.app',
        github: 'https://github.com/levyn/attendease',
      },
      featured: true,
      year: 2026,
    },
    {
      id: 'afriarch',
      title: 'AfriArch',
      description: 'A digital architecture platform showcasing African architectural heritage and contemporary designs. Features 3D building visualizations, architect profiles, and project galleries for promoting African architecture.',
      thumbnail: '/projects/AfriArch.png',
      tags: ['React', 'Three.js', 'Node.js', 'PostgreSQL', 'Tailwind'],
      links: {
        demo: 'https://afriarch-demo.vercel.app',
        github: 'https://github.com/levyn/afriarch',
      },
      featured: true,
      year: 2025,
    },
    {
      id: 'taskflow',
      title: 'TaskFlow',
      description: 'A modern project management and task tracking application with real-time collaboration, team workspaces, and automated workflows. Streamline your team productivity with intuitive Kanban boards and time tracking.',
      thumbnail: '/projects/TaskFlow.png',
      tags: ['React', 'PHP', 'MySQL', 'Socket.io', 'TailwindCSS'],
      links: {
        demo: 'https://taskflow-demo.vercel.app',
        github: 'https://github.com/levyn/taskflow',
      },
      featured: true,
      year: 2026,
    },
  ],
  experience: [
    {
      id: 'exp-1',
      role: 'Software Developer',
      company: 'Freelancer',
      location: 'Remote',
      period: {
        start: '2025-01',
        current: true,
      },
      description: [
        'Design and developing scalable web applications and websites for clients and personal projects, emphasizing performance, usability, and maintainability',
        'Built responsive, cross-browser compatible user interfaces using React.js, HTML5, CSS3, and Tailwind CSS',
        'Developed backend functionality and APIs using Node.js, Express.js, and Next.js to support dynamic, data-driven applications',
        'Translated client and project requirements into functional, user-centered digital solutions',
        'Managed the full software development lifecycle, including planning, development, testing, deployment, and iterative improvement',
        'Optimized application performance and code quality through best practices, modular design, and efficient debugging',
        'Utilized Git and GitHub for version control, collaboration, and structured code management',
      ],
      technologies: ['React', 'Node.js', 'TypeScript', 'Next.js', 'MySQL'],
    },
    {
      id: 'edu-1',
      role: 'Information Technology',
      company: 'Kenya Methodist University',
      location: 'Kenya',
      period: {
        start: '2023-09',
        end: '2026-12',
        current: false,
      },
      description: [
        'Undergraduate studies in Information Technology covering software engineering, databases, networking, and systems analysis',
        'Applied coursework to real delivery work, building and shipping web applications for clients alongside my freelance practice',
      ],
      technologies: ['Software Engineering', 'Databases', 'Networking', 'Systems Analysis'],
    },
  ],
  events: [
    {
      id: 'event-1',
      title: 'Best Creative Developer Award',
      type: 'award',
      date: '2024-03',
      location: 'Awwwards, Online',
      description: 'Recognized for excellence in creative web development and innovative 3D experiences.',
      year: 2024,
    },
    {
      id: 'event-2',
      title: 'React Conference Speaker',
      type: 'speaking',
      date: '2023-11',
      location: 'Kenya Methodist University',
      description: 'Delivered a talk on "Building Immersive 3D Experiences with React Three Fiber" to 500+ attendees.',
      link: 'https://reactconf.com/2023/speakers',
      year: 2023,
    },
    {
      id: 'event-3',
      title: 'Hackathon Winner - AI for Good',
      type: 'hackathon',
      date: '2023-08',
      location: 'Global',
      description: 'First place in the AI for Good hackathon for developing an accessibility-focused AI assistant.',
      link: 'https://hackathon.dev/winners',
      year: 2023,
    },
    {
      id: 'event-6',
      title: 'Hackathon Winner - Pwani Re-imagined: Youth Agency, Innovation and Sustainability of Coastal Economies',
      type: 'hackathon',
      date: '2025-10',
      location: 'Swahilipot Hub',
      description: 'First place in the Pwani Re-imagined: Youth Agency, Innovation and Sustainability of Coastal Economies hackathon.',
      year: 2025,
    },
    {
      id: 'event-7',
      title: 'Regional Campus Tour Winner - Pwani Re-imagined: Youth Agency, Innovation and Sustainability of Coastal Economies',
      type: 'award',
      date: '2025-08',
      location: 'Campus Tour Coast Region',
      description: 'Regional winner in the Pwani Re-imagined: Youth Agency, Innovation and Sustainability of Coastal Economies campus tour.',
      year: 2025,
    },
    {
      id: 'event-9',
      title: 'Business Economics Session',
      type: 'workshop',
      date: '2025-05',
      location: 'Swahilipot Hub',
      description: 'Participated in an interactive business economics session exploring economic principles, market dynamics, and sustainable business strategies for coastal region development.',
      year: 2025,
    },
    {
      id: 'event-10',
      title: 'Tourism & Cultural Summit',
      type: 'conference',
      date: '2025-09',
      location: 'Swahilipot Hub',
      description: 'Attended the Tourism & Cultural Summit focusing on promoting coastal tourism, preserving cultural heritage, and developing sustainable tourism strategies for the region.',
      year: 2025,
    },
    {
      id: 'event-8',
      title: '2nd Position County Annual Skills & Talent Competition Award',
      type: 'award',
      date: '2026-02',
      location: 'Mombasa County Department of Education',
      description: 'Recognized for excellence in creative web development and innovative experiences.',
      year: 2026,
    },
  ],
  social: [
    { platform: 'github', url: 'https://github.com/Levyn71', handle: '@Levyn71' },
    { platform: 'linkedin', url: 'https://www.linkedin.com/in/levyn-benjamin-263186367/', handle: '/in/levyn-benjamin-263186367' },
    { platform: 'twitter', url: 'https://twitter.com/levyndev', handle: '@levyndev' },
    { platform: 'dribbble', url: 'https://dribbble.com/levyn', handle: '@levyn' },
    { platform: 'email', url: 'mailto:levynbenjamin@gmail.com', handle: 'levynbenjamin@gmail.com' },
  ],
  contact: {
    email: 'levynbenjamin@gmail.com',
    availability: 'available',
  },
});

export const sectionMeta = [
  { id: 'hero' as const, label: 'Home', index: 0 },
  { id: 'about' as const, label: 'About', index: 1 },
  { id: 'skills' as const, label: 'Skills', index: 2 },
  { id: 'projects' as const, label: 'Projects', index: 3 },
  { id: 'experience' as const, label: 'Experience', index: 4 },
  { id: 'events' as const, label: 'Events & Achievements', index: 5 },
  { id: 'contact' as const, label: 'Contact', index: 6 },
] as const;

export const ANIMATION_CONFIG = {
  ease: 'expo.out',
  duration: 0.6,
  stagger: 0.08,
} as const;

// Primary channels surfaced in the Hero and Contact sections; the full list lives in Contact.
export const PRIMARY_SOCIAL_PLATFORMS = new Set(['github', 'linkedin', 'email']);
