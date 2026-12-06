export interface TechCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName:
    | "layout"
    | "server"
    | "database"
    | "zap"
    | "cloud"
    | "wrench";
  accent: "cyan" | "blue" | "violet";
  skills: string[];
}

export interface EngineeringStrength {
  title: string;
  description: string;
  practices: string[];
  iconName:
    | "layers"
    | "cpu"
    | "database"
    | "radio"
    | "cloud"
    | "gauge";
  accent: "cyan" | "blue" | "violet";
}

export interface FeaturedProject {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  shortDescription: string;
  problemSolved: string;
  techStack: string[];
  keyFeatures: string[];
  liveUrl: string;
  repoUrl: string;
  isTemplate: boolean;
}

export interface ExperienceItem {
  role: string;
  duration: string;
  organization: string;
  summary: string;
  highlights: string[];
  isTemplate?: boolean;
}

export const PROFILE = {
  name: "Amit Kumar",
  role: "Full Stack Developer",
  experience: "3+ Years Experience",
  deploymentsBadge: "15+ Projects Deployed on VPS",
  tagline: "Architecting Scalable & Production-Grade Web Systems",
  heroSummary:
    "Full Stack Developer with 3+ years of hands-on experience and 15+ production projects deployed on VPS—combining React & Next.js interfaces (TanStack Query, Zustand, RTK Query, Zod) with Node.js & NestJS APIs, PostgreSQL, Neon, MongoDB, Webhooks, Socket.io, and GitHub Actions CI/CD.",
  seoDescription:
    "Portfolio of Amit Kumar, a Full Stack Developer with 3+ years of experience and 15+ VPS deployments, specializing in React.js, Next.js, TypeScript, TanStack Query, Zustand, Zod, Redux Toolkit Query, Node.js, NestJS, PostgreSQL, Neon, MongoDB, MySQL, Webhooks, Socket.io, AWS, VPS, Nginx, and GitHub Actions.",
  availability: {
    status: "Open to Opportunities",
    detail: "Available for Full Stack Engineer roles & technical collaborations",
  },
  githubUsername: "amit-bitmax",
  links: {
    github: "https://github.com/amit-bitmax",
    linkedin: "https://www.linkedin.com/in/YOUR-LINKEDIN-USERNAME",
    email: "amitkumar84946@gmail.com",
    portfolio: "https://YOUR-PORTFOLIO-URL.com",
  },
};

export const ABOUT_HIGHLIGHTS = [
  {
    title: "15+ Live VPS Deployments",
    description:
      "3+ years of end-to-end delivery with 15+ production web applications deployed, secured, and operated on Linux VPS behind Nginx.",
  },
  {
    title: "Modern Frontend & State Systems",
    description:
      "Type-safe UIs powered by React.js, Next.js, TypeScript, TanStack Query, Zustand, Redux Toolkit Query, Zod, Tailwind CSS, MUI, and Bootstrap.",
  },
  {
    title: "Scalable APIs, Webhooks & Data",
    description:
      "Modular Node.js, NestJS, Express.js, and PHP services backed by PostgreSQL, Neon, MongoDB, and MySQL with verified Webhook pipelines.",
  },
  {
    title: "Real-Time & Automated CI/CD",
    description:
      "Low-latency Socket.io systems paired with automated GitHub Actions workflows, AWS cloud infrastructure, and Firebase integrations.",
  },
];

export const TECHNICAL_EXPERTISE: TechCategory[] = [
  {
    id: "frontend",
    title: "Frontend Engineering & State",
    subtitle: "Component architectures, SSR, server caching, and schema safety",
    iconName: "layout",
    accent: "cyan",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "TanStack Query",
      "Zustand",
      "Redux Toolkit Query",
      "Zod",
      "Tailwind CSS",
      "MUI",
      "Bootstrap",
    ],
  },
  {
    id: "backend",
    title: "Backend Engineering & APIs",
    subtitle: "Modular APIs, authentication, validation, and webhook handlers",
    iconName: "server",
    accent: "blue",
    skills: ["Node.js", "NestJS", "Express.js", "PHP", "REST APIs", "Webhooks"],
  },
  {
    id: "databases",
    title: "Databases & Data Management",
    subtitle: "Relational & serverless Postgres, document stores, and indexing",
    iconName: "database",
    accent: "violet",
    skills: ["PostgreSQL", "Neon", "MongoDB", "MySQL"],
  },
  {
    id: "realtime",
    title: "Real-Time & Event-Driven",
    subtitle: "Bidirectional WebSocket streams and async webhook workflows",
    iconName: "zap",
    accent: "cyan",
    skills: ["Socket.io", "Webhooks"],
  },
  {
    id: "cloud",
    title: "Cloud, VPS & DevOps",
    subtitle: "15+ VPS production deployments, CI/CD automation, and cloud ops",
    iconName: "cloud",
    accent: "blue",
    skills: ["VPS", "GitHub Actions", "AWS", "Firebase", "Nginx"],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    subtitle: "Version control, code reviews, and release standards",
    iconName: "wrench",
    accent: "violet",
    skills: ["Git", "GitHub"],
  },
];

