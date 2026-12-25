export const PROFILE = {
  name: 'Santhosh N',
  initials: 'SN',
  handle: '@Santhosh-1102',
  roles: [
    'Java Backend Developer',
    'Spring Boot & Microservices Engineer',
    'AI-Integrated Full-Stack Builder',
  ],
  location: 'Bengaluru, Karnataka, India',
  phone: '+91 90190 86203',
  email: 'shanthashantha1102@gmail.com',
  resumeUrl: `${import.meta.env.BASE_URL}Santhosh_N_Resume.pdf`,
  availability: 'Open to Java Backend & Software Engineer roles',
  tagline:
    'Software Engineer & Java Backend Developer building layered, JWT-secured Spring Boot services, microservices architectures, and RAG-powered AI backends.',
  aboutParagraphs: [
    'I am a Software Engineer and Java Backend Developer with a Bachelor of Computer Applications (BCA) degree and intensive Java Full Stack training. I specialize in Java (8, 17, 21), Spring Boot 3, Spring Security 6, Hibernate (JPA), RESTful APIs, Microservices, and PostgreSQL.',
    'From designing a 15-table PostgreSQL schema with pgvector hybrid search and Google Gemini AI diagnostics in IntelliDesk, to deploying containerized Spring Boot applications on Render with JUnit 5, Mockito, and Selenium test coverage, I focus on clean architecture and reliable production delivery.',
  ],
  stats: [
    { label: 'Public GitHub Repos', value: '7', accent: 'from-white to-zinc-400' },
    { label: 'Core Backend & Data', value: '4', accent: 'from-zinc-100 to-zinc-400' },
    { label: 'Pre-Release Bugs Caught', value: '20+', accent: 'from-white to-zinc-400' },
    { label: 'Automated Test Cases', value: '60+', accent: 'from-zinc-100 to-zinc-400' },
  ],
  pillars: [
    {
      title: 'Layered Architecture',
      description:
        'Clean separation across Controllers, Services, Spring Data JPA repositories, and versioned RESTful APIs (/api/v1).',
      icon: 'Layers',
      gradient: 'from-zinc-500/20 to-zinc-700/20',
      border: 'hover:border-white/35',
    },
    {
      title: 'Security First',
      description:
        'Stateless JWT auth, BCrypt hashing, role-based access control (RBAC), CSRF protection, and Redis-backed OTP flows.',
      icon: 'ShieldCheck',
      gradient: 'from-zinc-400/20 to-zinc-600/20',
      border: 'hover:border-white/35',
    },
    {
      title: 'AI & RAG Integration',
      description:
        'Integrating Google Gemini API, Spring AI, Apache Tika document ingestion, and pgvector HNSW semantic search into Java backends.',
      icon: 'Sparkles',
      gradient: 'from-zinc-500/20 to-zinc-800/20',
      border: 'hover:border-white/35',
    },
    {
      title: 'Tested & Containerized',
      description:
        'Unit and E2E reliability with JUnit 5, Mockito, Selenium WebDriver, TestNG, multi-stage Docker builds, and Render CI/CD.',
      icon: 'Zap',
      gradient: 'from-zinc-400/20 to-zinc-700/20',
      border: 'hover:border-white/35',
    },
  ],
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/Santhosh-1102',
      handle: 'github.com/Santhosh-1102',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/santhosh1102',
      handle: 'linkedin.com/in/santhosh1102',
    },
  ],
}

