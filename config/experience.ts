import { ValidSkills } from "./constants";

export interface ExperienceInterface {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: Date;
  endDate: Date | "Present";
  description: string[];
  achievements: string[];
  skills: ValidSkills[];
  companyUrl?: string;
  logo?: string;
}

export const experiences: ExperienceInterface[] = [
  {
    id: "itim-promptwork",
    position: "Backend Developer (Part-time Contract)",
    company: "ITIM Co., Ltd. (iTim Plus)",
    location: "Thailand (Remote / Hybrid)",
    startDate: new Date("2026-09-01"),
    endDate: new Date("2026-12-01"),
    description: [
      "Built the PromptWork backend on NestJS and TypeScript for a hospitality job-matching platform connecting businesses with job seekers.",
      "Owned PostgreSQL 15 schema and Prisma migrations with State Machine, Idempotency, and Transactional Outbox guarantees.",
      "Shipped shared platform libraries for structured logging, trace middleware, standardized errors, Redis rate limiting, and Cloud Run deployment.",
    ],
    achievements: [
      "Engineered a modular monolith with separate public apps/api and private apps/worker entry points relaying Transactional Outbox events to Google Cloud Pub/Sub.",
      "Implemented authentication with server-side Google Identity Platform token verification, Role-Based Access Control (RBAC), company management, job seeker profiles, notifications, and admin modules.",
      "Built full Audit Log and Status History tracking recording actor identity on every state transition so client retries never duplicate writes or drop events.",
      "Integrated Prisma migrations and automated verification suites into CI/CD for production readiness on Google Cloud Run.",
    ],
    skills: [
      "Nest.js",
      "Typescript",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Google Cloud",
      "Docker",
      "CI/CD",
    ],
    companyUrl: "https://itimplus.com",
    logo: "/experience/itim-plus-logo.png",
  },
  {
    id: "foundy-unspoken-bond",
    position: "Full-Stack Backend Partner",
    company: "Foundy (Foundy.pet)",
    location: "Thailand (Remote)",
    startDate: new Date("2026-05-01"),
    endDate: new Date("2026-06-01"),
    description: [
      "Partnered with Foundy.pet to build the Unspoken Bond Quiz, an interactive storytelling personality experience.",
      "Developed type-safe RESTful APIs using Node.js, Express, TypeScript, and Zod request validation.",
      "Implemented a dynamic scoring engine for multi-scene quiz evaluation, 16-type categorization, and shareable result cards.",
    ],
    achievements: [
      "Built and shipped the full Unspoken Bond Quiz as a standalone production Vercel deployment integrated into the Foundy.pet ecosystem.",
      "Enforced end-to-end TypeScript and Zod schema validation across client submission payloads and scoring pipelines.",
      "Crafted a 10-scene interactive cat POV storytelling experience with background audio controls and instant result sharing.",
    ],
    skills: [
      "Typescript",
      "Node.js",
      "express.js",
      "Zod",
      "React",
      "Vite",
      "Tailwind CSS",
      "Vercel",
    ],
    companyUrl: "https://foundy.pet",
    logo: "/experience/foundy-pet-logo.png",
  },
  {
    id: "tiger-team-academy",
    position: "Data Engineering Trainee",
    company: "The Tiger Team Academy",
    location: "Thailand",
    startDate: new Date("2025-01-01"),
    endDate: new Date("2026-01-01"),
    description: [
      "Contributed to Project Metropolise, a CCTV-integrated computer vision system detecting traffic violations and vehicle accidents.",
      "Built a scalable MinIO S3 image ingestion pipeline processing 10,000+ objects with automated transfer, naming, and integrity verification.",
      "Engineered GPU auto-labeling pipelines (YOLOv8 + SAM), managed CVAT/Roboflow workflows, and deployed MLflow via Docker Compose.",
    ],
    achievements: [
      "Processed and verified 10,000+ CCTV image objects through an automated MinIO S3 ingestion and CVAT-mounted dataset pipeline.",
      "Developed the AutomaticMetro GPU streaming & auto-labeling pipeline achieving ~95% bounding-box accuracy using Segment Anything Model (SAM) and YOLOv8.",
      "Profiled raw datasets for nulls, duplicates, outliers, and label consistency, and standardized format conversion scripts in Python.",
      "Deployed self-hosted MLflow + MinIO via Docker Compose for reproducible experiment tracking, artifact versioning, and model comparison.",
    ],
    skills: [
      "Python",
      "MinIO S3",
      "MLflow",
      "Docker",
      "YOLOv8",
      "SAM",
      "CVAT",
      "Roboflow",
      "OpenCV",
    ],
    companyUrl: "https://thetigerteamacademy.net",
    logo: "/experience/tiger-team-academy-logo.png",
  },
];
