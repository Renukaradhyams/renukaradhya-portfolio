export interface SuiteSystem {
  title: string;
  description: string;
  link?: string;
  inProgress?: boolean;
}

export interface Project {
  title: string;
  /** Short name used where space is tight, such as the tools chart. */
  shortTitle: string;
  subtitle: string;
  date: string;
  technologies: string[];
  link: string;
  image: { src: string; width: number; height: number };
  summary: string;
  details: string[];
}

export interface Role {
  title: string;
  company: string;
  location?: string;
  duration: string;
  description: string[];
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Milestone {
  title: string;
  detail: string;
  year: string;
}

const personalInfo = {
  name: "Renukaradhya M S",
  title: "Software Manager and Full Stack Developer",
  email: "renukaradhyarenums@gmail.com",
  phone: "+91-6360076463",
  location: "Davangere, India",
  resumeUrl: "/Renukaradhya_MS_Software_Manager_Resume.pdf",
  linkedin: "https://www.linkedin.com/in/renukaradhya-m-s/",
  github: "https://github.com/Renukaradhyams",
};

const suite = {
  company: "BSC Textiles",
  shortTitle: "BSC Textiles suite",
  date: "Jun 2026 – Present",
  technologies: [
    "React.js", "Node.js", "Express.js", "TypeScript", "MySQL",
    "REST APIs", "JWT", "SMTP", "GitHub", "Hostinger",
  ],
  systems: [
    {
      title: "HRMS",
      description: "Employee records and HR operations, with role-based access control.",
    },
    {
      title: "Website and CRM",
      description: "The company website, with a CRM for customers, leads and communication built around its own sales workflow.",
      link: "https://bsctextiles.in/",
    },
    {
      title: "Employee tracking",
      description: "A complete tracking system that gives management visibility into employee activity and operations.",
      link: "https://emptrack.bsctextiles.in/",
    },
    {
      title: "Purchase orders",
      description: "Digitised procurement, from creating a purchase order to approving it.",
    },
    {
      title: "E-commerce",
      description: "Online storefront and order management.",
      inProgress: true,
    },
  ] as SuiteSystem[],
};

const projects: Project[] = [
  {
    title: "Unnathi CNC Industry",
    shortTitle: "Unnathi CNC",
    subtitle: "Inquiry automation platform",
    date: "Jan 2026 – Apr 2026",
    technologies: ["React.js", "Node.js", "Express.js", "TypeScript", "MySQL", "REST APIs", "JWT", "SMTP", "Hostinger"],
    link: "https://unnathicnc.com/",
    image: { src: "/project_photo/unnathi.webp", width: 1200, height: 556 },
    summary: "Handles customer inquiries for a precision machining company, with automated emails and dashboards for the team.",
    details: [
      "REST APIs and MySQL storage for incoming inquiries",
      "JWT-based authentication",
      "Automated communication over SMTP",
      "Responsive dashboards for day-to-day operations",
    ],
  },
  {
    title: "Dental Clinic Management System",
    shortTitle: "Dental clinic",
    subtitle: "Appointments and patient records",
    date: "Feb 2026 – Apr 2026",
    technologies: ["React.js", "Node.js", "Express.js", "TypeScript", "MySQL", "REST APIs", "SMTP", "Hostinger"],
    link: "https://aradhyanextgenlabs.online/",
    image: { src: "/project_photo/dental.webp", width: 1200, height: 546 },
    summary: "Lets a clinic schedule appointments, manage patients and answer inquiries in one place.",
    details: [
      "Appointment scheduling, patient management and inquiry modules",
      "Secured REST APIs over MySQL records",
      "Responsive dashboards for clinic administration",
    ],
  },
  {
    title: "Hrithik Chit",
    shortTitle: "Hrithik Chit",
    subtitle: "Chit fund management platform",
    date: "Apr 2026 – May 2026",
    technologies: ["React.js", "Node.js", "Express.js", "TypeScript", "SMTP", "SEO", "Hostinger"],
    link: "https://www.hrithikchit.com/",
    image: { src: "/project_photo/hrithikchit.webp", width: 1200, height: 675 },
    summary: "Brings a chit fund business online, from public site to customer communication.",
    details: [
      "Responsive interface with backend integrations",
      "Automated communication workflows",
      "Search optimisation and deployment",
    ],
  },
  {
    title: "Karunadu LED & Lighting",
    shortTitle: "Karunadu LED",
    subtitle: "Product inquiry platform",
    date: "Nov 2025 – Jan 2026",
    technologies: ["React.js", "Node.js", "Express.js", "TypeScript", "REST APIs", "SMTP", "GitHub", "Hostinger"],
    link: "https://www.karunaduled.in/",
    image: { src: "/project_photo/karunaduled.webp", width: 1200, height: 551 },
    summary: "An online catalogue where customers browse lighting products and send inquiries by email.",
    details: [
      "Backend APIs for product inquiries",
      "Automated emails with Nodemailer",
      "Deployment through GitHub and Hostinger",
    ],
  },
  {
    title: "Galaxy Power Solar",
    shortTitle: "Galaxy Solar",
    subtitle: "Business website",
    date: "Dec 2025 – Jan 2026",
    technologies: ["React.js", "Node.js", "Express.js", "TypeScript", "SMTP", "SEO", "GitHub", "Hostinger"],
    link: "https://www.galaxypowersolar.in/",
    image: { src: "/project_photo/galaxypowersolar.webp", width: 1200, height: 558 },
    summary: "A search-optimised site for a solar installer, with consultation requests sent by email.",
    details: [
      "Search optimisation for visibility and performance",
      "Automated email workflow",
      "Deployment and hosting on Hostinger",
    ],
  },
  {
    title: "Aradhya NextGen",
    shortTitle: "Aradhya NextGen",
    subtitle: "Corporate website",
    date: "Dec 2025 – Feb 2026",
    technologies: ["React.js", "Node.js", "Express.js", "TypeScript", "SMTP", "SEO", "GitHub", "Hostinger"],
    link: "https://aradhyanextgen.com/",
    image: { src: "/project_photo/aradhyanextgen.webp", width: 1200, height: 675 },
    summary: "The official company website for a technology services firm, live in production.",
    details: [
      "Modular React frontend with API integrations",
      "Automated email workflow",
      "Version control and deployment with GitHub and Hostinger",
    ],
  },
];

const experience: Role[] = [
  {
    title: "Software Manager",
    company: "BSC Textiles",
    location: "Bengaluru, hybrid",
    duration: "Jul 2026 – Present",
    description: [
      "Architected and built the company's in-house software suite from scratch.",
      "Own the full development lifecycle: requirements, system design, development, testing, deployment and long-term maintenance.",
      "Designed the REST APIs, JWT authentication, role-based access, MySQL schemas and email workflows that replaced manual work.",
      "Lead project planning, code reviews and release management with management and cross-functional teams.",
    ],
  },
  {
    title: "Web Development Manager",
    company: "BSC Textiles",
    location: "Bengaluru, hybrid",
    duration: "Jun 2026 – Jul 2026",
    description: [
      "Led development, deployment and troubleshooting of company web applications and began the in-house systems, leading to promotion to Software Manager.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company: "Sakyaitech Solutions",
    location: "Bengaluru, on-site",
    duration: "Sep 2025 – Jun 2026",
    description: [
      "Built full stack client applications with React.js, Node.js, TypeScript and MySQL.",
      "Handled deployment, testing and production maintenance, and improved search visibility and frontend performance across live client projects.",
    ],
  },
];

const internships: Role[] = [
  {
    title: "Web Development Intern",
    company: "TechCiti Technologies",
    duration: "Oct 2024 – Jan 2025",
    description: ["Built responsive pages and improved cross-browser compatibility."],
  },
  {
    title: "Technical Intern",
    company: "Bharat Electronics Limited",
    duration: "Sep 2024 – Oct 2024",
    description: ["Gained exposure to sonar, radar and defence communication systems."],
  },
  {
    title: "Cloud and Azure Intern",
    company: "EakTech",
    duration: "Oct 2023 – Nov 2023",
    description: ["Worked on Azure services, deployment configuration and cloud management."],
  },
];

const skills: SkillGroup[] = [
  { title: "Languages", skills: ["JavaScript (ES6+)", "TypeScript", "Java", "SQL"] },
  { title: "Frontend", skills: ["React.js", "HTML5", "CSS3", "Single page applications", "Responsive design", "State management", "UI/UX"] },
  { title: "Backend", skills: ["Node.js", "Express.js", "REST APIs", "JWT authentication", "Role-based access control", "API security", "Middleware"] },
  { title: "Database", skills: ["MySQL", "Database design", "Data modelling", "Query optimisation"] },
  { title: "Tools and platforms", skills: ["Git", "GitHub", "Hostinger", "Microsoft Azure", "Nodemailer", "SMTP", "VS Code", "Postman"] },
  { title: "Software management", skills: ["SDLC", "Agile", "Software architecture", "System design", "Requirements gathering", "Project planning", "Code review", "Release management", "Team leadership", "Stakeholder management", "Technical documentation"] },
  { title: "Quality and operations", skills: ["Debugging", "Testing", "Root cause analysis", "Production support", "Performance optimisation", "Application monitoring", "Process automation"] },
];

const education: Milestone[] = [
  { title: "BE in Electronics and Communication", detail: "Bapuji Institute of Engineering and Technology, CGPA 8.19", year: "2021 – 2025" },
  { title: "Pre-University, Science", detail: "Sir M V PU College, 89%", year: "2020 – 2021" },
  { title: "High School, SSLC", detail: "Sri Taralabalu Central School, 90%", year: "2018 – 2019" },
];

const recognition: Milestone[] = [
  { title: "Institute Best Project", detail: "Humanoid robot", year: "May 2025" },
  { title: "Runner-up, institute level", detail: "STM32 microcontrollers", year: "Nov 2023" },
  { title: "Microsoft Azure AI Fundamentals", detail: "Certification from Microsoft", year: "Aug 2023" },
  { title: "Runner-up, ISTE state level", detail: "Product marketing", year: "Jul 2022" },
];

export const portfolioData = {
  personalInfo,
  suite,
  projects,
  experience,
  internships,
  skills,
  education,
  recognition,
};
