export interface Profile {
  name: string;
  role: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  resumeSummary: string;
  github: string;
  linkedin: string;
  resumePath: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SkillGroup {
  family: string;
  skills: string[];
}

export interface ExperienceItem {
  year: string;
  title: string;
  place: string;
  details: string[];
  tech: string[];
}

export interface EducationItem {
  year: string;
  title: string;
  place: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  kicker: string;
  description: string;
  features: string[];
  tech: string[];
  github: string;
}

export const PROFILE: Profile = {
  name: "Sathishkumar S",
  role: "Full-Stack Developer",
  email: "sathishkumar.sathish.8608@gmail.com",
  phone: "+91 8098398608",
  phoneHref: "tel:+918098398608",
  location: "Tamil Nadu, India",
  resumeSummary:
    "Motivated and detail-oriented Software Developer with a strong academic foundation and practical experience in building scalable full-stack web applications. Proficient in Java, Python and C#, with hands-on expertise in MySQL and SQL Server for efficient data handling. Experienced in developing responsive and intuitive user interfaces using Vue.js and PrimeVue and building secure, high-performance backend services with ASP.NET Core. Skilled in integrating RESTful APIs, executing database operations through ADO.NET and validating endpoints with Swagger.",
  github: "https://github.com/8098398608",
  linkedin: "https://www.linkedin.com/in/sathish-kumar-sakthivel-4073a4277/",
  resumePath: "/resume.pdf",
};

export const NAV: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    family: "Languages",
    skills: ["C", "Java", "Python", "C#"],
  },
  {
    family: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "Vue.js", "PrimeVue"],
  },
  {
    family: "Backend",
    skills: [
      "ASP.NET Core",
      "ADO.NET",
      "Entity Framework Core",
      "REST API Development",
    ],
  },
  {
    family: "Databases",
    skills: ["MySQL", "SQL Server"],
  },
  {
    family: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Swagger",
      "Postman",
      "Visual Studio",
      "VS Code",
      "IntelliJ IDEA",
      "PyCharm",
      "Eclipse",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    year: "June 2025 – August 2025",
    title: "Software Development Intern",
    place: "Mocero Health Solutions, IITM Research Park - Chennai",
    details: [
      "Built dynamic form and DataTable components using Vue 3, TypeScript and PrimeVue.",
      "Integrated the frontend with an ASP.NET Core Web API backend to perform CRUD operations using ADO.NET and stored procedures.",
      "Contributed to implementing user authentication and role-based form behavior, including support for Fresher and Experienced users with dynamic experience management.",
      "Used Swagger for API testing and collaborated in an Agile environment to deliver features within defined sprint cycles.",
    ],
    tech: [
      "Vue 3",
      "TypeScript",
      "PrimeVue",
      "ASP.NET Core",
      "ADO.NET",
      "SQL Server",
      "Swagger",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    year: "2021 – 2025",
    title: "Bachelor of Engineering (B.E.)",
    place: "Karpagam College of Engineering, Coimbatore",
    detail: "Computer Science and Design | CGPA: 7.52",
  },
  {
    year: "2020 – 2021",
    title: "Higher Secondary Certificate (HSC)",
    place: "GHSS-Nedumanur, Kallakurichi",
    detail: "73.5%",
  },
  {
    year: "2018 – 2019",
    title: "Secondary School Leaving Certificate (SSLC)",
    place: "GHSS-Nedumanur, Kallakurichi",
    detail: "62.4%",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "voting-system",
    index: "01",
    title: "Voting System",
    kicker: "Feb 2024",
    description:
      "Developed a secure and decentralized voting system aimed at ensuring transparency and integrity in the voting process. Designed and integrated a user-friendly frontend interface with a robust backend system to provide a seamless and secure voting experience for users.",
    features: [
      "Tamper-proof vote recording",
      "User-friendly frontend",
      "Secure backend system",
    ],
    tech: ["Python", "MySQL", "JavaScript"],
    github: "",
  },
  {
    id: "chatting-application",
    index: "02",
    title: "Chatting Application",
    kicker: "Oct 2022",
    description:
      "Built a real-time chat application featuring user authentication and secure chat history storage. Leveraged Object-Oriented Programming (OOP) principles to ensure scalability and maintainability of the codebase. Implemented multi-threading to support smooth and concurrent communication between multiple users in real time.",
    features: [
      "Real-time chat",
      "User authentication",
      "Secure chat history",
      "Multi-threading support",
    ],
    tech: ["Java", "MySQL"],
    github: "",
  },
];

export const CERTIFICATIONS: string[] = [];
export const ACHIEVEMENTS: string[] = [];
