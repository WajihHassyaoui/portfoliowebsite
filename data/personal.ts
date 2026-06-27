export const personal = {
  name: "Wajih Hassyaoui",
  nameShort: "WH",
  tagline: "Freelance Full-Stack Developer",
  roles: [
    "Freelance Full-Stack Developer",
    "Building scalable web and mobile products",
    "From idea to production",
  ],
  location: "Tunisia",
  locationDisplay: "Tunis, Tunisia 🇹🇳",
  email: "wajihhassyoui123@gmail.com",
  github: "https://github.com/WajihHassyaoui",
  linkedin: "https://www.linkedin.com/in/wajih-hassyaoui/",
  availability: "Open to opportunities",
  availabilityStatus: "available" as "available" | "busy" | "unavailable",
  cvUrl: "/cv-wajih-hassyaoui.pdf", // TODO: add CV PDF to /public directory
  profileImage: "/profile.jpg", // TODO: add profile photo to /public directory
  bio: {
    short:
      "Freelance full-stack developer specializing in scalable, production-grade web and mobile applications. I help clients turn ideas into reliable digital products.",
    long: `Freelance full-stack developer with a strong focus on clean architecture, backend optimization, and cloud technologies. I work directly with clients to design and deliver scalable, maintainable solutions across web and mobile platforms.

With a Software Engineering degree from ISTIC, I blend solid computer science fundamentals with hands-on experience across the full stack — from Spring Boot APIs and NestJS microservices to React and Angular frontends, as well as Flutter mobile apps.

I'm particularly interested in system design, distributed systems, and bringing engineering rigor to every client project. Outside of code, I serve as President of the ISTIC chess club, where strategic thinking and patience come in handy.`,
  },
  metrics: [
    { label: "Years Experience", value: "3+", verified: true },
    { label: "Projects Delivered", value: "10+", verified: true },
    { label: "Technologies", value: "15+", verified: true },
    { label: "Work Style", value: "Remote", verified: true },
  ],
  seo: {
    title: "Wajih Hassyaoui — Freelance Full-Stack Developer",
    description:
      "Freelance Full-Stack Developer based in Tunisia. Specializing in Next.js, Spring Boot, NestJS, Angular, and Flutter. Building scalable digital products for clients.",
    keywords: [
      "Wajih Hassyaoui",
      "Full-Stack Developer",
      "Tunisia",
      "Next.js",
      "Spring Boot",
      "NestJS",
      "Freelance Developer",
      "Software Engineer",
    ],
    ogImage: "/og-image.png", // TODO: create OG image
  },
};
