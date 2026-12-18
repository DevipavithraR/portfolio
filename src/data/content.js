/**
 * ============================================================================
 *  CONTENT — every string on the site, sourced exclusively from
 *  Devi_Pavithra_R_Resume.pdf. No invented facts, metrics, links or claims.
 *  Link URLs (GitHub / LinkedIn) point to the real profiles.
 * ============================================================================
 */

export const identity = {
  name: 'Devi Pavithra R',
  firstName: 'Devi',
  lastName: 'Pavithra R',
  initials: 'DP',
  title: 'Full Stack Developer',
  tagline: 'Web, Mobile & AI-Integrated Systems',
  location: 'Tenkasi, Tamil Nadu, India',
  email: 'devipavithra12603@gmail.com',
  phone: '+91 9487801101',
  availability: 'Open to opportunities',
  links: {
    github: 'https://github.com/DevipavithraR',
    linkedin: 'https://www.linkedin.com/in/devi-pavithra-r/',
  },
}

export const heroStats = [
  { value: 2, suffix: '+', label: 'Years of professional experience, including internship' },
  { value: 14, suffix: '+', label: 'Projects delivered from scratch to deployment' },
  { value: 9, suffix: '', label: 'Patient-service modules in one hospital tool' },
  { value: 87, suffix: '%', label: 'Postgraduate score — Master of Computer Science' },
]

// Professional summary (verbatim restructuring of the resume summary)
export const about = {
  heading: 'Engineering dependable systems, end to end',
  paragraphs: [
    'Results-driven Full Stack Developer with 2+ years of experience (including internship) designing, developing, and deploying scalable web, mobile and AI-integrated applications.',
    'Proficient in React, Angular, Node.js, NestJS, Python, Kotlin (Quarkus) and .NET, with hands-on Android development using Kotlin, Jetpack Compose and Flutter. Skilled in microservices and micro-frontend architecture, REST and event-driven APIs (Kafka, WebSockets), and database design with MySQL, PostgreSQL and MongoDB. Experienced in AI and computer-vision systems, payment integrations, and CI/CD with Docker and Kubernetes deployments.',
    'Experienced in AI-assisted software development — using AI coding agents including Claude Code, Cursor, Codex, Windsurf, and Antigravity for code generation, existing-code enhancement, structured prompt-driven development, and manual code verification.',
    'Known for clean architecture, scalable design patterns, and independently managing complex systems across diverse domains.',
  ],
  highlights: [
    'Full Stack Development & Software Architecture Understanding',
    'Problem Solving & Analytical Thinking',
    'Quick Learning Ability & Adaptability to New Technologies',
    'REST API Development & Database Design',
    'Team Collaboration & Agile Development',
    'Language-Agnostic Development Mindset',
  ],
}

