export interface contributionsInterface {
  repo: string;
  contibutionDescription: string;
  repoOwner: string;
  link: string;
}

export const contributionsUnsorted: contributionsInterface[] = [
  {
    repo: "ETL-V2 (Data Serve / SDOQAP)",
    contibutionDescription:
      "Open-source Scalable Data Observability & Quality Assurance Platform with PySpark rules engine, schema drift governance, and React dashboards.",
    repoOwner: "fframe11",
    link: "https://github.com/fframe11/ETL-V2",
  },
  {
    repo: "fee-five (CDG Hackathon 2026 — Top 21 Finalist)",
    contibutionDescription:
      "TAM AI assistive mobility system for visually and mobility impaired users featuring Flutter voice UX, PostGIS barrier routing, YOLOv8, and Bangkok GTFS.",
    repoOwner: "fframe11",
    link: "https://github.com/fframe11/fee-five",
  },
  {
    repo: "cefr (Glova CEFR Mastery Platform)",
    contibutionDescription:
      "Full-stack Next.js + Cloudflare Workers + Supabase English proficiency and Cambridge A1-C2 exam platform with 6 interactive skill studios.",
    repoOwner: "fframe11",
    link: "https://github.com/fframe11/cefr",
  },
  {
    repo: "-antigravity-s-tier-core",
    contibutionDescription:
      "Enterprise AI agent ecosystem packaging 161+ domain skills, 46 MCP tool schema suites, Auto-Swarm workflows, and security guardrails.",
    repoOwner: "fframe11",
    link: "https://github.com/fframe11/-antigravity-s-tier-core",
  },
  {
    repo: "hackraton (SUT-DIGITAL HACKATHON 2026)",
    contibutionDescription:
      "Nucistion Thai food nutrition scanning, personalized dietary recommendation algorithms, and B2B clinical health analytics prototype.",
    repoOwner: "fframe11",
    link: "https://github.com/fframe11/hackraton",
  },
  {
    repo: "Gpt_connect_Ant_Mcp",
    contibutionDescription:
      "Multi-agent Model Context Protocol (MCP) bridge using Adapter Pattern and AgentRegistry for deterministic Lead-to-DEV task orchestration.",
    repoOwner: "fframe11",
    link: "https://github.com/fframe11/Gpt_connect_Ant_Mcp",
  },
  {
    repo: "Upgrad_Mobile_Perfomance",
    contibutionDescription:
      "Zero-root Android/Samsung One UI performance optimization toolkit preserving Knox 0x0 warranty bit and banking app Play Integrity.",
    repoOwner: "fframe11",
    link: "https://github.com/fframe11/Upgrad_Mobile_Perfomance",
  },
  {
    repo: "Japanese Chamber of Commerce, Bangkok (JCCB) Scholarship",
    contibutionDescription:
      "Awarded academic scholarship while studying Digital Technology (Data Engineering) at Suranaree University of Technology (GPA 3.71).",
    repoOwner: "Academic Honor",
    link: "/Witchayut_Kaewngern_Resume.pdf",
  },
];

export const featuredContributions: contributionsInterface[] =
  contributionsUnsorted.slice(0, 3);
