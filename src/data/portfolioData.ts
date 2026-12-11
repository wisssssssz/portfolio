export type ProjectCategory =
  | 'all'
  | 'fullstack-ai'
  | 'mobile-edge'
  | 'web-commercial'
  | 'open-source';

export type PolarityTheme = 'noir' | 'invert';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ArchitectureLayer {
  layer: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  status: 'LIVE PRODUCTION' | 'DEPLOYED / VERIFIED' | 'ACTIVE CAPSTONE' | 'MOBILE AI BUILD' | 'OPEN SOURCE PR';
  highlightBadge: string;
  summary: string;
  engineeringImpact: string[];
  architecture: ArchitectureLayer[];
  techStack: string[];
  metrics: ProjectMetric[];
  repoUrl: string;
  secondaryRepoUrl?: { label: string; url: string };
  liveUrl?: string;
  simMode: 'mangopoint' | 'agape' | 'zejios' | 'gamotsek' | 'pilibeach' | 'opensource';
}

export interface SkillDomain {
  id: string;
  name: string;
  code: string;
  summary: string;
  technologies: string[];
  relatedProjectIds: string[];
  levelLabel: string;
}

export interface TimelineEntry {
  period: string;
  phase: string;
  title: string;
  description: string;
  artifacts: string[];
}

export const DEVELOPER_PROFILE = {
  displayName: 'Luis Gabriel',
  githubHandle: 'wisssssssz',
  githubDisplayAlias: 'papo',
  legacyGitName: 'LuisGabriel27',
  email: 'luisgabriel.ronatay@wvsu.edu.ph',
  institution: 'West Visayas State University',
  location: 'Philippines (UTC+08:00)',
  headline: 'Full-Stack Development | Backend Systems | Exploring DevOps & Cybersecurity',
  tagline:
    'Building fault-tolerant backend systems, scientific GIS simulations, cross-platform mobile AI tools, and production web platforms.',
  avatarUrl: '/images/profile-noir.jpg',
  avatarNoirUrl: '/images/profile-noir.jpg',
  avatarLightUrl: '/images/profile-light.jpg',
  githubUrl: 'https://github.com/wisssssssz',
  stats: [
    { label: 'Flagship Systems', value: '06', hint: 'Curated from 16 repos' },
    { label: 'Live Deployments', value: '03', hint: 'Vercel Production Sites' },
    { label: 'Core Runtimes', value: '10+', hint: 'TS · Python · Go · Kotlin · Dart' },
    { label: 'Open Source', value: '02', hint: 'ntfy & Oppia Contributions' },
  ],
};

export interface ProfileLens {
  id: 'builder' | 'systems' | 'field';
  label: string;
  headline: string;
  paragraphs: string[];
  tags: string[];
}

