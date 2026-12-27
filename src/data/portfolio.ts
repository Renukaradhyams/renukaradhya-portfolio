export interface SubProject {
  title: string;
  description: string;
  tag: string;
  link?: string;
}

export interface Project {
  title: string;
  subtitle: string;
  date: string;
  technologies: string[];
  category: string;
  filterCategory: string;
  gradient: string;
  glowColor: string;
  link?: string;
  image?: string;
  isPrivate?: boolean;
  featured?: boolean;
  description: string[];
  subProjects?: SubProject[];
}

export interface Experience {
  title: string;
  company: string;
  location?: string;
  duration: string;
  type: string;
  gradient: string;
  description: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
  gradient: string;
  glow: string;
  border: string;
  iconName: string;
}

export interface Education {
  degree: string;
  field?: string;
  institution: string;
  year: string;
  grade: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  color: string;
}

export interface Achievement {
  title: string;
  description: string;
  year: string;
  iconName: string;
}

export interface SocialLink {
  name: string;
  href: string;
  label: string;
}

export const portfolioData = {
  personalInfo: {
    name: "Renukaradhya M S",
    title: "Software Manager | Full Stack Developer",
    tagline: "Software Manager & Full Stack Developer (React, Node.js, TypeScript, MySQL)",
    summary:
      "Results-driven Software Manager and Full Stack Developer with hands-on experience architecting, building, deploying and maintaining enterprise web applications from scratch. Designed and delivered BSC Textiles' in-house HRMS, CRM, Employee Tracking and Purchase Order systems, and leading the ongoing E-commerce platform. Expertise in React.js, Node.js, Express.js, TypeScript and MySQL, with strong skills in SDLC, system design, REST API development, JWT authentication, database design, application security, performance optimization, deployment, production support and cross-functional team leadership.",
    email: "renukaradhyarenums@gmail.com",
    phone: "+91-6360076463",
    location: "Davangere, India",
    resumeUrl: "/Renukaradhya_MS_Software_Manager_Resume.pdf",
    website: "https://renukaradhyams.netlify.app",
    social: {
      linkedin: "https://www.linkedin.com/in/renukaradhya-m-s/",
      github: "https://github.com/Renukaradhyams",
      email: "mailto:renukaradhyarenums@gmail.com",
    },
  },

  hero: {
    roles: [
      "Software Manager",
      "Full Stack Developer",
      "Enterprise Systems Architect",
      "React.js & Node.js Specialist",
    ],
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "TypeScript",
      "MySQL",
      "REST APIs",
      "Hostinger",
      "Microsoft Azure",
    ],
    stats: {
      projects: "10+",
      company: "BSC Textiles",
      role: "Software Manager",
    },
  },

  about: {
    heading: "Engineering Digital Excellence",
    subheading: "Architecting & Delivering Scalable Enterprise Solutions",
    paragraphs: [
      "Results-driven Software Manager and Full Stack Developer with hands-on experience architecting, building, deploying and maintaining enterprise web applications from scratch. Designed and delivered BSC Textiles' in-house HRMS, CRM, Employee Tracking and Purchase Order systems, and leading the ongoing E-commerce platform.",
      "Expertise in React.js, Node.js, Express.js, TypeScript and MySQL, with strong skills in SDLC, system design, REST API development, JWT authentication, database design, application security, performance optimization, deployment, production support and cross-functional team leadership.",
    ],
    highlights: [
      {
        title: "Software Architecture & System Design",
        description: "Designing end-to-end enterprise systems, database schemas, and secure RESTful APIs from scratch",
        gradient: "from-violet-500 to-indigo-600",
        iconName: "Server",
      },
      {
        title: "Full Stack Development",
        description: "Building production-grade applications with React.js, Node.js, Express.js, TypeScript, and MySQL",
        gradient: "from-cyan-500 to-blue-600",
        iconName: "Code2",
      },
      {
        title: "Security & Role-Based Access Control",
        description: "Implementing JWT authentication, RBAC, input sanitization, and enterprise security standards",
        gradient: "from-fuchsia-500 to-pink-600",
        iconName: "ShieldCheck",
      },
      {
        title: "Cloud & Deployment Operations",
        description: "Managing CI/CD, production releases, automated SMTP workflows, and cloud hosting infrastructure",
        gradient: "from-blue-400 to-cyan-500",
        iconName: "Cloud",
      },
      {
        title: "Engineering Leadership & SDLC",
        description: "Leading requirements analysis, code reviews, release planning, and cross-functional execution",
        gradient: "from-emerald-400 to-teal-500",
        iconName: "Users",
      },
    ],
    stats: [
      { label: "Role", value: "Software Manager", isText: true, iconName: "Briefcase" },
      { label: "Company", value: "BSC Textiles", isText: true, iconName: "Building2" },
      { label: "Enterprise Apps Built", value: 5, suffix: "+", iconName: "Layers" },
      { label: "Client Platforms", value: 6, suffix: "+", iconName: "Globe" },
    ],
  },

  experience: [
    {
      title: "Software Manager",
      company: "BSC Textiles",
      location: "Bengaluru, Karnataka, India (Hybrid)",
      duration: "Jul 2026 – Present",
      type: "Full-time",
      gradient: "from-violet-500 to-indigo-500",
      description: [
        "Architected and built the complete in-house software suite from scratch: HRMS, CRM, Employee Tracking, Purchase Order management, and an E-commerce platform (in development).",
        "Own the full SDLC: requirements analysis, system design, full-stack development, testing, deployment and long-term maintenance.",
        "Designed secure REST APIs, JWT authentication, role-based access control, MySQL schemas and SMTP email workflows, replacing manual work with automation.",
        "Lead project planning, code reviews, version control and release management; drive performance optimization, security hardening, SEO and UI/UX improvements on live systems.",
      ],
    },
    {
      title: "Web Development Manager",
      company: "BSC Textiles",
      location: "Bengaluru, Karnataka, India (Hybrid)",
      duration: "Jun 2026 – Jul 2026",
      type: "Full-time",
      gradient: "from-cyan-500 to-blue-500",
      description: [
        "Led development, deployment and troubleshooting of company web apps and began building the in-house business systems, leading to promotion to Software Manager.",
      ],
    },
    {
      title: "Associate Software Engineer",
      company: "Sakyaitech Solutions",
      location: "Bengaluru, Karnataka, India (On-site)",
      duration: "Sep 2025 – Jun 2026",
      type: "Full-time",
      gradient: "from-emerald-400 to-teal-500",
      description: [
        "Built scalable full-stack apps with React.js, Node.js, TypeScript and MySQL for clients.",
        "Built responsive frontends, integrated REST APIs, debugged and optimized performance.",
        "Handled deployment, version control, testing and production maintenance using GitHub and Hostinger; delivered SEO and performance improvements.",
      ],
    },
    {
      title: "Web Development Intern",
      company: "TechCiti Technologies",
      duration: "Oct 2024 – Jan 2025",
      type: "Internship",
      gradient: "from-amber-500 to-orange-500",
      description: [
        "Built responsive web pages with HTML, CSS and JavaScript; improved UI consistency and cross-browser compatibility.",
      ],
    },
    {
      title: "Technical Intern",
      company: "Bharat Electronics Limited",
      duration: "Sep 2024 – Oct 2024",
      type: "Internship",
      gradient: "from-fuchsia-500 to-pink-500",
      description: ["Gained exposure to sonar, radar and defense communication systems."],
    },
    {
      title: "Cloud & Azure Intern",
      company: "EakTech",
      duration: "Oct 2023 – Nov 2023",
      type: "Internship",
      gradient: "from-blue-400 to-cyan-500",
      description: ["Worked on Microsoft Azure services, deployment configurations and cloud management workflows."],
    },
  ] as Experience[],

  projects: [
    {
      title: "BSC Textiles In-house Enterprise Software Suite",
      subtitle: "Enterprise Business Management & Automation Ecosystem",
      date: "Jun 2026 – Present",
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "TypeScript",
        "MySQL",
        "REST APIs",
        "JWT",
        "SMTP",
        "GitHub",
        "Hostinger",
      ],
      category: "Enterprise Software Suite",
      filterCategory: "Full Stack & SaaS",
      featured: true,
      isPrivate: true,
      gradient: "from-violet-500 via-fuchsia-500 to-cyan-500",
      glowColor: "rgba(139,92,246,0.6)",
      description: [
        "Architected and engineered the complete five-system enterprise operations platform for BSC Textiles from the ground up, eliminating manual overhead with digital workflows.",
        "Delivered secure REST APIs, JWT token authorization, granular role-based access control (RBAC), and automated SMTP notification channels.",
        "Managed database schema design, high-performance indexing, and live production maintenance.",
      ],
      subProjects: [
        {
          title: "HRMS",
          description: "End-to-end human resource management system featuring employee lifecycle tracking, attendance logging, and granular role-based access control.",
          tag: "Internal System",
        },
        {
          title: "Website & CRM",
          link: "https://bsctextiles.in/",
          description: "Company website with a customer relationship management engine for managing leads, client records, and automated communications tailored around sales workflows.",
          tag: "Live",
        },
        {
          title: "Employee Tracking",
          link: "https://emptrack.bsctextiles.in/",
          description: "Complete employee tracking: real-time workforce visibility and operational productivity tracking system designed for leadership oversight.",
          tag: "Live",
        },
        {
          title: "Purchase Order System",
          description: "Digitized end-to-end procurement, requisition approvals, vendor communications, and purchase order tracking workflows.",
          tag: "Internal System",
        },
        {
          title: "E-commerce Platform",
          description: "Online B2C/B2B storefront and centralized order management system currently under active development.",
          tag: "Ongoing Development",
        },
      ],
    },
    {
      title: "Unnathi CNC Industry",
      subtitle: "Inquiry Automation & Workflow Management Platform",
      date: "Jan 2026 – Apr 2026",
      technologies: ["React.js", "Node.js", "Express.js", "REST APIs", "TypeScript", "MySQL", "SMTP"],
      category: "Full Stack Automation",
      filterCategory: "Full Stack & SaaS",
      gradient: "from-violet-500 to-indigo-600",
      glowColor: "rgba(139,92,246,0.5)",
      link: "https://unnathicnc.com/",
      image: "/project_photo/unnathi.webp",
      description: [
        "Built a full-stack inquiry automation platform to streamline client communication and workflow management.",
        "Developed scalable REST APIs, JWT-based authentication workflows, and MySQL database integrations for efficient inquiry handling and data management.",
        "Integrated SMTP-based automated communication workflows and responsive frontend dashboards for operational efficiency.",
      ],
    },
    {
      title: "Dental Clinic Management System",
      subtitle: "Patient Records & Appointment Scheduling Platform",
      date: "Feb 2026 – Apr 2026",
      technologies: ["React.js", "Node.js", "Express.js", "TypeScript", "REST APIs", "MySQL", "SMTP"],
      category: "Healthcare SaaS",
      filterCategory: "Full Stack & SaaS",
      gradient: "from-fuchsia-500 to-pink-600",
      glowColor: "rgba(217,70,239,0.5)",
      link: "https://aradhyanextgenlabs.online/",
      image: "/project_photo/dental.webp",
      description: [
        "Developed a clinic management platform supporting appointment scheduling, patient management, and inquiry systems.",
        "Built secure REST APIs, API security workflows, and integrated MySQL databases for scalable appointment and patient record management.",
        "Designed responsive frontend dashboards and communication workflows to improve clinic administration efficiency.",
      ],
    },
    {
      title: "Hrithik Chit",
      subtitle: "Digital Chit Fund Management Platform",
      date: "Apr 2026 – May 2026",
      technologies: ["React.js", "Node.js", "Express.js", "TypeScript", "SMTP", "SEO", "Hostinger"],
      category: "FinTech",
      filterCategory: "E-Commerce & FinTech",
      gradient: "from-violet-400 to-purple-600",
      glowColor: "rgba(167,139,250,0.5)",
      link: "https://www.hrithikchit.com/",
      image: "/project_photo/hrithikchit.webp",
      description: [
        "Developed a digital chit fund management platform with scalable frontend and backend systems for business operations.",
        "Built responsive UI components and backend integrations to manage customer interactions and workflow automation.",
        "Implemented SEO optimization, communication workflows, and deployment processes using modern hosting infrastructure.",
      ],
    },
    {
      title: "Karunadu LED & Lighting",
      subtitle: "E-commerce Product Inquiry Platform",
      date: "Nov 2025 – Jan 2026",
      technologies: ["React.js", "Node.js", "TypeScript", "REST APIs", "SMTP", "GitHub", "Hostinger"],
      category: "E-Commerce",
      filterCategory: "E-Commerce & FinTech",
      gradient: "from-cyan-500 to-blue-600",
      glowColor: "rgba(6,182,212,0.5)",
      link: "https://www.karunaduled.in/",
      image: "/project_photo/karunaduled.webp",
      description: [
        "Developed a full-stack e-commerce platform enabling customers to send product inquiries through automated email workflows.",
        "Built responsive frontend interfaces and scalable backend APIs for smooth customer interaction and inquiry handling.",
        "Integrated SMTP services using Nodemailer and managed deployment workflows using GitHub and Hostinger.",
      ],
    },
    {
      title: "Galaxy Power Solar",
      subtitle: "SEO-Optimized Business Platform",
      date: "Dec 2025 – Jan 2026",
      technologies: ["React.js", "TypeScript", "Node.js", "Express.js", "SMTP", "SEO", "Hostinger"],
      category: "Corporate Platform",
      filterCategory: "Enterprise & Corporate",
      gradient: "from-emerald-400 to-teal-500",
      glowColor: "rgba(52,211,153,0.5)",
      link: "https://www.galaxypowersolar.in/",
      image: "/project_photo/galaxypowersolar.webp",
      description: [
        "Designed and developed a responsive business website with modern UI components and scalable frontend architecture.",
        "Implemented SEO optimization strategies to improve website visibility, accessibility, and performance.",
        "Developed backend integrations and managed deployment workflows using Hostinger hosting infrastructure.",
      ],
    },
    {
      title: "Aradhya NextGen",
      subtitle: "Corporate Website & Production Deployment",
      date: "Dec 2025 – Feb 2026",
      technologies: ["React.js", "Node.js", "Express.js", "TypeScript", "SMTP", "GitHub", "Hostinger"],
      category: "Enterprise Web",
      filterCategory: "Enterprise & Corporate",
      gradient: "from-blue-400 to-indigo-500",
      glowColor: "rgba(96,165,250,0.5)",
      link: "https://aradhyanextgen.com/",
      image: "/project_photo/aradhyanextgen.webp",
      description: [
        "Developed and deployed the official corporate website for Aradhya NextGen with responsive design architecture.",
        "Built scalable frontend modules, API integrations, state management workflows, and responsive UI systems to support business workflows and optimized user experience.",
        "Managed version control, deployment pipelines, and hosting environments using GitHub and Hostinger.",
      ],
    },
  ] as Project[],

  skills: [
    {
      title: "Languages",
      skills: ["JavaScript (ES6+)", "TypeScript", "Java", "SQL (MySQL)"],
      gradient: "from-amber-500 to-orange-600",
      glow: "group-hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]",
      border: "group-hover:border-amber-500/50",
      iconName: "Code2",
    },
    {
      title: "Frontend",
      skills: [
        "React.js",
        "HTML5",
        "CSS3",
        "Single Page Applications",
        "Responsive Design",
        "State Management",
        "Component-Based Architecture",
        "UI/UX",
      ],
      gradient: "from-violet-500 to-indigo-600",
      glow: "group-hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]",
      border: "group-hover:border-violet-500/50",
      iconName: "Layout",
    },
    {
      title: "Backend",
      skills: [
        "Node.js",
        "Express.js",
        "RESTful APIs",
        "API Integration",
        "JWT Authentication",
        "Authorization",
        "RBAC",
        "API Security",
        "Middleware",
      ],
      gradient: "from-cyan-500 to-blue-600",
      glow: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]",
      border: "group-hover:border-cyan-500/50",
      iconName: "Server",
    },
    {
      title: "Database",
      skills: ["MySQL", "Database Design", "Data Modeling", "Query Optimization"],
      gradient: "from-fuchsia-500 to-pink-600",
      glow: "group-hover:shadow-[0_0_30px_rgba(217,70,239,0.3)]",
      border: "group-hover:border-fuchsia-500/50",
      iconName: "Database",
    },
    {
      title: "Tools & Platforms",
      skills: [
        "Git",
        "GitHub",
        "Hostinger",
        "Microsoft Azure",
        "Cloud Deployment",
        "Nodemailer",
        "SMTP",
        "VS Code",
      ],
      gradient: "from-blue-400 to-indigo-500",
      glow: "group-hover:shadow-[0_0_30px_rgba(96,165,250,0.3)]",
      border: "group-hover:border-blue-500/50",
      iconName: "Cloud",
    },
    {
      title: "Software Management",
      skills: [
        "SDLC",
        "Agile",
        "Software Architecture",
        "System Design",
        "Requirements Gathering",
        "Project Planning",
        "Code Review",
        "Release Management",
        "Team Leadership",
        "Stakeholder Management",
        "Technical Documentation",
      ],
      gradient: "from-emerald-400 to-teal-500",
      glow: "group-hover:shadow-[0_0_30px_rgba(52,211,153,0.3)]",
      border: "group-hover:border-emerald-500/50",
      iconName: "Users",
    },
    {
      title: "Quality & Operations",
      skills: [
        "Debugging",
        "Testing",
        "Root Cause Analysis",
        "Production Support",
        "Performance Optimization",
        "Security Best Practices",
        "Process Automation",
      ],
      gradient: "from-rose-500 to-pink-600",
      glow: "group-hover:shadow-[0_0_30px_rgba(244,63,94,0.3)]",
      border: "group-hover:border-rose-500/50",
      iconName: "ShieldCheck",
    },
  ] as SkillCategory[],

  education: [
    {
      degree: "BE in Electronics and Communication",
      field: "Electronics and Communication Engineering",
      institution: "Bapuji Institute of Engineering and Technology",
      year: "Nov 2021 – Jul 2025",
      grade: "CGPA: 8.19",
    },
    {
      degree: "Pre-University",
      field: "Science",
      institution: "Sir M V PU College",
      year: "2020 – 2021",
      grade: "Percentage: 89%",
    },
    {
      degree: "High School",
      field: "SSLC",
      institution: "Sri Taralabalu Central School",
      year: "2018 – 2019",
      grade: "Percentage: 90%",
    },
  ] as Education[],

  certifications: [
    {
      name: "Microsoft Azure AI Fundamentals",
      issuer: "Microsoft",
      year: "Aug 2023",
      color: "from-cyan-500 to-blue-500",
    },
  ] as Certification[],

  achievements: [
    {
      title: "Institute Best Project",
      description: "Humanoid Robot",
      year: "May 2025",
      iconName: "Trophy",
    },
    {
      title: "Runner-Up",
      description: "STM32 – Microcontrollers | Institute-Level",
      year: "Nov 2023",
      iconName: "Medal",
    },
    {
      title: "Runner-Up",
      description: "ISTE – State Level | Product Marketing",
      year: "July 2022",
      iconName: "Medal",
    },
  ] as Achievement[],

  contact: {
    heading: "Let's Connect",
    subheading:
      "I'm open to discussing software architecture, enterprise systems, and engineering leadership opportunities. Feel free to reach out for collaborations or inquiries.",
  },
};
