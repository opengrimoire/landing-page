export interface Project {
  name: string;
  slug: string;
  description: string;
  tags: string[];
  github?: string;
}

export const projects: Project[] = [
  {
    name: "Financial Grimoire",
    slug: "financial-grimoire",
    description:
      "Access, export, visualize, analyze and chat with clean financial data from U.S. and Mexican public companies. Free, open-source, local, private-first and P2P-powered desktop app.",
    tags: ["Desktop", "Open-source", "AI-powered", "P2P"],
    github: "https://github.com/OpenGrimoire/financial-grimoire",
  },
  {
    name: "GanbaruAI",
    slug: "ganbaruai",
    description:
      "Free, 100% open-source, private-first, productivity and note-taking local desktop/mobile app. Features a gamified and intelligent Calendar/Kanban, Pomodoro, mindless browsing stopper and more.",
    tags: ["Desktop", "Mobile", "Open-source", "AI-powered"],
    github: "https://github.com/OpenGrimoire/ganbaruai",
  },
  {
    name: "WizardApply",
    slug: "wizardapply",
    description:
      "Generate ATS-optimized CVs and cover letters, automate job applications, explore region-specific public job help resources, job market insights and scholarships.",
    tags: ["Desktop", "Open-source", "AI-powered"],
    github: "https://github.com/OpenGrimoire/wizardapply",
  },
  {
    name: "DataSmith",
    slug: "datasmith",
    description:
      "Clean, transform, and intelligently anonymize raw data into production-ready databases. Free, open-source, local, and both dev and user-friendly desktop app.",
    tags: ["Desktop", "Open-source", "AI-powered"],
    github: "https://github.com/OpenGrimoire/datasmith",
  },
  {
    name: "FederatedGuild",
    slug: "federatedguild",
    description:
      "Free and open-source federated learning/analysis framework and app that lets organizations obtain insights and train models safely without sharing raw data.",
    tags: ["Framework", "Open-source", "Privacy"],
    github: "https://github.com/OpenGrimoire/federatedguild",
  },
  {
    name: "Readsonance",
    slug: "readsonance",
    description:
      "Free and open-source e-reader that automatically matches Spotify/YouTube/local soundtracks to your reading context and progression.",
    tags: ["Desktop", "Open-source"],
    github: "https://github.com/OpenGrimoire/readsonance",
  },
];