export const PROFILE_INTRODUCTION = {
  greeting: "Hello, I'm Luis Gabriel.",
  roleLine: 'Full-Stack & Backend Systems Engineer · WVSU · @wisssssssz',
  shortSummary:
    'I build end-to-end software systems engineered for real environments—combining resilient backends, spatial & AI workflows, and clean interfaces that stay dependable under real-world constraints.',
  lenses: [
    {
      id: 'builder',
      label: 'FULL-STACK BUILDER',
      headline: 'From database schemas and APIs to interactive frontends and mobile apps.',
      paragraphs: [
        'Known online as @wisssssssz (and papo on GitHub), I enjoy taking complex multi-user or domain-heavy ideas from raw architecture diagrams all the way to live production deployments.',
        'Whether rewriting an entire academic portal from PHP into Next.js 15 TypeScript, wiring Kotlin MVVM tablets to atomic Supabase RPCs, or shipping React + FastAPI GIS dashboards, I focus on clarity, maintainability, and speed.',
      ],
      tags: ['Next.js 15 / TypeScript', 'FastAPI / Python', 'Kotlin MVVM', 'Flutter / Dart', 'Go & React'],
    },
    {
      id: 'systems',
      label: 'BACKEND, DEVOPS & SECURITY',
      headline: 'Designing systems with local-first resilience, strict auth, and tested edge cases.',
      paragraphs: [
        'My GitHub bio highlights backend systems, DevOps, and cybersecurity because reliability happens underneath the UI. In MangoPoint, I helped implement email-verified 2FA sign-in, 15-minute idle session locks, dual-session recovery, and an IndexedDB + Docker offline companion.',
        'Across projects, I pair Supabase/PostgreSQL schemas with Docker Compose fallbacks, Tailscale Funnel & Cloudflare tunnel health checks, signed HTTP-only JWT cookies (jose), and automated Playwright, Pytest, JUnit, and Node test suites.',
      ],
      tags: ['PostgreSQL / PostGIS', 'Docker Compose', '2FA & JWT (jose)', 'Tailscale & Cloudflared', 'Playwright & Pytest'],
    },
    {
      id: 'field',
      label: 'REAL-WORLD IMPACT',
      headline: 'Software calibrated for actual communities, orchards, schools, and local teams.',
      paragraphs: [
        'Instead of building isolated toy demos, I gravitate toward software grounded in tangible local needs: pest-spread simulation validated against BPI Guimaras orchard data, enrollment and biometric portals for Agape Boracay Academy, and bilingual English/Tagalog OCR medicine scanning for accessibility.',
        'I also contribute upstream to open-source tools like ntfy and Oppia, bringing practical web search UX, Android PWA share targets, and cleaner CI workflows back into the broader developer ecosystem.',
      ],
      tags: ['BPI Guimaras GIS', 'Agape Boracay Academy', 'Pili Beach Romblon', 'GamotSek Tagalog TTS', 'ntfy & Oppia OSS'],
    },
  ] as ProfileLens[],
  specs: [
    { label: 'Identity', value: 'Luis Gabriel (@wisssssssz / papo)' },
    { label: 'Institution', value: 'West Visayas State University' },
    { label: 'Core Focus', value: 'Full-Stack · Backend · DevOps & Security' },
    { label: 'Timezone', value: 'Philippines (UTC+08:00)' },
    { label: 'Direct Email', value: 'luisgabriel.ronatay@wvsu.edu.ph' },
  ],
  pillars: [
    {
      code: '01',
      title: 'Local-First Resilience',
      detail: 'PWAs backed by IndexedDB caches, SQLite catalogs, and Docker PostgreSQL fallbacks so critical tools work even when connectivity drops.',
    },
    {
      code: '02',
      title: 'Security by Default',
      detail: 'Signed HTTP-only cookies, 2FA verification codes, fail-closed scheduling gates, and atomic server-side RPC guards.',
    },
    {
      code: '03',
      title: 'Tested & Observable',
      detail: 'Backed by automated verification across Playwright E2E, Pytest, Node.js test runner, JUnit 5, and Go unit tests.',
    },
  ],
};

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'ALL SYSTEMS' },
  { id: 'fullstack-ai', label: 'FULL-STACK & AI' },
  { id: 'mobile-edge', label: 'MOBILE & EDGE' },
  { id: 'web-commercial', label: 'COMMERCIAL WEB' },
  { id: 'open-source', label: 'OPEN SOURCE' },
];

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: 'mangopoint',
    code: 'SYS-01',
    title: 'MangoPoint GIS',
    subtitle: 'Pest Spread Forecasting & Orchard Decision Support',
    category: 'fullstack-ai',
    categoryLabel: 'GIS Simulation · AI · Offline PWA',
    year: '2026',
    status: 'LIVE PRODUCTION',
    highlightBadge: 'Flagship · 36 Commits · Live PWA',
    summary:
      'GIS-based pest spread forecasting platform for mango orchards targeting Cecid Fly and Oriental Fruit Fly, calibrated against BPI Guimaras monitoring archives with live weather gates, Gemini AI guidance, and an offline-capable PWA + Docker companion.',
    engineeringImpact: [
      'Built dual simulation pipelines (Cellular Automata grid + Tree-to-Tree crown-radius graph) governed by Open-Meteo moisture, twilight, wind, and rain biological gates (model v17).',
      'Engineered a local-first offline PWA using Service Workers and IndexedDB result caching paired with a loopback FastAPI + PostgreSQL/PostGIS Docker companion and queued Supabase cloud sync.',
      'Integrated automatic Gemini AI action-plan explanations with structured rule-based fallback, plus 2FA email login codes, 15-minute idle lock, and 2-session concurrency recovery.',
      'Constructed historical calibration and BPI defense replay pipelines backed by Playwright E2E and Python validation suites.',
    ],
    architecture: [
      { layer: 'Simulation Core', detail: 'Python CA & Tree-Graph Engines + Biological Weather Gates' },
      { layer: 'API & Security', detail: 'FastAPI · 2FA Email Auth · Brevo/SMTP · Gemini AI Planner' },
      { layer: 'Spatial Frontend', detail: 'React 18 · Vite · MapLibre GL · Plotly.js · IndexedDB PWA' },
      { layer: 'Data & Tunneling', detail: 'PostgreSQL / PostGIS · Supabase Sync · Tailscale Funnel / Cloudflared' },
    ],
    techStack: [
      'Python',
      'FastAPI',
      'React 18',
      'MapLibre GL',
      'PostgreSQL / PostGIS',
      'Supabase',
      'Docker',
      'Gemini API',
      'IndexedDB PWA',
      'Playwright',
    ],
    metrics: [
      { label: 'Model Spec', value: 'v17 CA + Graph' },
      { label: 'Authorship', value: '36 / 58 Commits' },
      { label: 'Offline Mode', value: 'IndexedDB + Docker' },
      { label: 'Validation', value: '2022–2025 BPI' },
    ],
    repoUrl: 'https://github.com/wisssssssz/mango-point',
    liveUrl: 'https://mango-point-projects.vercel.app',
    simMode: 'mangopoint',
  },
  {
    id: 'agape-ecosystem',
    code: 'SYS-02',
    title: 'AGAPE-IIS & Core TS',
    subtitle: 'Enterprise Multi-Role Academic & Biometric Portal',
    category: 'fullstack-ai',
    categoryLabel: 'Enterprise ERP · Biometrics · Next.js',
    year: '2026',
    status: 'DEPLOYED / VERIFIED',
    highlightBadge: 'PHP → Next.js 15 Migration',
    summary:
      'Complete institutional information system for Agape Boracay Academy Inc.—spanning four role-isolated portals, facial-recognition attendance APIs, end-to-end registrar financial workflows, and a full TypeScript/Next.js 15 cloud modernization.',
    engineeringImpact: [
      'Modernized the containerized PHP/PLpgSQL monolith (AGAPE-IIS) into a strongly typed Next.js 15 + React 19 + TypeScript platform (abaiis) with signed HTTP-only JWT cookies (jose).',
      'Implemented biometric face-recognition attendance routes (/api/attendance/face/register, /profiles, /mark) storing descriptors and daily recognition telemetry.',
      'Architected a multi-stage registrar pipeline connecting Guardian document uploads (Supabase Storage), Clerk assessment, Cashier ledger receipts, and Teacher GWA auto-computation.',
      'Designed supabase_first database routing with automated local Docker PostgreSQL fallback and a companion public school showcase portal.',
    ],
    architecture: [
      { layer: 'Frontend Portals', detail: 'Next.js 15 App Router · Admin, Clerk, Teacher, Guardian Views' },
      { layer: 'Auth & Security', detail: 'jose Signed HTTP-Only Cookies · bcryptjs · Role Middleware' },
      { layer: 'Biometric Service', detail: 'Face Profile Registration, Descriptor Storage & Recognition Logs' },
      { layer: 'Persistence', detail: 'Supabase Postgres + Storage · Local Docker PG Fallback' },
    ],
    techStack: [
      'Next.js 15',
      'TypeScript',
      'React 19',
      'Supabase',
      'PostgreSQL / PLpgSQL',
      'PHP',
      'Docker',
      'jose JWT',
      'Tailwind CSS',
    ],
    metrics: [
      { label: 'Role Portals', value: '4 Isolated Roles' },
      { label: 'Biometrics', value: 'Face Attendance API' },
      { label: 'Evolution', value: 'PHP → Next.js TS' },
      { label: 'Deployment', value: 'Vercel + Docker' },
    ],
    repoUrl: 'https://github.com/wisssssssz/abaiis',
    secondaryRepoUrl: {
      label: 'Legacy PHP/Docker Repo',
      url: 'https://github.com/wisssssssz/AGAPE-IIS',
    },
    liveUrl: 'https://agape-showcase.vercel.app',
    simMode: 'agape',
  },
  {
    id: 'zejios-cafe-pos',
    code: 'SYS-03',
    title: 'Zejios Café POS',
    subtitle: 'Android Tablet POS, Inventory & QR Ph Payment System',
    category: 'mobile-edge',
    categoryLabel: 'Android Kotlin · MVVM · FinTech RPC',
    year: '2026',
    status: 'ACTIVE CAPSTONE',
    highlightBadge: 'CIT238 Capstone · 1★ · Kotlin',
    summary:
      'Android tablet-first café Point-of-Sale and back-office management system built with Kotlin MVVM and Supabase PostgreSQL RPCs, supporting live order queues, recipe-linked stock deduction, and dynamic PayMongo QR Ph checkout.',
    engineeringImpact: [
      'Delivered core POS menu browsing (category & variant adapters), inventory and financial report screens, dashboard layout overhaul, and auto-closing cart checkout UX.',
      'Backed transactions with atomic Supabase RPCs (process_checkout_order) issuing #POS-1024+ numbers and enforcing partial-completion ingredient stock guards.',
      'Integrated PayMongo Edge Functions for in-store dynamic QR Ph payments, hosted fallback checkout, and webhook verification alongside 20% Senior/PWD discount snapshots.',
      'Verified business logic using JUnit 5, MockK, Robolectric, and coroutine test suites with 30-second de-duped notification polling.',
    ],
    architecture: [
      { layer: 'Android UI & MVVM', detail: 'Kotlin · XML Tablet Layouts · ViewModel & LiveData' },
      { layer: 'Backend RPCs', detail: 'Supabase Postgrest · Atomic Order & Recipe Stock Views' },
      { layer: 'Payment Gateway', detail: 'TypeScript Edge Functions · PayMongo QR Ph + Webhooks' },
      { layer: 'Test Harness', detail: 'JUnit 5 · MockK · Robolectric · MPAndroidChart' },
    ],
    techStack: [
      'Kotlin',
      'Android SDK',
      'MVVM',
      'Supabase Postgrest',
      'PL/pgSQL',
      'PayMongo / QR Ph',
      'MPAndroidChart',
      'JUnit 5 / MockK',
    ],
    metrics: [
      { label: 'My Commits', value: '9 Core Features' },
      { label: 'Payments', value: 'QR Ph + Cash' },
      { label: 'Order Queue', value: '30s Live Sync' },
      { label: 'Codebase', value: '863 KB Kotlin' },
    ],
    repoUrl: 'https://github.com/7yn-ril/ZejiosCafeSE',
    simMode: 'zejios',
  },
  {
    id: 'gamotsek',
    code: 'SYS-04',
    title: 'GamotSek OCR',
    subtitle: 'Bilingual Mobile Medicine Scanner & Voice Assistant',
    category: 'mobile-edge',
    categoryLabel: 'Flutter · On-Device ML Kit · Accessibility',
    year: '2025',
    status: 'MOBILE AI BUILD',
    highlightBadge: 'On-Device OCR + Tagalog TTS',
    summary:
      'Cross-platform Flutter healthcare accessibility app ("GamotSek") that scans medicine packaging via camera or gallery using Google ML Kit OCR, resolves dosage instructions offline in SQLite, and speaks them aloud in English or Tagalog.',
    engineeringImpact: [
      'Built an end-to-end camera capture and gallery OCR recognition loop extracting candidate medicine names cleanly from packaging text.',
      'Paired local SQLite (sqflite) medication records with bilingual English (en-US) and Tagalog (tl-PH) Flutter TTS speech synthesis for accessible dosage, side-effect, and precaution readouts.',
      'Implemented medication schedule creation, intake viewing, and an administrative medicine catalog management interface.',
    ],
    architecture: [
      { layer: 'Vision & NLP', detail: 'Google ML Kit Text Recognition + ML Kit Translation' },
      { layer: 'Voice Accessibility', detail: 'Flutter TTS Engine (en-US & tl-PH Bilingual Synthesis)' },
      { layer: 'Local Storage', detail: 'SQLite (sqflite) Offline Medicine & Schedule Database' },
      { layer: 'Mobile Shell', detail: 'Flutter / Dart Cross-Platform Camera & Admin Flows' },
    ],
    techStack: [
      'Flutter',
      'Dart',
      'Google ML Kit OCR',
      'ML Kit Translation',
      'Flutter TTS',
      'SQLite (sqflite)',
      'Camera API',
    ],
    metrics: [
      { label: 'Languages', value: 'EN + Tagalog' },
      { label: 'Inference', value: 'On-Device ML Kit' },
      { label: 'Offline DB', value: 'SQLite Catalog' },
      { label: 'Modules', value: '14 Dart Screens' },
    ],
    repoUrl: 'https://github.com/wisssssssz/gamotsek-main',
    simMode: 'gamotsek',
  },
  {
    id: 'pili-beach',
    code: 'SYS-05',
    title: 'Pili Beach Resort',
    subtitle: 'Coastal Hospitality Web App & Timezone Promo Engine',
    category: 'web-commercial',
    categoryLabel: 'Production Web · Timezone Scheduling',
    year: '2026',
    status: 'LIVE PRODUCTION',
    highlightBadge: 'Live on Vercel · Unit Tested',
    summary:
      'Live commercial web platform for Pili Beach Resort in Agmanic, Tablas, Romblon—evolved from an earlier PHP group management database into a fast, responsive resort booking site with deterministic +08:00 PHT seasonal promotion scheduling.',
    engineeringImpact: [
      'Built a fail-closed seasonal promotion engine (js/promotions.js) governing Habagat and Christmas campaigns using explicit Philippine Time (+08:00) boundaries.',
      'Verified cross-timezone correctness across UTC, PST, and JST visitor clocks with automated Node.js unit tests (tests/promotions.test.cjs).',
      'Integrated Cloudbeds reservation links, dynamic room-rate modal fallbacks when offers expire, and coastal editorial UI architecture.',
    ],
    architecture: [
      { layer: 'Editorial Frontend', detail: 'Semantic HTML5 · Custom CSS Design System · Responsive Modals' },
      { layer: 'Promo Engine', detail: 'Deterministic ISO +08:00 Boundary Evaluator (Fail-Closed)' },
      { layer: 'Quality Gates', detail: 'Node.js Built-In Test Runner (Timezone & Boundary Specs)' },
      { layer: 'Booking & Hosting', detail: 'Cloudbeds Reservation Flow · Vercel Edge Deployment' },
    ],
    techStack: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Node.js Test Runner', 'Cloudbeds', 'Vercel'],
    metrics: [
      { label: 'Live Status', value: 'HTTP 200 Active' },
      { label: 'Time Guard', value: 'UTC+08:00 PHT' },
      { label: 'Test Suite', value: 'Node Assertions' },
      { label: 'Origin', value: 'Romblon, PH' },
    ],
    repoUrl: 'https://github.com/wisssssssz/pilibeach',
    secondaryRepoUrl: {
      label: 'Original PHP System (1★)',
      url: 'https://github.com/ChaeBaee/PiliBeachManagementSystem---Group-1',
    },
    liveUrl: 'https://pilibeach-black.vercel.app',
    simMode: 'pilibeach',
  },
  {
    id: 'open-source',
    code: 'SYS-06',
    title: 'Open Source: ntfy & Oppia',
    subtitle: 'Go Backend, React Web Search & CI Engineering',
    category: 'open-source',
    categoryLabel: 'Open Source · Go · React · Playwright',
    year: '2026',
    status: 'OPEN SOURCE PR',
    highlightBadge: 'binwiederhier/ntfy & oppia/oppia',
    summary:
      'Production open-source engineering spanning binwiederhier/ntfy (full-stack Go HTTP server + React web client + PWA share target) and oppia/oppia CI lint workflow enhancements.',
    engineeringImpact: [
      'Engineered multi-field notification search across titles, messages, and tags inside ntfy’s React web client (ActionBar.jsx, Notifications.jsx), backed by Playwright E2E specs.',
      'Extended ntfy’s Go HTTP backend (server_web.go, types.go, server_web_test.go) to accept Android Web Share Target payloads directly as notification drafts.',
      'Diagnosed and corrected Oppia’s GitHub Actions formatter failure guidance (#22246) with updated Prettier and Black workflow links.',
    ],
    architecture: [
      { layer: 'Go Server (ntfy)', detail: 'server_web.go Share Target Endpoint + Go Unit Tests' },
      { layer: 'Web UI (ntfy)', detail: 'React ActionBar Search · i18n · Real-Time Notification Filter' },
      { layer: 'E2E Verification', detail: 'Playwright web/e2e/search.spec.js Automated Coverage' },
      { layer: 'CI Infra (Oppia)', detail: 'GitHub Actions Lint & Formatter Guidance Fixes' },
    ],
    techStack: ['Go', 'React', 'JavaScript', 'Playwright E2E', 'PWA Share Target', 'GitHub Actions'],
    metrics: [
      { label: 'ntfy Stack', value: 'Go + React + E2E' },
      { label: 'Feature Scope', value: 'Search + Share Target' },
      { label: 'Oppia Fix', value: 'CI Lint #22246' },
      { label: 'Tests Added', value: 'Go + Playwright' },
    ],
    repoUrl: 'https://github.com/wisssssssz/ntfy',
    secondaryRepoUrl: {
      label: 'Oppia Fork',
      url: 'https://github.com/wisssssssz/oppia',
    },
    simMode: 'opensource',
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'backend-systems',
    code: 'NODE // 01',
    name: 'Backend & Distributed Systems',
    levelLabel: 'CORE STRENGTH',
    summary:
      'High-integrity REST/RPC APIs, relational geospatial schemas, atomic transactional workflows, and server-side AI/notification pipelines.',
    technologies: ['Python', 'FastAPI', 'Go', 'PostgreSQL / PostGIS', 'PL/pgSQL RPCs', 'Supabase', 'PHP'],
    relatedProjectIds: ['mangopoint', 'agape-ecosystem', 'zejios-cafe-pos', 'open-source'],
  },
  {
    id: 'frontend-pwa',
    code: 'NODE // 02',
    name: 'Modern Web, GIS & Offline PWAs',
    levelLabel: 'PRODUCTION',
    summary:
      'Type-safe React & Next.js interfaces, interactive geospatial mapping, data visualization, and offline-first browser persistence.',
    technologies: ['TypeScript', 'React 18/19', 'Next.js 15', 'Vite', 'MapLibre GL', 'Plotly.js', 'IndexedDB / SW'],
    relatedProjectIds: ['mangopoint', 'agape-ecosystem', 'pili-beach', 'open-source'],
  },
  {
    id: 'mobile-ai',
    code: 'NODE // 03',
    name: 'Mobile Engineering & On-Device AI',
    levelLabel: 'CROSS-PLATFORM',
    summary:
      'Native Android tablet POS architectures and Flutter mobile apps powered by on-device OCR, translation, speech synthesis, and FinTech payments.',
    technologies: ['Kotlin', 'Android MVVM', 'Flutter / Dart', 'Google ML Kit OCR', 'Flutter TTS', 'SQLite', 'PayMongo QR Ph'],
    relatedProjectIds: ['zejios-cafe-pos', 'gamotsek'],
  },
  {
    id: 'devops-sec',
    code: 'NODE // 04',
    name: 'DevOps, Testing & Security',
    levelLabel: 'EXPLORING & SHIPPING',
    summary:
      'Containerized local-first stacks, zero-downtime tunnel routing, JWT/2FA session hardening, and automated E2E + unit test harnesses.',
    technologies: ['Docker Compose', 'Vercel', 'Tailscale Funnel', 'Cloudflared', 'JWT (jose) & 2FA', 'Playwright E2E', 'JUnit 5 / Pytest'],
    relatedProjectIds: ['mangopoint', 'agape-ecosystem', 'pili-beach', 'open-source', 'zejios-cafe-pos'],
  },
];

