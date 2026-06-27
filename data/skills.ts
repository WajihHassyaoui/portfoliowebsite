export type SkillLevel = "expert" | "proficient" | "familiar";

export type Skill = {
  name: string;
  level: SkillLevel;
  icon?: string;
};

export type SkillCategory = {
  id: string;
  label: string;
  icon: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    icon: "Monitor",
    skills: [
      { name: "Next.js", level: "expert" },
      { name: "React", level: "expert" },
      { name: "Angular", level: "proficient" },
      { name: "TypeScript", level: "expert" },
      { name: "JavaScript", level: "expert" },
      { name: "Tailwind CSS", level: "expert" },
      { name: "HTML / CSS", level: "expert" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: "Server",
    skills: [
      { name: "Spring Boot", level: "proficient" },
      { name: "Java", level: "proficient" },
      { name: "NestJS", level: "proficient" },
      { name: "Node.js", level: "expert" },
      { name: "Express.js", level: "proficient" },
      { name: "Python", level: "familiar" },
      { name: "C# / .NET", level: "familiar" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    icon: "Database",
    skills: [
      { name: "PostgreSQL", level: "proficient" },
      { name: "MySQL", level: "proficient" },
      { name: "Oracle", level: "familiar" },
      { name: "Redis", level: "familiar" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    icon: "Smartphone",
    skills: [
      { name: "Flutter", level: "proficient" },
      { name: "Dart", level: "proficient" },
    ],
  },
  {
    id: "devops",
    label: "Cloud & DevOps",
    icon: "Cloud",
    skills: [
      { name: "Docker", level: "proficient" },
      { name: "Git", level: "expert" },
      { name: "AWS", level: "familiar" },
      { name: "Linux", level: "proficient" },
      { name: "CI/CD", level: "familiar" },
    ],
  },
  {
    id: "security",
    label: "Security & Monitoring",
    icon: "Shield",
    skills: [
      { name: "Wazuh", level: "familiar" },
      { name: "Zabbix", level: "familiar" },
      { name: "Socket.IO", level: "familiar" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Practices",
    icon: "Wrench",
    skills: [
      { name: "VS Code", level: "expert" },
      { name: "IntelliJ IDEA", level: "proficient" },
      { name: "Figma", level: "familiar" },
      { name: "Agile / Scrum", level: "proficient" },
      { name: "REST APIs", level: "expert" },
      { name: "Clean Architecture", level: "proficient" },
    ],
  },
];
