export const myProjects = [
  {
    id: 1,
    category: "Backend",
    title: "Authentication & Authorization System",
    description:
      "A robust and secure backend API built with Express and TypeScript to handle modern authentication flows and role-based authorization.",
    subDescription: [
      "Implemented JWT-based authentication using secure HttpOnly cookies for refresh tokens and JSON payloads for access tokens to prevent client-side token exposure.",
      "Developed a token rotation and revocation system utilizing a database-stored token version to support multi-device logouts and active session invalidation.",
      "Integrated Google OAuth 2.0 via google-auth-library, enabling seamless single sign-on (SSO) and automatic account creation for verified Google users.",
      "Built an email verification pipeline and a 15-minute expiring password reset workflow using Nodemailer with SHA-256 hashed tokens.",
      "Enforced request validation and payload sanitization using Zod schemas alongside custom RBAC middlewares for user and admin privileges on MongoDB.",
    ],
    href: "https://github.com/Raditdwipratomo/auth-express",
    logo: "",
    image: "/assets/projects/auth-api.svg",
    tags: [
      { id: 1, name: "Express.js", path: "/assets/logos/Express.svg" },
      { id: 2, name: "TypeScript", path: "/assets/logos/typescript.svg" },
      { id: 3, name: "MongoDB", path: "/assets/logos/mongodb.svg" },
      { id: 4, name: "JWT", path: "/assets/logos/jwt.svg" },
      { id: 5, name: "Google OAuth", path: "/assets/logos/google.svg" },
      { id: 6, name: "Zod", path: "/assets/logos/zod.svg" },
    ],
  },
  {
    id: 2,
    category: "Full-Stack",
    title: "Employee Management System",
    description:
      "A comprehensive web-based HR and employee management platform built with Laravel to streamline daily workforce operations.",
    subDescription: [
      "Implemented session-based authentication with role-based access control (RBAC) supporting Admin, Manager, and Employee roles.",
      "Developed an attendance system enabling daily check-in and check-out tracking, location logging, and automatic work-hour calculations.",
      "Built a leave request workflow featuring automated working day calculations, approval pipelines, and Excel/CSV report exports.",
      "Integrated a payroll management system that calculates net salaries based on allowances and deductions and generates digital payslips.",
      "Designed a responsive interface using Laravel Blade templates styled with Tailwind CSS, backed by MySQL and SQLite.",
    ],
    href: "https://github.com/Raditdwipratomo/manajemen-karyawan",
    logo: "",
    image: "/assets/projects/manajemen-karyawan.png",
    tags: [
      { id: 1, name: "PHP", path: "/assets/logos/PHP.svg" },
      { id: 2, name: "Laravel", path: "/assets/logos/Laravel.svg" },
      { id: 3, name: "MySQL", path: "/assets/logos/mysql.svg" },
      { id: 4, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 3,
    category: "AI",
    title: "ExpenseTracker AI",
    description:
      "An AI-powered financial companion and expense tracking web application for logging transactions, analyzing budgets, and receiving tailored financial advice.",
    subDescription: [
      "Designed a responsive and interactive dashboard with Next.js App Router, Tailwind CSS, and Chart.js for real-time spending visualization.",
      "Developed transaction CRUD workflows leveraging Next.js Server Actions and Prisma ORM connected to PostgreSQL.",
      "Integrated Clerk for user authentication and automatic profile synchronization with the database.",
      "Implemented an AI financial advisor via OpenRouter/DeepSeek to categorize expenses automatically and answer budget questions.",
    ],
    href: "https://github.com/Raditdwipratomo/expense-tracker",
    logo: "",
    image: "/assets/projects/expense-tracker.png",
    tags: [
      { id: 1, name: "Next.js", path: "/assets/logos/nextjs.svg" },
      { id: 2, name: "Prisma", path: "/assets/logos/prisma.svg" },
      { id: 3, name: "PostgreSQL", path: "/assets/logos/postgree.svg" },
      { id: 4, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 5, name: "Clerk", path: "/assets/logos/clerk.svg" },
    ],
  },
  {
    id: 4,
    category: "Full-Stack",
    title: "FavLib",
    description:
      "A full-stack book cataloging and sharing web application that lets users discover new reads, search books, and publish personal reviews with purchase links.",
    subDescription: [
      "Designed a dark-themed responsive UI using React, React Router 7, and Tailwind CSS v4.",
      "Built a RESTful API with Express.js and Mongoose to manage book catalog records, search queries, and user reviews.",
      "Implemented JWT user authentication with HttpOnly cookies and bcrypt password hashing.",
      "Integrated Cloudinary for cloud storage and dynamic book cover image uploads, alongside Zustand and Axios on the client.",
    ],
    href: "https://github.com/Raditdwipratomo/bookapp",
    logo: "",
    image: "/assets/projects/bookapp.png",
    tags: [
      { id: 1, name: "React", path: "/assets/logos/react.svg" },
      { id: 2, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 3, name: "Node.js", path: "/assets/logos/nodejs.svg" },
      { id: 4, name: "Express.js", path: "/assets/logos/Express.svg" },
      { id: 5, name: "MongoDB", path: "/assets/logos/mongodb.svg" },
      { id: 6, name: "Zustand", path: "/assets/logos/zustand.svg" },
    ],
  },
  {
    id: 5,
    category: "Full-Stack",
    title: "EduTrack",
    description:
      "A learning log platform enabling students to track daily study activities and allowing teachers to monitor progress and provide feedback.",
    subDescription: [
      "Designed a responsive frontend with React, React Router DOM, and Tailwind CSS for cross-device accessibility.",
      "Developed a REST API using Node.js and Express to handle student logs, teacher reviews, and application routing.",
      "Implemented role-based access control with JWT authentication and bcrypt password hashing for student and teacher accounts.",
      "Integrated a MySQL database to store structured user profiles, daily learning notes, and teacher feedback.",
    ],
    href: "https://github.com/Raditdwipratomo/proyek-lomba",
    logo: "",
    image: "/assets/projects/edutrack.png",
    tags: [
      { id: 1, name: "React", path: "/assets/logos/react.svg" },
      { id: 2, name: "Express.js", path: "/assets/logos/Express.svg" },
      { id: 3, name: "MySQL", path: "/assets/logos/mysql.svg" },
      { id: 4, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 6,
    category: "Full-Stack",
    title: "NutriStunting",
    description:
      "A child nutrition and stunting monitoring web platform helping parents track anthropometric growth, Z-score indicators, meal plans, and stimulation guides.",
    subDescription: [
      "Built an interactive child health dashboard displaying height, weight, head circumference, upper-arm circumference, and Z-score status indicators.",
      "Implemented daily nutrition checklists, weekly meal planning views, allergy tracking, and child profile management in React and Tailwind CSS.",
      "Added curated MPASI recipes and age-based motoric stimulation guides to support early childhood growth monitoring.",
      "Connected the React client to an Express.js REST API and MySQL database for persistent growth records and reminders.",
    ],
    href: "https://github.com/Raditdwipratomo/noting-webapp",
    logo: "",
    image: "/assets/projects/nutristunting.png",
    tags: [
      { id: 1, name: "React", path: "/assets/logos/react.svg" },
      { id: 2, name: "Express.js", path: "/assets/logos/Express.svg" },
      { id: 3, name: "MySQL", path: "/assets/logos/mysql.svg" },
      { id: 4, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 7,
    category: "AI",
    title: "AI Interview Prep Web Application",
    description:
      "An AI-powered interview preparation platform that generates role-specific Q&A sessions, expandable answers, and concept deep-dives for developers.",
    subDescription: [
      "Built a responsive Single Page Application with React and Tailwind CSS featuring role-tailored interview sets and interactive accordion Q&A cards.",
      "Developed an Express.js backend API to manage user authentication, saved interview sessions, and AI-generated technical explanations.",
      "Added deep-dive concept panels with formatted code snippets so learners can explore topics directly from any interview question.",
    ],
    href: "https://github.com/Raditdwipratomo/interview-prep-ai",
    logo: "",
    image: "/assets/projects/interview-prep.png",
    tags: [
      { id: 1, name: "React", path: "/assets/logos/react.svg" },
      { id: 2, name: "Express.js", path: "/assets/logos/Express.svg" },
      { id: 3, name: "JavaScript", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 8,
    category: "AI",
    title: "AI Resume Critiquer",
    description:
      "An AI-powered web application that parses uploaded resumes and delivers structured, constructive feedback tailored to target job roles.",
    subDescription: [
      "Built an interactive upload and analysis interface using Streamlit for PDF and TXT resumes.",
      "Integrated the Groq API with Llama 3.1 for fast, role-aligned resume evaluation.",
      "Implemented PDF and plain-text content extraction using PyPDF2 with prompts focused on clarity, skills presentation, and job fit.",
    ],
    href: "https://github.com/Raditdwipratomo/resume-critique",
    logo: "",
    image: "/assets/projects/resume-critiq.png",
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/python.svg" },
      { id: 2, name: "Git", path: "/assets/logos/git.svg" },
      { id: 3, name: "Streamlit", path: "/assets/logos/Streamlit.svg" },
    ],
  },
  {
    id: 9,
    category: "Full-Stack",
    title: "Simple E-Commerce with Stripe",
    description:
      "A modern e-commerce storefront built with Next.js and Stripe, featuring a persistent shopping cart, product detail views, and Stripe Checkout.",
    subDescription: [
      "Designed a responsive storefront UI using Next.js App Router, TypeScript, and Tailwind CSS.",
      "Implemented persistent global cart state using Zustand with local storage middleware.",
      "Fetched product catalogs and pricing dynamically from the Stripe API on the server and wired checkout sessions via Next.js Server Actions.",
    ],
    href: "https://simple-ecommerce-with-stripe.vercel.app/",
    logo: "",
    image: "/assets/projects/next-ecommerce.png",
    tags: [
      { id: 1, name: "Next.js", path: "/assets/logos/nextjs.svg" },
      { id: 2, name: "Stripe", path: "/assets/logos/stripe.svg" },
      { id: 3, name: "Zustand", path: "/assets/logos/zustand.svg" },
      { id: 4, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 5, name: "TypeScript", path: "/assets/logos/typescript.svg" },
    ],
  },
  {
    id: 10,
    category: "Frontend",
    title: "Hilink",
    description:
      "A responsive landing page for an outdoor adventure and camping application showcasing trail navigation, campsite listings, and trip scheduling.",
    subDescription: [
      "Built with Next.js App Router, React, TypeScript, and Tailwind CSS for fast rendering and mobile-first responsiveness.",
      "Created modular UI sections for campsite showcases, offline map guidance, AR trail previews, and download calls-to-action.",
    ],
    href: "https://travel-app-ten-jade.vercel.app/",
    logo: "",
    image: "/assets/projects/hilink.png",
    tags: [
      { id: 1, name: "Next.js", path: "/assets/logos/nextjs.svg" },
      { id: 2, name: "React", path: "/assets/logos/react.svg" },
      { id: 3, name: "TypeScript", path: "/assets/logos/typescript.svg" },
      { id: 4, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 11,
    category: "Frontend",
    title: "VirtualR",
    description:
      "A landing page for a Virtual Reality developer build platform highlighting workflow tools, feature previews, and tiered pricing plans.",
    subDescription: [
      "Built with React 19, Vite, and Tailwind CSS v4 featuring gradient accents and a sleek dark aesthetic.",
      "Structured modular sections for Hero, Feature Highlights with Lucide icons, Workflow, Pricing Plans, Testimonials, and Footer.",
    ],
    href: "https://virtual-r-red.vercel.app/",
    logo: "",
    image: "/assets/projects/virtualr.png",
    tags: [
      { id: 1, name: "React", path: "/assets/logos/react.svg" },
      { id: 2, name: "Vite", path: "/assets/logos/vitejs.svg" },
      { id: 3, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "JavaScript", path: "/assets/logos/javascript.svg" },
      { id: 5, name: "Lucide React", path: "/assets/logos/lucide-react.svg" },
    ],
  },
  {
    id: 12,
    category: "Frontend",
    title: "Monks Estate",
    description:
      "A real estate landing page designed to showcase property listings, buyer/renter services, agent stats, and client insights.",
    subDescription: [
      "Developed a responsive web interface using React, Vite, Tailwind CSS, and DaisyUI.",
      "Built property category grids, statistics counters, a mobile slide-over drawer, and newsletter signup sections.",
    ],
    href: "https://real-estate-landing-page-three-flax.vercel.app/",
    logo: "",
    image: "/assets/projects/real-estate.png",
    tags: [
      { id: 1, name: "React", path: "/assets/logos/react.svg" },
      { id: 2, name: "Vite", path: "/assets/logos/vitejs.svg" },
      { id: 3, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "DaisyUI", path: "/assets/logos/daisyui.svg" },
    ],
  },
];

export const mySocials = [
  {
    name: "GitHub",
    href: "https://github.com/Raditdwipratomo",
    icon: "/assets/socials/github.svg",
  },
  {
    name: "WhatsApp",
    href: `https://wa.me/6289686899447?text=${encodeURIComponent(
      "Halo Radit,\nSaya ingin berdiskusi lebih lanjut.",
    )}`,
    icon: "/assets/socials/whatsApp.svg",
  },
  {
    name: "Email",
    href: "mailto:raditdwi478@gmail.com",
    icon: "/assets/socials/email.svg",
  },
];

export const experiences = [
  {
    title: "Mentor Specialist – Math & CS",
    job: "Bantukerjaanmu.com (Remote)",
    date: "Aug 2025 - Present",
    contents: [
      "Conducted one-on-one mentoring sessions to help students grasp complex concepts in mathematics and computer science.",
      "Guided learners through programming fundamentals, frontend web development, and structured application logic.",
      "Provided problem-solving coaching in calculus (limits, derivatives, and analytical techniques) and interactive coding sessions.",
    ],
  },
  {
    title: "Fullstack Developer Internship",
    job: "PT Morfogenesis Teknologi Indonesia — POS & Blog",
    date: "Oct 2025 - Jan 2026",
    contents: [
      "Developed and integrated frontend and backend components to enhance application responsiveness and improve user experience.",
      "Implemented automated testing frameworks to increase code reliability and reduce post-deployment defects.",
      "Collaborated with cross-functional teams to align technical solutions with business requirements and optimize delivery timelines.",
      "Refined database schemas and queries to boost data retrieval speed, maintain scalability, and resolve critical production issues.",
    ],
  },
  {
    title: "Freelance Developer",
    job: "Self-Employed",
    date: "Feb 2026 - Present",
    contents: [
      "Architected and delivered full-stack web projects covering authentication systems, REST APIs, database modeling, and responsive UIs.",
      "Built applications across React, Next.js, TypeScript, Express.js, Laravel, PostgreSQL, MySQL, and MongoDB.",
    ],
  },
];

export const education = {
  institution: "Bina Sarana Informatika University",
  degree: "Bachelor of Information System",
  period: "2024 – 2028",
  location: "Tangerang, Indonesia",
};

export const certificates = [
  {
    title: "Foundations of Coding Full-Stack",
    issuer: "Microsoft",
    category: "Full-Stack",
  },
  {
    title: "Introduction to Web Development",
    issuer: "Microsoft",
    category: "Web",
  },
  {
    title: "Programming with JavaScript",
    issuer: "Meta",
    category: "JavaScript",
  },
  {
    title: "JavaScript (Basic)",
    issuer: "HackerRank",
    category: "JavaScript",
  },
  {
    title: "Belajar Backend Pemula dengan JavaScript",
    issuer: "Dicoding",
    category: "Backend",
  },
  {
    title: "Belajar Membuat Front-End Web untuk Pemula",
    issuer: "Dicoding",
    category: "Frontend",
  },
  {
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding",
    category: "Web",
  },
  {
    title: "Belajar Dasar Cloud dan Gen AI di AWS",
    issuer: "Dicoding",
    category: "Cloud & AI",
  },
  {
    title: "Belajar Dasar Structured Query Language (SQL)",
    issuer: "Dicoding",
    category: "Database",
  },
  {
    title: "Belajar Dasar Visualisasi Data",
    issuer: "Dicoding",
    category: "Data",
  },
  {
    title: "Belajar Dasar AI",
    issuer: "Dicoding",
    category: "AI",
  },
  {
    title: "Python Crash Course",
    issuer: "Udemy",
    category: "Python",
  },
];

/**
 * Portfolio Music Player playlist (CC0 1.0 Public Domain via Open Lo-Fi).
 * Add or replace .mp3/.wav/.ogg files inside `public/music/` and update below.
 */
export const favoriteTracks = [
  {
    id: "2-am-debug-loop",
    title: "2 AM Debug Loop",
    artist: "Lo-Fi · Chill Coding",
    src: "/music/2-am-debug-loop.mp3",
    accent: "#7a57db",
  },
  {
    id: "candlelit-at-70-bpm",
    title: "Candlelit at 70 BPM",
    artist: "Jazz Lounge · Piano",
    src: "/music/candlelit-at-70-bpm.mp3",
    accent: "#d6995c",
  },
  {
    id: "saxophone-in-the-rain",
    title: "Saxophone in the Rain",
    artist: "Late Night Jazz",
    src: "/music/saxophone-in-the-rain.mp3",
    accent: "#33c2cc",
  },
  {
    id: "dusk-between-stoops",
    title: "Dusk Between Stoops",
    artist: "Chillhop · Cozy Beats",
    src: "/music/dusk-between-stoops.mp3",
    accent: "#ca2f8c",
  },
];
