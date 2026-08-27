import { Project, SkillCategory, TimelineItem } from "./types";

export const TIMING = {
  instant: 0.15,
  fast: 0.3,
  normal: 0.5,
  slow: 0.8,
  verySlow: 1.2,
  stagger: 0.08,
  ease: [0.16, 1, 0.3, 1],
  easeIn: [0.4, 0, 1, 1],
  easeOut: [0, 0, 0.2, 1],
  spring: { type: "spring", stiffness: 300, damping: 30 },
};

export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "piyushchy2@gmail.com";
export const CONTACT_PHONE = "+91 70611 52392";

export const PIYUSH_INFO = {
  name: "Piyush Chaudhary",
  nickname: "Pannnnniiiii / Munni",
  nicknamesList: ["Pannnnniiiii", "Munni"],
  title: "Full Stack Developer & B.Tech CSE Student",
  rollNo: "202456270",
  institution: "NIST University, Berhampur, Odisha",
  school: "Jesus & Mary Academy, Darbhanga, Bihar",
  department: "Department of Computer Science & Engineering",
  location: "Berhampur, Odisha / Darbhanga, Bihar, India",
  github: "https://github.com/piyushchy2-code",
  linkedin: "https://linkedin.com/in/piyush-chaudhary",
  email: "piyushchy2@gmail.com",
  phone: "+91 70611 52392",
  status: "Available for Full-Stack & Software Roles",
  languagesSpoken: ["Hindi", "English", "Maithili"],
  summary:
    "Computer Science & Engineering undergraduate with hands-on experience in full-stack web development, Python applications, databases, and cloud deployment. Skilled across Python, Java, C, JavaScript, React, Next.js, SQL, Git, Docker, and modern deployment platforms.",
};

export const PROJECTS: Project[] = [
  {
    id: "suvidha-travels",
    title: "Suvidha Travels — Travel Agency Website",
    subtitle: "Full Travel Web Application | Deployed on Vercel",
    category: "web",
    featured: true,
    description:
      "Built and deployed a multi-page travel agency website covering home, about, gallery, packages, services, and contact pages.",
    fullDetails:
      "Engineered responsive user interfaces, structured tour package catalog views, interactive inquiry routing, and deployed live to production on Vercel (suvidhatravels.vercel.app).",
    tags: ["HTML5", "CSS3", "JavaScript", "Vercel", "Responsive Web"],
    github: "https://github.com/piyushchy2-code/suvidha",
    demo: "https://suvidhatravels.vercel.app",
    metrics: [
      { label: "Deployment", value: "Vercel Live" },
      { label: "Architecture", value: "Multi-page Web" },
    ],
  },
  {
    id: "alba-banquet",
    title: "Alba Banquet Hall — Event Venue Website",
    subtitle: "Production Next.js 14 & Prisma Business Application",
    category: "web",
    featured: true,
    description:
      "Collaborated on a production website for a live banquet and wedding venue business in Patna, built with Next.js 14 App Router, TypeScript, Tailwind CSS, and Prisma.",
    fullDetails:
      "Developed within a modern Next.js 14 App Router stack utilizing TypeScript, Tailwind CSS styling, Prisma ORM database models, and Web3Forms contact integration. Deployed live on Vercel.",
    tags: ["Next.js 14", "TypeScript", "Tailwind CSS", "Prisma ORM", "Vercel"],
    github: "https://github.com/invinci009/banquet",
    demo: "#",
    metrics: [
      { label: "Stack", value: "Next.js 14 App Router" },
      { label: "Database ORM", value: "Prisma Schema" },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", level: "Advanced", description: "Scripting, NumPy, Pandas, Tkinter, SQLAlchemy" },
      { name: "Java", level: "Proficient", description: "OOP concepts, Data Structures, core Java mechanics" },
      { name: "C", level: "Proficient", description: "Pointers, memory allocation, foundational DSA" },
      { name: "JavaScript", level: "Proficient", description: "ES6+, DOM, Async/Await, Web APIs" },
      { name: "HTML & CSS", level: "Advanced", description: "Semantic markup, modern layouts, responsive design" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "React", level: "Proficient", description: "Hooks, component lifecycle, state management" },
      { name: "Next.js 14", level: "Proficient", description: "App Router, SSR, TypeScript integration" },
      { name: "Tailwind CSS", level: "Advanced", description: "Utility-first CSS, custom themes, UI styling" },
      { name: "Prisma ORM", level: "Intermediate", description: "Database schema modeling, SQL query mapping" },
      { name: "Tkinter", level: "Proficient", description: "Desktop GUI application development" },
      { name: "NumPy & Pandas", level: "Proficient", description: "Data manipulation, matrix analytics, data science" },
    ],
  },
  {
    title: "Databases & DevOps",
    skills: [
      { name: "MySQL", level: "Proficient", description: "Relational database queries, table relationships" },
      { name: "SQLite", level: "Proficient", description: "Embedded database management, application storage" },
      { name: "SQLAlchemy", level: "Intermediate", description: "Python object-relational mapping" },
      { name: "Docker", level: "Intermediate", description: "Containerization, dev environments" },
      { name: "Git & GitHub", level: "Advanced", description: "Version control, branching, PR workflows" },
    ],
  },
  {
    title: "Tools & Cloud Deployment",
    skills: [
      { name: "Vercel", level: "Advanced", description: "Production web application deployment" },
      { name: "Render", level: "Proficient", description: "Cloud app hosting & API deployment" },
      { name: "Supabase", level: "Intermediate", description: "Backend-as-a-service, PostgreSQL database" },
      { name: "VS Code & Docker", level: "Advanced", description: "Full-stack development environments" },
    ],
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "t1",
    year: "Jun 2026 – Jul 2026",
    title: "Full Stack Development Intern",
    organization: "ISHP Strategic Business Ventures Pvt. Ltd.",
    location: "Jamshedpur, Jharkhand",
    description:
      "Completed an on-site Full Stack Development internship, scoring 9.10/10 with Distinction. Gained hands-on exposure to full-stack development workflows, database integration, and modern web application technologies.",
    highlights: [
      "Grade: 9.10 / 10 with Distinction",
      "Full Stack Web Workflows & Architecture",
      "On-site industry development experience",
    ],
    type: "experience",
  },
  {
    id: "t2",
    year: "2024 – 2028 (Graduating 2028)",
    title: "B.Tech in Computer Science & Engineering",
    organization: "NIST University",
    location: "Berhampur, Odisha",
    description:
      "Pursuing B.Tech CSE (Roll No: 202456270). Coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Computer Networks, and Software Engineering.",
    highlights: [
      "Roll Number: 202456270",
      "Department of Computer Science & Engineering",
      "Relevant Coursework: DSA, OOP, DBMS, Networks, Software Engineering",
    ],
    type: "education",
  },
  {
    id: "t3",
    year: "Completed 2024",
    title: "Class 12 Senior Secondary (CBSE)",
    organization: "Jesus & Mary Academy",
    location: "Darbhanga, Bihar",
    description:
      "Completed Class 12 CBSE board education with focus on Science, Mathematics, and Computer Applications.",
    highlights: ["CBSE Board Curriculum", "Location: Darbhanga, Bihar"],
    type: "education",
  },
];
