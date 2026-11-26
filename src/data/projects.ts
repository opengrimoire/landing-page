import type { ImageMetadata } from "astro";
import datasmithLogo from "../assets/logos/datasmith.webp";
import federatedGuildLogo from "../assets/logos/federated-guild.webp";
import financeGrimoireLogo from "../assets/logos/finance-grimoire.webp";
import ganbaruLogo from "../assets/logos/ganbaru.webp";
import laborGrimoireLogo from "../assets/logos/labor-grimoire.webp";
import readsonanceLogo from "../assets/logos/readsonance.webp";

export interface ProjectLogo {
  src: ImageMetadata;
  alt: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export interface Project {
  name: string;
  slug: string;
  description: string;
  tags: string[];
  logo: ProjectLogo;
  github?: string;
  /** Path of the project's own landing page on this site, such as `/ganbaru/`. */
  page?: string;
  screenshot?: ProjectScreenshot;
}

export const projects: Project[] = [
  {
    name: "Ganbaru",
    slug: "ganbaru",
    description:
      "Anti-procrastination and anti-burnout workspace: calendar-driven pomodoro, distraction blocker, project manager, notes, chat and cloud-free sync.",
    tags: ["Desktop", "Mobile", "Open-source", "AI-powered"],
    logo: {
      src: ganbaruLogo,
      alt: "Ganbaru icon",
    },
    github: "https://github.com/opengrimoire/ganbaru",
    page: "/ganbaru/",
  },
  {
    name: "Finance Grimoire",
    slug: "finance-grimoire",
    description:
      "Access, export, visualize, analyze and chat with clean financial data from U.S. and Mexican public companies.",
    tags: ["Desktop", "Open-source", "AI-powered", "P2P"],
    logo: {
      src: financeGrimoireLogo,
      alt: "Finance Grimoire icon",
    },
    github: "https://github.com/opengrimoire/finance-grimoire",
  },
  {
    name: "Labor Grimoire",
    slug: "labor-grimoire",
    description:
      "Generate ATS-optimized CVs and cover letters, automate job applications, explore region-specific public job help resources, job market insights and scholarships.",
    tags: ["Desktop", "Open-source", "AI-powered"],
    logo: {
      src: laborGrimoireLogo,
      alt: "Labor Grimoire icon",
    },
    github: "https://github.com/opengrimoire/labor-grimoire",
  },
  {
    name: "Datasmith",
    slug: "datasmith",
    description:
      "Clean, transform and intelligently anonymize raw data into production-ready databases for developers and end users.",
    tags: ["Desktop", "Open-source", "AI-powered"],
    logo: {
      src: datasmithLogo,
      alt: "Datasmith icon",
    },
    github: "https://github.com/opengrimoire/datasmith",
  },
  {
    name: "Federated Guild",
    slug: "federated-guild",
    description:
      "Federated learning and analysis framework that lets organizations obtain insights and train models safely without sharing raw data.",
    tags: ["Framework", "Open-source", "Privacy"],
    logo: {
      src: federatedGuildLogo,
      alt: "Federated Guild icon",
    },
    github: "https://github.com/opengrimoire/federated-guild",
  },
  {
    name: "Readsonance",
    slug: "readsonance",
    description:
      "E-reader that automatically matches Spotify, YouTube or local soundtracks to your reading context and progression.",
    tags: ["Desktop", "Open-source"],
    logo: {
      src: readsonanceLogo,
      alt: "Readsonance icon",
    },
    github: "https://github.com/opengrimoire/readsonance",
  },
];
