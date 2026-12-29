import { ValidCategory, ValidExpType, ValidSkills } from "./constants";

interface PagesInfoInterface {
  title: string;
  imgArr: string[];
  description?: string;
}

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface ProjectInterface {
  id: string;
  type: ValidExpType;
  companyName: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  techStack: ValidSkills[];
  startDate: Date;
  endDate: Date;
  companyLogoImg: any;
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr: PagesInfoInterface[];
}

export const Projects: ProjectInterface[] = [
  {
    id: "glova-cefr",
    companyName: "Glova — CEFR English & Cambridge Exam Platform",
    type: "Personal",
    category: ["Full Stack", "Web Dev", "AI & ML"],
    shortDescription:
      "Full-stack CEFR A1-C2 English mastery and Cambridge/Oxford mock exam platform with 6 interactive skill studios, placement diagnostics, and edge deployment on Cloudflare Workers.",
    websiteLink: "https://cefr-platform.fframew01-36b.workers.dev",
    githubLink: "https://github.com/fframe11/cefr",
    techStack: [
      "Next.js",
      "Typescript",
      "React",
      "Tailwind CSS",
      "Supabase",
      "Cloudflare Workers",
      "Python",
      "FastAPI",
    ],
    startDate: new Date("2026-07-01"),
    endDate: new Date("2026-11-07"),
    companyLogoImg: "/projects/glova-cefr/cover.png",
    pagesInfoArr: [
      {
        title: "Landing & Placement Diagnostic",
        description:
          "Verified live public demo running on Cloudflare Workers featuring light/dark themes, 3-step learning path, and 3-minute CEFR diagnostic test.",
        imgArr: ["/projects/glova-cefr/cover.png"],
      },
      {
        title: "Cosmic Dark Dashboard & 6 Skill Studios",
        description:
          "Personalized learner dashboard covering Vocabulary Vault, Grammar Studio, Reading Lab, Listening Lounge, Writing Workshop (Cambridge Exam Studio + CEFR Practice Lab), and Speaking Lab.",
        imgArr: ["/projects/glova-cefr/dashboard.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Glova is a comprehensive CEFR-aligned (A1 to C2) English learning and exam preparation platform built with Next.js, TypeScript, Supabase, and Cloudflare Workers via OpenNext.",
        "The platform combines institutional Cambridge/Oxford OOPT academic assessment rigor with gamified retention loops including daily streaks, XP leaderboards, push notification reminders, and a dual-mode Writing Workshop.",
        "Backed by automated vocabulary ingestion/QA pipelines and 20+ Vitest test suites verifying security guards, demo exam isolation, writing evaluation, and serverless API integrity.",
      ],
      bullets: [
        "Verified live production web app deployed on Cloudflare Workers (cefr-platform.fframew01-36b.workers.dev).",
        "Implemented 6 interactive Skill Studios plus 3-minute Quick Placement Test and Cambridge C1/C2 & Oxford OOPT mock exams.",
        "Built automated vocabulary ingestion, enrichment, and data integrity QA scripts alongside a FastAPI pronunciation microservice.",
        "Hardened with strict CSP, HSTS, X-Frame-Options headers, and 100% green Vitest CI verification.",
      ],
    },
  },
  {
    id: "data-serve",
    companyName: "Data Serve (SDOQAP) — Data Observability & QA Platform",
    type: "Personal",
    category: ["Data Engineering", "Full Stack", "Backend"],
    shortDescription:
      "End-to-end Scalable Data Observability & Quality Assurance Platform featuring a JSON-driven PySpark validation engine, schema-drift governance, quarantine routing, and executive dashboards.",
    websiteLink: "https://etl-v2.vercel.app",
    githubLink: "https://github.com/fframe11/ETL-V2",
    techStack: [
      "Python",
      "Apache Spark",
      "FastAPI",
      "React",
      "Vite",
      "PostgreSQL",
      "Elasticsearch",
      "Grafana",
      "Docker",
      "Vercel",
      "Render",
    ],
    startDate: new Date("2026-06-01"),
    endDate: new Date("2026-10-14"),
    companyLogoImg: "/projects/data-serve/cover.png",
    pagesInfoArr: [
      {
        title: "Executive Data Quality & Compliance Dashboard",
        description:
          "Live Demo Mode displaying compliance status, quality scorecards (93.07/100), financial risk exposure (COPDQ), and synchronized white-box evaluation datasets.",
        imgArr: ["/projects/data-serve/cover.png"],
      },
      {
        title: "Lakehouse Workspace & Authentication",
        description:
          "Unified workspace navigation for Data Ingestion, Expectations & Alerts, Jobs & Pipelines, Catalog, and Audit Trail with instant Reviewer Demo access.",
        imgArr: [
          "/projects/data-serve/home.png",
          "/projects/data-serve/login.png",
        ],
      },
      {
        title: "FastAPI Serving Layer (OpenAPI 3.1)",
        description:
          "Live serving API deployed on Render covering lineage, white-box profiling, schema governance proposals, dynamic rules, and data export endpoints.",
        imgArr: ["/projects/data-serve/api_docs.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Data Serve (SDOQAP) is an enterprise-grade Data Observability and Quality Assurance platform designed to validate batch and streaming datasets across Bronze, Silver, and Gold Medallion storage layers.",
        "Instead of hardcoding data validation logic, rules are controlled through JSON definitions executed by a configurable PySpark engine. When schema drift occurs, ingestion halts and routes proposed updates to a Pending Approval queue backed by Elasticsearch and PostgreSQL.",
        "Benchmarked against a 541,000-row Online Retail dataset and the Student Course Score evaluation dataset, complete with automated database migration, DB parity verification, and production smoke test scripts.",
      ],
      bullets: [
        "Built a config-driven PySpark data quality validation engine so validation rules update without redeploying pipeline code.",
        "Implemented schema-drift detection, quarantine routing, and a Trust-Check API gating downstream BI and ML consumers.",
        "Developed React + Recharts + TanStack Table dashboards and Grafana panels tracking Quality Score, compliance, financial risk, and Population Stability Index (PSI).",
        "Deployed live frontend on Vercel (etl-v2.vercel.app) proxied to FastAPI serving APIs on Render (dataserve-api.onrender.com/docs).",
      ],
    },
  },
  {
    id: "promptwork-itim",
    companyName: "PromptWork Backend — iTIM Co., Ltd.",
    type: "Professional",
    category: ["Backend", "Full Stack"],
    shortDescription:
      "Production NestJS/TypeScript modular monolith backend for a hospitality job-matching platform using PostgreSQL 15, Prisma, Redis, State Machine, Idempotency, and Transactional Outbox on Google Cloud Run.",
    techStack: [
      "Nest.js",
      "Typescript",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Google Cloud",
      "Docker",
      "CI/CD",
    ],
    startDate: new Date("2026-09-01"),
    endDate: new Date("2026-12-01"),
    companyLogoImg: "/projects/promptwork-itim/cover.png",
    pagesInfoArr: [
      {
        title: "Modular Monolith & Outbox Architecture",
        description:
          "Dual entry-point architecture separating public apps/api from private apps/worker with Transactional Outbox relay to Google Cloud Pub/Sub (private enterprise repository).",
        imgArr: ["/projects/promptwork-itim/cover.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Developed as Backend Developer (Part-time Contract) at ITIM Co., Ltd. (iTim Plus), PromptWork is a job-matching platform connecting hospitality businesses with casual and full-time job seekers.",
        "The backend is architected as a clean NestJS/TypeScript modular monolith with two independent runtime entry points: public `apps/api` and private `apps/worker`, sharing domain, platform, and testing libraries.",
        "Strong correctness guarantees were implemented from the ground up — combining Prisma PostgreSQL transactions, Finite State Machine validation, Idempotency-Key deduplication, Transactional Outbox event relay to Cloud Pub/Sub, and actor-attributed Audit Logs.",
      ],
      bullets: [
        "Built modular domain services covering authentication, RBAC, company management, job seeker profiles, job lifecycle, notifications, and admin tooling.",
        "Enforced server-side Google Identity Platform token verification, structured trace logging, standardized error contracts, and Redis rate limiting.",
        "Owned PostgreSQL 15 schema and Prisma migrations integrated into CI/CD with zero duplicate writes or dropped events under retries.",
        "Implemented full Audit Log and Status History tracking capturing actor identity on every domain state transition.",
      ],
    },
  },
  {
    id: "tam-ai-feefive",
    companyName: "TAM AI (FeeFive) — Assistive Mobility System",
    type: "Personal",
    category: ["Mobile Dev", "AI & ML", "Backend", "Computer Vision"],
    shortDescription:
      "CDG Hackathon 2026 Top 21 Finalist. Accessibility mobile app and AI obstacle detection backend helping visually and mobility impaired users navigate Bangkok public transit with voice guidance.",
    websiteLink: "https://fee-five.onrender.com/docs",
    githubLink: "https://github.com/fframe11/fee-five",
    techStack: [
      "Flutter",
      "Dart",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "PostGIS",
      "YOLOv8",
      "LLM Agents",
      "GTFS",
      "Docker",
      "Render",
    ],
    startDate: new Date("2026-07-01"),
    endDate: new Date("2026-09-02"),
    companyLogoImg: "/projects/tam-ai-feefive/cover.png",
    pagesInfoArr: [
      {
        title: "Flutter Mobile App — Voice-Only & AI Digital Fingers",
        description:
          "Real Android device captures showing the high-contrast TAM login interface and AI Digital Fingers hands-free voice navigation assistant built specifically for visually impaired users.",
        imgArr: ["/projects/tam-ai-feefive/cover.png"],
      },
      {
        title: "Live FastAPI + GTFS Bangkok Transit API",
        description:
          "Verified live OpenAPI 3.1 backend on Render serving 1,450 Bangkok GTFS transit routes, 13,725 stops, Smart Agent sessions, Emergency SOS, and PostGIS accessible routing.",
        imgArr: ["/projects/tam-ai-feefive/api_docs.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "TAM AI (Transformation Accessibility Mass / FeeFive) was developed for CDG Hackathon 2026 and selected among the Top 21 Finalist Teams.",
        "The system pairs a Flutter accessibility mobile client (featuring Voice-Only mode, large high-contrast controls, and gesture-triggered Emergency SOS) with a FastAPI + PostGIS geospatial backend and YOLOv8 obstacle detection pipeline.",
        "Its LLM agent integrates Gemini and Groq with real Bangkok GTFS transit datasets (1,450 routes and 13,725 stops) and PostGIS `ST_DWithin` proximity analysis to warn users about nearby broken elevators, damaged sidewalks, and safe transit transfers.",
      ],
      bullets: [
        "Selected as Top 21 Finalist Team at CDG Hackathon 2026.",
        "Verified live Dockerized FastAPI backend on Render (fee-five.onrender.com/docs) with live GTFS endpoint returning 1,450 routes and 13,725 stops.",
        "Built PostGIS spatial barrier proximity analysis (WGS 84 / SRID 4326) and GPS-proximity place search.",
        "Developed YOLOv8 computer vision obstacle detection training/inference scripts alongside Gemini/Groq voice agent orchestration.",
      ],
    },
  },
  {
    id: "nucistion",
    companyName: "Nucistion — Thai Nutrition & Clinical Analytics",
    type: "Personal",
    category: ["Frontend", "Web Dev", "UI/UX", "AI & ML"],
    shortDescription:
      "SUT-DIGITAL HACKATHON 2026 project. Interactive Thai nutrition scanning, personalized dietary health calculation, pet-companion habit tracking, and B2B clinical health analytics prototype.",
    websiteLink: "https://hackraton-s1ct.vercel.app",
    githubLink: "https://github.com/fframe11/hackraton",
    techStack: ["Javascript", "HTML 5", "CSS 3", "Vercel"],
    startDate: new Date("2026-05-01"),
    endDate: new Date("2026-06-03"),
    companyLogoImg: "/projects/nucistion/cover.png",
    pagesInfoArr: [
      {
        title: "Interactive Dashboard & Sandbox Control",
        description:
          "Verified live web prototype displaying daily steps, remaining calories, critical sodium/sugar alerts, persona switcher (Type 2 Diabetes, Muscle Gain, Weight Loss), and B2B Clinical Portal access.",
        imgArr: ["/projects/nucistion/cover.png"],
      },
      {
        title: "Mobile Onboarding & Meal Scanner Flow",
        description:
          "Thai-first mobile experience with meal viewfinder scanning, behavioral push notifications, and gamified pet-companion reward loop.",
        imgArr: ["/projects/nucistion/onboarding.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Nucistion was created for SUT-DIGITAL HACKATHON 2026 to make Thai food nutrition tracking practical and clinically actionable for everyday consumers and healthcare providers.",
        "It combines medical and dietary calculation algorithms (including body-composition formulas, macro/sodium risk thresholds, and food-to-user recommendation matching by nutritional value and distance) with a playful habit-retention loop.",
        "The live interactive demo includes a full Sandbox Control panel allowing reviewers to switch clinical personas, simulate push notifications, inspect points/pet progression, and open the B2B Clinical Analytics view.",
      ],
      bullets: [
        "Verified live interactive prototype hosted on Vercel (hackraton-s1ct.vercel.app) with zero console or network errors.",
        "Implemented dietary calculation engines, sodium/sugar critical alerts, and persona-driven nutrition recommendations for Thai dishes.",
        "Built a B2B Clinical Portal concept showcasing population-level risk classification and healthcare insights.",
      ],
    },
  },
  {
    id: "unspoken-bond-quiz",
    companyName: "Unspoken Bond — Interactive Storytelling Quiz",
    type: "Professional",
    category: ["Full Stack", "Web Dev", "Backend"],
    shortDescription:
      "Built in partnership with Foundy.pet. A viral 10-scene POV storytelling MBTI & love-language quiz powered by a type-safe TypeScript/Express/Zod API and dynamic scoring engine.",
    websiteLink: "https://unspoken-bond-quiz.vercel.app",
    githubLink: "https://github.com/fframe11/unspoken-bond-quiz",
    techStack: [
      "Typescript",
      "Node.js",
      "express.js",
      "Zod",
      "React",
      "Vite",
      "Tailwind CSS",
      "Vercel",
    ],
    startDate: new Date("2026-05-01"),
    endDate: new Date("2026-08-15"),
    companyLogoImg: "/projects/unspoken-bond-quiz/cover.png",
    pagesInfoArr: [
      {
        title: "Quiz Landing & Audio Experience",
        description:
          "Verified live web application with ambient soundtrack toggle and instant entry into the 10-scene interactive cat POV narrative.",
        imgArr: ["/projects/unspoken-bond-quiz/cover.png"],
      },
      {
        title: "Illustrated Narrative Cutscenes",
        description:
          "Smooth scene progression with minimal line-art illustrations, dynamic multi-axis scoring, and shareable 16-personality result cards.",
        imgArr: ["/projects/unspoken-bond-quiz/story.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Developed in collaboration with Foundy.pet (a pet-finding platform), Unspoken Bond invites players to experience 10 illustrated scenes from a cat's point of view to uncover their hidden love language and personality archetype.",
        "On the engineering side, the application enforces 100% full-stack TypeScript safety with Express REST routes and strict Zod schema validation on quiz submissions before executing the dynamic scoring engine.",
        "Shipped as a fast standalone Vercel production build that integrates seamlessly into the Foundy.pet campaign funnel.",
      ],
      bullets: [
        "Verified live interactive deployment on Vercel (unspoken-bond-quiz.vercel.app) with zero console or network errors.",
        "Built type-safe Express.js + TypeScript API endpoints with Zod payload validation.",
        "Engineered a dynamic scoring and categorization engine mapping 10 interactive choices to 16 distinct personality result cards.",
      ],
    },
  },
  {
    id: "cctv-auto-label",
    companyName: "AutomaticMetro — CCTV Streaming & Auto-Label Pipeline",
    type: "Professional",
    category: ["Computer Vision", "Data Engineering", "AI & ML"],
    shortDescription:
      "Real-time RTSP CCTV vehicle capture and GPU-accelerated auto-labeling pipeline combining YOLOv8 and Segment Anything Model (SAM) with a live Flask review dashboard.",
    techStack: [
      "Python",
      "YOLOv8",
      "SAM",
      "PyTorch",
      "OpenCV",
      "Flask",
      "CVAT",
      "Roboflow",
      "Docker",
    ],
    startDate: new Date("2025-03-01"),
    endDate: new Date("2026-01-15"),
    companyLogoImg: "/projects/cctv-auto-label/cover.png",
    pagesInfoArr: [
      {
        title: "YOLOv8 Model Version Comparison on Live CCTV",
        description:
          "Real side-by-side bounding-box benchmark comparing Model v1, v2, and v3 detections across live Thai highway CCTV frames (confidence up to 0.98).",
        imgArr: ["/projects/cctv-auto-label/comparison.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Built as part of Project Metropolise during my Data Engineering Traineeship at The Tiger Team Academy, AutomaticMetro automates the slowest bottleneck in traffic computer vision: collecting clean CCTV vehicle frames and labeling thousands of bounding boxes accurately.",
        "The pipeline connects directly to RTSP camera feeds (`stream_capture.py`), filters and tracks vehicles using custom-trained YOLOv8 weights (`best.pt`), and refines bounding boxes with Meta's Segment Anything Model (SAM) on NVIDIA RTX GPUs — boosting bounding-box accuracy from ~87% (CPU edge detection) to ~95%.",
        "A companion Flask Capture Dashboard (`dashboard.py`) lets engineers inspect captured frames organized by camera and vehicle class, curate hard negatives, and push model-ready datasets directly into CVAT and Roboflow.",
      ],
      bullets: [
        "Achieved ~95% bounding-box accuracy on CCTV vehicle datasets using GPU-accelerated SAM + YOLOv8 auto-labeling (~0.5s/image).",
        "Automated extraction, tracking, and annotation across 6,000-10,000+ CCTV traffic images with FFmpeg/OpenCV RTSP stream handling.",
        "Built a Flask Capture Dashboard for visual QA by camera/class and hard-negative mining prior to training.",
        "Produced systematic v1/v2/v3 model comparison strips to validate detection precision across iterations.",
      ],
    },
  },
  {
    id: "mlflow-minio-mlops",
    companyName: "MLflow + MinIO — Self-Hosted MLOps & Object Storage",
    type: "Professional",
    category: ["MLOps", "Data Engineering", "Backend"],
    shortDescription:
      "Dockerized MLOps infrastructure pairing MinIO S3 object storage (10,000+ vision assets), CVAT annotation mounts, and MLflow experiment tracking for reproducible computer vision training.",
    githubLink: "https://github.com/fframe11/Mlflow-Minio",
    techStack: ["Python", "MinIO S3", "MLflow", "Docker", "CVAT", "PostgreSQL"],
    startDate: new Date("2025-02-01"),
    endDate: new Date("2026-01-15"),
    companyLogoImg: "/projects/mlflow-minio-mlops/cover.png",
    pagesInfoArr: [
      {
        title: "Self-Hosted S3 Storage & MLflow Tracking Architecture",
        description:
          "Containerized architecture linking MinIO S3 buckets, CVAT annotation network, and MLflow tracking/artifact server for Project Metropolise.",
        imgArr: ["/projects/mlflow-minio-mlops/cover.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Designed and operated for Project Metropolise at The Tiger Team Academy to replace ad-hoc local folders with a reproducible, self-hosted S3 object store and experiment-tracking backbone.",
        "MinIO runs via Docker Compose on the shared CVAT network so annotation engineers mount raw CCTV image buckets directly inside CVAT without duplicating gigabytes of media. Python ingestion pipelines automate uploads, deterministic naming, and integrity verification across 10,000+ objects.",
        "MLflow connects to MinIO as its S3-compatible artifact store (`SS Connect&Upload MLFLOW.ipynb`), logging hyperparameters, precision/recall/mAP metrics, and trained model weights per run.",
      ],
      bullets: [
        "Deployed MinIO S3 (:9000 API / :9001 Console) and MLflow tracking servers via Docker Compose with persistent volume storage.",
        "Built automated Python ingestion pipelines managing 10,000+ image objects with transfer verification and naming standards.",
        "Bridged CVAT directly to MinIO buckets and documented end-to-end team onboarding procedures for dataset annotation and upload.",
        "Centralized model weights, metrics, and experiment comparisons in MLflow backed by S3 artifact storage.",
      ],
    },
  },
  {
    id: "mbti-nlp-profiling",
    companyName: "MBTI Personality Profiling & 1M-Row NLP Analytics",
    type: "Personal",
    category: ["AI & ML", "Data Engineering"],
    shortDescription:
      "Large-scale NLP classification and behavioral analytics over a 1-million-row (727MB+) text corpus using TF-IDF vectorization, 4-dimension ML models, co-occurrence networks, and HR synergy heatmaps.",
    techStack: ["Python", "Scikit-Learn", "Pandas", "NetworkX"],
    startDate: new Date("2026-03-01"),
    endDate: new Date("2026-05-15"),
    companyLogoImg: "/projects/mbti-nlp-profiling/cover.png",
    pagesInfoArr: [
      {
        title: "HR Team Composition & Synergy Matrix",
        description:
          "Generated 16×16 MBTI team compatibility heatmap translating NLP personality predictions into actionable HR and team-formation insights.",
        imgArr: ["/projects/mbti-nlp-profiling/cover.png"],
      },
      {
        title: "MBTI Words Co-occurrence Network",
        description:
          "Graph visualization mapping key behavioral lexical signals across E/I, N/S, T/F, and J/P personality axes.",
        imgArr: ["/projects/mbti-nlp-profiling/network.png"],
      },
      {
        title: "Career & Self-Development Competency Radar",
        description:
          "Multi-dimensional competency radar comparing Analysts (NT), Diplomats (NF), Sentinels (ST), and Explorers (SF).",
        imgArr: ["/projects/mbti-nlp-profiling/radar.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "An end-to-end Data Science & NLP analytics project built on a massive 1-million-row MBTI text corpus (`mbti_1M.csv`, 727MB raw / 739MB cleaned) exploring how linguistic patterns map to psychological dimensions.",
        "After cleaning, balancing across all 16 personality types (~58,000 samples per class), and analyzing class imbalance/data bias, text features were vectorized into a 5,000-dimension TF-IDF Vector Space and fed into 4 independent binary classifiers (`E/I`, `N/S`, `T/F`, `J/P`) exported as serialized production models (`tfidf_vectorizer.pkl`, `mbti_dimension_models.pkl`).",
        "Beyond model metrics, the project delivered a full suite of executive visualizations covering lexical co-occurrence graphs, behavioral markers, career competency radars, and HR team synergy matrices.",
      ],
      bullets: [
        "Cleaned and processed a 727MB+ (1,000,000-row) NLP corpus with balanced 16-class distributions (~58,000 rows/type).",
        "Trained and serialized TF-IDF Vectorizer (5,000 features) and 4-dimension personality classifiers for student/user profiling.",
        "Built automated Python visualization pipelines generating 20+ publication-grade analytics charts, word networks, and HR synergy heatmaps.",
      ],
    },
  },
  {
    id: "aegis-forex-lab",
    companyName: "Aegis Quantum Flow & Forex-Lab — Algorithmic Trading Suite",
    type: "Personal",
    category: ["Quant & Trading", "AI & ML", "Full Stack"],
    shortDescription:
      "Institutional pure-Python MetaTrader 5 algorithmic Gold (XAU/USD) & Forex trading monorepo combining Smart Money Concepts, ML ensemble meta-labeling, PineScript v6, and a Tauri v2 + React 19 desktop cockpit.",
    techStack: [
      "Python",
      "MetaTrader 5",
      "Scikit-Learn",
      "Pandas",
      "PineScript",
      "Tauri",
      "React",
      "Typescript",
    ],
    startDate: new Date("2026-04-01"),
    endDate: new Date("2026-12-03"),
    companyLogoImg: "/projects/aegis-forex-lab/cover.png",
    pagesInfoArr: [
      {
        title: "Quantitative Execution & Desktop Cockpit Architecture",
        description:
          "Unified monorepo connecting Smart Money Concepts signal detection, ML meta-labeling volatility filters, pure-Python MT5 execution, and a Tauri v2 / React 19 terminal cockpit.",
        imgArr: ["/projects/aegis-forex-lab/cover.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Aegis Trading Suite & Forex-Lab is a unified multi-asset quantitative trading monorepo targeting XAU/USD (Gold), Forex majors, and US equity intelligence (FMREX Labs).",
        "Unlike legacy Expert Advisors, the execution engine is 100% Pure Python communicating directly with the native MetaTrader 5 Python API (zero MQL5/EA dependency) alongside custom PineScript v6 Smart Money Concepts indicators identifying Break of Structure (BOS), Change of Character (CHoCH), and Fair Value Gaps (FVG).",
        "Signals pass through an ML Ensemble Meta-Labeler and ADX volatility filter with dynamic ATR-based Stop Loss and 1:2–1:3 Risk-to-Reward sizing, monitored via a Rust/Tauri v2 + React 19 telemetry cockpit.",
      ],
      bullets: [
        "Engineered 100% Pure Python MetaTrader 5 live execution with sub-200ms order routing and live diagnostic scripts.",
        "Combined Smart Money Concepts (PineScript v6) with Scikit-Learn ensemble meta-labeling and ADX volatility filtering to prune false positives.",
        "Built a desktop terminal cockpit using Tauri v2, Rust telemetry bridge, React 19, Recharts, and Three.js visualizations.",
      ],
    },
  },
  {
    id: "antigravity-s-tier-core",
    companyName: "Antigravity S-Tier — Enterprise AI Agent Ecosystem",
    type: "Personal",
    category: ["AI & ML", "DevTools", "Backend"],
    shortDescription:
      "Production AI agent engineering framework housing 161+ curated domain skills, 46 MCP tool schema suites, machine-global Auto-Swarm workflows, and hardened SSRF/shell security guardrails.",
    githubLink: "https://github.com/fframe11/-antigravity-s-tier-core",
    techStack: ["Javascript", "Python", "MCP", "LLM Agents", "PowerShell", "Git"],
    startDate: new Date("2026-10-01"),
    endDate: new Date("2026-12-03"),
    companyLogoImg: "/projects/antigravity-s-tier-core/cover.png",
    pagesInfoArr: [
      {
        title: "Skills Registry, MCP Mesh & Security Guardrails",
        description:
          "Modular architecture coordinating domain skills, MCP schema verification, SHA-256 pre-action backups, and zero-slop engineering audits.",
        imgArr: ["/projects/antigravity-s-tier-core/cover.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Antigravity S-Tier Core is an open-source configuration and automation ecosystem designed to turn AI coding assistants into disciplined, verifiable engineering teams.",
        "It packages 161+ specialized skills (covering AppSec, OWASP, Backend Architecture, Data Engineering, and Frontend UI parity), 46 MCP tool schema suites, and machine-global Python/PowerShell guardrail scripts for atomic backups, architecture boundary audits, and rolling checkpoints.",
        "Includes dedicated security hardening against SSRF, unsafe shell execution, and destructive Git operations.",
      ],
      bullets: [
        "Curated and structured 161+ S-Tier engineering skills and 46 MCP tool schema suites with 100% trigger coverage.",
        "Hardened SSRF and shell execution paths in custom MCP tooling and enforced 4-layer Git push protection policies.",
        "Built portable cross-machine installers and machine-global backup, diff, rollback, and audit scripts.",
      ],
    },
  },
  {
    id: "antigravity-mcp-bridge",
    companyName: "Antigravity Workflow Bridge — Multi-Agent MCP Server",
    type: "Personal",
    category: ["AI & ML", "DevTools", "Backend"],
    shortDescription:
      "Python Model Context Protocol (MCP) server implementing a Multi-Agent Adapter Pattern and AgentRegistry to coordinate Lead planning and DEV execution via a deterministic local journal.",
    githubLink: "https://github.com/fframe11/Gpt_connect_Ant_Mcp",
    techStack: ["Python", "MCP", "LLM Agents", "CI/CD", "Git"],
    startDate: new Date("2026-10-01"),
    endDate: new Date("2026-11-07"),
    companyLogoImg: "/projects/antigravity-mcp-bridge/cover.png",
    pagesInfoArr: [
      {
        title: "Multi-Agent Adapter & Passive DEV MCP Architecture",
        description:
          "Clean separation of official_relay, passive_dev mailbox, AgentRegistry, and independent byte/hash verification gates.",
        imgArr: ["/projects/antigravity-mcp-bridge/cover.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Antigravity Workflow Bridge implements a clean, policy-compliant Model Context Protocol (MCP) orchestration layer enabling Lead-to-DEV task delegation without extra inference API keys.",
        "Refactored around an extensible Multi-Agent Adapter Pattern and `AgentRegistry`, the bridge separates outbound relaying (`official_relay`) from passive IDE tool mailboxes (`passive_dev`) backed by an authoritative local journal.",
        "Verified end-to-end in a full closed-loop acceptance round covering planning, task release, real IDE execution, independent PM byte/hash verification, and final review.",
      ],
      bullets: [
        "Implemented Multi-Agent Adapter Pattern, AgentRegistry, and deterministic local task journaling in Python.",
        "Completed verified closed-loop multi-agent round-trip acceptance with independent byte/hash verification.",
        "Enforced strict terms-compliance boundaries by retiring legacy consumer-chat automation paths in favor of official MCP plugins.",
      ],
    },
  },
  {
    id: "nxn-video-studio",
    companyName: "NXN — Autonomous AI Short Video Production Studio",
    type: "Personal",
    category: ["AI & ML", "Full Stack", "DevTools"],
    shortDescription:
      "End-to-end automated 9:16 (1080×1920 @ 30 FPS) documentary short video pipeline combining n8n, Remotion Studio, faster-whisper, FFmpeg TamSub silence cutting, TTS, and 95/100 automated QC.",
    techStack: [
      "Python",
      "Typescript",
      "Remotion",
      "n8n",
      "FFmpeg",
      "React",
      "Docker",
    ],
    startDate: new Date("2026-10-01"),
    endDate: new Date("2026-11-13"),
    companyLogoImg: "/projects/nxn-video-studio/cover.png",
    pagesInfoArr: [
      {
        title: "Generated 9:16 Documentary QC Contact Sheet",
        description:
          "Real 5-frame automated QC output from 'Kobe Bryant: The Mamba Mentality' (1080×1920, 30 FPS, -14 LUFS AAC audio, kinetic Thai subtitles, QC Score 95/100).",
        imgArr: ["/projects/nxn-video-studio/contact_sheet.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "NXN is a production-grade autonomous short-form video studio engineered to produce daily 10-15 second vertical documentaries (1080×1920, 30 FPS) for TikTok, YouTube Shorts, and Instagram Reels.",
        "Orchestrated via n8n workflows and Python schedulers, the pipeline automates topic research, footage curation, bilingual scriptwriting (Thai/English), Edge-TTS voice synthesis, faster-whisper word-level alignment, TamSub peak-based FFmpeg silence cutting, Remotion motion graphics, and -14 LUFS audio mastering.",
        "Every rendered MP4 passes an automated Quality Control (QC) frame-sampling scorer before export.",
      ],
      bullets: [
        "Implemented TamSub peak-based silence cutting and FFmpeg audio mastering (-14 LUFS, 44.1kHz AAC).",
        "Integrated faster-whisper transcription with kinetic ASS/Remotion subtitles in both Thai and English.",
        "Verified production outputs scoring 94-95/100 on automated multi-frame visual & audio QC checks.",
      ],
    },
  },
  {
    id: "movie-graph-analytics",
    companyName: "Movie Review Data Engineering & Graph Analytics",
    type: "Personal",
    category: ["Data Engineering", "AI & ML"],
    shortDescription:
      "End-to-end movie review web scraping, NLP text preprocessing across 1,000,000+ review tokens, and NetworkX/Gephi co-occurrence graph modeling for content recommendation.",
    techStack: ["Python", "Pandas", "NetworkX", "Scikit-Learn"],
    startDate: new Date("2025-08-01"),
    endDate: new Date("2025-11-01"),
    companyLogoImg: "/projects/movie-graph-analytics/cover.png",
    pagesInfoArr: [
      {
        title: "Gephi / NetworkX Movie Co-Occurrence Graph",
        description:
          "Real generated network graph mapping thematic relationships across Thai cinema titles (Shutter, The Medium, 13 Beloved, Pee Nak) and review dimensions (Horror/Fear, Plot/Storytelling, Cinematography).",
        imgArr: ["/projects/movie-graph-analytics/cover.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "An applied Data Engineering & Graph Analytics project processing large-scale movie review corpora from automated web scraping through Pandas cleaning, NLP tokenization, and network recommendation modeling.",
        "Co-occurrence matrices between movie titles and thematic audience dimensions were exported as Gephi node/edge tables (`gephi_nodes.csv`, `gephi_edges.csv`) to surface strong latent clusters for content recommendation.",
      ],
      bullets: [
        "Built automated Python web scraping notebooks and Pandas ETL cleaning pipelines processing 1,000,000+ review tokens.",
        "Constructed NetworkX adjacency graphs and Gephi visual clusters linking movies to narrative and emotional themes.",
        "Delivered full technical data analysis documentation and presentation artifacts.",
      ],
    },
  },
  {
    id: "mobile-performance-toolkit",
    companyName: "Upgraded Mobile Performance Toolkit (Android / One UI)",
    type: "Personal",
    category: ["DevTools", "Mobile Dev"],
    shortDescription:
      "Zero-root, 100% reversible Android & Samsung One UI ADB optimization suite solving thermal throttling, ghost touches, and hotspot speed while preserving Knox 0x0 and banking app integrity.",
    githubLink: "https://github.com/fframe11/Upgrad_Mobile_Perfomance",
    techStack: ["PowerShell", "Android ADB", "Git"],
    startDate: new Date("2026-10-15"),
    endDate: new Date("2026-11-02"),
    companyLogoImg: "/projects/mobile-performance-toolkit/cover.png",
    pagesInfoArr: [
      {
        title: "Non-Invasive User-Space ADB Architecture",
        description:
          "Operates strictly under Android UID 2000 shell permissions with full Play Integrity preservation and instant rollback support.",
        imgArr: ["/projects/mobile-performance-toolkit/cover.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "A production-grade PowerShell and Android ADB optimization suite crafted for Samsung Galaxy (One UI) and Android 11+ devices experiencing thermal throttling, erratic gesture navigation, or degraded tethering performance.",
        "Unlike root-based tweaks or custom ROMs, every tuning profile executes strictly within Android's documented user-space shell (`UID 2000`), leaving the Samsung Knox e-fuse (`0x0`) and Google Play Integrity completely intact so Thai banking apps (SCB EASY, K PLUS, Krungthai NEXT, Bangkok Bank) continue working seamlessly.",
      ],
      bullets: [
        "Zero-root design preserving Knox 0x0 and MEETS_DEVICE_INTEGRITY for all banking and wallet apps.",
        "100% reversible package and system-property profiles with single-command rollback.",
        "Published open-source under MIT license with modular PowerShell configuration profiles.",
      ],
    },
  },
  {
    id: "wellmeadows-hospital",
    companyName: "Wellmeadows Hospital Management System & SQL DB",
    type: "Personal",
    category: ["Backend", "Data Engineering"],
    shortDescription:
      "Normalized healthcare relational database schema, SQL Server DDL/queries, and Visual Basic .NET desktop application managing wards, patients, staff, appointments, and pharmaceutical supplies.",
    githubLink: "https://github.com/fframe11/wellmeasdows",
    techStack: ["VB.NET", "SQL Server", "SQL"],
    startDate: new Date("2025-05-01"),
    endDate: new Date("2025-08-29"),
    companyLogoImg: "/projects/wellmeadows-hospital/cover.png",
    pagesInfoArr: [
      {
        title: "Normalized Database & Desktop Information System",
        description:
          "3NF SQL Server relational schema paired with a Visual Basic .NET WinForms clinical administration client.",
        imgArr: ["/projects/wellmeadows-hospital/cover.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Built from the classic Wellmeadows Hospital case study, this project pairs a fully normalized Microsoft SQL Server relational database (`github.com/fframe11/Data`) with a Visual Basic .NET desktop management application (`github.com/fframe11/wellmeasdows`).",
        "Covers end-to-end hospital workflows including patient registration, ward allocation, staff rosters, supplier orders, medication administration, and operational SQL reporting.",
      ],
      bullets: [
        "Designed normalized 3NF SQL Server schemas, foreign-key constraints, table DDL, and operational reporting queries.",
        "Developed Visual Basic .NET desktop modules for clinical data entry, ward management, and CRUD workflows.",
        "Published both application source and SQL database schemas publicly on GitHub.",
      ],
    },
  },
];

export const featuredProjects = Projects.slice(0, 6);
