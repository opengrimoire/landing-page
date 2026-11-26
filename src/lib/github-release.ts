/**
 * Reads the latest GitHub release of a repository at build time, so download links always point to the current
 * installers without editing the site for each release.
 */

/** One downloadable file of a release. */
export interface ReleaseAsset {
  name: string;
  url: string;
  /** File size in bytes. */
  size: number;
}

/** The parts of a GitHub release the site needs. */
export interface LatestRelease {
  version: string;
  publishedAt: string;
  pageUrl: string;
  assets: ReleaseAsset[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseAsset(value: unknown): ReleaseAsset | undefined {
  if (!isRecord(value)) return undefined;
  const { name, browser_download_url: url, size } = value;
  if (typeof name !== "string" || typeof url !== "string" || typeof size !== "number") return undefined;
  return { name, url, size };
}

/**
 * Validates the GitHub API response for a release.
 *
 * @param value - Parsed JSON from `GET /repos/{owner}/{repo}/releases/latest`.
 * @param tagPrefix - Prefix stripped from the tag to get the version, such as `app-v`.
 * @returns The release, or `undefined` when the response does not have the expected shape.
 */
export function parseLatestRelease(value: unknown, tagPrefix: string): LatestRelease | undefined {
  if (!isRecord(value)) return undefined;
  const { tag_name: tag, published_at: publishedAt, html_url: pageUrl, assets } = value;
  if (typeof tag !== "string" || typeof publishedAt !== "string" || typeof pageUrl !== "string") return undefined;
  if (!Array.isArray(assets)) return undefined;
  const version = tag.startsWith(tagPrefix) ? tag.slice(tagPrefix.length) : tag;
  const parsedAssets = assets.map(parseAsset).filter((asset): asset is ReleaseAsset => asset !== undefined);
  return { version, publishedAt, pageUrl, assets: parsedAssets };
}

const releaseCache = new Map<string, Promise<LatestRelease | undefined>>();

/**
 * Fetches the latest release of `repository` (`owner/name`) once per build.
 *
 * A `GITHUB_TOKEN` environment variable is used when present, to avoid the anonymous rate limit. Network or format
 * errors are logged and return `undefined`, so callers can fall back to the releases page instead of failing the
 * build.
 *
 * @param repository - Repository in `owner/name` form.
 * @param tagPrefix - Prefix stripped from the tag to get the version.
 */
export function fetchLatestRelease(repository: string, tagPrefix: string): Promise<LatestRelease | undefined> {
  const cached = releaseCache.get(repository);
  if (cached) return cached;

  const request = (async () => {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    };
    const token = process.env.GITHUB_TOKEN;
    if (token) headers.Authorization = `Bearer ${token}`;

    try {
      const response = await fetch(`https://api.github.com/repos/${repository}/releases/latest`, { headers });
      if (!response.ok) {
        console.warn(`Latest release of ${repository} unavailable (HTTP ${response.status}); using the releases page.`);
        return undefined;
      }
      const release = parseLatestRelease(await response.json(), tagPrefix);
      if (!release) console.warn(`Unexpected release format for ${repository}; using the releases page.`);
      return release;
    } catch (error) {
      console.warn(`Could not fetch the latest release of ${repository}; using the releases page.`, error);
      return undefined;
    }
  })();

  releaseCache.set(repository, request);
  return request;
}

/**
 * Finds the first asset whose name matches `pattern`.
 *
 * @returns The asset, or `undefined` when the release is missing or has no such file.
 */
export function findAsset(release: LatestRelease | undefined, pattern: RegExp): ReleaseAsset | undefined {
  return release?.assets.find((asset) => pattern.test(asset.name));
}
