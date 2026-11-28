// ─────────────────────────────────────────────────────────
// Site Content Data — Dhruvi Modiya
// ─────────────────────────────────────────────────────────

export const siteConfig = {
  name: "Dhruvi Modiya",
  role: "Frontend Engineer",
  status: "Available for select opportunities",
  heroKicker: "FRONTEND ENGINEER · SAAS ARCHITECTURE · REACT & NEXT.JS",
  headline: {
    first: "Dhruvi",
    last: "Modiya",
    subtitle: "Frontend Engineer",
  },
  introduction:
    "Frontend Engineer with nearly 2 years of experience building scalable SaaS applications using React.js, Next.js, and TypeScript. Experienced in developing reusable UI component systems, managing complex state, integrating REST APIs, and automating E2E testing with Playwright.",
  location: "Gujarat, India",
  email: "dmodiya512@gmail.com",
  phone: "+91 7359551843",
  availableForWork: true,
  social: {
    github: "https://github.com/dhruvimodiya",
    linkedin: "https://www.linkedin.com/in/dhruvi-modiya-3824a3283/",
    email: "mailto:dmodiya512@gmail.com",
  },
  skillsHighlight: [
    "React.js & Next.js",
    "TypeScript",
    "Tailwind CSS & shadcn/ui",
    "Redux Toolkit & Context API",
    "React Hook Form & Zod",
    "Playwright & CI/CD",
  ],
};

export const projects = [
  {
    id: "01",
    name: "MSXPO",
    type: "ENTERPRISE SAAS",
    title: "MSXPO – Virtual Event Management Platform",
    headline: "Multi-role virtual event ecosystem with live chat, calls & RBAC",
    subtitle: "Multi-Role Enterprise SaaS · Next.js & TypeScript",
    accentColor: "#7c3aff",
    bgSolid: "#0a0714",
    gradient: "from-[#7c3aff]/30 via-[#160c2a] to-[#0a0714]",
    glowColor: "#7c3aff",
    image: "/images/projects/msxpo.jpg",
    description:
      "A high-scale virtual event platform supporting five distinct stakeholder roles with isolated workflows, floor & booth configuration, dynamic schema-driven forms, and real-time live chat and calls.",
    bullets: [
      "Role-Based Access Control (RBAC) supporting 5 distinct user roles",
      "Dynamic schema-driven forms with optimized state for complex event data",
      "Real-time live chat and call functionality between visitors and participants",
      "Reusable component system with shadcn/ui and PR-based deployment automation",
    ],
    tags: ["Next.js", "TypeScript", "shadcn/ui", "RBAC", "Real-Time Chat", "GitHub Actions"],
    date: "Jan 2026",
    linkText: "Explore MSXPO architecture",
    href: "#",
    status: "Production",
  },
  {
    id: "02",
    name: "SaaS Workspace",
    type: "OPERATIONS SUITE",
    title: "SaaS-Based Workspace",
    headline: "Enterprise operations suite for employee, attendance & leave workflows",
    subtitle: "Enterprise HR & Operations Management Suite",
    accentColor: "#2563eb",
    bgSolid: "#060c1c",
    gradient: "from-[#2563eb]/30 via-[#09142e] to-[#060c1c]",
    glowColor: "#2563eb",
    image: "/images/projects/saas-workspace.jpg",
    description:
      "An enterprise workspace platform enabling employee, attendance, leave, task, and project management for organizations, featuring high-density dashboards and scalable backend integration.",
    bullets: [
      "Modular React.js UI modules for attendance tracking and leave management",
      "High-density responsive dashboards for administrators, staff, and clients",
      "Integrated REST APIs with Node.js backend supporting real-time data exchange",
      "Agile development with clean state ownership and performance profiling",
    ],
    tags: ["React.js", "Node.js", "MongoDB", "Express.js", "REST APIs", "Agile"],
    date: "Jan 2025",
    linkText: "View workspace details",
    href: "#",
    status: "Completed",
  },
  {
    id: "03",
    name: "Sawariyashakti",
    type: "CLIENT WEB APP",
    title: "Sawariyashakti – Company Website",
    headline: "Client web experience with fluid animations and responsive precision",
    subtitle: "Corporate Brand & Client Digital Experience",
    accentColor: "#f59e0b",
    bgSolid: "#120e08",
    gradient: "from-[#f59e0b]/25 via-[#221609] to-[#120e08]",
    glowColor: "rgba(245, 158, 11, 0.3)",
    description:
      "A fully responsive company website engineered based on client business requirements, featuring tactile UI sections, modern motion design, and mobile-optimized layouts deployed on Vercel.",
    bullets: [
      "Custom responsive design architecture optimized across all viewports",
      "Reusable UI sections and modern micro-animations for high user engagement",
      "Performance optimization with fast load times and clean bundle size",
      "Complete end-to-end deployment pipeline configured on Vercel",
    ],
    tags: ["React.js", "Tailwind CSS", "Motion", "Vercel", "Responsive Design"],
    date: "Nov 2025",
    linkText: "View live case study",
    href: "#",
    status: "Live Demo",
  },
];

