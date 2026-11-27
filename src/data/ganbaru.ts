/**
 * Content of the Ganbaru landing page at `/ganbaru/`.
 *
 * Feature texts follow the app's first-run tour (`vaultSetup` messages in the Ganbaru repository), in the same order.
 * Keep them in sync when the tour changes, and keep `public/llms.txt` in sync with this file.
 */

import { findAsset, type LatestRelease } from "../lib/github-release";

/**
 * A looping, silent onboarding animation shown below a feature. Files live in `public/ganbaru/tour/`; paths are
 * site-relative, such as `/ganbaru/tour/calendar.webm`. The poster is shown while loading and instead of the video
 * when the visitor prefers reduced motion.
 */
export interface FeatureMedia {
  webm: string;
  mp4: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
}

export interface GanbaruFeature {
  id: string;
  headline: string;
  body: string;
  media?: FeatureMedia;
}

/** An installer file from the latest release. `pattern` matches the release asset name. */
export interface FileDownloadOption {
  kind: "file";
  label: string;
  /** File extension, such as `.deb`. */
  detail: string;
  pattern: RegExp;
}

/** An install through a package manager, shown as a copyable command. */
export interface CommandDownloadOption {
  kind: "command";
  label: string;
  /** Where the package comes from, such as `AUR`. */
  detail: string;
  command: string;
  /** The package's page, linked from the label. */
  href: string;
}

export type DownloadOption = FileDownloadOption | CommandDownloadOption;

/** Systems with a Ganbaru build. The download button detects them from the visitor's browser. */
export type DownloadPlatformId = "windows" | "linux" | "android";

export interface DownloadPlatform {
  id: DownloadPlatformId;
  name: string;
  /** Supported system versions, shown in parentheses after the name, such as `10 and 11`. */
  versions?: string;
  /** CPU architecture, such as `x64`. */
  architecture?: string;
  /** The first option is a file and is what the main download button offers for this system. */
  options: [FileDownloadOption, ...DownloadOption[]];
}

/** A platform's name with its supported versions, such as `Windows (10 and 11)`. */
export function platformTitle(platform: Pick<DownloadPlatform, "name" | "versions">): string {
  return platform.versions ? `${platform.name} (${platform.versions})` : platform.name;
}

export const ganbaru = {
  name: "Ganbaru",
  repository: "opengrimoire/ganbaru",
  githubUrl: "https://github.com/opengrimoire/ganbaru",
  releasesUrl: "https://github.com/opengrimoire/ganbaru/releases/latest",
  /** Prefix of the app's release tags, such as `app-v0.1.13`. */
  releaseTagPrefix: "app-v",
  license: "AGPL-3.0",
  tagline: "Anti-procrastination and anti-burnout workspace.",
  summary:
    "Calendar-driven pomodoro, distraction blocker, project manager, notes, chat and cloud-free sync.",
  promise: "Free, local and open source. No account, ads or telemetry.",
  stability: "Early release: Ganbaru is under heavy development and may be unstable.",
  unavailable: "macOS and iOS are not available yet.",
} as const;

export const ganbaruDownloads: DownloadPlatform[] = [
  {
    id: "windows",
    name: "Windows",
    versions: "10 and 11",
    architecture: "x64",
    options: [
      { kind: "file", label: "Installer", detail: ".exe", pattern: /_x64-setup\.exe$/ },
      { kind: "file", label: "MSI package", detail: ".msi", pattern: /_x64_[^/]*\.msi$/ },
    ],
  },
  {
    id: "linux",
    name: "Linux",
    architecture: "x64",
    options: [
      { kind: "file", label: "Ubuntu, Debian, Mint", detail: ".deb", pattern: /_amd64\.deb$/ },
      { kind: "file", label: "Fedora, RHEL, openSUSE", detail: ".rpm", pattern: /\.x86_64\.rpm$/ },
      {
        kind: "command",
        label: "Arch, Manjaro, EndeavourOS",
        detail: "AUR",
        command: "yay -S ganbaru-bin",
        href: "https://aur.archlinux.org/packages/ganbaru-bin",
      },
      { kind: "file", label: "Other distributions", detail: ".AppImage", pattern: /_amd64\.AppImage$/ },
    ],
  },
  {
    id: "android",
    name: "Android",
    versions: "10 and later",
    options: [{ kind: "file", label: "APK", detail: ".apk", pattern: /_android_universal\.apk$/ }],
  },
];

