import {
  FaHtml5, FaCss3Alt,
  FaJsSquare, FaReact, FaVuejs, FaLaravel, FaGitAlt,
  FaCode, FaServer, FaShieldAlt, FaRocket, FaMobileAlt, FaPaintBrush,
  FaCheckCircle
} from 'react-icons/fa';
import {
  SiTailwindcss, SiExpress, SiMysql, SiMongodb, SiFirebase, SiSupabase,
  SiGithub, SiVercel, SiNetlify, SiRailway, SiRender, SiPostman
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';

export const portfolioData = {
  personalInfo: {
    name: "Olayiwola Mujeeb",
    title: "Full Stack Developer",
    subtitle: "I build beautiful, scalable, secure web applications using modern technologies for education, healthcare, fintech and enterprise businesses.",
    whatsapp: "08138569514",
    whatsappLink: "https://wa.me/2348138569514",
    email: "olayiwolamujeeb@gmail.com",
    location: "Nigeria",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
  },

  statistics: [
    { label: "Projects Completed", value: 25, suffix: "+" },
    { label: "Technologies", value: 15, suffix: "+" },
    { label: "Happy Clients", value: 20, suffix: "+" },
    { label: "Years Experience", value: 3, suffix: "+" }
  ],

  skills: [
    {
      category: "Frontend",
      items: [
        { name: "HTML5", icon: FaHtml5, color: "text-[#E34F26]" },
        { name: "CSS3", icon: FaCss3Alt, color: "text-[#1572B6]" },
        { name: "JavaScript", icon: FaJsSquare, color: "text-[#F7DF1E]" },
        { name: "React", icon: FaReact, color: "text-[#61DAFB]" },
        { name: "Vue", icon: FaVuejs, color: "text-[#4FC08D]" },
        { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#06B6D4]" }
      ]
    },
    {
      category: "Backend",
      items: [
        { name: "Laravel", icon: FaLaravel, color: "text-[#FF2D20]" },
        { name: "Express.js", icon: SiExpress, color: "text-[#000000]" },
        { name: "REST APIs", icon: FaServer, color: "text-[#10B981]" }
      ]
    },
    {
      category: "Database",
      items: [
        { name: "MySQL", icon: SiMysql, color: "text-[#4479A1]" },
        { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]" },
        { name: "Firebase", icon: SiFirebase, color: "text-[#FFCA28]" },
        { name: "Supabase", icon: SiSupabase, color: "text-[#3ECF8E]" }
      ]
    },
    {
      category: "Deployment",
      items: [
        { name: "GitHub", icon: SiGithub, color: "text-[#181717]" },
        { name: "Vercel", icon: SiVercel, color: "text-[#000000]" },
        { name: "Netlify", icon: SiNetlify, color: "text-[#00C7B7]" },
        { name: "Railway", icon: SiRailway, color: "text-[#0B0D0E]" },
        { name: "Render", icon: SiRender, color: "text-[#46E3B7]" }
      ]
    },
    {
      category: "Developer Tools",
      items: [
        { name: "Git", icon: FaGitAlt, color: "text-[#F05032]" },
        { name: "Postman", icon: SiPostman, color: "text-[#FF6C37]" },
        { name: "VS Code", icon: VscCode, color: "text-[#007ACC]" }
      ]
    }
  ],

  projects: [
    {
      title: "Hospital Management System",
      description: "A comprehensive digital healthcare solution designed to optimize hospital operations, improve patient care, and streamline clinical and administrative workflows.",
      stack: ["Laravel", "MySQL", "Tailwind"],
      features: [
        "Patient Registration",
        "Doctor Dashboard",
        "Billing",
        "Appointment Scheduling",
        "Medical Records"
      ],
      imagePrompt: "A sleek, clean hospital management system dashboard showing analytics, medical calendars, and patient profiles, premium design, SaaS UI, high resolution"
    },
    {
      title: "School Portal",
      description: "An all-in-one educational platform that connects students, teachers, and administrators, facilitating online learning, grading, and school fee management.",
      stack: ["React", "Laravel", "MySQL"],
      features: [
        "Student Dashboard",
        "Result Checker",
        "CBT",
        "Attendance",
        "Fee Payment"
      ],
      imagePrompt: "A premium school portal interface showing online exam results, study schedules, and an interactive student dashboard, modern clean UI"
    },
    {
      title: "Car Rental System",
      description: "A dynamic vehicle booking platform featuring automated fleet tracking, custom driver assignments, and integrated checkout operations.",
      stack: ["React", "Express", "MongoDB"],
      features: [
        "Vehicle Booking",
        "Driver Management",
        "Reservation",
        "Payment Tracking"
      ],
      imagePrompt: "A premium car rental mobile and web dashboard displaying luxury car listings, real-time map reservation, and booking calendar, high-end design"
    },
    {
      title: "Course Catalogue",
      description: "An elegant educational resource directory offering structured course filtering, faculty profiles, and departmental syllabus listings.",
      stack: ["Vue", "Laravel", "MySQL"],
      features: [
        "Faculty",
        "Departments",
        "Search",
        "Course Details"
      ],
      imagePrompt: "A minimal course catalogue web page displaying catalog grids, filters, and detailed syllabus details, Apple-like web layout"
    },
    {
      title: "SafePay Community",
      description: "A secure, decentralized financial savings platform allowing local communities to create joint wallets, automate savings contributions, and audit transactions.",
      stack: ["React", "Express", "MongoDB"],
      features: [
        "Community Savings",
        "Wallet",
        "Transactions",
        "Contributions",
        "Payment Records"
      ],
      imagePrompt: "A high-end fintech wallet dashboard displaying saving pools, transaction graphs, and financial records, premium sleek interface"
    }
  ],

  experience: [
    {
      title: "Responsive Web Design",
      role: "Lead Interface Engineer",
      period: "2023 - Present",
      description: "Designing beautiful, device-agnostic layouts that scale from 320px screens up to 4K displays with zero performance degradation."
    },
    {
      title: "Cloud Deployment",
      role: "DevOps & Cloud Specialist",
      period: "2023 - Present",
      description: "Setting up continuous delivery pipelines on Vercel, Netlify, Railway, and Render with automated testing and SSL enforcement."
    },
    {
      title: "Authentication",
      role: "Security Architect",
      period: "2024 - Present",
      description: "Implementing secure identity flows including JWT, multi-factor authentication, session management, and OAuth."
    },
    {
      title: "REST API Development",
      role: "API Engineer",
      period: "2024 - Present",
      description: "Designing fast, RESTful API endpoints with structured documentation, proper error states, and optimized serialization."
    },
    {
      title: "Database Architecture",
      role: "Data Architect",
      period: "2024 - Present",
      description: "Structuring highly efficient relational MySQL schemas and flexible MongoDB collections with proper indexes and relations."
    },
    {
      title: "Backend Development",
      role: "Systems Developer",
      period: "2025 - Present",
      description: "Building scalable backend server applications using Laravel and Express.js, featuring job queues, caching, and mail systems."
    },
    {
      title: "Frontend Development",
      role: "React & UI Specialist",
      period: "2025 - Present",
      description: "Developing responsive frontend architectures with React, Vue, and Tailwind CSS. Implementing complex Framer Motion interactions."
    }
  ],

  workflow: [
    { name: "Discover", desc: "Understanding the problem, stakeholder goals, and defining product requirements." },
    { name: "Research", desc: "Competitor analysis, technology feasibility, and selecting the optimal stack." },
    { name: "Design", desc: "Crafting modern layouts, wireframes, user journeys, and component architecture." },
    { name: "Development", desc: "Writing clean, modular, and type-safe code using best practices." },
    { name: "Testing", desc: "Validating API payloads, frontend responsiveness, and unit testing code blocks." },
    { name: "Deployment", desc: "Configuring production hosting, CI/CD pipelines, and environment variables." },
    { name: "Maintenance", desc: "Monitoring server health, performance audits, and shipping feature updates." }
  ],

  techStackLogos: [
    { name: "React", icon: FaReact, color: "text-[#61DAFB]" },
    { name: "Vue", icon: FaVuejs, color: "text-[#4FC08D]" },
    { name: "Laravel", icon: FaLaravel, color: "text-[#FF2D20]" },
    { name: "Express", icon: SiExpress, color: "text-[#000000]" },
    { name: "MySQL", icon: SiMysql, color: "text-[#4479A1]" },
    { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]" },
    { name: "Firebase", icon: SiFirebase, color: "text-[#FFCA28]" },
    { name: "Supabase", icon: SiSupabase, color: "text-[#3ECF8E]" },
    { name: "GitHub", icon: SiGithub, color: "text-[#181717]" },
    { name: "Vercel", icon: SiVercel, color: "text-[#000000]" },
    { name: "Netlify", icon: SiNetlify, color: "text-[#00C7B7]" },
    { name: "Railway", icon: SiRailway, color: "text-[#0B0D0E]" },
    { name: "Render", icon: SiRender, color: "text-[#46E3B7]" },
    { name: "Postman", icon: SiPostman, color: "text-[#FF6C37]" }
  ],

  whyHireMe: [
    {
      title: "Modern UI",
      description: "Stunning, Apple-inspired developer aesthetics that focus on typography, white space, and pixel-perfect element alignments.",
      icon: FaPaintBrush
    },
    {
      title: "Responsive Design",
      description: "Tailored to look perfect on small screens, tablets, standard laptops, big monitors, and massive 4K visual displays.",
      icon: FaMobileAlt
    },
    {
      title: "Secure Backend",
      description: "Rigorous safety checks including SQL injection prevention, CSRF validation, proper authorization checks, and secure sessions.",
      icon: FaShieldAlt
    },
    {
      title: "Scalable Architecture",
      description: "Clean folder structures and modular components that grow seamlessly from minimal MVPs to large multi-tenant platforms.",
      icon: FaCode
    },
    {
      title: "Performance Optimization",
      description: "Fast loading times with lazy-loaded components, optimized image formats, code splitting, and zero render blocking.",
      icon: FaRocket
    },
    {
      title: "Clean Maintainable Code",
      description: "Self-documenting, well-formatted scripts written using strict naming patterns and modular principles for easy collaboration.",
      icon: FaCheckCircle
    }
  ]
};
