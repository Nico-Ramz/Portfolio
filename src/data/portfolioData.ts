import type {
  CertificationItem,
  EducationItem,
  ProjectCaseStudy,
  SkillCategory,
} from '../types/portfolio';

export const PROFILE = {
  shortName: 'Nicolás Ramírez',
  fullName: 'Juan Nicolás Ramírez',
  email: 'juannicoramz@gmail.com',
  location: 'Mendoza, Argentina',
  githubUrl: 'https://github.com/Nico-Ramz',
  linkedinUrl: 'https://www.linkedin.com/in/juan-nicolas-ramirez-b5592b3a5/',
} as const;

export const UI_COPY = {
  nav: {
    about: { es: 'Sobre mí', en: 'About' },
    projects: { es: 'Proyectos', en: 'Projects' },
    security: { es: 'Ciberseguridad', en: 'Cybersecurity' },
    education: { es: 'Formación & Stack', en: 'Education & Stack' },
    skipToContent: { es: 'Saltar al contenido', en: 'Skip to Content' },
  },
  sidebar: {
    primaryRole: {
      es: 'Ingeniero en Sistemas de Información (UTN)',
      en: 'Information Systems Engineering (UTN)',
    },
    secondaryRole: {
      es: 'Desarrollador Full-Stack · Orientación en Ciberseguridad',
      en: 'Full-Stack Developer · Cybersecurity Orientation',
    },
    pitch: {
      es: 'Diseño y construyo plataformas web escalables end-to-end, combinando arquitectura sólida de sistemas con enfoque en seguridad.',
      en: 'I design and build end-to-end scalable web platforms, combining solid systems architecture with a security-oriented mindset.',
    },
    availability: {
      es: 'Disponible para roles Full-Stack o Jr. en Ciberseguridad',
      en: 'Open to Full-Stack & Jr. Cybersecurity roles',
    },
    copyEmail: { es: 'Copiar email', en: 'Copy email' },
    copied: { es: 'Copiado', en: 'Copied' },
  },
  about: {
    heading: { es: 'Sobre mí', en: 'About' },
    paragraphs: [
      {
        es: 'Soy estudiante de último tramo de Ingeniería en Sistemas de Información en la UTN (Facultad Regional Mendoza), con el cursado completo y a solo 2 exámenes finales de graduarme. Mi mayor fortaleza es la mirada integral de ingeniería: entender el problema de negocio, modelar datos y procesos, y llevar la solución a producción.',
        en: 'I am a senior Information Systems Engineering student at UTN (Mendoza Regional Faculty), with 100% of coursework completed and 2 final exams away from graduation. My core strength is a holistic engineering mindset: understanding business constraints, modeling data and architecture, and shipping full-stack software to production.',
      },
      {
        es: 'Como desarrollador Full-Stack trabajo con TypeScript, React, NestJS, Java / Spring Boot, Python y PostgreSQL. Construí plataformas reales como GeoControl (supervisión operativa con geocercas y PWA) y SafeMining-VR (capacitación minera integrada con Realidad Virtual para Meta Quest 3S), además de sistemas de automatización comercial a medida.',
        en: 'As a Full-Stack Developer, I build with TypeScript, React, NestJS, Java / Spring Boot, Python, and PostgreSQL. I have engineered real-world platforms including GeoControl (geofenced operational supervision & offline-ready PWA) and SafeMining-VR (mining safety training integrated with Unity VR for Meta Quest 3S), alongside custom business automation systems.',
      },
      {
        es: 'En paralelo, estoy orientando activamente mi carrera hacia la Ciberseguridad a través de certificaciones formales (Google, formaTec / Gobierno de Mendoza e IBM). Aplico prácticas de desarrollo seguro, control de accesos (RBAC), aislamiento multi-tenant y bitácoras auditables en mis proyectos, y también estoy abierto a oportunidades junior vinculadas a ciberseguridad o ingeniería segura.',
        en: 'In parallel, I am actively steering my career orientation toward Cybersecurity through formal certifications (Google, formaTec / Government of Mendoza, and IBM). I apply secure development, role-based access control (RBAC), multi-tenant isolation, and tamper-evident auditing across my software—while staying open to junior cybersecurity or security-focused engineering opportunities.',
      },
    ],
  },
  projectsSection: {
    heading: { es: 'Proyectos Destacados', en: 'Selected Projects' },
    viewCaseStudy: { es: 'Ver arquitectura y capturas', en: 'View architecture & screenshots' },
    viewRepo: { es: 'Código en GitHub', en: 'GitHub Repo' },
    privateBadge: { es: 'Repo Privado · Cliente', en: 'Private Client Repo' },
    viewMoreArchive: {
      es: 'Ver todos los repositorios en GitHub',
      en: 'View Full Project Archive on GitHub',
    },
    modal: {
      screenshotsTitle: { es: 'Capturas del Sistema', en: 'System Screenshots' },
      problemTitle: { es: 'Problema y Contexto', en: 'Problem & Context' },
      solutionTitle: { es: 'Solución e Ingeniería', en: 'Solution & Engineering' },
      securityTitle: { es: 'Seguridad & Trazabilidad Aplicada', en: 'Applied Security & Auditability' },
      architectureTitle: { es: 'Arquitectura del Sistema', en: 'System Architecture' },
      stackTitle: { es: 'Tecnologías', en: 'Technologies' },
      close: { es: 'Cerrar', en: 'Close' },
    },
  },
  securitySection: {
    heading: { es: 'Orientación en Ciberseguridad & Certificaciones', en: 'Cybersecurity Orientation & Certifications' },
    intro: {
      es: 'Formación continua en ciberseguridad defensiva, gestión de riesgos y desarrollo seguro, orientada tanto a fortalecer mis aplicaciones Full-Stack como a integrarme en equipos con foco en seguridad.',
      en: 'Continuous training in defensive cybersecurity, risk management, and secure engineering—strengthening my Full-Stack applications while preparing for security-oriented junior roles.',
    },
    practiceLabel: {
      es: 'Prácticas aplicadas en código:',
      en: 'Applied engineering practices:',
    },
    practiceTags: [
      'RBAC & Least Privilege',
      'Multi-Tenant Isolation',
      'SHA-256 Audit Logs',
      'JWT & Bcrypt',
      'NIST & MITRE ATT&CK',
      'CIA Triad & Logs',
      'Linux & Networking',
    ],
  },
  educationSection: {
    heading: { es: 'Formación Académica & Stack', en: 'Education & Tech Stack' },
    stackTitle: { es: 'Stack Tecnológico', en: 'Technical Stack' },
  },
  contactSection: {
    heading: { es: 'Contacto', en: 'Contact' },
    text: {
      es: '¿Buscás un perfil con base sólida en Ingeniería en Sistemas, experiencia Full-Stack real y orientación en Ciberseguridad? Escribime directo o conectemos por LinkedIn.',
      en: 'Looking for someone with strong Systems Engineering fundamentals, real Full-Stack delivery, and a Cybersecurity orientation? Feel free to reach out directly or connect on LinkedIn.',
    },
    sendEmail: { es: 'Enviar correo', en: 'Send email' },
  },
  footer: {
    colophon: {
      es: 'Inspirado en diseños editoriales minimalistas · Construido con React, TypeScript, Tailwind CSS y Vite.',
      en: 'Minimalist editorial layout · Built with React, TypeScript, Tailwind CSS, and Vite.',
    },
  },
} as const;

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'geocontrol',
    featured: true,
    title: 'GeoControl',
    subtitle: {
      es: 'Plataforma SaaS de supervisión operativa y control de asistencia por geocercas',
      en: 'Multi-tenant SaaS platform for operational supervision & geofenced attendance',
    },
    contextTag: {
      es: 'C2RJ Tecnología SAS',
      en: 'C2RJ Tecnología SAS',
    },
    year: '2026',
    summary: {
      es: 'Sistema web desacoplado con panel de monitoreo en vivo (mapas Leaflet con geocercas poligonales/circulares) y PWA mobile-first para vigiladores en campo. Reemplaza planillas en papel por fichadas GPS validadas, rondines trazables y bitácora criptográfica inmutable.',
      en: 'Decoupled web platform pairing a live monitoring dashboard (Leaflet polygonal/circular geofences) with a mobile-first PWA for field guards. Replaces paper logs with GPS-validated check-ins, traceable patrols, and an immutable cryptographic audit trail.',
    },
    problem: {
      es: 'Las empresas de seguridad privada carecían de verificación geográfica confiable y trazabilidad inmutable sobre asistencia, rondines y novedades urgentes en campo.',
      en: 'Private security firms lacked reliable location verification and tamper-evident traceability across field attendance, patrol rounds, and urgent incident reports.',
    },
    solution: {
      es: 'Monorepo desacoplado en NestJS + TypeORM + PostgreSQL 15 y React 18 + Vite + Tailwind + Leaflet PWA con 19 entidades de dominio, sellado de tiempo en servidor y alertas operativas automáticas.',
      en: 'Decoupled monorepo built with NestJS + TypeORM + PostgreSQL 15 and React 18 + Vite + Tailwind + Leaflet PWA covering 19 domain entities, server-side timestamping, and automated critical alerts.',
    },
    securityHighlights: [
      {
        es: 'Bitácora AuditoriaLog inmutable (solo INSERT/SELECT) firmada evento por evento con SHA-256 (HashFirma).',
        en: 'Append-only AuditoriaLog (INSERT/SELECT only) signing every recorded event with a SHA-256 hash (HashFirma).',
      },
      {
        es: 'Aislamiento estricto Multi-Tenant por empresa (idEmpresa) y RBAC con JwtAuthGuard / RolesGuard y Bcrypt.',
        en: 'Strict Multi-Tenant isolation per company (idEmpresa) with RBAC guards (JwtAuthGuard / RolesGuard) and Bcrypt.',
      },
      {
        es: 'Validación espacial server-side con fórmulas Haversine y Ray-Casting para impedir manipulación de fichadas.',
        en: 'Server-side spatial validation using Haversine & Ray-Casting algorithms to prevent client-side location spoofing.',
      },
    ],
    engineeringHighlights: [
      {
        es: 'Doble experiencia: PwaGuardLayout offline-ready para guardia en campo y DashboardLayout para administración.',
        en: 'Dual experience: offline-ready PwaGuardLayout for field guards and DashboardLayout for supervisors/admins.',
      },
      {
        es: 'Documentación automática con Swagger (/api/docs) y orquestación con Docker Compose.',
        en: 'Auto-generated Swagger OpenAPI docs (/api/docs) and containerized orchestration via Docker Compose.',
      },
    ],
    architectureFlow: [
      {
        id: 'geo-client',
        layer: { es: 'Campo & Panel', en: 'Field & Admin' },
        title: 'React 18 PWA + Leaflet',
        details: {
          es: 'GPS HTML5, geocercas interactivas y vista móvil para rondines',
          en: 'HTML5 GPS, interactive geofences & mobile patrol PWA',
        },
        accent: 'sky',
      },
      {
        id: 'geo-api',
        layer: { es: 'API & Seguridad', en: 'API & Security' },
        title: 'NestJS REST + JWT/RBAC',
        details: {
          es: 'ValidationPipe, Haversine/Ray-Casting y guards Multi-Tenant',
          en: 'ValidationPipe, Haversine/Ray-Casting & Multi-Tenant guards',
        },
        accent: 'teal',
      },
      {
        id: 'geo-db',
        layer: { es: 'Datos & Auditoría', en: 'Data & Audit' },
        title: 'PostgreSQL 15 + SHA-256',
        details: {
          es: '19 entidades TypeORM y bitácora inmutable AuditoriaLog',
          en: '19 TypeORM entities & immutable AuditoriaLog ledger',
        },
        accent: 'slate',
      },
    ],
    screenshots: [
      {
        src: '/projects/geocontrol-dashboard.png',
        alt: {
          es: 'Panel de administración de GeoControl mostrando mapa oscuro con geocercas poligonales y puestos de vigilancia',
          en: 'GeoControl admin dashboard showing dark Leaflet map with polygonal geofences and guard posts',
        },
        caption: {
          es: 'Panel Web — Gestión de barrios, puestos y geocercas en Leaflet con Vista Segura',
          en: 'Web Dashboard — Interactive Leaflet geofence & guard post supervision',
        },
        kind: 'desktop',
      },
      {
        src: '/projects/geocontrol-pwa.png',
        alt: {
          es: 'PWA móvil de GeoControl para guardias con fichada GPS, inicio de rondín y novedades operativas',
          en: 'GeoControl mobile PWA for guards with GPS check-in, patrol start, and incident reporting',
        },
        caption: {
          es: 'PWA Móvil — Fichada con GPS calibrado, inicio de rondín y reporte de novedades',
          en: 'Mobile PWA — Calibrated GPS check-in, patrol tracking, and incident dispatch',
        },
        kind: 'mobile',
      },
    ],
    stack: ['TypeScript', 'NestJS', 'React 18', 'PostgreSQL', 'TypeORM', 'Leaflet', 'PWA', 'JWT / SHA-256', 'Docker'],
    repoUrl: 'https://github.com/Nico-Ramz/GeoControl',
    metrics: [
      { label: { es: 'Entidades', en: 'Entities' }, value: '19' },
      { label: { es: 'Integridad', en: 'Integrity' }, value: 'SHA-256' },
      { label: { es: 'Modelo', en: 'Model' }, value: 'Multi-Tenant' },
    ],
  },
  {
    id: 'safemining-vr',
    featured: true,
    title: 'SafeMining-VR',
    subtitle: {
      es: 'Plataforma web de capacitación minera integrada con Realidad Virtual (Meta Quest 3S)',
      en: 'Mining safety training platform integrated with Virtual Reality (Meta Quest 3S)',
    },
    contextTag: {
      es: 'Proyecto Final · UTN',
      en: 'Capstone Project · UTN',
    },
    year: '2026',
    summary: {
      es: 'Sistema web multi-tenant de gestión académica y seguridad minera conectado con simulaciones inmersivas en Unity para protocolos críticos LOTO (Lockout/Tagout), incendio y monitoreo de gases. Registra desempeño, evalúa competencias y emite certificados PDF verificables con código QR.',
      en: 'Multi-tenant mining safety management platform connected to Unity VR simulations for critical LOTO (Lockout/Tagout), fire evacuation, and gas monitoring protocols. Captures performance metrics, validates competencies, and issues QR-verifiable PDF certificates.',
    },
    problem: {
      es: 'La capacitación teórica en seguridad minera no permite medir objetivamente decisiones ni tiempos de reacción en escenarios críticos sin exponer a los operarios a riesgo físico.',
      en: 'Traditional classroom safety training cannot objectively measure operator reaction times and high-stakes decisions without physical hazard exposure.',
    },
    solution: {
      es: 'Ecosistema completo en Java 17 + Spring Boot 3.1 + PostgreSQL y React 18 + TypeScript integrado con Unity VR, con exámenes aleatorios, dashboards analíticos, reportes CSV/PDF y verificación pública.',
      en: 'Full-stack ecosystem in Java 17 + Spring Boot 3.1 + PostgreSQL and React 18 + TypeScript integrated with Unity VR, including randomized exams, analytics dashboards, CSV/PDF reports, and public QR verification.',
    },
    securityHighlights: [
      {
        es: 'Spring Security + JWT y RBAC granular multi-tenant para empresas mineras, coordinadores y empleados.',
        en: 'Spring Security + JWT with granular multi-tenant RBAC across mining companies, coordinators, and workers.',
      },
      {
        es: 'Auditoría histórica completa de cambios sobre entidades mediante Hibernate Envers.',
        en: 'Full historical entity revision auditing via Hibernate Envers.',
      },
      {
        es: 'Certificados PDF (OpenPDF) con firma digital y código QR (ZXing) verificables públicamente.',
        en: 'Digitally signed PDF certificates (OpenPDF) with publicly verifiable QR codes (ZXing).',
      },
    ],
    engineeringHighlights: [
      {
        es: 'Sincronización automática de escenarios y métricas desde headsets Meta Quest 3S.',
        en: 'Automated scenario synchronization and execution telemetry from Meta Quest 3S headsets.',
      },
      {
        es: 'Testing automatizado con JUnit 5 + JaCoCo (backend), Vitest (frontend) y CI en GitHub Actions.',
        en: 'Automated test suites with JUnit 5 + JaCoCo (backend), Vitest (frontend), and GitHub Actions CI.',
      },
    ],
    architectureFlow: [
      {
        id: 'sm-vr',
        layer: { es: 'Simulación & Web', en: 'VR & Web' },
        title: 'Unity (Quest 3S) + React 18',
        details: {
          es: 'Telemetría LOTO en VR + SPA con TanStack Query, MUI y Recharts',
          en: 'VR LOTO telemetry + SPA with TanStack Query, MUI & Recharts',
        },
        accent: 'sky',
      },
      {
        id: 'sm-api',
        layer: { es: 'Core Backend', en: 'Core Backend' },
        title: 'Java 17 + Spring Boot 3.1',
        details: {
          es: 'Spring Security JWT, OpenPDF, ZXing QR y notificaciones SMTP',
          en: 'Spring Security JWT, OpenPDF, ZXing QR & SMTP notifications',
        },
        accent: 'teal',
      },
      {
        id: 'sm-db',
        layer: { es: 'Auditoría & CI', en: 'Audit & CI' },
        title: 'PostgreSQL + Envers + Docker',
        details: {
          es: 'Trazabilidad histórica, JUnit 5 / JaCoCo y GitHub Actions',
          en: 'Revision audit trail, JUnit 5 / JaCoCo & GitHub Actions',
        },
        accent: 'slate',
      },
    ],
    screenshots: [
      {
        src: '/projects/safemining-vr.png',
        alt: {
          es: 'Catálogo de simulaciones VR de SafeMining mostrando escenarios de incendios, gases y bloqueo LOTO',
          en: 'SafeMining VR simulations catalog showing fire evacuation, gas monitoring, and LOTO training modules',
        },
        caption: {
          es: 'Plataforma Web — Catálogo de simulaciones VR sincronizadas con Meta Quest 3S y módulo de Auditoría',
          en: 'Web Portal — VR simulation catalog synced with Meta Quest 3S and Auditing module',
        },
        kind: 'desktop',
      },
    ],
    stack: ['Java 17', 'Spring Boot 3', 'Spring Security', 'Hibernate Envers', 'React 18', 'TypeScript', 'PostgreSQL', 'Unity VR', 'Docker'],
    repoUrl: 'https://github.com/Nico-Ramz/SafeMining-VR',
    metrics: [
      { label: { es: 'Simulación', en: 'Simulation' }, value: 'Quest 3S' },
      { label: { es: 'Certificados', en: 'Certificates' }, value: 'PDF + QR' },
      { label: { es: 'Auditoría', en: 'Audit' }, value: 'Envers' },
    ],
  },
  {
    id: 'canisol-muebles',
    featured: false,
    title: 'CANISOL Muebles',
    subtitle: {
      es: 'Sistema integral de presupuestos y automatización de cortes de madera',
      en: 'End-to-end quoting & automated wood-cutting optimization system',
    },
    contextTag: {
      es: 'Proyecto Productivo',
      en: 'Client System',
    },
    year: '2025',
    summary: {
      es: 'Sistema completo diseñado e implementado para digitalizar el flujo comercial y productivo de una empresa de muebles: arquitectura backend y frontend, algoritmos de cálculo automático de cortes de placas y administración de usuarios, materiales y módulos.',
      en: 'Complete full-stack system engineered to digitize a furniture company’s quoting and production workflow: backend/frontend architecture, automated board-cutting calculation algorithms, and user, material & module management.',
    },
    problem: {
      es: 'La elaboración manual de presupuestos y despiece de placas generaba demoras comerciales, errores de cálculo y desperdicio de material.',
      en: 'Manual quoting and board-cutting breakdowns caused commercial delays, calculation errors, and avoidable material waste.',
    },
    solution: {
      es: 'Plataforma web end-to-end con motor algorítmico de cálculo automático de cortes y gestión centralizada de insumos, módulos y clientes.',
      en: 'End-to-end web platform featuring an automated cutting-plan calculation engine and centralized catalog, module, and user administration.',
    },
    securityHighlights: [
      {
        es: 'Control de usuarios por roles para resguardar costos internos, márgenes y listas de materiales.',
        en: 'Role-separated user administration protecting internal costing, margins, and material catalogs.',
      },
      {
        es: 'Validación estricta de parámetros en el motor de cálculo para garantizar presupuestos consistentes.',
        en: 'Strict parameter validation in the calculation engine to ensure reliable, consistent quotes.',
      },
    ],
    engineeringHighlights: [
      {
        es: 'Algoritmos de cálculo automático de cortes y optimización de despiece de madera.',
        en: 'Automated board-cutting and bill-of-materials calculation algorithms.',
      },
      {
        es: 'Digitalización integral del flujo de trabajo desde el diseño modular hasta la cotización final.',
        en: 'Full workflow digitization from modular configuration to final client quotation.',
      },
    ],
    architectureFlow: [
      {
        id: 'cn-ui',
        layer: { es: 'Interfaz', en: 'Frontend' },
        title: 'Constructor de Presupuestos',
        details: {
          es: 'Selección paramétrica de módulos, herrajes y materiales',
          en: 'Parametric module, hardware & material selection UI',
        },
        accent: 'sky',
      },
      {
        id: 'cn-engine',
        layer: { es: 'Motor & API', en: 'Engine & API' },
        title: 'Backend + Motor de Cortes',
        details: {
          es: 'Cálculo automático de despiece, costos y control de acceso',
          en: 'Automated cut-list algorithms, costing & access control',
        },
        accent: 'teal',
      },
      {
        id: 'cn-db',
        layer: { es: 'Persistencia', en: 'Persistence' },
        title: 'Base de Datos Relacional',
        details: {
          es: 'Catálogo de materiales, usuarios y trazabilidad de proyectos',
          en: 'Material catalogs, user roles & project history persistence',
        },
        accent: 'slate',
      },
    ],
    screenshots: [],
    stack: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'REST API', 'Cut Optimization'],
    repoUrl: null,
    isPrivateRepo: true,
    metrics: [
      { label: { es: 'Código', en: 'Source' }, value: 'Private NDA' },
      { label: { es: 'Alcance', en: 'Scope' }, value: 'Full-Stack' },
      { label: { es: 'Motor', en: 'Engine' }, value: 'Auto-Cut' },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'google-cyber',
    title: {
      es: 'Certificación Profesional de Ciberseguridad de Google',
      en: 'Google Cybersecurity Professional Certificate',
    },
    issuer: { es: 'Coursera · Google', en: 'Coursera · Google' },
    status: 'completed',
    statusLabel: { es: 'Completada', en: 'Completed' },
    period: 'Completada',
    focus: {
      es: 'Tríada CIA, gestión de riesgos, fundamentos de redes y Linux, SQL, lectura básica de logs/SIEM y ciclo de vida de respuesta a incidentes.',
      en: 'CIA triad, risk management, networking & Linux fundamentals, SQL, basic log/SIEM analysis, and incident response lifecycle.',
    },
    tags: ['SIEM & Logs', 'Risk Management', 'Linux', 'NIST / CIA'],
  },
  {
    id: 'formatec-experto',
    title: {
      es: 'Curso Experto en Ciberseguridad',
      en: 'Cybersecurity Expert Program',
    },
    issuer: {
      es: 'formaTec · Fundación Educativa Santísima Trinidad / Ministerio de Producción (Mendoza)',
      en: 'formaTec · Santísima Trinidad Foundation / Ministry of Production (Mendoza)',
    },
    status: 'completed',
    statusLabel: { es: 'Completado · 2026', en: 'Completed · 2026' },
    period: '2026',
    focus: {
      es: 'Ciberseguridad defensiva, análisis de amenazas y vulnerabilidades, introducción a MITRE ATT&CK y buenas prácticas de desarrollo seguro.',
      en: 'Defensive cybersecurity, threat & vulnerability analysis, MITRE ATT&CK fundamentals, and secure development practices.',
    },
    tags: ['Defensive Security', 'MITRE ATT&CK', 'Secure Coding'],
  },
  {
    id: 'ibm-genai-cyber',
    title: {
      es: 'IA Generativa de IBM para profesionales de la ciberseguridad',
      en: 'IBM Generative AI for Cybersecurity Professionals',
    },
    issuer: { es: 'Coursera · IBM', en: 'Coursera · IBM' },
    status: 'in_progress',
    statusLabel: { es: 'En curso', en: 'In Progress' },
    period: 'En curso',
    focus: {
      es: 'Uso profesional y crítico de IA generativa en tareas de análisis y automatización de seguridad sin exponer datos sensibles ni confidenciales.',
      en: 'Critical, responsible application of generative AI for security analysis and automation without exposing sensitive or confidential data.',
    },
    tags: ['GenAI Security', 'Data Governance', 'Automation'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'utn-isi',
    degree: {
      es: 'Ingeniería en Sistemas de Información',
      en: 'Information Systems Engineering (B.Eng.)',
    },
    institution: 'UTN — Facultad Regional Mendoza',
    period: { es: '2022 — Actualidad', en: '2022 — Present' },
    status: {
      es: 'Cursado completo · A 2 exámenes finales de graduarme',
      en: 'Coursework 100% complete · 2 final exams from graduation',
    },
    details: {
      es: 'Foco en análisis y diseño de sistemas, arquitectura lógica, bases de datos relacionales, ingeniería de software, trabajo colaborativo bajo Scrum y Proyecto Final SafeMining-VR.',
      en: 'Focused on systems analysis & design, logical architecture, relational databases, software engineering, Scrum collaboration, and SafeMining-VR Capstone.',
    },
    tags: ['Arquitectura Lógica', 'UML', 'Bases de Datos', 'Scrum', 'Ing. de Software'],
  },
  {
    id: 'utn-civil',
    degree: {
      es: 'Ingeniería Civil (Formación Previa)',
      en: 'Civil Engineering (Prior Studies)',
    },
    institution: 'UTN — Facultad Regional Mendoza',
    period: { es: '2017 — 2020', en: '2017 — 2020' },
    status: {
      es: 'Cursado hasta tercer año',
      en: 'Completed through 3rd year',
    },
    details: {
      es: 'Base analítica y matemática rigurosa aplicada hoy al modelado algorítmico y resolución estructurada de problemas.',
      en: 'Rigorous analytical and mathematical foundation now applied to algorithmic modeling and structured problem-solving.',
    },
    tags: ['Análisis Matemático', 'Modelado Lógico'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    title: { es: 'Backend & APIs', en: 'Backend & APIs' },
    items: ['Java 17', 'Spring Boot 3', 'TypeScript', 'NestJS', 'Node.js', 'Python', 'REST / Swagger', 'JWT & Spring Security'],
  },
  {
    id: 'frontend',
    title: { es: 'Frontend & UI', en: 'Frontend & UI' },
    items: ['React 18', 'TypeScript', 'TailwindCSS', 'Vite', 'PWA', 'TanStack Query', 'Material UI', 'Leaflet'],
  },
  {
    id: 'data',
    title: { es: 'Datos & Infraestructura', en: 'Data & Infrastructure' },
    items: ['PostgreSQL', 'MySQL', 'TypeORM', 'Hibernate / Envers', 'Docker & Compose', 'Git / GitHub Actions', 'Linux', 'Postman'],
  },
];
