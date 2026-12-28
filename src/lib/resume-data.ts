export interface ExperienceItem {
  role: string
  company: string
  period: string
  location?: string
  type: string
  website?: string
  highlights: string[]
  tags: string[]
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  category: 'AI & Vision' | 'Full Stack'
  role: string
  status: string
  accessNote?: string
  summary: string
  tech: string[]
  metrics: { label: string; value: string }[]
  highlights: string[]
  liveUrl?: string
  githubUrl?: string
  diagramType: 'docextract' | 'gearguard' | 'uttamai' | 'miracelle'
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface EducationItem {
  degree: string
  institution: string
  location: string
  period: string
  status?: string
}

export interface CertificationItem {
  title: string
  issuer: string
  period: string
}

export const RESUME = {
  name: 'Sundram Pandey',
  initials: 'SP',
  title: 'AI Software Developer',
  tagline:
    'I build production web, mobile, and AI systems from architecture to deployment, across enterprise ERP, e-commerce, document intelligence, and computer vision.',
  location: 'Maharashtra, India',
  city: 'Mumbai, India',
  phone: '+91 7897403349',
  phoneHref: 'tel:+917897403349',
  email: 'thesundram29@gmail.com',
  emailHref: 'mailto:thesundram29@gmail.com',
  linkedin: 'https://linkedin.com/in/thesundram',
  github: 'https://github.com/thesundram',
  githubUsername: 'thesundram',
  companyUrl: 'https://sundramtech.com',
  companyName: 'Sundram Tech Solutions',
  companyEmail: 'sundram@sundramtech.com',
  companyEmailHref: 'mailto:sundram@sundramtech.com',
  portfolioUrl: 'https://sundrampandey.vercel.app',
  availability: 'Open to roles & AI consulting',
  summary:
    'AI Software Developer with 2+ years of experience shipping production systems end to end, and Founder & CEO of Sundram Tech Solutions. Works across React, Next.js, React Native, Flutter, Node.js, and FastAPI with MongoDB, PostgreSQL, MySQL, and MS SQL Server to build enterprise ERP, OMS/WMS, document intelligence, computer vision, and LLM/RAG products. Combines hands-on technical architecture with engineering leadership to turn complex business needs into fast, secure, zero-fluff software.',

  stats: [
    { value: '2+', label: 'Years Experience' },
    { value: '15+', label: 'Production Systems' },
    { value: '96%', label: 'OCR Field Accuracy' },
    { value: '<2s', label: 'NL-to-SQL P95 Latency' },
  ],

  experience: [
    {
      role: 'AI Software Developer',
      company: 'Uttam Galva Innovative Solutions Pvt. Ltd.',
      period: 'Sep 2025 – Present',
      location: 'Mumbai, India',
      type: 'Full-time',
      highlights: [
        'Architected unified web (Next.js) and mobile (React Native) platforms for steel plant operations and pharmaceutical logistics clients, covering stock transfers, coil tracking, batch production, GST invoicing, and real-time dispatch tracking with vehicle and gate-pass checks.',
        'Developed Miracelle, an integrated e-commerce and warehouse supply chain platform (OMS/WMS) with barcode-driven dispatch, real-time Socket.io inventory sync across three portals, and automated Razorpay refunds for reverse logistics.',
        'Engineered Cut-to-Length (CTL) and slitter optimization engines to minimize scrap, Yard Management and Truck Turn-Around-Time monitoring for weighbridge and gate logistics, plus crane maintenance monitoring, breakdown ticketing, and a role-based Visitor Management System (VMS).',
        'Developed DocExtract (web and offline mobile document intelligence), GearGuard AI (real-time PPE detection), Uttam AI (natural-language plant analytics), the PO-to-SO multimodal AI agent, and SkinAI, using Next.js, FastAPI, Flutter, Claude Sonnet 4.6, and local Qwen2.5 and YOLOv8 models.',
      ],
      tags: ['Next.js', 'React Native', 'FastAPI', 'Flutter', 'Node.js', 'MS SQL', 'YOLOv8', 'LLMs'],
    },
    {
      role: 'Founder & CEO',
      company: 'Sundram Tech Solutions',
      period: '2026 – Present',
      location: 'Remote-First (Global)',
      type: 'Leadership',
      website: 'https://sundramtech.com',
      highlights: [
        'Founder & CEO of Sundram Tech Solutions, a remote-first technology company focused on custom software and AI solutions for startups and growing businesses.',
        'Building the company from the ground up alongside my full-time career, leading strategy, global team formation, partnerships, and end-to-end delivery.',
      ],
      tags: ['Strategy', 'Custom Software', 'AI Solutions', 'Partnerships', 'Global Delivery'],
    },
    {
      role: 'Software Development Intern',
      company: 'Cognifyz Technologies',
      period: 'Aug 2025 – Sep 2025',
      location: 'Remote',
      type: 'Internship',
      highlights: [
        'Built CRUD applications and automated data workflows using Python, reading and writing files and scraping web data for structured extraction.',
        'Debugged and optimized existing codebases, improving reliability of core application flows.',
      ],
      tags: ['Python', 'Web Scraping', 'Automation', 'CRUD'],
    },
    {
      role: 'App Developer Intern (Flutter)',
      company: 'Rik Consultancy & Advisory Services LLP',
      period: 'Jun 2025 – Aug 2025',
      location: 'Mumbai, India',
      type: 'Internship',
      highlights: [
        'Built cross-platform mobile apps using Flutter and Dart with Firebase, Firestore, and MongoDB integration.',
        'Implemented native Android integrations via Android Studio and SDK/NDK, collaborating with UI/UX designers on responsive mobile experiences.',
      ],
      tags: ['Flutter', 'Dart', 'Firebase', 'MongoDB', 'Android SDK'],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: 'docextract',
      title: 'DocExtract',
      subtitle: 'Full-Stack & Edge Document Intelligence (Web & Mobile)',
      category: 'AI & Vision',
      role: 'Full Stack & AI Developer',
      status: 'Production',
      summary:
        'A document intelligence ecosystem combining a Next.js/FastAPI cloud platform with an offline-first Flutter Android app to process multi-page industrial tax invoices, contracts, and identity documents.',
      tech: [
        'Next.js',
        'FastAPI',
        'Flutter',
        'PaddleOCR',
        'Google ML Kit',
        'Claude Sonnet 4.6',
        'Qwen2.5',
        'MongoDB Atlas',
      ],
      metrics: [
        { label: 'Field Accuracy', value: '96%' },
        { label: 'Scan Success', value: '98.4%' },
        { label: 'Offline Latency', value: '~1s/pg' },
        { label: 'Inference Speedup', value: '104s → 7s' },
      ],
      highlights: [
        'Engineered a document intelligence ecosystem with a Next.js/FastAPI web platform and an offline-first Flutter Android app, processing multi-page industrial tax invoices, contracts, and identity documents.',
        'Web: built a cloud extraction engine with the Vercel AI SDK and Claude Sonnet 4.6 vision, dynamic MongoDB schema configuration (zero-migration entity mapping), bounding-box grounding, and XLSX/CSV/PDF export.',
        'Mobile: developed a fully offline extraction engine with Flutter and Google ML Kit text recognition at ~1,000ms per page with zero cloud API cost, plus parsers for 6+ steel-mill invoice formats and an on-device template memory service that learns vendor patterns.',
        'Benchmarked 15+ OCR/LLM configurations (PaddleOCR, RapidOCR, Qwen2.5), fixed a oneDNN multithread crash and added RAM-cached inference (104s to 7s), reaching 96% field accuracy on 20+ templates and a 98.4% success rate across 63 real device scans.',
      ],
      accessNote: 'Private enterprise deployment — source & live UI omitted under NDA.',
      diagramType: 'docextract',
    },
    {
      id: 'gearguard-ai',
      title: 'GearGuard AI',
      subtitle: 'Real-Time Industrial PPE Detection & Compliance Monitoring',
      category: 'AI & Vision',
      role: 'Full Stack & AI Developer',
      status: 'Production',
      summary:
        'Edge-native computer vision platform monitoring worker PPE compliance in real time across USB webcams and industrial CCTV RTSP streams with sub-150ms dashboard streaming.',
      tech: [
        'Next.js',
        'FastAPI',
        'YOLOv8',
        'ByteTrack',
        'OpenCV (RTSP)',
        'WebSockets',
        'SQLite',
      ],
      metrics: [
        { label: 'PPE Classes', value: '6' },
        { label: 'Stream Latency', value: '<150ms' },
        { label: 'Smoothing', value: '5-frame' },
        { label: 'Alert Cooldown', value: '30s' },
      ],
      highlights: [
        'Architected an edge-native computer vision platform monitoring PPE compliance in real time, with a video ingestion pipeline supporting USB webcams (DirectShow) and industrial CCTV cameras over RTSP (H.264 over TCP).',
        'Built a two-tier inference cascade (YOLOv8n person detection plus a fine-tuned 6-class PPE model for helmets, vests, boots, gloves, goggles, and masks), mapping gear to individual workers with anatomical spatial-overlap heuristics.',
        'Integrated ByteTrack multi-object tracking with a 5-frame temporal smoothing engine and a 3-state compliance matrix (green, amber, red) that eliminated false violation spikes caused by occlusion.',
        'Engineered a polygon ROI canvas for restricted zones with real-time point-in-polygon intrusion detection, watermarked snapshots with SQLite audit logs, deduplicated alerts (30s cooldown), and sub-150ms MJPEG/WebSocket streaming to a Next.js dashboard.',
      ],
      accessNote: 'Edge-deployed industrial CCTV system — architecture & benchmarks shared here.',
      diagramType: 'gearguard',
    },
    {
      id: 'uttam-ai',
      title: 'Uttam AI',
      subtitle: 'Natural Language Analytics for Steel Plant Operations',
      category: 'AI & Vision',
      role: 'Full Stack Developer',
      status: 'Production',
      summary:
        'Production NL-to-SQL analytics chatbot for a steel service center enabling leadership to query live production, dispatch, stock-aging, and planning data in plain language.',
      tech: [
        'Next.js',
        'TypeScript',
        'MS SQL Server',
        'Vercel AI SDK',
        'LM Studio (Qwen2.5)',
        'Recharts',
      ],
      metrics: [
        { label: 'Reports Replaced', value: '100+' },
        { label: 'Schema Tables', value: '25' },
        { label: 'P95 Latency', value: '<2s' },
        { label: 'Security Layers', value: '5' },
      ],
      highlights: [
        'Built a production NL-to-SQL chatbot for a steel service center, letting leadership query live production, dispatch, stock-aging, and planning data in natural language and replacing 100+ manual SQL report requests.',
        'Designed a 25-table MSSQL schema layer and 15 canonical report queries with fast-path routing (P95 under 2s on 90% of queries), plus contextual follow-up suggestions, speech input, digest emails, and operational anomaly alerts.',
        'Engineered a 5-layer query security system (read-only SELECT enforcement, 40+ keyword blocklist, single-statement validation, parameterized prompts, intent-based routing) and a self-healing SQL repair engine covering 6 error classes.',
      ],
      accessNote: 'Internal steel-plant analytics platform — live DB & UI omitted under NDA.',
      diagramType: 'uttamai',
    },
    {
      id: 'miracelle',
      title: 'Miracelle',
      subtitle: 'Integrated E-commerce & Supply Chain Ecosystem (OMS / WMS)',
      category: 'Full Stack',
      role: 'Full Stack Developer',
      status: 'Production',
      summary:
        'Distributed e-commerce and warehouse operations ecosystem spanning a consumer storefront, Order Management System (OMS), and Warehouse Management System (WMS) deployed on AWS.',
      tech: [
        'Next.js',
        'Node.js',
        'Express.js',
        'MySQL',
        'Socket.io',
        'Razorpay',
        'AWS',
      ],
      metrics: [
        { label: 'Synced Portals', value: '3' },
        { label: 'Sync Mode', value: 'Real-time' },
        { label: 'Reverse Flow', value: 'Auto Refund' },
        { label: 'Infra', value: 'AWS' },
      ],
      highlights: [
        'Architected a distributed ecosystem comprising a consumer-facing e-commerce storefront with Razorpay integration, plus internal OMS (logistics & issue ticketing) and WMS (warehouse inventory) portals, all deployed on AWS.',
        'Engineered a centralized MySQL backend with Socket.io for real-time order, ticket, and inventory sync across all three portals, plus barcode-driven dispatch, QC-gated return inwarding, RBAC for warehouse staff, and automated Razorpay refunds for reverse logistics (RTO/RVP).',
      ],
      accessNote: 'Production AWS ecosystem (Storefront, OMS & WMS) — walkthrough available on request.',
      diagramType: 'miracelle',
    },
  ] as ProjectItem[],

  skills: [
    {
      category: 'Languages',
      items: ['JavaScript', 'TypeScript', 'Python', 'Dart', 'SQL (T-SQL)'],
    },
    {
      category: 'Frontend',
      items: [
        'React',
        'Next.js',
        'Redux',
        'Tailwind CSS',
        'Recharts',
        'SEO (Technical & On-Page)',
        'Core Web Vitals',
      ],
    },
    {
      category: 'Mobile',
      items: ['React Native', 'Flutter'],
    },
    {
      category: 'Backend & Architecture',
      items: [
        'Node.js',
        'Express.js',
        'NestJS',
        'FastAPI',
        'Django',
        'REST APIs',
        'Microservices',
        'WebSockets',
        'JWT Auth',
        'RBAC',
      ],
    },
    {
      category: 'Database & Systems',
      items: [
        'MongoDB',
        'PostgreSQL',
        'MySQL',
        'MS SQL Server',
        'SQLite',
        'Prisma ORM',
        'Redis (Caching)',
        'Schema Design',
        'Query Optimization',
      ],
    },
    {
      category: 'Tools & Cloud',
      items: [
        'Git',
        'GitHub',
        'Docker',
        'AWS (EC2)',
        'Vercel',
        'Nginx',
        'Cursor',
        'Antigravity',
      ],
    },
    {
      category: 'AI & Integrations',
      items: [
        'LLM Integration',
        'LangChain',
        'LangGraph',
        'AI Agents',
        'Multimodal Vision',
        'Speech Recognition',
        'AI Evals',
        'Sub-Agents',
        'OpenAI API',
        'Claude',
        'Gemini',
        'RAG',
        'NL-to-SQL',
        'Vercel AI SDK',
        'Socket.IO',
        'Razorpay',
      ],
    },
    {
      category: 'Computer Vision & OCR',
      items: [
        'YOLOv8',
        'ByteTrack',
        'OpenCV (RTSP, Deskew, CLAHE)',
        'PaddleOCR (PP-OCRv5, PP-StructureV3)',
        'Google ML Kit',
        'Tesseract.js',
        'Table Parsing',
      ],
    },
    {
      category: 'Local & Edge AI',
      items: [
        'Qwen2.5 / Qwen2.5-Coder',
        'LM Studio',
        'CUDA / oneDNN',
        'GGUF Quantization',
        'YOLOv8 Fine-Tuning',
      ],
    },
  ] as SkillGroup[],

  education: [
    {
      degree: 'M.Tech in Artificial Intelligence & Machine Learning',
      institution: 'Chhatrapati Shivaji Maharaj University',
      location: 'Maharashtra, India',
      period: '2026 – 2028',
      status: 'In Progress',
    },
    {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'Chhatrapati Shivaji Maharaj University',
      location: 'Maharashtra, India',
      period: '2021 – 2025',
    },
  ] as EducationItem[],

  certifications: [
    {
      title: 'Process Visualization (PLC, HMI, SCADA, OPC UA)',
      issuer: 'Udemy',
      period: 'Nov 2025 – Jan 2026',
    },
  ] as CertificationItem[],

  spokenLanguages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Hindi', level: 'Native' },
  ],
}
