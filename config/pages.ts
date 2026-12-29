import { ValidPages } from "./constants";

type PagesConfig = {
  [key in ValidPages]: {
    title: string;
    description: string;
    metadata: {
      title: string;
      description: string;
    };
  };
};

export const pagesConfig: PagesConfig = {
  home: {
    title: "Home",
    description: "Welcome to Witchayut Kaewngern's engineering portfolio.",
    metadata: {
      title: "Home",
      description:
        "Witchayut Kaewngern — Data Engineer, Backend Developer & Applied AI Builder.",
    },
  },
  skills: {
    title: "Skills",
    description:
      "Core engineering, data platform, backend, and applied AI technologies I ship with.",
    metadata: {
      title: "Skills",
      description:
        "Technical skills of Witchayut Kaewngern across Data Engineering, Backend Development, MLOps, and Applied AI.",
    },
  },
  projects: {
    title: "Projects",
    description:
      "Production systems, live web demos, data engineering platforms, MLOps pipelines, and applied AI projects.",
    metadata: {
      title: "Projects",
      description:
        "Selected engineering projects and verified live demos built by Witchayut Kaewngern.",
    },
  },
  contact: {
    title: "Contact",
    description:
      "Open to Data Engineering, Backend Development, and Applied AI collaborations.",
    metadata: {
      title: "Contact",
      description: "Get in touch with Witchayut Kaewngern.",
    },
  },
  contributions: {
    title: "Open Source & Awards",
    description:
      "Public GitHub repositories, hackathon honors, and community engineering toolkits.",
    metadata: {
      title: "Open Source & Awards",
      description:
        "Open-source repositories, hackathons, and technical contributions by Witchayut Kaewngern.",
    },
  },
  resume: {
    title: "Resume",
    description: "Witchayut Kaewngern's resume.",
    metadata: {
      title: "Resume",
      description: "View or download Witchayut Kaewngern's resume (PDF).",
    },
  },
  blogs: {
    title: "Engineering Notes",
    description:
      "Deep dives on data observability, reliable NestJS backends, and computer vision MLOps.",
    metadata: {
      title: "Engineering Notes",
      description:
        "Technical architecture notes by Witchayut Kaewngern on data pipelines, backends, and applied AI.",
    },
  },
  experience: {
    title: "Experience",
    description:
      "Work experience across backend engineering, data engineering, and production partnerships.",
    metadata: {
      title: "Experience",
      description:
        "Professional experience and academic background of Witchayut Kaewngern.",
    },
  },
};
