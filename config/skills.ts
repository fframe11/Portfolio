import { Icons } from "@/components/common/icons";

export interface skillsInterface {
  name: string;
  description: string;
  rating: number;
  icon: any;
}

export const skillsUnsorted: skillsInterface[] = [
  {
    name: "Python",
    description:
      "Data pipelines, FastAPI backends, computer vision workflows, NLP modeling, and quantitative automation.",
    rating: 5,
    icon: Icons.python,
  },
  {
    name: "TypeScript",
    description:
      "End-to-end strict type safety across NestJS modular backends, Next.js apps, and Zod-validated APIs.",
    rating: 5,
    icon: Icons.typescript,
  },
  {
    name: "NestJS",
    description:
      "Modular monolith backends with Prisma, RBAC, Transactional Outbox, Idempotency, and Redis rate limiting.",
    rating: 5,
    icon: Icons.nestjs,
  },
  {
    name: "FastAPI",
    description:
      "High-performance async Python REST APIs with OpenAPI docs, PostGIS geospatial queries, and AI agents.",
    rating: 5,
    icon: Icons.fastapi,
  },
  {
    name: "PostgreSQL",
    description:
      "Relational schema design, Prisma migrations, PostGIS spatial queries, indexing, and audit trail logging.",
    rating: 5,
    icon: Icons.postgresql,
  },
  {
    name: "Apache Spark",
    description:
      "Config-driven PySpark data quality validation engines, Medallion lakehouse pipelines, and anomaly detection.",
    rating: 5,
    icon: Icons.apachespark,
  },
  {
    name: "Docker",
    description:
      "Containerized multi-service stacks for MLflow, MinIO, CVAT, FastAPI, NestJS, and reproducible local/cloud deploys.",
    rating: 5,
    icon: Icons.docker,
  },
  {
    name: "Next.js",
    description:
      "Full-stack App Router web platforms deployed on Cloudflare Workers, Vercel, and Render with SSR and API routes.",
    rating: 5,
    icon: Icons.nextjs,
  },
  {
    name: "Prisma",
    description:
      "Type-safe PostgreSQL schema modeling, automated CI/CD database migrations, and atomic transactional workflows.",
    rating: 5,
    icon: Icons.prisma,
  },
  {
    name: "MinIO S3",
    description:
      "Self-hosted S3-compatible object storage pipelines ingesting and verifying 10,000+ computer vision assets.",
    rating: 4,
    icon: Icons.minio,
  },
  {
    name: "MLflow",
    description:
      "Experiment tracking, metric comparison, S3 artifact storage, and model lifecycle management for CV/ML teams.",
    rating: 4,
    icon: Icons.mlflow,
  },
  {
    name: "Google Cloud",
    description:
      "Production deployments on Cloud Run, Pub/Sub event workers, and Google Identity Platform authentication.",
    rating: 4,
    icon: Icons.googlecloud,
  },
  {
    name: "Redis",
    description:
      "Distributed rate limiting, low-latency caching, and state coordination for high-reliability backend APIs.",
    rating: 4,
    icon: Icons.redis,
  },
  {
    name: "React",
    description:
      "Interactive data observability dashboards, desktop trading cockpits, and responsive web applications.",
    rating: 4,
    icon: Icons.react,
  },
  {
    name: "Node.js",
    description:
      "Server-side APIs, Express microservices, worker processes, and automated build/validation scripts.",
    rating: 5,
    icon: Icons.nodejs,
  },
  {
    name: "PyTorch",
    description:
      "GPU-accelerated YOLOv8 and Segment Anything Model (SAM) inference and custom dataset auto-labeling.",
    rating: 4,
    icon: Icons.pytorch,
  },
  {
    name: "OpenCV",
    description:
      "Real-time RTSP CCTV video stream capture, frame preprocessing, and bounding-box visualization pipelines.",
    rating: 4,
    icon: Icons.opencv,
  },
  {
    name: "Scikit-Learn",
    description:
      "TF-IDF NLP classification across 1M-row text corpora, ensemble meta-labeling, and model evaluation.",
    rating: 4,
    icon: Icons.scikitlearn,
  },
  {
    name: "Elasticsearch",
    description:
      "Schema-drift proposal governance queues, metadata indexing, and observability event search.",
    rating: 4,
    icon: Icons.elasticsearch,
  },
  {
    name: "Grafana",
    description:
      "Real-time operational dashboards tracking data quality scores, drift alerts, and Population Stability Index.",
    rating: 4,
    icon: Icons.grafana,
  },
  {
    name: "Supabase",
    description:
      "Managed Postgres, authentication, row-level security, and real-time sync for Next.js applications.",
    rating: 4,
    icon: Icons.supabase,
  },
  {
    name: "Cloudflare Workers",
    description:
      "Edge deployment of Next.js applications via OpenNext and Wrangler with strict security headers.",
    rating: 4,
    icon: Icons.cloudflare,
  },
  {
    name: "Flutter & Dart",
    description:
      "Accessible cross-platform mobile apps with voice-only navigation UX and real-time AI assistant integration.",
    rating: 4,
    icon: Icons.flutter,
  },
  {
    name: "Tailwind CSS",
    description:
      "Rapid design-system implementation for clean, responsive light and dark user interfaces.",
    rating: 4,
    icon: Icons.tailwindcss,
  },
  {
    name: "Git & CI/CD",
    description:
      "Automated testing, Prisma migration pipelines, PR review workflows, and multi-environment delivery.",
    rating: 5,
    icon: Icons.git,
  },
];

export const skills = skillsUnsorted
  .slice()
  .sort((a, b) => b.rating - a.rating);

export const featuredSkills = skills.slice(0, 6);
