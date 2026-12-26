export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'Business Websites' | 'Web Applications';
  tagLabel: string;
  projectType: string;
  year: string;
  overview: string;
  contribution: string;
  goal: string;
  includes: string[];
  stack: string[];
  palette: {
    primary: string;
    secondary: string;
    glow: string;
    surface: string;
  };
  metrics: { label: string; value: string }[];
  images: string[];
  videoUrl: string;
  liveUrl: string;
  githubUrl: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  summary: string;
  metrics: { value: string; label: string }[];
  pillars: { title: string; summary: string }[];
  stack: string[];
  highlights: string[];
  accent: 'copper' | 'sage' | 'gold';
}

export interface EducationItem {
  id: string;
  period: string;
  institution: string;
  credential: string;
  detail: string;
  location: string;
  certificateUrl?: string;
  accent: 'copper' | 'sage';
}

export interface SkillGroup {
  index: string;
  title: string;
  category: 'Core Stack' | 'Data & Auth' | 'Delivery & Mindset';
  description: string;
  items: string[];
  accent: 'copper' | 'sage' | 'gold';
}

export const PROFILE = {
  name: 'Lasya Ravva',
  monogram: 'LR',
  roles: ['Full Stack Web Developer', 'MERN Stack Developer', 'Software Developer'],
  degree: 'B.Tech in Computer Science & Engineering',
  cgpa: '8.4 / 10.0',
  location: 'Gudur, Andhra Pradesh',
  timezone: 'Asia/Kolkata',
  email: 'lasyaravva2468@gmail.com',
  githubUrl: 'https://github.com/LasyaRavva',
  githubHandle: 'LasyaRavva',
  availability: 'Open to Full-Stack & Software Developer Roles',
  headline: 'Fast, clean apps that actually work.',
  bio: 'B.Tech CSE & Masai fellow shipping production React, Node.js, and PostgreSQL web experiences.',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/LasyaRavva',
      handle: '@LasyaRavva',
    },
    {
      label: 'Masai Certificate',
      href: 'https://drive.google.com/file/d/17BXRX9CdhIUMyxbawm19nhgobjWQsEWH/view',
      handle: 'Empower Her S2',
    },
    {
      label: 'Email',
      href: 'mailto:lasyaravva2468@gmail.com',
      handle: 'lasyaravva2468@gmail.com',
    },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'arogya-adarsh',
    index: '01',
    title: 'Arogya Adarsh',
    subtitle: 'E-commerce platform for organic and natural wellness products.',
    category: 'Business Websites',
    tagLabel: 'Business Websites · E-commerce / Internship client project',
    projectType: 'Client project completed during an internship',
    year: '2026',
    overview:
      'An e-commerce platform for organic and natural wellness products, with product browsing, cart, wishlist, checkout, orders, customer accounts and blog content.',
    contribution:
      'Developed the storefront experience across product browsing, category search, cart, wishlist, checkout, customer accounts, orders and blog content during an internship client project.',
    goal: 'Bring organic wellness product discovery and the online shopping journey together in one storefront.',
    includes: [
      'Product browsing & category search',
      'Cart and wishlist management',
      'Checkout and order tracking',
      'Customer accounts',
      'Editorial wellness blog content',
    ],
    stack: ['React', 'Vite', 'Express', 'PostgreSQL'],
    palette: {
      primary: '#7BB09A',
      secondary: '#DFB976',
      glow: 'rgba(123, 176, 154, 0.35)',
      surface: '#14201B',
    },
    metrics: [
      { label: 'Scope', value: 'End-to-End' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Project Type', value: 'Client Live' },
    ],
    images: ['/projects/arogya-adarsh-1.webp', '/projects/arogya-adarsh-2.webp'],
    videoUrl: '/projects/arogya-adarsh-preview.webm',
    liveUrl: 'https://arogyaadarshorganic.com/',
    githubUrl: 'https://github.com/LasyaRavva/Arogya_Adarsh',
  },
  {
    id: 'homely-hub',
    index: '02',
    title: 'Homely Hub',
    subtitle:
      'Hotel booking platform with user auth, room listings and booking logic that prevents double bookings.',
    category: 'Web Applications',
    tagLabel: 'Web Applications · Booking / Selected project',
    projectType: 'Full-Stack MERN Selected Project',
    year: '2025',
    overview:
      'A hotel booking platform built with React, Node.js, Express and MongoDB. It includes authentication, room listings and booking logic with race-condition prevention.',
    contribution:
      'Built a full-stack hotel booking platform with authentication, room listings, and booking logic designed to prevent race-condition double bookings.',
    goal: 'Guests need to browse available rooms and book a stay without double-booking a room.',
    includes: [
      'User authentication & protected routes',
      'Dynamic room listings & availability checks',
      'Streamlined booking flow',
      'Race-condition prevention in booking logic',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    palette: {
      primary: '#E06A43',
      secondary: '#DFB976',
      glow: 'rgba(224, 106, 67, 0.35)',
      surface: '#241813',
    },
    metrics: [
      { label: 'Architecture', value: 'MERN Stack' },
      { label: 'Concurrency', value: 'Lock-Safe' },
      { label: 'Auth', value: 'Protected' },
    ],
    images: ['/projects/homely-hub-1.webp', '/projects/homely-hub-2.webp'],
    videoUrl: '/projects/homely-hub-preview.webm',
    liveUrl: 'https://homelyhub-chi.vercel.app/',
    githubUrl: 'https://github.com/LasyaRavva/homely-hub',
  },
  {
    id: 'talent-iq',
    index: '03',
    title: 'Talent IQ',
    subtitle:
      'A collaborative coding interview and pair-programming experience centered on structured assessments and clear task flows.',
    category: 'Web Applications',
    tagLabel: 'Web Applications · UI / Frontend / Selected project',
    projectType: 'Interactive Frontend & Collaboration Project',
    year: '2025',
    overview:
      'Talent IQ presents a structured coding assessment experience for collaborative interviews and pair programming, with a focus on making tasks and participant workflows easier to follow.',
    contribution:
      'Developed the React project experience around structured assessments, clearer task handling, collaborative coding interviews, and pair programming.',
    goal: 'Coding interviews and pair programming need a clear task flow that supports collaboration between participants.',
    includes: [
      'Structured assessment flows',
      'Real-time collaboration',
      'Live video chat',
      'Interactive code editor',
      'Multi-language support',
      'Pair-programming experience',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    palette: {
      primary: '#DFB976',
      secondary: '#7BB09A',
      glow: 'rgba(223, 185, 118, 0.32)',
      surface: '#211D13',
    },
    metrics: [
      { label: 'Workflow', value: 'Real-Time' },
      { label: 'Mode', value: 'Pair Coding' },
      { label: 'Editor', value: 'Multi-Lang' },
    ],
    images: ['/projects/talent-iq-1.webp'],
    videoUrl: '/projects/talent-iq-preview.webm',
    liveUrl: 'https://talent-iq-six-livid.vercel.app/',
    githubUrl: 'https://github.com/LasyaRavva/Talent-IQ',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'visys-cloud',
    index: '01',
    period: '01/2026 – 07/2026',
    role: 'Software Developer Intern',
    company: 'Visys Cloud Technologies',
    location: 'Hyderabad',
    type: 'Internship Experience',
    accent: 'copper',
    summary:
      'Engineered accessible React interfaces and async REST workflows across EdTech, e-commerce, and enterprise admin portals.',
    metrics: [
      { value: '~40%', label: 'Faster NDA Generation' },
      { value: '2+', label: 'Production Apps Shipped' },
      { value: '3', label: 'Domains: EdTech, E-com, Admin' },
    ],
    pillars: [
      {
        title: 'Responsive UI Systems',
        summary: 'Translated Figma wireframes into accessible React.js, JS, HTML5 & CSS3 components.',
      },
      {
        title: 'Async REST & NDA Automation',
        summary: 'Built real-time state, error handling & an NDA workflow cutting processing by ~40%.',
      },
      {
        title: 'Cross-Team Alignment',
        summary: 'Paired with designers and backend engineers for pixel-accurate multi-device layouts.',
      },
      {
        title: 'Git & Code Standards',
        summary: 'Maintained reusable modules through feature branches, PR reviews & docs.',
      },
    ],
    stack: ['React.js', 'JavaScript', 'HTML5 / CSS3', 'REST APIs', 'Git & PRs'],
    highlights: [
      'Developed and maintained responsive, accessible frontend components using React.js, JavaScript, HTML5, and CSS3 translating UI/UX wireframes into high-quality code across 2+ production projects spanning EdTech, e-commerce, and enterprise admin portals.',
      'Collaborated with designers and backend engineers to implement pixel-accurate, fully responsive interfaces ensuring cross-browser compatibility, consistent spacing, and optimised performance across desktop, tablet, and mobile devices.',
      'Integrated frontend components with RESTful APIs using asynchronous JavaScript handling data fetching, error states, loading indicators, and real-time updates across complex user-facing features including an NDA document generation system, reducing processing time by ~40%.',
      'Participated in code reviews, contributed to architectural discussions, and maintained well-documented, clean, and reusable code enforcing frontend best practices and managing codebase using Git with feature branching and PR workflows.',
    ],
  },
  {
    id: 'webstack-academy',
    index: '02',
    period: '02/2024 – 04/2024',
    role: 'MERN Stack Developer Intern',
    company: 'Webstack Academy',
    location: 'Remote',
    type: 'Internship Experience',
    accent: 'sage',
    summary:
      'Built modular React interfaces backed by JWT role-based authentication, Context API state, and latency optimizations.',
    metrics: [
      { value: '~20%', label: 'API Response Time Cut' },
      { value: 'JWT + RBAC', label: 'Protected App Routes' },
      { value: 'Lazy Load', label: 'Code-Split Architecture' },
    ],
    pillars: [
      {
        title: 'Component Architecture',
        summary: 'Engineered reusable React hooks & Context API state patterns for scalable UIs.',
      },
      {
        title: 'Auth & Protected APIs',
        summary: 'Implemented JWT authentication and role-based access control across app routes.',
      },
      {
        title: 'Performance Tuning',
        summary: 'Applied code splitting and lazy loading, aiding a ~20% API response speedup.',
      },
      {
        title: 'Remote PR Workflow',
        summary: 'Shipped clean, documented releases via Git feature branching and code reviews.',
      },
    ],
    stack: ['MERN Stack', 'React Hooks', 'Context API', 'JWT & RBAC', 'Code Splitting'],
    highlights: [
      'Built responsive, high-performance user interfaces using React.js, HTML5, CSS3, and JavaScript implementing component-based architecture with hooks, Context API state management, and reusable UI components following frontend best practices.',
      'Integrated frontend with RESTful APIs using asynchronous programming managing complex data flows, handling API responses, and implementing JWT-based authentication with role-based access control across all application routes.',
      'Optimised frontend performance through code splitting, lazy loading, and efficient state management contributing to a ~20% reduction in API response time through collaborative backend and frontend optimisation efforts.',
      'Managed codebase using Git with feature branching, PR-based code reviews, and version control best practices ensuring clean, well-documented code across all releases in a collaborative remote team environment.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'masai-school',
    period: '2025 – 2026',
    institution: 'Masai School – Empower Her Program S2',
    credential: 'Full-stack Development Program',
    detail: 'Verified Program Certificate',
    location: 'Online',
    certificateUrl:
      'https://drive.google.com/file/d/17BXRX9CdhIUMyxbawm19nhgobjWQsEWH/view',
    accent: 'copper',
  },
  {
    id: 'nbkr-ist',
    period: '2022 – 2026',
    institution: 'N.B.K.R. Institute of Science and Technology',
    credential: "Bachelor's Degree in Computer Science and Engineering (B.Tech)",
    detail: 'CGPA: 8.5 / 10.0',
    location: 'Vidyanagar',
    accent: 'sage',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'Languages & Frameworks',
    category: 'Core Stack',
    description: 'Modern frontend interfaces paired with dependable server-side runtimes.',
    items: [
      'JavaScript',
      'React.js',
      'Node.js',
      'Express.js',
      'Java',
      'Python (basic)',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
    ],
    accent: 'copper',
  },
  {
    index: '02',
    title: 'Databases & APIs',
    category: 'Data & Auth',
    description: 'Relational and document modeling with secure authentication and payments.',
    items: [
      'PostgreSQL (SQL, query optimisation)',
      'MongoDB',
      'MySQL',
      'Supabase',
      'REST APIs',
      'JWT Authentication',
      'Role-Based Access Control',
      'API Versioning',
      'Stripe Webhooks',
    ],
    accent: 'sage',
  },
  {
    index: '03',
    title: 'Cloud, Practices & Mindset',
    category: 'Delivery & Mindset',
    description: 'Production workflows, ownership, and fast execution across teams.',
    items: [
      'Vercel',
      'Render',
      'Git & GitHub (PRs, Code Reviews)',
      'Postman & VS Code',
      'CI/CD & System Design',
      'Builder Mindset',
      'Thrives in Ambiguity',
      'Fast Execution & Ownership',
      'Cross-functional Collaboration',
    ],
    accent: 'gold',
  },
];
