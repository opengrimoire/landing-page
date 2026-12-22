import type { APIRoute } from "astro";
import { ganbaru } from "../../data/ganbaru";

const validityMonths = 12;

/** Serves `security.txt` (RFC 9116). The required expiry date is renewed on every build. */
export const GET: APIRoute = ({ site, url }) => {
  const expires = new Date();
  expires.setUTCMonth(expires.getUTCMonth() + validityMonths);

  const lines = [
    `Contact: ${ganbaru.githubUrl}/security/advisories/new`,
    `Policy: ${ganbaru.githubUrl}/security/policy`,
    `Expires: ${expires.toISOString()}`,
    "Preferred-Languages: en",
    `Canonical: ${new URL(url.pathname, site).href}`,
  ];

  return new Response(`${lines.join("\n")}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
