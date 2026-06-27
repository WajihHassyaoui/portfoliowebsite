export type ProjectStatus = "live" | "in-progress" | "archived";
export type ProjectCategory =
  | "web"
  | "mobile"
  | "fullstack"
  | "devops"
  | "security";

export type Project = {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  role: string;
  status: ProjectStatus;
  category: ProjectCategory[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  featured: boolean;
  year: string;
};

export const projects: Project[] = [
  {
    id: "soc-dashboard",
    name: "SOC Security Dashboard",
    description:
      "Centralized Security Operations Center dashboard integrating Wazuh, Zabbix, IRIS, OpenVAS, OTX AlienVault, and Ollama AI for real-time threat monitoring.",
    longDescription:
      "A comprehensive SOC dashboard built for security analysts. Features role-based authentication (Admin and SOC Analyst), unified real-time statistics, client/machine management, alert history, CVE tracking, and system metrics monitoring (CPU, RAM, disk). Integrates AI capabilities via Ollama for intelligent threat analysis. Auto-refreshes every 30 seconds.",
    role: "Full-Stack Developer",
    status: "in-progress",
    category: ["web", "fullstack", "security"],
    technologies: [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "Radix UI",
      "Wazuh",
      "Zabbix",
      "IRIS",
      "OpenVAS",
      "OTX AlienVault",
      "Ollama",
      "JWT",
      "Axios",
    ],
    githubUrl:
      "https://github.com/WajihHassyaoui/dashboard_zabbix_host_wazuh_agent",
    liveUrl: undefined,
    image: "/projects/soc-dashboard.png", // TODO: add screenshot
    featured: true,
    year: "2026",
  },
  {
    id: "platter-catering",
    name: "Platter Catering App",
    description:
      "Full-stack mobile catering application with Flutter frontend and TypeScript/Node.js backend, enabling catering service management and order tracking.",
    longDescription:
      "A complete mobile catering solution built with Flutter for cross-platform iOS and Android support, backed by a TypeScript server. The app provides catering service management, menu browsing, and order tracking capabilities.",
    role: "Full-Stack Developer",
    status: "in-progress",
    category: ["mobile", "fullstack"],
    technologies: [
      "Flutter",
      "Dart",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Docker",
    ],
    githubUrl: "https://github.com/WajihHassyaoui/catering-mob-project",
    liveUrl: undefined,
    image: "/projects/platter-catering.png", // TODO: add screenshot
    featured: true,
    year: "2026",
  },
  {
    id: "cercle-ecoute",
    name: "Cercle d'Écoute et de Connexion",
    description:
      "Community connection platform facilitating meaningful conversations and social support networks.",
    longDescription:
      "A JavaScript-based social platform designed to foster community connection and support. Enables users to join listening circles and connect with peers.",
    role: "Developer",
    status: "in-progress",
    category: ["web"],
    technologies: ["JavaScript", "Node.js", "HTML", "CSS"],
    githubUrl: "https://github.com/WajihHassyaoui/Cercle-d-coute-et-de-Connexion",
    liveUrl: undefined,
    image: "/projects/cercle-ecoute.png", // TODO: add screenshot
    featured: false,
    year: "2026",
  },
  {
    id: "task-management",
    name: "Task Management System",
    description:
      "TypeScript-based task management application with project tracking and team collaboration features.",
    role: "Full-Stack Developer",
    status: "in-progress",
    category: ["web", "fullstack"],
    technologies: ["TypeScript", "Next.js", "PostgreSQL"],
    githubUrl: "https://github.com/WajihHassyaoui/taskmanagment",
    liveUrl: undefined,
    image: "/projects/task-management.png", // TODO: add screenshot
    featured: false,
    year: "2026",
  },
  {
    id: "bay-area-movers",
    name: "Bay Area Movers LLC",
    description:
      "Client website built and deployed for a Bay Area moving company, presenting furniture moving, pickup and delivery, assembly, and residential and office services.",
    longDescription:
      "Designed, built, and deployed a responsive service website for Bay Area Movers LLC & Workplace Solutions. The site communicates the company’s moving services, explains its customer process, highlights testimonials, and guides visitors toward requesting a quote.",
    role: "Freelance Web Developer",
    status: "live",
    category: ["web"],
    technologies: ["Next.js", "Tailwind CSS", "Responsive Design", "SEO"],
    githubUrl: undefined,
    liveUrl: "https://bayareamoversws.com/",
    image: "/projects/bay-area-movers.png", // TODO: add screenshot
    featured: true,
    year: "2026",
  },
  {
    id: "workhub-sofia",
    name: "WorkHub Sofia",
    description:
      "TODO: Add description for the WorkHub Sofia project.", // TODO: add real description
    role: "TODO: add role",
    status: "live",
    category: ["web"],
    technologies: ["TODO"],
    githubUrl: undefined,
    liveUrl: "TODO_LIVE_URL",
    image: "/projects/workhub-sofia.png",
    featured: true,
    year: "TODO",
  },
  {
    id: "cnss-avantage",
    name: "CNSS Avantage Platform",
    description:
      "TODO: Add description for the CNSS Startup/Avantage platform.", // TODO: add real description
    role: "TODO: add role",
    status: "live",
    category: ["web", "fullstack"],
    technologies: ["TODO"],
    githubUrl: undefined,
    liveUrl: "TODO_LIVE_URL",
    image: "/projects/cnss-avantage.png",
    featured: false,
    year: "TODO",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