export const ARCHITECTURE_SYSTEMS = [
  {
    id: 'intellidesk-arch',
    title: 'IntelliDesk AI & Hybrid RAG Pipeline',
    period: 'Sep – Nov 2026',
    summary:
      'End-to-end IT Service Management architecture combining Spring Security 6, Redis OTP caching, Gemini multimodal troubleshooting, and pgvector HNSW retrieval.',
    layers: [
      {
        stage: '01 · Edge & Auth',
        tech: 'Spring Security 6 • JWT • Redis 7',
        detail: 'Stateless JWT issuance, BCrypt credentials, 3-role RBAC & 5-minute TTL E.164 phone OTP verification.',
      },
      {
        stage: '02 · Ticket State Engine',
        tech: 'Spring Boot 3 • /api/v1 REST • SLA',
        detail: 'Deterministic Open → Closed state machine, audit history, paginated filters & 2–48h priority SLA timers.',
      },
      {
        stage: '03 · Multimodal AI & RAG',
        tech: 'Gemini API • Apache Tika • pgvector',
        detail: 'Screenshot troubleshooting + document ingestion chunking with HNSW vector & PostgreSQL full-text hybrid search.',
      },
      {
        stage: '04 · Quality & Cloud',
        tech: 'JUnit 5 • Mockito • Docker • Render',
        detail: 'Automated security, SLA & AI logic test suite packaged in multi-stage Docker containers.',
      },
    ],
  },
  {
    id: 'delivery-arch',
    title: 'Delivery Management Microservices',
    period: 'May – Jul 2026',
    summary:
      'Decoupled 3-service Spring Boot architecture separating Restaurant, Order, and Delivery domains with Feign Client contracts and automated Selenium QA.',
    layers: [
      {
        stage: '01 · Inter-Service Calls',
        tech: 'OpenFeign • RESTful APIs',
        detail: 'Synchronous service-to-service communication with typed REST contracts across order, restaurant, and delivery workflows.',
      },
      {
        stage: '02 · Domain Services',
        tech: 'Restaurant • Order • Delivery',
        detail: 'Three isolated Spring Boot microservices encapsulating menu, order lifecycle, and dispatch responsibilities.',
      },
      {
        stage: '03 · Security & Storage',
        tech: 'Spring Security • PostgreSQL',
        detail: 'Secured service endpoints backed by relational PostgreSQL persistence and log-based request tracing.',
      },
      {
        stage: '04 · Automated Regression',
        tech: 'Selenium WebDriver • TestNG • Maven',
        detail: '40+ automated UI and integration test cases shortening manual regression cycles before release.',
      },
    ],
  },
  {
    id: 'library-arch',
    title: 'LibraryHub Enterprise Circulation Platform',
    period: 'Aug – Oct 2026',
    summary:
      'Full-stack Spring MVC platform managing catalog search, borrowing quotas, admin Chart.js telemetry, and automated Render PostgreSQL CI/CD.',
    layers: [
      {
        stage: '01 · Presentation & Dashboards',
        tech: 'Thymeleaf • Tailwind CSS • Chart.js',
        detail: 'Responsive student circulation portal paired with live Chart.js inventory and loan analytics for admins.',
      },
      {
        stage: '02 · Role & CSRF Guard',
        tech: 'Spring Security 6 • BCrypt • RBAC',
        detail: 'Strict boundary separation between ROLE_ADMIN and ROLE_STUDENT with CSRF protection across mutations.',
      },
      {
        stage: '03 · Circulation Engine',
        tech: 'Spring MVC • Spring Data JPA • PostgreSQL',
        detail: 'One-click checkout, 14-day return countdowns, and per-student borrowing quotas across 24+ catalog titles.',
      },
      {
        stage: '04 · CI/CD Packaging',
        tech: 'Multi-Stage Docker • GitHub • Render',
        detail: 'Automated GitHub deployments wired directly to Render web service and managed PostgreSQL.',
      },
    ],
  },
  {
    id: 'manufacturing-arch',
    title: 'Manufacturing Intelligence & Data Quality Platform',
    period: 'Dec 2026',
    summary:
      'Production-style Python and PostgreSQL analytics pipeline processing 127K+ multi-table manufacturing records through a 10-rule data quality gate, NumPy anomaly detection, RCA, and 7-page Streamlit BI.',
    layers: [
      {
        stage: '01 · Ingestion & QA',
        tech: 'Python 3 • Pandas • 10-Rule Audit',
        detail: 'Profiles 127,772 raw records, catches 4,306 corrupted rows, and improves Data Quality Score from 96.63% to 100%.',
      },
      {
        stage: '02 · SQL Warehouse',
        tech: 'PostgreSQL 18 • SQL • 22 Queries',
        detail: 'Normalized 5-table schema with FKs, CHECK constraints, indexes, CTEs, and window-function analytics.',
      },
      {
        stage: '03 · Stats & RCA',
        tech: 'NumPy • Z-Score / IQR • RCA',
        detail: 'Flags 2,604 batch and 1,196 sensor anomalies while separating correlation from confirmed causal hypotheses.',
      },
      {
        stage: '04 · BI & Reporting',
        tech: 'Streamlit • Plotly • OpenPyXL / PDF',
        detail: '7-page dark/light dashboard plus automated Excel (.xlsx), ReportLab PDF, and CSV operational reports.',
      },
    ],
  },
]