// ---------------------------------------------------------------- Experience
export const experience = [
  {
    role: 'Full Stack Developer',
    company: 'Arffy Technologies',
    place: 'Idaikal',
    period: 'Jun 2025 — Present',
    startYear: 2025,
    points: [
      'Independently developed scalable web and mobile applications from scratch through deployment using React.js, Angular JS, Python, .NET, and Node.js.',
      'Owned end-to-end architecture across Microservices and Micro Frontend systems, ensuring modular and scalable application design.',
      'Built and shipped Android applications from the ground up using Kotlin and Flutter, integrating REST APIs via Retrofit.',
      'Designed, optimized, and deployed MySQL and PostgreSQL databases, implementing complete CI/CD pipelines and Docker-based deployments.',
      'Collaborated across UI/UX, QA, and DevOps teams while independently owning full product delivery from concept to release.',
    ],
    highlights: [
      { name: 'HMS', text: 'Hospital platform with database-per-service PostgreSQL, Kafka event choreography, 12 React micro-frontends on Module Federation, API-gateway IDOR protection and row-locked slot generation against double-booking.' },
      { name: 'HRMS Recruitment', text: 'Quarkus/Kotlin microservice and React micro-frontend with an AI exam generator (Groq → Gemini fallback, schema-enforced JSON, SHA-256 dedup), token-gated anti-cheat runner and Meet/Teams interview scheduling.' },
      { name: 'Adept', text: 'Google ADK + FastAPI + LiteLLM voice and text assistant; refactored ~18,000 lines of legacy code into modular agent packages.' },
      { name: 'AI-RJ', text: 'Multi-agent 24×7 broadcast with MCP tool servers, TF-IDF RAG, hallucination guardrails and a 10-minute lookahead playout buffer on Liquidsoap / Icecast.' },
      { name: 'Attendify', text: 'Edge pipeline with YOLOv12, ByteTrack, ArcFace and OpenVINO head-pose filtering plus a self-retraining loop; GitLab CI/CD with ArgoCD on Kubernetes.' },
      { name: 'Mobile', text: 'Native Android app for Wellness (Kotlin, Jetpack Compose, 40+ screens, Razorpay) and the Yellow Helmets Flutter app (63 screens, 4 roles, Razorpay subscriptions, FCM).' },
    ],
    tags: ['React.js', 'Angular JS', 'Python', '.NET', 'Node.js', 'Kotlin', 'Flutter', 'Retrofit', 'MySQL', 'PostgreSQL', 'CI/CD', 'Docker'],
  },
  {
    role: 'PHP Full Stack Developer Intern',
    company: 'KiteCareer',
    place: 'Surandai',
    period: 'Nov 2024 — May 2025',
    startYear: 2024,
    points: [
      'Independently developed responsive interfaces from scratch using HTML, CSS, and JavaScript, integrating RESTful APIs for complete frontend-backend communication.',
      'Built and maintained the Metropolis Hospital Ticketing Tool end-to-end, supporting 9 patient-service modules using PHP, MySQL, and VPN-based deployment.',
      'Optimized MySQL queries for performance and ensured SLA compliance through secure VPN, PuTTY, and WinSCP-based access.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'REST APIs', 'VPN deployment'],
  },
]

// ------------------------------------------------------------------ Projects
export const projects = [
  {
    id: 'menswear',
    groups: ['Full-Stack'],
    title: 'Menswear — 3D Custom-Print E-Commerce Platform',
    category: 'Full-Stack · 3D · E-Commerce',
    stack: ['React', 'Vite', 'Tailwind CSS', 'WebGL', 'Fastify', 'Node.js', 'Prisma', 'PostgreSQL', 'Vercel'],
    blurb:
      'Full-stack custom-print platform with interactive 360° and on-model 3D garment visualization in raw WebGL, accurate artwork projection and print-placement validation. Concurrency-safe checkout with server-authoritative pricing, row-level locking and order state machines; an asset pipeline for 8,000+ designs using SHA-256, DCT perceptual hashing and Union-Find; plus session auth, RBAC, CSRF protection, rate limiting and audit logging.',
    url: 'https://menswear-seven.vercel.app/',
    accent: 'accent',
    art: 'garment',
  },
  {
    id: 'wellness',
    groups: ['Full-Stack', 'Mobile'],
    title: 'Wellness — Multi-Vendor E-Commerce & Community Platform',
    category: 'Full-Stack · Microservices · E-Commerce',
    stack: ['Node.js', 'Express.js', 'React', 'Module Federation', 'Kotlin', 'Jetpack Compose', 'MySQL', 'Sequelize', 'Kubernetes', 'NGINX', 'Razorpay', 'Shiprocket'],
    blurb:
      'Contributed to migrating a 57K+ LOC Laravel monolith into 12 domain microservices, an API gateway, 370+ REST endpoints, 8 micro-frontends and a native Android app. Built multi-vendor marketplace workflows — onboarding, subscriptions, inventory, order lifecycle, returns, refunds and commission-based settlements — with Razorpay, wallets, COD and Shiprocket integrated using HMAC-SHA256 verification, ACID transactions and row-level locking.',
    accent: 'primary',
    art: 'orbit',
  },
  {
    id: 'attendance',
    groups: ['AI'],
    title: 'Attendify — AI-Powered Face Recognition & Attendance System',
    category: 'AI · Computer Vision · Full-Stack',
    stack: ['Python', 'YOLO', 'ByteTrack', 'ArcFace', 'DeepFace', 'OpenVINO', 'Node.js', 'Express.js', 'MySQL', 'React', 'Redux Toolkit', 'Kubernetes'],
    blurb:
      'Contactless attendance system combining YOLO face detection, ByteTrack multi-object tracking and ArcFace embeddings with nearest-neighbour identity matching. Per-person state machines, frame-stability checks, embedding caching and duplicate-event suppression automate login, logout, break and lunch tracking, with a JWT/RBAC REST API and a live React/Redux dashboard.',
    accent: 'accent',
    art: 'scan',
  },
  {
    id: 'hrms',
    groups: ['Enterprise'],
    title: 'HRMS — Enterprise Human Resource & Payroll Management Platform',
    category: 'Enterprise · Microservices · HR Tech',
    stack: ['Kotlin', 'Quarkus', 'React', 'Vite', 'Module Federation', 'PostgreSQL', 'Apache Kafka', 'WebSockets', 'Hibernate', 'Flyway', 'Docker', 'Kubernetes', 'Nexus', 'NGINX'],
    blurb:
      'Contributed to an enterprise HRMS of 24 domain microservices, an API gateway and 19 React micro-frontends covering recruitment, attendance, payroll, compensation and performance. Managed Kubernetes deployment and migration, resolved Hibernate–Flyway schema conflicts, designed payroll rule specifications, built Kafka/WebSocket collaboration workflows and authored end-to-end QA test cases.',
    accent: 'accent',
    art: 'flow',
  },
  {
    id: 'hms',
    groups: ['Enterprise', 'AI'],
    title: 'HMS — Multi-Tenant Hospital Management & EHR Platform',
    category: 'Healthcare · Microservices · AI',
    stack: ['Kotlin', 'Quarkus', 'React', 'Module Federation', 'Jetpack Compose', 'PostgreSQL', 'Apache Kafka', 'Python', 'FastAPI', 'Google ADK', 'LiteLLM', 'MongoDB', 'Docker', 'Kubernetes'],
    blurb:
      'Contributed to a multi-tenant hospital management and EHR platform of ~18 microservices, 12 React micro-frontends, a native Android app and an AI appointment-booking assistant. Worked on scheduling, billing, insurance and patient-record workflows, concurrency-safe slot reservations, Kafka-driven clinical-to-billing events and a multilingual voice assistant (English, Tamil, Hindi, Arabic) built with Google ADK and LiteLLM.',
    accent: 'primary',
    art: 'records',
  },
  {
    id: 'adept',
    groups: ['AI'],
    title: 'Adept — Healthcare AI Voice & Text Assistant',
    category: 'AI · Healthcare · Multi-Agent',
    stack: ['Python', 'FastAPI', 'Google ADK', 'LiteLLM', 'Gemini', 'Faster-Whisper', 'Google Cloud Speech', 'MongoDB'],
    blurb:
      'Voice and text healthcare assistant built on Google ADK, FastAPI and LiteLLM across Gemini and open-source LLMs, with Google Cloud Speech and Faster-Whisper speech pipelines. Refactored ~18,000 lines of legacy code into modular agent packages.',
    accent: 'primary',
    art: 'chat',
  },
  {
    id: 'hr-saas',
    groups: ['Mobile', 'Enterprise'],
    title: 'HR SaaS — Multi-Tenant Hotel & Restaurant ERP Platform',
    category: 'Mobile · Android · ERP',
    stack: ['Kotlin', 'Jetpack Compose', 'Retrofit', 'OkHttp', 'StateFlow', 'Gradle', 'Quarkus', 'PostgreSQL', 'React Micro-frontends', 'Docker', 'Kubernetes'],
    blurb:
      'Built the native Android app for a multi-tenant hospitality ERP — 41K+ lines of Kotlin across 124 files covering restaurant POS, billing, KOT, inventory, reservations, front office and accounting. Preset-based Gradle flavors ship four installable apps from one codebase, with JWT role-driven navigation, Bluetooth ESC/POS receipt printing, offline POS order queuing with automatic replay and hotel folio management.',
    accent: 'accent',
    art: 'pos',
  },
  {
    id: 'teztgo',
    groups: ['Full-Stack', 'Mobile'],
    title: 'Teztgo — Medical Examination & Learning Management Platform',
    category: 'EdTech · Mobile · Full-Stack',
    stack: ['Flutter', 'Dart', 'Angular 17', 'NestJS', 'TypeScript', 'Prisma ORM', 'MySQL', 'Tesseract OCR', 'Instamojo', 'Docker', 'Kubernetes'],
    blurb:
      'Contributed to a cross-platform medical exam-prep LMS — a Flutter mobile app, Angular admin portal and NestJS backend on a legacy MySQL schema of 168 models. Worked on subscription-based course access, timed mock exams with pause/resume-aware timers and scoring, bulk Excel/PDF and Tesseract OCR question ingestion, payment verification and OTP-based registration.',
    accent: 'primary',
    art: 'exam',
  },
  {
    id: 'ai-rj',
    groups: ['AI'],
    title: 'AI-RJ — Autonomous 24×7 AI Radio Broadcasting Platform',
    category: 'AI · Generative · Streaming',
    stack: ['Python', 'FastAPI', 'Asyncio', 'LLM', 'RAG', 'TTS', 'React', 'PostgreSQL', 'Redis', 'Liquidsoap', 'Icecast', 'FFmpeg', 'Docker', 'Kubernetes', 'Prometheus', 'Grafana'],
    blurb:
      'Autonomous AI radio broadcasting POC with intelligent music scheduling, multilingual LLM-generated RJ scripts, text-to-speech and continuous streaming. An async producer–consumer pipeline with 10-minute look-ahead buffering, multi-engine TTS failover and human-to-AI RJ takeover, guarded by fact grounding, TF-IDF retrieval, anti-repetition checks and human-in-the-loop moderation.',
    accent: 'primary',
    art: 'wave',
  },
  {
    id: 'yellow-helmets',
    groups: ['Full-Stack', 'Mobile'],
    title: 'Yellow Helmets — Location-Based Blue-Callar Job Marketplace',
    category: 'Backend · Marketplace · Real-Time',
    stack: ['NestJS', 'TypeScript', 'MongoDB', 'Prisma ORM', 'Socket.IO', 'Stripe', 'Razorpay', 'Twilio', 'Firebase', 'Docker', 'Kubernetes', 'GitLab CI', 'Jest'],
    blurb:
      'Contributed to a modular 40-module NestJS backend connecting blue-callar job seekers with employers through location-aware search (Haversine), weighted skill-based recommendations and advanced filtering. Worked on Stripe webhook-driven subscriptions, Razorpay HMAC-SHA256 verification, credit metering, JWT-secured Socket.IO messaging, fraud flagging and multi-channel notifications, deployed via GitLab CI and Kubernetes.',
    accent: 'primary',
    art: 'grid',
  },
  {
    id: 'ai-caller',
    groups: ['AI', 'Full-Stack'],
    title: 'AI Caller Platform',
    category: 'AI · Telephony · Full-Stack',
    stack: ['React', 'Svelte', 'Python'],
    blurb:
      'Platform for AI-driven calling with virtual phone numbers, OTP authentication and three access levels — Admin, Super Admin and User.',
    accent: 'accent',
    art: 'wave',
  },
  {
    id: 'salon-agent',
    groups: ['AI'],
    title: 'AI Chatbot & Salon Appointment Agent',
    category: 'AI · Agentic · Real-Time',
    stack: ['React', 'Python', 'WebSockets', 'LLMs'],
    blurb:
      'Real-time agentic booking assistant for salon appointments — chats over WebSockets, prevents double-booking and proposes alternate slots when a requested time is taken.',
    accent: 'primary',
    art: 'list',
  },
  {
    id: 'truck',
    groups: ['Full-Stack'],
    title: 'Truck Logistics — Concrete Mixing & Delivery Automation',
    category: 'Web · Logistics',
    stack: ['React', 'Node.js', 'MySQL'],
    blurb:
      'End-to-end logistics automation for a Dubai-based cement company — datasets migrated to MySQL and a React frontend for order and fleet tracking.',
    accent: 'accent',
    art: 'route',
  },
  {
    id: 'ebook',
    groups: ['AI'],
    title: 'E-Book DOCX to XML Conversion Tool',
    category: 'AI · Document Engineering',
    stack: ['Python', 'Streamlit', 'Google Vision API'],
    blurb:
      'Converts DOCX files into JATS-compliant XML, using Google Vision API to extract mathematical equations from images into XML.',
    accent: 'primary',
    art: 'doc',
  },
  {
    id: 'jiffy',
    groups: ['Enterprise'],
    title: 'Jiffy — Cultural Exchange & Onboarding Platform',
    category: 'Enterprise · Web · Azure',
    stack: ['Angular', '.NET (C#)', 'SQL Server', 'Azure'],
    blurb:
      'Independently developed onboarding and profile management workflows for teachers, staff and partners using .NET enterprise practices, plus an interactive flipbook with smooth page-flip animations showcasing company policies, achievements and goals. Deployed on Azure.',
    accent: 'accent',
    art: 'flow',
  },
  {
    id: 'metropolis',
    groups: ['Enterprise'],
    title: 'Metropolis Hospital Ticketing Tool',
    category: 'Healthcare · Internal Tool · Internship',
    stack: ['PHP', 'MySQL', 'VPN deployment'],
    blurb:
      'Built and maintained end-to-end during the KiteCareer internship: nine patient-service modules with support tickets and SLA tracking, optimized MySQL queries and secure VPN-based deployment.',
    accent: 'accent',
    art: 'records',
  },
  {
    id: 'ems',
    groups: ['Full-Stack'],
    title: 'Employee Management System',
    category: 'Personal · Full Stack · MVC',
    stack: ['PHP', 'Laravel', 'React', 'MySQL'],
    blurb:
      'Full-stack employee management system built end-to-end on Laravel\'s MVC architecture with a React frontend, featuring attendance tracking and role-based access backed by MySQL.',
    accent: 'accent',
    art: 'grid',
  },
  {
    id: 'cgpa',
    groups: ['Full-Stack'],
    title: 'CGPA Calculator',
    category: 'Personal · Web',
    stack: ['Core PHP', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
    blurb:
      'CGPA calculator built with core PHP and MySQL, with dynamic subject inputs and real-time results on a clean HTML, CSS and JavaScript interface.',
    accent: 'primary',
    art: 'list',
  },
]

// -------------------------------------------------------------------- Skills
export const skillGroups = [
  {
    title: 'Frontend',
    icon: 'layout',
    skills: [
      { name: 'React JS', level: 88 },
      { name: 'Angular', level: 80 },
      { name: 'JavaScript', level: 86 },
      { name: 'TypeScript', level: 80 },
      { name: 'Redux Toolkit', level: 78 },
      { name: 'Micro-Frontends (Module Federation)', level: 80 },
      { name: 'Tailwind CSS', level: 86 },
      { name: 'WebGL', level: 65 },
      { name: 'HTML & CSS', level: 92 },
      { name: 'Svelte', level: 66 },
    ],
  },
  {
    title: 'Backend',
    icon: 'server',
    skills: [
      { name: 'Node.js & Express', level: 84 },
      { name: 'NestJS', level: 80 },
      { name: 'Fastify', level: 74 },
      { name: 'Kotlin (Quarkus)', level: 76 },
      { name: 'Python & FastAPI', level: 86 },
      { name: '.NET (C#)', level: 78 },
      { name: 'PHP & Laravel', level: 82 },
      { name: 'Microservices & API Gateway', level: 82 },
      { name: 'Kafka & WebSockets', level: 74 },
      { name: 'Java', level: 70 },
      { name: 'MQTT', level: 68 },
    ],
  },
  {
    title: 'Mobile',
    icon: 'smartphone',
    skills: [
      { name: 'Android (Kotlin)', level: 78 },
      { name: 'Jetpack Compose', level: 76 },
      { name: 'Flutter (Dart)', level: 74 },
      { name: 'Retrofit & OkHttp', level: 80 },
    ],
  },
  {
    title: 'AI & Computer Vision',
    icon: 'cpu',
    skills: [
      { name: 'YOLO, ByteTrack & ArcFace', level: 78 },
      { name: 'LLMs, RAG & Agentic Workflows', level: 78 },
      { name: 'Google ADK & LiteLLM', level: 72 },
      { name: 'Text-to-Speech & STT', level: 72 },
      { name: 'Tesseract OCR', level: 74 },
      { name: 'MCP Tool Servers', level: 72 },
      { name: 'OpenVINO & Faster-Whisper', level: 70 },
      { name: 'Groq & Gemini APIs', level: 74 },
    ],
  },
  {
    title: 'Databases & DevOps',
    icon: 'database',
    skills: [
      { name: 'MySQL', level: 88 },
      { name: 'PostgreSQL', level: 84 },
      { name: 'MongoDB', level: 76 },
      { name: 'Prisma, Sequelize & Hibernate', level: 80 },
      { name: 'Redis', level: 72 },
      { name: 'Docker & Kubernetes', level: 80 },
      { name: 'CI/CD (GitLab CI)', level: 78 },
      { name: 'ArgoCD (GitOps)', level: 70 },
      { name: 'Azure', level: 70 },
    ],
  },
  {
    title: 'Architecture & Practices',
    icon: 'compass',
    skills: [
      { name: 'System Design', level: 80 },
      { name: 'MVC & Layered Architecture', level: 84 },
      { name: 'RBAC, JWT & Secure Auth', level: 84 },
      { name: 'State Machines & Concurrency Control', level: 78 },
      { name: 'Payment Integrations (Razorpay, Stripe)', level: 80 },
      { name: 'Testing (Jest, E2E)', level: 76 },
      { name: 'Git & Postman', level: 88 },
    ],
  },
]

// -------------------------------------------------------- AI-assisted toolkit
export const aiToolkit = {
  heading: 'AI-Assisted Development & Agentic Tools',
  intro:
    'Experienced in AI-assisted software development — AI coding agents woven into a structured, verified workflow.',
  agents: ['Claude Code', 'Cursor', 'Codex', 'Windsurf', 'Antigravity'],
  rows: [
    { label: 'Primary Use', value: 'Code generation, existing-code enhancement, structured prompt-driven development' },
    { label: 'Agent & Protocol Integration', value: 'Agent Workflows' },
    { label: 'Workflow Practices', value: 'Prompt Engineering, GenAI-Assisted SDLC, Manual Code Verification & Review' },
  ],
  terminalLines: [
    { prompt: true, text: 'agent run --verify' },
    { text: '[claude-code]  scaffold module ...... done' },
    { text: '[cursor]       refactor ............. done' },
    { text: '[devi]         manual review ........ passed' },
    { prompt: true, text: 'ship ▊' },
  ],
}

// --------------------------------------------------------------- Achievements
export const achievements = [
  {
    title: 'Best Performer Award',
    org: 'Arffy Technologies',
    year: '2026',
    detail: 'Recognized for outstanding contribution within the first year.',
  },
  {
    title: '14+ Projects Shipped',
    org: 'Web · Mobile · Automation',
    year: 'First year',
    detail: 'Delivered 14+ full-stack and AI-driven projects from scratch to deployment.',
  },
  {
    title: 'YOLOv12 Attendance System',
    org: 'Computer Vision',
    year: '',
    detail: 'Designed a YOLOv12-based attendance system with automated defaulter analysis for real-time employee tracking.',
  },
]

// ------------------------------------------------------------------ Education
export const education = [
  {
    degree: 'Master of Computer Science',
    school: 'Kamarajar Govt. Arts College, Surandai',
    period: '2023 — 2025',
    score: '87%',
    progress: 87,
  },
  {
    degree: 'Bachelor of Computer Science',
    school: 'USP Arts & Science College for Women, Kodikurichi',
    period: '2020 — 2023',
    score: '86%',
    progress: 86,
  },
]

// ------------------------------------------------------------------ Marquee
export const marqueeSkills = [
  'React', 'Angular', 'Python', '.NET', 'Node.js', 'Kotlin', 'Flutter',
  'MySQL', 'PostgreSQL', 'Docker', 'Laravel', 'Microservices', 'CI/CD',
  'YOLOv12', 'LLMs', 'Claude Code', 'Cursor', 'Tailwind CSS',
]

// -------------------------------------------------------------- Section nav
export const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'ai', label: 'AI Workflow' },
  { id: 'work', label: 'Work' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