export const experiences = [
  {
    id: "01",
    role: "Software Engineer – Frontend",
    company: "GroveTech Solutions LLC",
    period: "Jan 2026 – Present",
    type: "Full Time",
    description:
      "Developing scalable SaaS applications using Next.js, TypeScript, and modern frontend architecture with a focus on maintainability and code reusability.",
    achievements: [
      "Designed and implemented reusable dynamic form systems using React Hook Form and Zod.",
      "Integrated REST APIs, handled complex state, loading, and error boundaries.",
      "Implemented Playwright end-to-end test suites for critical user flows.",
      "Set up and maintained automated CI/CD pipelines using GitHub Actions.",
    ],
  },
  {
    id: "02",
    role: "Frontend Developer",
    company: "Algobrain AI",
    period: "Sep 2024 – Nov 2025",
    type: "Full Time",
    description:
      "Delivered production-ready frontend features using React.js, Redux Toolkit, and modern JavaScript following reusable component architecture.",
    achievements: [
      "Built responsive user interfaces maintaining clean, modular codebases.",
      "Implemented efficient client-side state management for dynamic business modules.",
      "Collaborated with backend developers on Node.js services for real-time communication.",
      "Participated in Agile sprint planning, code reviews, and issue resolution.",
    ],
  },
  {
    id: "03",
    role: "Frontend Intern",
    company: "Rutilant Tech",
    period: "Jan 2024 – Mar 2024",
    type: "Part Time",
    description:
      "Developed reusable React.js components collaborating with senior developers on production-ready frontend modules.",
    achievements: [
      "Contributed to a MERN-based e-commerce platform.",
      "Implemented UI features and integrated RESTful APIs in a collaborative team.",
    ],
  },
];

export const education = [
  {
    degree: "Master of Science in Information Technology (M.Sc. IT)",
    institution: "Babu Madhav Institute of Information Technology",
    location: "Bardoli, Gujarat",
    period: "Jun 2023 – Jun 2025",
  },
  {
    degree: "Bachelor of Science in Information Technology (B.Sc. IT)",
    institution: "Babu Madhav Institute of Information Technology",
    location: "Bardoli, Gujarat",
    period: "Sep 2020 – May 2023",
  },
];

export const skills = [
  {
    id: "01",
    category: "Frontend & Architecture",
    headline: "Scalable, reusable UI systems.",
    description:
      "Engineering robust web applications with modern component architectures, type safety, and responsive design systems.",
    stack: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "shadcn/ui",
      "HTML5",
      "CSS3",
      "Responsive Design",
      "Performance Optimization",
    ],
    href: "#projects",
  },
  {
    id: "02",
    category: "State Management & Forms",
    headline: "Predictable data flow & validation.",
    description:
      "Managing complex application state, schema-driven dynamic form architectures, and seamless REST API integrations.",
    stack: [
      "Redux Toolkit",
      "Context API",
      "React Hook Form",
      "Zod",
      "REST APIs",
      "Dynamic Forms",
    ],
    href: "#projects",
  },
  {
    id: "03",
    category: "Backend, Testing & DevOps",
    headline: "End-to-end quality and automation.",
    description:
      "Supporting Node.js backend services, writing automated E2E test suites with Playwright, and establishing CI/CD deployment pipelines.",
    stack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Playwright",
      "Postman",
      "GitHub Actions (CI/CD)",
      "Git / GitHub",
      "Swagger",
      "Jira",
      "Slack",
    ],
    href: "#projects",
  },
];

export const blogPosts = [
  {
    id: "01",
    title: "Designing Scalable SaaS Form Architectures",
    summary:
      "Deep-dive into building reusable, nested dynamic form systems using React Hook Form and Zod with high performance.",
    date: "Jan 2026",
    readTime: "5 min",
    href: "#",
    tag: "Architecture",
  },
  {
    id: "02",
    title: "Automating E2E Confidence with Playwright",
    summary:
      "How to set up robust end-to-end testing pipelines and CI/CD workflows for multi-role SaaS applications.",
    date: "Nov 2025",
    readTime: "4 min",
    href: "#",
    tag: "Testing",
  },
];