/** Systems without a build yet, listed with their status in the download menu. */
export const ganbaruUpcoming = { name: "macOS and iOS", status: "Under development" } as const;

/**
 * Systems the download button can detect but that have no build yet. The button shows `ganbaru.unavailable`
 * for them instead of a download.
 */
export const ganbaruUnavailablePlatforms = ["macos", "ios"] as const;

/** An installer file with its resolved link. */
export interface ResolvedFileOption extends FileDownloadOption {
  href: string;
  /** File size in bytes, when the release could be read. */
  size?: number;
}

export type ResolvedDownloadOption = ResolvedFileOption | CommandDownloadOption;

export interface ResolvedDownloadPlatform extends Omit<DownloadPlatform, "options"> {
  options: [ResolvedFileOption, ...ResolvedDownloadOption[]];
}

/** Links an installer to its file in `release`, or to the releases page when the release or the file is missing. */
function resolveFile(option: FileDownloadOption, release: LatestRelease | undefined): ResolvedFileOption {
  const asset = findAsset(release, option.pattern);
  return { ...option, href: asset?.url ?? ganbaru.releasesUrl, size: asset?.size };
}

/** Resolves every installer link of every platform against `release`. Commands are kept as they are. */
export function resolveGanbaruDownloads(release: LatestRelease | undefined): ResolvedDownloadPlatform[] {
  return ganbaruDownloads.map((platform) => {
    const [primary, ...others] = platform.options;
    return {
      ...platform,
      options: [
        resolveFile(primary, release),
        ...others.map((option) => (option.kind === "file" ? resolveFile(option, release) : option)),
      ],
    };
  });
}

export const ganbaruFeatures: GanbaruFeature[] = [
  {
    id: "calendar",
    headline: "Calendar-driven pomodoro",
    body: "Plan your day as usual and the pomodoro will run by itself.",
  },
  {
    id: "blocking",
    headline: "No distractions while you work",
    body: "The sites and apps you pick stay closed while the pomodoro runs, and reopen when it ends.",
  },
  {
    id: "limits",
    headline: "Shared limits on every device",
    body: "Set a daily or weekly limit for the sites and apps you pick, shared by all your devices.",
  },
  {
    id: "music",
    headline: "Your playlists start automatically",
    body: "Mix YouTube and local music in your playlists, and they'll play as soon as a work session or break begins.",
  },
  {
    id: "tasks",
    headline: "Organize your work in projects",
    body: "Split a big goal into small tasks and follow each one from start to finish.",
  },
  {
    id: "projects",
    headline: "Set up once, use every day",
    body: "Set a project's default pomodoro and playlists, and its events will use them automatically.",
  },
  {
    id: "notes",
    headline: "Notes for each project",
    body: "Format your pages with Markdown or slash commands.",
  },
  {
    id: "quick-notes",
    headline: "Write it down before it slips away",
    body: "Jot down quick notes in seconds and sort them with tags you can filter by.",
  },
  {
    id: "chat",
    headline: "Bring in AI only when you want it",
    body: "Chat with AI agents like Claude, Codex, or Cursor that work right inside your project's folder.",
  },
  {
    id: "agents",
    headline: "Use the AI agents you already have",
    body: "Ganbaru works with the AI agents on your computer, using your own accounts.",
  },
  {
    id: "about",
    headline: "Free and open source",
    body: "Your data stays on your devices and syncs directly between them, with no account, ads, or telemetry. App and code are yours forever.",
  },
];