export const ENGINEERING_STRENGTHS: EngineeringStrength[] = [
  {
    title: "Frontend Architecture",
    description:
      "Designing reusable, accessible UI systems with Next.js SSR/CSR, strict TypeScript + Zod validation, Zustand stores, and TanStack Query / RTK Query caching.",
    practices: ["TanStack & RTK Query", "Zustand & Zod", "Next.js SSR"],
    iconName: "layers",
    accent: "cyan",
  },
  {
    title: "Backend, APIs & Webhooks",
    description:
      "Building maintainable NestJS and Express.js services with DTO/Zod validation, role-based access control, and verified third-party Webhook integrations.",
    practices: ["RESTful Contracts", "Webhook Pipelines", "RBAC & Auth"],
    iconName: "cpu",
    accent: "blue",
  },
  {
    title: "Database Design",
    description:
      "Structuring normalized PostgreSQL, Neon serverless Postgres, and MySQL schemas alongside MongoDB document models with indexing and query tuning.",
    practices: ["PostgreSQL & Neon", "MongoDB & MySQL", "Query Tuning"],
    iconName: "database",
    accent: "violet",
  },
  {
    title: "Real-Time Systems",
    description:
      "Implementing low-latency Socket.io channels and event-driven webhook listeners for live notifications, presence tracking, and instant state sync.",
    practices: ["Socket.io Rooms", "Event Driven", "Live Presence"],
    iconName: "radio",
    accent: "cyan",
  },
  {
    title: "VPS & Cloud Infrastructure",
    description:
      "Deploying and operating 15+ live projects on Linux VPS behind Nginx reverse proxies with SSL, alongside AWS, Firebase, and GitHub Actions CI/CD.",
    practices: ["15+ VPS Live Apps", "GitHub Actions", "Nginx & AWS"],
    iconName: "cloud",
    accent: "blue",
  },
  {
    title: "Performance Optimization",
    description:
      "Profiling end-to-end bottlenecks via code splitting, smart query invalidation, asset optimization, and database execution plan refinement.",
    practices: ["Core Web Vitals", "Cache Strategy", "Latency Reduction"],
    iconName: "gauge",
    accent: "violet",
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "project-1",
    title: "[Project 01 — Full-Stack SaaS Workspace]",
    category: "Replace with Project Name",
    thumbnail: "/images/project-1.svg",
    shortDescription:
      "End-to-end multi-tenant web application template showcasing role-based dashboards, analytics views, and responsive dark UI deployed on VPS.",
    problemSolved:
      "Unified scattered operational workflows into a single type-safe platform with Zod schema validation, TanStack Query caching, and automated CI/CD.",
    techStack: [
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Zod",
      "NestJS",
      "PostgreSQL",
      "Neon",
      "VPS",
    ],
    keyFeatures: [
      "Role-based workspace permissions and JWT authentication",
      "Server-side filtering, pagination, and TanStack Query caching",
      "Automated GitHub Actions pipeline deploying to Linux VPS + Nginx",
    ],
    liveUrl: "https://YOUR-LIVE-DEMO-1.com",
    repoUrl: "https://github.com/amit-bitmax",
    isTemplate: true,
  },
  {
    id: "project-2",
    title: "[Project 02 — Real-Time Collaboration Platform]",
    category: "Replace with Project Name",
    thumbnail: "/images/project-2.svg",
    shortDescription:
      "Event-driven collaborative workspace designed for instant status synchronization, live activity feeds, and real-time notifications.",
    problemSolved:
      "Removed manual refreshes and stale client state during concurrent updates via room-scoped Socket.io channels and RTK Query invalidation.",
    techStack: [
      "React.js",
      "Redux Toolkit Query",
      "Node.js",
      "Express.js",
      "Socket.io",
      "PostgreSQL",
      "Nginx",
    ],
    keyFeatures: [
      "Bidirectional WebSocket rooms with live user presence",
      "Optimistic UI updates backed by Redux Toolkit Query",
      "Transactional persistence in PostgreSQL / MySQL",
    ],
    liveUrl: "https://YOUR-LIVE-DEMO-2.com",
    repoUrl: "https://github.com/amit-bitmax",
    isTemplate: true,
  },
  {
    id: "project-3",
    title: "[Project 03 — Scalable API, Webhooks & Admin Portal]",
    category: "Replace with Project Name",
    thumbnail: "/images/project-3.svg",
    shortDescription:
      "High-throughput REST & webhook backend with an administrative portal served behind an Nginx reverse proxy on VPS.",
    problemSolved:
      "Automated asynchronous webhook ingestion, enforced strict Zod payload contracts, and eliminated redundant client fetches.",
    techStack: [
      "React.js",
      "TanStack Query",
      "MUI",
      "NestJS",
      "MongoDB",
      "Webhooks",
      "GitHub Actions",
      "VPS",
    ],
    keyFeatures: [
      "Signature-verified webhook consumers and idempotent processing",
      "Modular NestJS API architecture with Zod validation",
      "Zero-downtime VPS releases with GitHub Actions & Nginx SSL",
    ],
    liveUrl: "https://YOUR-LIVE-DEMO-3.com",
    repoUrl: "https://github.com/amit-bitmax",
    isTemplate: true,
  },
];