export const ENGINEERING_TIMELINE: TimelineEntry[] = [
  {
    period: '2024 Q4',
    phase: 'PHASE 01 // FOUNDATIONS',
    title: 'Object-Oriented Engineering & Systems Thinking',
    description:
      'Started public GitHub development with Java OOP systems (OOPJaFi-proj) before expanding rapidly into full-stack relational web databases.',
    artifacts: ['Java OOP', 'Git Workflows'],
  },
  {
    period: '2025 Q2–Q4',
    phase: 'PHASE 02 // MOBILE AI & HOSPITALITY',
    title: 'On-Device ML Kit Accessibility & Resort Management',
    description:
      'Built Pili Beach Management System in PHP and engineered GamotSek—a Flutter + Google ML Kit OCR medicine scanner with bilingual English/Tagalog voice output.',
    artifacts: ['Flutter & ML Kit', 'SQLite', 'PHP Systems'],
  },
  {
    period: '2026 Q1–Q2',
    phase: 'PHASE 03 // ENTERPRISE PORTALS & ANDROID POS',
    title: 'Biometric ERPs, Next.js Rewrite & Tablet FinTech POS',
    description:
      'Shipped AGAPE-IIS (PHP/Docker) and modernized it into Next.js 15 TypeScript (abaiis) with facial-recognition attendance; co-built Zejios Café Kotlin POS with PayMongo QR Ph.',
    artifacts: ['Next.js 15 / TS', 'Kotlin MVVM', 'Supabase RPCs'],
  },
  {
    period: '2026 Q3–Q4',
    phase: 'PHASE 04 // GIS SIMULATION & OPEN SOURCE',
    title: 'MangoPoint v17 Production & Upstream Go/React PRs',
    description:
      'Led core development on MangoPoint GIS pest forecasting (FastAPI, CA/Graph engines, Gemini AI, offline PWA + Docker companion), deployed Pili Beach promo testing, and contributed to binwiederhier/ntfy & oppia/oppia.',
    artifacts: ['FastAPI + PostGIS', 'Go + Playwright', 'Offline PWA'],
  },
];
