// Every card on the home page comes from this list. Add an app = add an object.
export type AppStatus = "live" | "private" | "building";

export interface App {
  /** Wordmark suffix after "luk-" — or a full name when `wordmark` is false. */
  name: string;
  wordmark: boolean;
  /** The app's symbol, shown left of the name (square, from public/logos). */
  logo?: string;
  /** Shown as the mono badge. */
  host: string;
  url?: string;
  description: string;
  status: AppStatus;
  /** Bento width on desktop (out of 12 columns). */
  span: 4 | 6 | 8 | 12;
}

export const apps: App[] = [
  {
    name: "draw",
    wordmark: true,
    logo: "/logos/luk-draw.webp",
    host: "draw.lukas-podracky.com",
    url: "https://draw.lukas-podracky.com",
    description: "A hand-drawn whiteboard for sketching ideas fast.",
    status: "private",
    span: 8,
  },
  {
    name: "About me",
    wordmark: false,
    host: "about.lukas-podracky.com",
    url: "https://about.lukas-podracky.com",
    description: "Who I am, what I've done, how to reach me.",
    status: "live",
    span: 4,
  },
  {
    name: "research-po",
    wordmark: false,
    host: "research.lukas-podracky.com",
    url: "https://research.lukas-podracky.com",
    description: "A map of remote Product Owner roles across Europe.",
    status: "private",
    span: 6,
  },
  {
    name: "ai",
    wordmark: true,
    logo: "/logos/luk-ai.webp",
    host: "android app",
    url: undefined, // TODO: Play Store or project link
    description: "My personal AI assistant for Android.",
    status: "building",
    span: 6,
  },
  {
    name: "Weather Data Analysis",
    wordmark: false,
    host: "weather.lukas-podracky.com",
    url: "https://weather.lukas-podracky.com",
    description: "Weather in Slovak towns, and how good the forecasts are.",
    status: "live",
    span: 12,
  },
];

export const statusLabel: Record<AppStatus, string> = {
  live: "Live",
  private: "Password needed",
  building: "In progress",
};
