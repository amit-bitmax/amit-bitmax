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
  tagline: "Architecting Scalable & Production-Grade Web Systems",
  heroSummary:
    "Full Stack Developer with 3+ years of hands-on experience designing end-to-end applications—combining modern React & Next.js interfaces with resilient Node.js & NestJS backends, real-time Socket.io workflows, and AWS cloud deployments.",
  seoDescription:
    "Portfolio of Amit Kumar, a Full Stack Developer with 3+ years of experience building scalable web applications with React.js, Next.js, TypeScript, Node.js, NestJS, MongoDB, MySQL, Socket.io, and AWS.",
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
    title: "End-to-End Application Delivery",
    description:
      "3+ years taking products from architecture and UI design systems through backend APIs, database modeling, and production release.",
  },
  {
    title: "Modern Frontend Engineering",
    description:
      "Type-safe, responsive interfaces built with React.js, Next.js, TypeScript, Redux, React Query, Tailwind CSS, MUI, and Bootstrap.",
  },
  {
    title: "Scalable Backend & REST APIs",
    description:
      "Modular services with Node.js, NestJS, Express.js, and PHP featuring clean validation, authentication, and predictable API contracts.",
  },
  {
    title: "Real-Time, Data & Cloud Production",
    description:
      "Event-driven Socket.io features, optimized MongoDB & MySQL queries, and live deployments using AWS, Firebase, and Nginx.",
  },
];

export const TECHNICAL_EXPERTISE: TechCategory[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    subtitle: "Component architectures, SSR, and predictable client state",
    iconName: "layout",
    accent: "cyan",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux",
      "React Query",
      "Tailwind CSS",
      "MUI",
      "Bootstrap",
    ],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    subtitle: "Modular APIs, authentication, and business logic layers",
    iconName: "server",
    accent: "blue",
    skills: ["Node.js", "NestJS", "Express.js", "PHP", "REST APIs"],
  },
  {
    id: "databases",
    title: "Databases & Data Management",
    subtitle: "Schema modeling, indexing, and query performance",
    iconName: "database",
    accent: "violet",
    skills: ["MongoDB", "MySQL"],
  },
  {
    id: "realtime",
    title: "Real-Time Applications",
    subtitle: "Bidirectional WebSocket streams and live synchronization",
    iconName: "zap",
    accent: "cyan",
    skills: ["Socket.io"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    subtitle: "Production hosting, reverse proxying, and cloud services",
    iconName: "cloud",
    accent: "blue",
    skills: ["AWS", "Firebase", "Nginx"],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    subtitle: "Version control, collaboration, and delivery standards",
    iconName: "wrench",
    accent: "violet",
    skills: ["Git", "GitHub"],
  },
];

