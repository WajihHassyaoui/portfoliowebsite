export type Experience = {
  id: string;
  company: string;
  companyUrl?: string;
  role: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship" | "Freelance";
  location: string;
  startDate: string;
  endDate: string | "Present";
  current: boolean;
  description: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  logo?: string;
};

export const experiences: Experience[] = [
  {
    id: "freelance-full-stack-developer",
    company: "Independent",
    role: "Freelance Full-Stack Developer",
    type: "Freelance",
    location: "Remote",
    startDate: "TODO_START_DATE",
    endDate: "Present",
    current: true,
    description:
      "Working independently with clients to design and deliver reliable web and mobile products from initial requirements through deployment.",
    responsibilities: [
      "Build and maintain full-stack applications using modern web and mobile technologies",
      "Translate client requirements into clear technical plans and production-ready features",
      "Develop responsive interfaces, APIs, databases, and third-party integrations",
      "Manage testing, deployment, maintenance, and ongoing client communication",
    ],
    achievements: [],
    technologies: [
      "Next.js",
      "React",
      "NestJS",
      "Spring Boot",
      "TypeScript",
      "Java",
      "PostgreSQL",
      "Docker",
    ],
  },
];
