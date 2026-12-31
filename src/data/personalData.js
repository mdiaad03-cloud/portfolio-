/*
 * =====================================================================
 * Portfolio of Mohamed Diaa El-Din Samy
 * Computer Science / Information Systems @ Badr University in Assiut
 * Full-Stack Developer (.NET | React | Node.js | MongoDB)
 * =====================================================================
 */

import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaLinkedin,
  FaPython,
  FaDatabase,
  FaShieldAlt,
  FaLaptopCode,
  FaServer,
  FaShoppingCart,
  FaWindows,
  FaGraduationCap,
  FaAward,
  FaTrophy,
} from "react-icons/fa";
import {
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiCplusplus,
  SiJavascript,
  SiHtml5,
  SiDotnet,
  SiRailway,
} from "react-icons/si";

import profilePic from "../assets/profile.jpg";

const PROFILE_IMAGE = profilePic;

const data = {
  name: "Mohamed Diaa El-Din Samy",
  title: "Full-Stack Developer | .NET • React • Node.js • MongoDB",
  id: "2024030095",
  location: "Cairo, Egypt",
  phone: "+201068646465",
  whatsappUrl: "https://wa.me/201068646465?text=Hello%20Mohamed,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!",
  email: "mdiaad03@gmail.com",
  university: "Badr University in Assiut",
  faculty: "Computer Science / Information Systems",
  year: "Third-Year Student",
  gpa: "3.3 / 4.0",
  profileImage: PROFILE_IMAGE,

  hero: {
    title: "Full-Stack Developer (.NET • React • Node.js • MongoDB)",
    subtitle:
      "Engineering robust end-to-end applications, enterprise REST APIs, third-party payment/ERP integrations, and high-performance architectures.",
    ctaProjects: "Explore Projects",
    ctaContact: "Get in Touch",
    ctaCv: "Download CV",
  },

  about: {
    title: "About Me",
    role: "Full-Stack Software Engineer & Competitive Programmer",
    bio: `Full-Stack Developer and third-year Computer Science & Information Systems student at Badr University in Assiut (enrolled since 2024, expected graduation: 2028 • GPA: 3.3).

I bridge the gap between rigorous Computer Science theory and commercial, production-ready software engineering. I specialize in building end-to-end applications using React, Node.js/Express, ASP.NET Core, SQL Server, and MongoDB Atlas.

In production environments, I engineered commercial e-commerce storefronts and executive analytics dashboards, integrating Paymob, InstaPay, Bosta shipping, and automated WhatsApp/email notifications. I also designed enterprise integration flows connecting donation call-center systems with Odoo ERP using Transactional Outbox and Integration Inbox patterns.

Beyond development, I am an ICPC / ECPC-qualified competitive programmer in C++, which instilled in me deep algorithmic thinking, optimal time/memory complexity awareness, and resilience when tackling complex architectural challenges.`,
    highlights: [
      { label: "Academic Standing", value: "3rd Year (GPA 3.3)" },
      { label: "Competitive Programming", value: "ECPC / ICPC Qualifier" },
      { label: "Full-Stack Architecture", value: ".NET & MERN Specialist" },
      { label: "Fellowship Award", value: "DEPI - MCIT Egypt" },
    ],
  },

  /* ── Services Section ────────────────────────────────────────── */
  services: [
    {
      title: "Full-Stack Web Development",
      description:
        "Building fast, reactive, responsive web applications from scratch using React, Vite, Tailwind CSS, Node.js/Express, and ASP.NET Core Web APIs.",
      icon: FaLaptopCode,
      logo: "images/logos/react.svg",
      color: "#61DAFB",
      features: ["Custom React & Vite Frontends", "Modular REST API Backends", "State Management & Responsive Design", "Clean Component Architecture"],
    },
    {
      title: "Enterprise API & ERP Integrations",
      description:
        "Designing resilient system-to-system integrations connecting internal workflows with Odoo ERP, payment processors, and automated notifications.",
      icon: FaServer,
      logo: "images/logos/odoo.svg",
      color: "#F59E0B",
      features: ["Transactional Outbox & Inbox Patterns", "Idempotent Event Processing", "Odoo ERP Webhooks & Polling", "Reliable Fault-Tolerant Architectures"],
    },
    {
      title: "Database Architecture & Optimization",
      description:
        "Designing normalized schemas, relational models in Microsoft SQL Server, and document structures in MongoDB Atlas with indexing and ACID compliance.",
      icon: FaDatabase,
      logo: "images/logos/mongodb.png",
      color: "#10B981",
      features: ["SQL Server & MongoDB Atlas", "Schema Normalization & Indexing", "Transaction Management", "High-Throughput Query Optimization"],
    },
    {
      title: "E-Commerce & Payment Gateways",
      description:
        "End-to-end online store solutions featuring administrative analytics, order tracking, Paymob, InstaPay, cash on delivery, and Bosta shipping API.",
      icon: FaShoppingCart,
      logo: "images/logos/paymob.png",
      color: "#A855F7",
      features: ["Paymob & InstaPay Checkout", "Bosta Shipping API Integration", "Admin Analytics & Profit Tracking", "WhatsApp & Nodemailer Alerts"],
    },
    {
      title: "Application Security & Hardening",
      description:
        "Implementing defense-in-depth security standards to protect users and backend services against OWASP top vulnerabilities.",
      icon: FaShieldAlt,
      logo: "images/logos/owasp.svg",
      color: "#EF4444",
      features: ["Stateless JWT Authentication", "CSRF Protection & bcrypt Hashing", "Role-Based Access Control (RBAC)", "Rate Limiting & SSRF Protections"],
    },
    {
      title: "Desktop Enterprise Software",
      description:
        "Developing stable, offline-capable desktop management systems using C# and .NET Windows Forms integrated directly with Microsoft SQL Server.",
      icon: FaWindows,
      logo: "images/logos/dotnet.svg",
      color: "#0078D4",
      features: ["C# Windows Forms Applications", "ADO.NET & EF Core Persistence", "Custom Financial Reporting", "Relational Local/LAN Databases"],
    },
  ],

  /* ── Skills & Tech Stack ─────────────────────────────────────── */
  skills: [
    { name: "React & Vite", icon: FaReact, color: "#61DAFB", category: "Frontend" },
    { name: "Node.js", icon: FaNodeJs, color: "#68A063", category: "Backend" },
    { name: "Express.js", icon: SiExpress, color: "#FFFFFF", category: "Backend" },
    { name: ".NET / ASP.NET Core", icon: SiDotnet, color: "#512BD4", category: "Backend" },
    { name: "MongoDB Atlas", icon: SiMongodb, color: "#47A248", category: "Database" },
    { name: "SQL Server", icon: FaDatabase, color: "#CC292B", category: "Database" },
    { name: "JavaScript (ES6+)", icon: SiJavascript, color: "#F7DF1E", category: "Languages" },
    { name: "C++ (Algorithmic)", icon: SiCplusplus, color: "#00599C", category: "Languages" },
    { name: "Python", icon: FaPython, color: "#3776AB", category: "Languages" },
    { name: "App Security & JWT", icon: FaShieldAlt, color: "#10B981", category: "Security" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", category: "Frontend" },
    { name: "Docker & Railway", icon: SiRailway, color: "#A855F7", category: "DevOps" },
    { name: "Git & GitHub", icon: FaGitAlt, color: "#F05032", category: "Tools" },
    { name: "HTML5 / CSS3", icon: SiHtml5, color: "#E34F26", category: "Frontend" },
  ],

  /* ── Education Section ───────────────────────────────────────── */
  education: {
    institution: "Badr University in Assiut (BUA)",
    degree: "Bachelor of Science in Computer Science / Information Systems",
    duration: "2024 – Present (Expected Graduation: 2028)",
    status: "Third-Year Student",
    gpa: "3.3 / 4.0",
    description:
      "Undertaking intensive academic study in Computer Science and Information Systems, mastering the foundational theoretical and practical pillars of software engineering.",
    coreCourses: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (OOP in C++ & Java)",
      "Database Systems & Relational Schema Modeling",
      "Computer Architecture & Digital Logic Design",
      "Operating Systems & Process Management",
      "Discrete Mathematics & Computational Logic",
      "Software Engineering & Agile Methodologies",
      "Computer Networks & Protocols",
    ],
  },

  /* ── Certifications & Achievements ───────────────────────────── */
  certifications: [
    {
      title: "ICPC / ECPC Qualifier - Honorable Mention",
      issuer: "Egyptian Collegiate Programming Contest (ICPC Foundation • Aug 2026)",
      icon: FaTrophy,
      logo: "images/logos/icpc.png",
      certificateUrl: "ICPC_ECPC_Certificate.pdf",
      certificateImage: "images/icpc_certificate.png",
      description:
        "Official qualifier in the prestigious national algorithmic programming contest representing Badr University in Assiut. Awarded Honorable Mention on Day 7 (19 August 2026).",
    },
    {
      title: "CS50 - ITI Certificate",
      issuer: "Information Technology Institute (ITI)",
      icon: FaGraduationCap,
      logo: "images/logos/iti.png",
      certificateUrl: "certificates/ITI_CS50_Understanding_Technology.pdf",
      description:
        "9-hour ITI course on how computers, the internet, multimedia, security, and programming work.",
    },
    {
      title: "Digital Egypt Pioneers Initiative (DEPI) Certificate",
      issuer: "Ministry of Communications and Information Technology (MCIT)",
      icon: FaAward,
      logo: "images/logos/depi.png",
      description:
        "Accredited certification from the Digital Egypt Pioneers Initiative (DEPI) under MCIT in full-stack architecture, clean code standards, and modern React development.",
    },
    {
      title: "Python Training - Microsoft",
      issuer: "Microsoft Online Spring Training Program",
      icon: FaAward,
      logo: "images/logos/microsoft.svg",
      certificateUrl: "images/sprints_python_certificate.png",
      description:
        "Certified training in Python programming, script automation, data structures, and modular system development.",
    },
    {
      title: "AI Foundations",
      issuer: "OpenAI Academy • Dec 2026",
      icon: FaAward,
      logo: "images/logos/openai.svg",
      certificateUrl: "https://oaiacademy.credential.net/7c1b3a02-84a8-4fd5-b1c4-004dc614efda",
      description:
        "Covers large language models, prompt writing, context setting, output evaluation, and responsible AI use.",
    },
    {
      title: "AWS SimuLearn: AI Practitioner",
      issuer: "Amazon Web Services (AWS) • Dec 2026",
      icon: FaAward,
      logo: "images/logos/aws.svg",
      certificateUrl: "https://www.credly.com/badges/e50653c8-f7e0-4376-8969-92ff395b6f4d",
      description:
        "Training badge for AWS generative AI and AI practitioner fundamentals, issued through Credly.",
    },
    {
      title: "Introduction to Generative AI",
      issuer: "Google • Dec 2026",
      icon: FaAward,
      logo: "images/logos/google.svg",
      certificateUrl: "https://www.skills.google/public_profiles/9aa0d971-13ee-49f6-942d-a8dec7bc380b/badges/30306296",
      description:
        "Completion badge from Google Skills on what generative AI is and how it is applied.",
    },
    {
      title: "AI Literacy",
      issuer: "MCIT x Microsoft • Jun 2026",
      icon: FaAward,
      logo: "images/logos/microsoft.svg",
      certificateUrl: "certificates/MCIT_AI_Literacy.pdf",
      description:
        "AI fundamentals course completed through MCIT's AI Empower Yourself program.",
    },
    {
      title: "Intro to AI Ethics",
      issuer: "Kaggle • Dec 2026",
      icon: FaAward,
      logo: "images/logos/kaggle.png",
      certificateUrl: "https://www.kaggle.com/learn/certification/mohameddiaa2026/intro-to-ai-ethics",
      description:
        "Practical course on designing AI systems that are fair and responsible.",
    },
    {
      title: "Python",
      issuer: "Kaggle • Dec 2026",
      icon: FaPython,
      logo: "images/logos/kaggle.png",
      certificateUrl: "https://www.kaggle.com/learn/certification/mohameddiaa2026/python",
      description:
        "Hands-on Python course covering functions, data types, loops, and external libraries.",
    },
    {
      title: "Intro to Programming",
      issuer: "Kaggle • Dec 2026",
      icon: FaAward,
      logo: "images/logos/kaggle.png",
      certificateUrl: "https://www.kaggle.com/learn/certification/mohameddiaa2026/intro-to-programming",
      description:
        "Programming fundamentals in Python, from variables and functions to conditions and lists.",
    },
    {
      title: "English Language Course",
      issuer: "Badr University in Assiut (BUA) • 2025/2026",
      icon: FaAward,
      logo: "images/logos/bua.png",
      certificateUrl: "certificates/BUA_English_Language_Course.pdf",
      description:
        "Completed the integrated levels of the English language course at the university's Languages & Training Center.",
    },
  ],

  /* ── Work Experience ─────────────────────────────────────────── */
  workExperience: [
    {
      role: "Full-Stack Developer",
      company: "C2A LAP",
      logo: "images/logos/c2a.png",
      period: "Apr 2026 – Present",
      type: "Commercial Production Platform",
      points: [
        "Developed and actively maintain a laptop e-commerce platform with a React/Vite storefront and an administrative analytics dashboard.",
        "Built executive dashboard analytics to clarify where money is spent, monitor sales and profit flows, and support faster business decision-making.",
        "Engineered backend REST API modules for authentication, users, products, sales, online orders, shipping, and storefront settings using Node.js & Express.js.",
        "Implemented real-time product filtration, cart, checkout, order tracking, and dark/light themes.",
        "Integrated Paymob, InstaPay, cash on delivery, Bosta shipping API, automated WhatsApp notifications (UltraMsg), and Nodemailer alerts.",
        "Supported Excel inventory import/export and batch order operations for seamless store management.",
        "Hardened system security with JWT authentication, CSRF protection, password hashing (bcrypt), RBAC, rate limiting, input sanitization, and SSRF protections deployed on Railway.",
      ],
    },
    {
      role: "System & Integration Architect",
      company: "Donation Call-Center & Odoo ERP Integration",
      logo: "images/logos/odoo.svg",
      period: "Jul 2026 – Oct 2026",
      type: "Enterprise Integration Project",
      points: [
        "Designed and implemented an integration flow connecting a donation call-center system with Odoo ERP using Transactional Outbox and Integration Inbox patterns.",
        "Defined REST API contracts for batched event polling and acknowledgement, with event IDs, semantic versioning, and idempotent processing.",
        "Engineered robust handling for failed and out-of-order events with retry queues.",
        "Designed atomic bank-deposit allocation across multiple receipts to ensure financial consistency.",
      ],
    },
  ],

  /* ── Professional Training & Internships ─────────────────────── */
  training: [
    {
      role: "Full-Stack Software Fellow",
      organization: "Digital Egypt Pioneers Initiative (DEPI) - Round 5",
      logo: "images/logos/depi.png",
      period: "Jun 2026",
      badge: "DEPI Fellowship",
      description:
        "Selected for the Ministry of Communications & IT (MCIT) fellowship (AST track) covering enterprise web architectures, clean code design patterns, full-stack technologies, and Agile/Scrum.",
    },
    {
      role: "Enterprise Banking Systems Trainee",
      organization: "National Bank of Egypt (NBE)",
      logo: "images/logos/nbe.png",
      period: "Jan 2025",
      badge: "Banking Infrastructure",
      description:
        "Gained direct, hands-on exposure to enterprise banking IT systems, mission-critical financial database security, transactional integrity, regulatory compliance, and banking workflows.",
    },
    {
      role: "Software & Telecommunications Trainee",
      organization: "Orascom",
      period: "Aug 2024",
      badge: "Telecom Infrastructure",
      description:
        "Extensive industry training covering large-scale telecommunications infrastructure, network operations, cloud communication protocols, and modern enterprise software practices.",
    },
    {
      role: "Technical Integration Trainee",
      organization: "El Orman Charity Association",
      logo: "images/logos/orman.png",
      logoPadding: "p-0.5",
      period: "Summer 2024 & Summer 2026",
      badge: "ERP & Systems",
      description:
        "Specialized training in integration design between call-center donation software and Odoo ERP, REST API event processing, and automated bank-deposit allocation workflows.",
    },
  ],

  /* ── Featured Projects ────────────────────────────────────────── */
  projects: [
    {
      id: "c2a-lap",
      name: "Laptop E-Commerce & Admin Analytics Platform",
      category: "Full-Stack Web App",
      badge: "Production Platform",
      period: "Apr 2026 – Present",
      description:
        "Commercial laptop e-commerce platform and executive administrative dashboard. Provides real-time analytics on sales, expense tracking, and profit margins. Features multi-method checkout (Paymob, InstaPay, COD), Bosta shipping, WhatsApp notifications, and Railway deployment.",
      keyFeatures: [
        "React & Vite storefront with real-time product search and responsive UI",
        "Administrative dashboard tracking revenue, expenses, stock, and live profit flows",
        "Automated Paymob & InstaPay payment verification and Bosta shipping dispatch",
        "Automated WhatsApp (UltraMsg) and email notifications for order lifecycle",
        "Applied JWT, CSRF, RBAC, bcrypt, rate limiting, and SSRF protections on Railway",
      ],
      github: "https://github.com/mdiaad03-cloud/C2A-LAP-V1.1",
      tags: ["React", "Vite", "Node.js", "Express", "MongoDB", "Paymob", "Bosta API", "Railway"],
      masterclassUrl: "https://mdiaad03-cloud.github.io/masterclass/",
      presentationUrl: "https://mdiaad03-cloud.github.io/masterclass/",
      presentationSlides: [
        { id: 1, src: "slides/Slide1.JPG", title: "Showcase Overview" },
        { id: 2, src: "slides/Slide2.JPG", title: "C2A MERN Architecture" },
        { id: 3, src: "slides/Slide3.JPG", title: "Server Bootstrap & Ports" },
        { id: 4, src: "slides/Slide4.JPG", title: "API Security & Rate Limits" },
        { id: 5, src: "slides/Slide5.JPG", title: "Bento Grid System" },
        { id: 6, src: "slides/Slide6.JPG", title: "Framer Motion Animations" },
        { id: 7, src: "slides/Slide7.JPG", title: "Engineering Philosophy" },
      ],
    },
    {
      id: "smart-cafe",
      name: "Smart Cafe — QR Table Ordering & Cafe Operations Platform",
      category: "Full-Stack Web App",
      badge: "DEPI Graduation Project",
      period: "Nov 2026 – Present",
      description:
        "QR-based table ordering and cafe operations platform built for the Digital Egypt Pioneers Initiative (DEPI). Guests scan a table QR code to open a shared live cart, place and pay for orders, and track their status, while baristas manage incoming orders from a live dashboard. Built with a Spring Boot REST API and a React 19 frontend.",
      keyFeatures: [
        "QR code per table opening a session-based menu with category filters",
        "Collaborative shared table cart where multiple guests add items to one order",
        "Order placement, payment flow, and real-time order status tracking",
        "Live barista dashboard for managing incoming orders",
        "Table reservations and printable QR codes for every table",
        "Java 17 & Spring Boot layered architecture (controllers, services, JPA repositories) with SQL Server / PostgreSQL",
      ],
      github: "https://github.com/mdiaad03-cloud/SmartCafe",
      tags: ["Java 17", "Spring Boot", "React 19", "Vite", "Tailwind CSS", "PostgreSQL", "REST APIs", "Docker"],
    },
    {
      id: "ml-capstone",
      name: "Machine Learning Capstone — Stroke & Customer Churn Prediction",
      category: "Data Science & Machine Learning",
      badge: "ML Pipeline",
      period: "Spring 2026",
      description:
        "End-to-end machine learning pipeline on two real-world datasets: Cerebral Stroke (43,400 records, highly imbalanced) and IBM Telco Customer Churn (7,043 records). Covers exploratory data analysis, preprocessing, regression, classification, and clustering, with notebooks runnable directly in Google Colab.",
      keyFeatures: [
        "Exploratory data analysis with correlation heatmaps and distribution plots",
        "Data cleaning, encoding, and scaling for imbalanced healthcare and business data",
        "Regression models: tenure prediction reached R² = 0.87 on Telco Churn",
        "Classification with class balancing: 80% recall on stroke and 82% recall on churn",
        "K-Means customer and patient segmentation evaluated with Silhouette scores",
      ],
      github: "https://github.com/mdiaad03-cloud/ML-Project",
      tags: ["Python", "pandas", "scikit-learn", "Matplotlib", "Seaborn", "Jupyter", "Google Colab"],
    },
    {
      id: "odoo-integration",
      name: "Donation Call-Center & Odoo ERP Integration (.NET Web API)",
      category: "Enterprise Integration & .NET",
      badge: "Architectural Web API",
      period: "Jul 2026 – Oct 2026",
      description:
        "High-reliability enterprise integration bridge connecting donation call centers with Odoo ERP engineered in C# and ASP.NET Core 10 Web API. Uses Transactional Outbox and Integration Inbox patterns to ensure zero data loss during network disruptions, ACID consistency in SQL Server, and idempotent event processing.",
      keyFeatures: [
        "Engineered in C# & ASP.NET Core 10 Web API with clean controller-service architecture",
        "Transactional Outbox pattern in SQL Server with ACID transaction guarantees",
        "Integration Inbox pattern with idempotency hashes preventing duplicate financial records",
        "Batched event polling and leased handshake protocol with semantic versioning",
        "Atomic bank-deposit allocation across multiple donation receipts with strict reconciliation checks",
      ],
      github: "https://github.com/mdiaad03-cloud/donation-odoo-erp-integration",
      tags: [".NET 10", "ASP.NET Core", "C#", "SQL Server", "Odoo ERP", "Outbox Pattern", "Idempotency", "REST APIs"],
    },
    {
      id: "windows-forms",
      name: "C# Windows Forms Enterprise Application",
      category: "Desktop & .NET",
      badge: "Desktop Software",
      period: "Jul 2025 – Oct 2025",
      description:
        "Windows desktop banking & account management software built with C# and Microsoft SQL Server. Features robust CRUD operations, multi-table transactions, database normalization, and custom financial reporting modules for local enterprise operations.",
      keyFeatures: [
        "Clean C# Windows Forms user interface with interactive data grids",
        "Microsoft SQL Server relational database integration with stored procedures",
        "Multi-table transactional operations ensuring ACID guarantees",
        "User role authentication, audit trail logging, and report exports",
      ],
      github: "https://github.com/mdiaad03-cloud/csharp-windows-forms-banking",
      tags: ["C#", ".NET", "Windows Forms", "SQL Server", "ADO.NET", "Database Design"],
    },
    {
      id: "ecpc-engine",
      name: "ICPC / ECPC Competitive Programming & Problem Solving",
      category: "Competitive Programming",
      badge: "ICPC 2026 Qualifier",
      period: "2024 – Present",
      description:
        "Official qualifier in the Egyptian Collegiate Programming Contest (ECPC / ICPC Foundation) representing Badr University in Assiut. Awarded Honorable Mention on August 19, 2026 (Day 7). Rigorous competitive problem-solving track in modern C++ covering advanced graph algorithms, dynamic programming, segment trees, and mathematical optimization evaluated under sub-second execution limits.",
      keyFeatures: [
        "Official Certificate of Achievement - Honorable Mention (Day 7, 19 August 2026)",
        "Advanced graph theory: Dijkstra, Bellman-Ford, Floyd-Warshall, BFS/DFS, Minimum Spanning Tree",
        "Dynamic programming algorithms with state compression and memoization",
        "Advanced data structures: Segment Trees, Fenwick Trees, Disjoint Set Union (DSU)",
        "Strict time and memory complexity optimization under ICPC competition standards",
      ],
      github: null,
      certificateUrl: "ICPC_ECPC_Certificate.pdf",
      certificateImage: "images/icpc_certificate.png",
      certificateTitle: "The 2026 ICPC ECPC Qualifications - Honorable Mention",
      certificateDate: "19 August 2026",
      isCompetition: true,
      tags: ["C++ 17/20", "Algorithms", "Data Structures", "ICPC Qualifier", "ECPC 2026", "Honorable Mention"],
    },
  ],

  /* ── Socials ─────────────────────────────────────────────────── */
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/mdiaad03-cloud",
      icon: FaGithub,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/mohamed-diaa-dev/",
      icon: FaLinkedin,
    },
  ],

  /* ── Contact ─────────────────────────────────────────────────── */
  contact: {
    headline: "Have an Ambitious Project or Engineering Role?",
    subheadline:
      "I'm available for Full-Stack development positions, enterprise system integrations, and freelance contracts. Let's discuss your roadmap.",
    email: "mdiaad03@gmail.com",
    phone: "+201068646465",
    whatsapp: "+201068646465",
    location: "Cairo, Egypt",
    availability: "Available for Full-Stack Roles, Enterprise Integrations & Contracts",
    responseTime: "Guaranteed reply within 24 hours",
  },
};

export default data;


