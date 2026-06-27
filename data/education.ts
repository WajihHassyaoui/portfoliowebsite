export type Education = {
  id: string;
  institution: string;
  institutionUrl?: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string | "Present";
  current: boolean;
  description?: string;
  activities?: string[];
  logo?: string;
};

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  issuerUrl?: string;
  date: string;
  credentialUrl?: string;
  logo?: string;
};

export const education: Education[] = [
  {
    id: "istic",
    institution: "ISTIC",
    institutionUrl: "TODO_ISTIC_URL", // TODO: add ISTIC website URL
    degree: "Engineering Degree",
    field: "Software Engineering and Information Systems",
    startYear: "TODO_START_YEAR", // TODO: add actual start year (e.g. "2020")
    endYear: "TODO_END_YEAR", // TODO: add actual graduation year
    current: false,
    description:
      "Institut Supérieur des Technologies de l'Information et de la Communication. Software engineering program with focus on distributed systems, software architecture, and information systems design.",
    activities: ["President, ISTIC Chess Club"],
    logo: "/logos/istic.png", // TODO: add logo to /public/logos/
  },
];

export const certifications: Certification[] = [
  // TODO: add certifications when verified
  // Example format:
  // {
  //   id: "cert-1",
  //   name: "AWS Certified Developer",
  //   issuer: "Amazon Web Services",
  //   issuerUrl: "https://aws.amazon.com",
  //   date: "2024-01",
  //   credentialUrl: "TODO_CREDENTIAL_URL",
  //   logo: "/logos/aws.png",
  // },
];