export const PROJECT_CATEGORIES = [
  'All',
  'Spring Boot & AI',
  'Data & Analytics',
  'Microservices',
  'Full-Stack Web',
  'REST APIs',
]

export const PROJECTS = [
  {
    id: 'intellidesk',
    title: 'IntelliDesk — IT Service Management Platform',
    subtitle: 'Spring Boot 3 Backend, Hybrid RAG Pipeline & Gemini Multimodal AI',
    category: 'Spring Boot & AI',
    featured: true,
    year: 'Sep – Nov 2026',
    metric: '15 Tables • RAG + SLA',
    gradient: 'from-zinc-900 via-neutral-800 to-zinc-700',
    stack: [
      'Java 21',
      'Spring Boot 3',
      'Spring Security 6',
      'Hibernate (JPA)',
      'PostgreSQL 16',
      'pgvector',
      'Redis 7',
      'React 18',
      'Gemini API',
      'Apache Tika',
      'Docker',
      'JUnit 5',
      'Mockito',
    ],
    summary:
      'Enterprise IT Service Management (ITSM) platform exposing versioned /api/v1 REST APIs for authentication, ticket lifecycle management, AI-assisted troubleshooting, and executive SLA analytics.',
    challenge:
      'IT support teams needed automated first-line diagnostics from SOP documents and error screenshots, paired with strict SLA tracking and secure multi-role ticket escalation.',
    solution:
      'Built a layered Spring Boot 3 backend with a 15-table PostgreSQL schema, ticket state machine (Open to Closed), 2–48h priority SLAs, Spring Security 6 JWT + Redis 5-minute TTL OTP verification, Gemini API screenshot analysis, and an Apache Tika + pgvector HNSW hybrid search RAG pipeline.',
    impact: [
      'Modeled 15 relational tables with audit history, comments, paginated filtering, and 2 to 48-hour SLA deadlines',
      'Implemented stateless JWT, BCrypt hashing, 3-role RBAC, and E.164 phone OTP verification with Redis TTL',
      'Verified security, ticket lifecycle, SLA calculation, and AI logic with JUnit 5 & Mockito; containerized with multi-stage Docker',
    ],
    liveUrl: null,
    repoUrl: 'https://github.com/Santhosh-1102/IntelliDesk',
  },
  {
    id: 'manufacturing-analytics',
    title: 'Enterprise Manufacturing Intelligence Platform',
    subtitle: 'Python, Pandas, NumPy, PostgreSQL, Streamlit BI & Automated Reporting',
    category: 'Data & Analytics',
    featured: true,
    year: 'Dec 2026',
    metric: '127K+ Rows • 22 Tests',
    gradient: 'from-zinc-900 via-slate-800 to-zinc-700',
    stack: [
      'Python 3',
      'Pandas',
      'NumPy',
      'PostgreSQL 18',
      'SQLAlchemy',
      'Streamlit',
      'Plotly',
      'OpenPyXL',
      'ReportLab',
      'Pytest',
    ],
    summary:
      'Production-style manufacturing analytics and data quality platform processing 52,000+ production runs across 6 global plants with automated KPI modeling, Z-score/IQR anomaly detection, RCA, and Excel/PDF reporting.',
    challenge:
      'Multi-factory manufacturing feeds contained missing values, duplicates, malformed dates, impossible yields, and orphan keys that distorted operational KPIs and masked line-level defect surges.',
    solution:
      'Built a 10-rule Data Quality Monitor and Pandas cleaning pipeline, loaded a normalized 5-table PostgreSQL schema with 22 analytical SQL queries, implemented NumPy anomaly detectors and evidence-based RCA, and delivered a 7-page Streamlit dashboard plus automated Excel/PDF reports.',
    impact: [
      'Improved raw Data Quality Score from 96.63% to 100.00% across 127,772 multi-table records and 27.4M produced units (96.72% First Pass Yield)',
      'Flagged 2,604 batch anomalies and 1,196 sensor spikes via NumPy Z-score/IQR thresholds while surfacing H2 defect surges on FAC-03 LINE-A',
      'Automated 6 Excel/PDF/CSV report suites and verified cleaning, KPI math, SQL queries, and anomaly logic with 22 Pytest cases (80% coverage)',
    ],
    liveUrl: null,
    repoUrl: 'https://github.com/Santhosh-1102/enterprise-manufacturing-analytics',
  },
  {
    id: 'libraryhub',
    title: 'LibraryHub — Library Management System',
    subtitle: 'Spring Boot MVC, Spring Security 6, Thymeleaf & PostgreSQL',
    category: 'Full-Stack Web',
    featured: true,
    year: 'Aug – Oct 2026',
    metric: 'Docker + Render CI/CD',
    gradient: 'from-neutral-900 via-zinc-800 to-stone-700',
    stack: [
      'Java 21',
      'Spring Boot 3',
      'Spring MVC',
      'Spring Security 6',
      'Thymeleaf',
      'PostgreSQL',
      'Tailwind CSS',
      'Chart.js',
      'Docker',
      'Render',
    ],
    summary:
      'Modern digital library and circulation platform built with Spring Boot MVC, Thymeleaf views, and PostgreSQL to manage catalog inventory, student loans, and admin analytics.',
    challenge:
      'Manual library tracking lacked automated quota enforcement, overdue visibility, and role-separated admin vs. student workflows.',
    solution:
      'Architected MVC controllers, services, and Spring Data JPA repositories managing 24+ catalog titles and 8+ member accounts with one-click checkout, 14-day return countdowns, per-student borrowing quotas, and Chart.js admin dashboards.',
    impact: [
      'Secured endpoints using Spring Security 6 with BCrypt hashing, ROLE_ADMIN / ROLE_STUDENT RBAC, and CSRF protection',
      'Built real-time catalog search and Chart.js circulation dashboards styled with Tailwind CSS',
      'Containerized via multi-stage Docker builds and deployed on Render with managed PostgreSQL and GitHub CI/CD',
    ],
    liveUrl: null,
    repoUrl: 'https://github.com/Santhosh-1102/LibraryManagementSystem',
  },
  {
    id: 'delivery-microservices',
    title: 'Delivery Management Backend',
    subtitle: '3-Service Spring Boot Microservices Architecture & Selenium Suite',
    category: 'Microservices',
    featured: true,
    year: 'May – Jul 2026',
    metric: '3 Services • 40+ Tests',
    gradient: 'from-zinc-950 via-zinc-800 to-neutral-700',
    stack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'PostgreSQL',
      'Feign Client',
      'REST APIs',
      'Selenium WebDriver',
      'TestNG',
      'Maven',
    ],
    summary:
      'Decoupled food delivery backend comprising Restaurant, Order, and Delivery microservices with synchronous inter-service communication and automated regression testing.',
    challenge:
      'Coordinating order placement, restaurant validation, and delivery dispatch across independent services required reliable inter-service contracts and fast regression testing.',
    solution:
      'Designed 3 independent Spring Boot services communicating over Feign Client and RESTful APIs, secured with Spring Security and backed by PostgreSQL, plus an automated Selenium WebDriver & TestNG test suite.',
    impact: [
      'Decoupled domain logic across Restaurant, Order, and Delivery services with clean Feign Client API contracts',
      'Diagnosed and resolved inter-service communication issues using application logs and API specifications',
      'Automated 40+ UI and integration test cases with Selenium WebDriver and TestNG, shortening manual regression cycles',
    ],
    liveUrl: null,
    repoUrl: 'https://github.com/Santhosh-1102/food_delivery_microservices',
  },
  {
    id: 'bankingportal-api',
    title: 'BankingPortal REST API',
    subtitle: 'Secured Banking Operations API with JWT & Global Error Handling',
    category: 'REST APIs',
    featured: false,
    year: '2026',
    metric: 'Spring Security + Postman',
    gradient: 'from-stone-900 via-zinc-800 to-neutral-700',
    stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'Docker', 'Maven'],
    summary:
      'Backend REST API supporting user onboarding, PIN management, cash deposits and withdrawals, inter-account fund transfers, and transaction history tracking.',
    challenge:
      'Financial operations require strict authorization checks, clear failure handling for insufficient balances, and reproducible API testing.',
    solution:
      'Implemented Spring Boot REST endpoints with Spring Security authentication, global exception handling for domain edge cases, Docker packaging, and an included Postman collection.',
    impact: [
      'Delivered complete account lifecycle, PIN management, and fund transfer endpoints',
      'Implemented global exception handling for unauthorized access, missing accounts, and insufficient balance',
      'Packaged with Docker configuration and a ready-to-run Postman collection for API verification',
    ],
    liveUrl: null,
    repoUrl: 'https://github.com/Santhosh-1102/BankingPortal-Api',
  },
  {
    id: 'movie-booking-system',
    title: 'Movie Booking System',
    subtitle: 'Distributed Microservices with API Gateway & Service Registry',
    category: 'Microservices',
    featured: false,
    year: '2026',
    metric: 'Gateway + Discovery',
    gradient: 'from-neutral-950 via-stone-800 to-zinc-700',
    stack: ['Java', 'Spring Boot', 'Spring Cloud', 'API Gateway', 'Service Registry', 'Maven'],
    summary:
      'Multi-module Java microservices foundation featuring centralized API Gateway routing and Service Registry discovery for scalable ticket booking workflows.',
    challenge:
      'Routing client requests cleanly across independently deployed backend services without hardcoding service hostnames and ports.',
    solution:
      'Configured dedicated Service Registry and API Gateway modules in Spring Boot to enable dynamic service discovery and centralized request routing.',
    impact: [
      'Established modular Api-Gateway and service-registry architecture for distributed scaling',
      'Simplified client integration behind a single unified gateway entry point',
    ],
    liveUrl: null,
    repoUrl: 'https://github.com/Santhosh-1102/Movie-Booking-System',
  },
  {
    id: 'employee-management',
    title: 'Employee Management System',
    subtitle: 'Layered Spring Boot CRUD & Persistence Service',
    category: 'REST APIs',
    featured: false,
    year: '2026',
    metric: 'Spring Data JPA',
    gradient: 'from-zinc-900 via-stone-800 to-neutral-700',
    stack: ['Java', 'Spring Boot', 'Hibernate (JPA)', 'REST APIs', 'Maven'],
    summary:
      'Clean layered Spring Boot application built with Maven and Spring Data JPA for managing employee records, role assignments, and relational persistence.',
    challenge:
      'Providing a maintainable, cleanly structured backend service for organizational employee data management.',
    solution:
      'Structured controller, service, and JPA repository layers using OOP abstractions and Maven wrapper builds.',
    impact: [
      'Built clean RESTful CRUD workflows backed by Hibernate/JPA entity mapping',
      'Standardized project builds with Apache Maven wrapper (mvnw)',
    ],
    liveUrl: null,
    repoUrl: 'https://github.com/Santhosh-1102/EmployeeManagementSystem',
  },
]