export const ENGINEERING_STRENGTHS: EngineeringStrength[] = [
  {
    title: "Frontend Architecture",
    description:
      "Designing reusable, accessible UI systems with Next.js SSR/CSR strategies, strict TypeScript contracts, Redux state slices, and React Query caching.",
    practices: ["Component Composition", "Type-Safe State", "Responsive UX"],
    iconName: "layers",
    accent: "cyan",
  },
  {
    title: "Backend & API Development",
    description:
      "Building maintainable NestJS and Express.js microservices with structured DTO validation, role-based access control, and resilient error boundaries.",
    practices: ["RESTful Contracts", "RBAC & Auth", "Modular Services"],
    iconName: "cpu",
    accent: "blue",
  },
  {
    title: "Database Design",
    description:
      "Structuring normalized MySQL schemas and scalable MongoDB document collections with thoughtful indexing and optimized aggregation pipelines.",
    practices: ["Schema Modeling", "Compound Indexing", "Query Tuning"],
    iconName: "database",
    accent: "violet",
  },
  {
    title: "Real-Time Systems",
    description:
      "Implementing low-latency Socket.io channels for live notifications, presence tracking, and collaborative state updates without polling overhead.",
    practices: ["Room Broadcasting", "Event Driven", "Live Presence"],
    iconName: "radio",
    accent: "cyan",
  },
  {
    title: "Cloud Infrastructure",
    description:
      "Deploying and operating production workloads on AWS and Firebase behind Nginx reverse proxies with SSL termination and environment isolation.",
    practices: ["AWS Hosting", "Nginx Routing", "Production Ops"],
    iconName: "cloud",
    accent: "blue",
  },
  {
    title: "Performance Optimization",
    description:
      "Profiling end-to-end bottlenecks through code splitting, asset optimization, response caching, and database query refinement.",
    practices: ["Core Web Vitals", "Bundle Splitting", "Latency Reduction"],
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
      "End-to-end multi-tenant web application template showcasing role-based dashboards, analytics views, and responsive dark UI.",
    problemSolved:
      "Unified scattered operational workflows into a single type-safe platform with predictable server state and validated REST APIs.",
    techStack: ["Next.js", "TypeScript", "NestJS", "MongoDB", "Tailwind CSS", "AWS"],
    keyFeatures: [
      "Role-based workspace permissions and JWT authentication",
      "Server-side filtering, pagination, and cached queries",
      "Production deployment pipeline hosted on AWS",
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
      "Removed manual refreshes and stale client state during concurrent updates by introducing room-scoped Socket.io channels.",
    techStack: ["React.js", "Redux", "Node.js", "Express.js", "Socket.io", "MySQL"],
    keyFeatures: [
      "Bidirectional WebSocket rooms with live user presence",
      "Optimistic UI state updates with Redux",
      "Transactional persistence backed by MySQL",
    ],
    liveUrl: "https://YOUR-LIVE-DEMO-2.com",
    repoUrl: "https://github.com/amit-bitmax",
    isTemplate: true,
  },
  {
    id: "project-3",
    title: "[Project 03 — Scalable API & Admin Portal]",
    category: "Replace with Project Name",
    thumbnail: "/images/project-3.svg",
    shortDescription:
      "High-throughput REST service and administrative control panel served behind an Nginx reverse proxy.",
    problemSolved:
      "Reduced redundant client requests and simplified API orchestration using standardized NestJS controllers and React Query caching.",
    techStack: ["React.js", "React Query", "MUI", "NestJS", "Firebase", "Nginx"],
    keyFeatures: [
      "Modular NestJS API architecture with strict DTO validation",
      "Smart cache invalidation and background revalidation",
      "Nginx reverse proxy routing with SSL configuration",
    ],
    liveUrl: "https://YOUR-LIVE-DEMO-3.com",
    repoUrl: "https://github.com/amit-bitmax",
    isTemplate: true,
  },
];

export const EXPERIENCE_HIGHLIGHTS: ExperienceItem[] = [
  {
    role: "Full Stack Developer",
    duration: "3+ Years Experience",
    organization: "[Add Current / Past Organization Name]",
    summary:
      "Designing, developing, and maintaining full-stack production web applications with a focus on reliability, system design, and clean developer ergonomics.",
    highlights: [
      "Delivered end-to-end features across React.js, Next.js, TypeScript, Node.js, NestJS, and Express.js.",
      "Designed RESTful APIs and real-time Socket.io flows integrated with MongoDB and MySQL.",
      "Optimized frontend rendering, bundle sizes, and database queries for production responsiveness.",
      "Managed cloud deployments and server routing using AWS, Firebase, Nginx, and Git workflows.",
    ],
    isTemplate: true,
  },
  {
    role: "Technical Problem-Solving & Continuous Growth",
    duration: "Ongoing Engineering Focus",
    organization: "System Design & Production Craft",
    summary:
      "Actively deepening architectural judgment across distributed backends, frontend performance, and resilient cloud operations.",
    highlights: [
      "Debugging cross-layer bottlenecks spanning browser rendering, network payloads, and DB execution plans.",
      "Applying clean separation of concerns, reusable UI primitives, and defensive error handling.",
      "Exploring scalable system design patterns, caching strategies, and observability practices.",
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
