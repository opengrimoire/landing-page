/** Content types of the stacked sections rendered by `src/components/showcase.astro`. */

/**
 * A looping, silent animation shown below an item. Paths are site-relative, such as `/ganbaru/tour/calendar.webm`.
 * The poster is shown while loading and instead of the video when the visitor prefers reduced motion.
 */
export interface ShowcaseMedia {
  webm: string;
  mp4: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
}

export interface ShowcaseLink {
  label: string;
  href: string;
  /** Accessible name, for labels that are not clear on their own, such as "Learn more". */
  ariaLabel: string;
}

export interface ShowcaseItem {
  id: string;
  headline: string;
  body?: string;
  link?: ShowcaseLink;
  media?: ShowcaseMedia;
}