export const SKILL_GROUPS = [
  {
    category: 'Java & Backend',
    shortLabel: 'Backend',
    coreLabel: 'JAVA 21',
    accent: 'from-white to-zinc-300',
    glow: 'rgba(255, 255, 255, 0.22)',
    skills: [
      {
        name: 'Java (8, 17, 21)',
        badge: 'Core',
        details: 'OOP, Collections Framework, Multithreading, Exception Handling, DSA',
        usedIn: ['IntelliDesk', 'LibraryHub', 'IITS'],
      },
      {
        name: 'Spring Boot 3 & MVC',
        badge: 'Framework',
        details: 'Layered Architecture, Dependency Injection, Versioned REST APIs (/api/v1)',
        usedIn: ['IntelliDesk', 'LibraryHub', 'Delivery'],
      },
      {
        name: 'Spring Security 6',
        badge: 'Security',
        details: 'Stateless JWT, BCrypt Hashing, RBAC (3 Roles), CSRF & Session Protection',
        usedIn: ['IntelliDesk', 'LibraryHub', 'BankingPortal'],
      },
      {
        name: 'Hibernate (JPA)',
        badge: 'ORM',
        details: 'Relational Entity Mapping, Spring Data JPA Repositories, Paginated Queries',
        usedIn: ['IntelliDesk', 'EmployeeMgmt'],
      },
      {
        name: 'Microservices & Feign',
        badge: 'Distributed',
        details: 'Decoupled Services, Feign Client Inter-Service Calls, API Gateway & Registry',
        usedIn: ['Delivery', 'MovieBooking'],
      },
    ],
  },
  {
    category: 'Data, AI & UI',
    shortLabel: 'AI & Data',
    coreLabel: 'RAG + PG',
    accent: 'from-zinc-100 to-zinc-400',
    glow: 'rgba(228, 228, 231, 0.22)',
    skills: [
      {
        name: 'PostgreSQL 16 & SQL',
        badge: 'Database',
        details: 'Relational Schema Design, CTEs, Window Functions, Full-Text Search (ts_rank)',
        usedIn: ['IntelliDesk', 'LibraryHub', 'MfgAnalytics'],
      },
      {
        name: 'Python, Pandas & NumPy',
        badge: 'Data Eng',
        details: 'ETL Cleaning, 10-Rule Data Quality Audits, Z-Score / IQR Anomaly Detection & RCA',
        usedIn: ['MfgAnalytics'],
      },
      {
        name: 'Streamlit, Plotly & Reporting',
        badge: 'BI & Reports',
        details: '7-Page Interactive Dashboards, OpenPyXL Excel Charts & ReportLab PDF Automation',
        usedIn: ['MfgAnalytics'],
      },
      {
        name: 'pgvector & Redis 7',
        badge: 'Vector + Cache',
        details: 'HNSW Vector Indexing, Hybrid Semantic Search, 5-Min TTL OTP Caching',
        usedIn: ['IntelliDesk'],
      },
      {
        name: 'Gemini API & Spring AI',
        badge: 'GenAI / RAG',
        details: 'Multimodal Screenshot Analysis, Apache Tika Ingestion, Overlapping Chunk RAG',
        usedIn: ['IntelliDesk'],
      },
      {
        name: 'React.js & ES6+',
        badge: 'Frontend',
        details: 'Interactive SPAs, Hooks, REST Integration, State Management',
        usedIn: ['IntelliDesk', 'Portfolio'],
      },
      {
        name: 'Thymeleaf & Tailwind CSS',
        badge: 'UI Craft',
        details: 'Server-Rendered MVC Views, Chart.js Admin Dashboards, Responsive UI',
        usedIn: ['LibraryHub'],
      },
    ],
  },
  {
    category: 'Testing & DevOps',
    shortLabel: 'DevOps',
    coreLabel: 'DOCKER',
    accent: 'from-zinc-200 to-zinc-400',
    glow: 'rgba(212, 212, 216, 0.22)',
    skills: [
      {
        name: 'JUnit 5 & Mockito',
        badge: 'Unit Testing',
        details: 'Automated Security, Ticket State Machine, SLA & AI Conversation Tests',
        usedIn: ['IntelliDesk'],
      },
      {
        name: 'Selenium & TestNG',
        badge: 'E2E Testing',
        details: '40+ Automated UI & Integration Test Cases Shortening Regression Cycles',
        usedIn: ['Delivery'],
      },
      {
        name: 'Docker Multi-Stage',
        badge: 'Containers',
        details: 'Production Dockerfiles, Docker Compose Stacks & Nginx Reverse Proxy',
        usedIn: ['IntelliDesk', 'LibraryHub', 'BankingPortal'],
      },
      {
        name: 'Git, Maven & Postman',
        badge: 'Workflow',
        details: 'Multi-Module Maven Builds, API Spec Inspection & Collection Testing',
        usedIn: ['All 6 Repos'],
      },
      {
        name: 'Render CI/CD & AWS',
        badge: 'Cloud',
        details: 'Managed PostgreSQL, Automated GitHub Deploys & AWS (EC2, S3) Fundamentals',
        usedIn: ['LibraryHub', 'IntelliDesk'],
      },
    ],
  },
]

