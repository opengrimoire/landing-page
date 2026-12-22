/** Open Grimoire's account name on every platform. */
const handle = "opengrimoire";

/** Account name as shown to visitors. */
export const socialHandle = `@${handle}`;

/** Open Grimoire's official profiles. Keep `public/llms.txt` in sync. */
export const socialLinks = {
  github: `https://github.com/${handle}`,
  x: `https://x.com/${handle}`,
} as const;