export const EXPERIENCE_HIGHLIGHTS: ExperienceItem[] = [
  {
    role: "Full Stack Developer",
    duration: "3+ Years · 15+ VPS Deployments",
    organization: "[Add Current / Past Organization Name]",
    summary:
      "Designing, developing, deploying, and operating 15+ production web applications on VPS with a focus on reliability, system design, and clean developer ergonomics.",
    highlights: [
      "Shipped end-to-end applications using React.js, Next.js, TypeScript, TanStack Query, Zustand, Redux Toolkit Query, and Zod.",
      "Engineered NestJS, Express.js, and Node.js REST APIs, Socket.io real-time flows, and verified Webhook integrations.",
      "Modeled and tuned databases across PostgreSQL, Neon, MongoDB, and MySQL for production responsiveness.",
      "Managed 15+ live VPS deployments behind Nginx with SSL, alongside AWS, Firebase, and GitHub Actions CI/CD.",
    ],
    isTemplate: true,
  },
  {
    role: "Technical Problem-Solving & Continuous Growth",
    duration: "Ongoing Engineering Focus",
    organization: "System Design & Production Craft",
    summary:
      "Actively deepening architectural judgment across distributed backends, frontend state synchronization, and automated cloud operations.",
    highlights: [
      "Debugging cross-layer bottlenecks spanning browser rendering, network caching, webhook reliability, and DB query plans.",
      "Applying strict runtime validation (Zod), modular service boundaries, and defensive error handling.",
      "Refining CI/CD pipelines with GitHub Actions and serverless PostgreSQL architectures on Neon.",
    ],
  },
];

export const GITHUB_ANALYTICS = {
  profileUrl: "https://github.com/amit-bitmax",
  statsUrl:
    "https://github-readme-stats.vercel.app/api?username=amit-bitmax&show_icons=true&hide_border=true&include_all_commits=true&count_private=true&bg_color=0B1120&title_color=38BDF8&icon_color=818CF8&text_color=CBD5E1",
  topLangsUrl:
    "https://github-readme-stats.vercel.app/api/top-langs/?username=amit-bitmax&layout=compact&hide_border=true&include_all_commits=true&count_private=true&bg_color=0B1120&title_color=38BDF8&text_color=CBD5E1",
  streakUrl:
    "https://streak-stats.demolab.com?user=amit-bitmax&hide_border=true&background=0B1120&ring=38BDF8&fire=818CF8&currStreakLabel=38BDF8&sideLabels=CBD5E1&currStreakNum=F8FAFC&sideNums=F8FAFC&dates=94A3B8",
  graphUrl:
    "https://github-readme-activity-graph.vercel.app/graph?username=amit-bitmax&bg_color=0B1120&color=CBD5E1&line=38BDF8&point=818CF8&area=true&hide_border=true",
  trophiesUrl:
    "https://github-profile-trophy.vercel.app/?username=amit-bitmax&theme=tokyonight&no-frame=false&no-bg=true&margin-w=4",
};