export const EXPERIENCE = [
  {
    period: 'Mar 2024 — Jun 2024',
    role: 'Java Developer Intern',
    company: 'Innovant IT Solutions (IITS)',
    location: 'Shivamogga, Karnataka',
    type: 'Internship',
    summary:
      'Built modular Java backend components, debugged production defects, and improved REST API reliability in an Agile engineering team.',
    highlights: [
      'Developed modular Java backend components alongside senior developers using OOP principles and reusable service abstractions to reduce code duplication.',
      'Debugged backend issues via application logs and helped identify 20+ defects before release through Agile code reviews.',
      'Troubleshot API connectivity issues through log analysis and REST API inspection, applying code review feedback to improve response times and quality.',
    ],
    tech: ['Core Java', 'OOP', 'REST APIs', 'Log Analysis', 'Agile SDLC'],
  },
  {
    period: 'Feb 2025 — Mar 2026',
    role: 'Java Full Stack Development Training',
    company: 'JSpiders',
    location: 'Karnataka, India',
    type: 'Training',
    summary:
      'Completed comprehensive full-stack engineering training covering Core Java, relational databases, enterprise Spring ecosystems, and modern React frontends.',
    highlights: [
      'Mastered Core Java, SQL query optimization, Spring Boot, Hibernate/JPA, and React.js.',
      'Also completed AWS Cloud Practitioner Essentials training covering EC2 and S3 fundamentals.',
    ],
    tech: ['Core Java', 'SQL', 'Spring Boot', 'Hibernate/JPA', 'React.js', 'AWS Essentials'],
  },
  {
    period: 'Jul 2021 — Jul 2024',
    role: 'Bachelor of Computer Applications (BCA)',
    company: 'Government First Grade College',
    location: 'Shivamogga, Karnataka',
    type: 'Education',
    summary:
      'Graduated with 7.2 / 10.0 CGPA with strong academic grounding in computer science fundamentals and software engineering.',
    highlights: [
      'Relevant Coursework: Data Structures & Algorithms (DSA), Database Management Systems (DBMS), Operating Systems, Computer Networks.',
    ],
    tech: ['DSA', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
  {
    period: 'Jun 2019 — May 2021',
    role: 'PUC (Science) — 82%',
    company: 'Moorarji Desai Residential Science PU College',
    location: 'Davanagere, Karnataka',
    type: 'Education',
    summary: 'Pre-university science track with 82% aggregate score.',
    highlights: [
      'Completed pre-university studies in Science with strong analytical and mathematical foundations.',
    ],
    tech: ['Science', 'Mathematics'],
  },
]
