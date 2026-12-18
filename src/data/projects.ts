import type { ImageMetadata } from "astro";
import ganbaruLogo from "../assets/logos/ganbaru.webp";
import type { ShowcaseMedia } from "./showcase";

export interface Project {
  name: string;
  slug: string;
  description: string;
  /** Used only for structured data. */
  tags: string[];
  /** Used only for structured data. */
  logo: ImageMetadata;
  github: string;
  /** Path of the project's own landing page on this site, such as `/ganbaru/`. */
  page?: string;
  media?: ShowcaseMedia;
}

/** Projects that are ready to use. Others are added once they are. */
export const projects: Project[] = [
  {
    name: "Ganbaru",
    slug: "ganbaru",
    description:
      "Anti-procrastination and anti-burnout workspace: calendar-driven pomodoro, distraction blocker, project manager, notes, chat and cloud-free sync.",
    tags: ["Desktop", "Mobile", "Open-source", "AI-powered"],
    logo: ganbaruLogo,
    github: "https://github.com/opengrimoire/ganbaru",
    page: "/ganbaru/",
  },
];
