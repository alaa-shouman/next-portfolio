export interface CaseStudyStat {
  value: string;
  label: string;
}

export interface CaseStudyDecision {
  title: string;
  problem: string;
  options: string;
  choice: string;
  result: string;
}

export interface CaseStudySection {
  heading: string;
  body?: string;
  points?: string[];
}

export interface CaseStudyShot {
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudyLink {
  label: string;
  href: string;
}

export interface CaseStudy {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  video?: string;
  poster?: string;
  ogImage?: string;
  accent: string;
  updated: string;
  facts: { label: string; value: string }[];
  stats: CaseStudyStat[];
  statsNote?: string;
  intro: CaseStudySection[];
  decisions: CaseStudyDecision[];
  incident?: CaseStudySection;
  shots: CaseStudyShot[];
  stack: string[];
  links: CaseStudyLink[];
}

const EMPLOYER_NOTE =
  "Built as an employee of WEEL, which owns the product. I keep internals and business details private.";

export const caseStudies: CaseStudy[] = [
  {
    slug: "weel-driver",
    name: "WEEL Driver",
    tagline: "The driver app for a Dubai ride and delivery company: launched in 3 days with one teammate, stable under real load since.",
    video: "/videos/weel-driver.mp4",
    poster: "/work/weel-driver/poster.jpg",
    summary:
      "The goal was to give WEEL's drivers one app to go online, receive trips and complete them. I build the React Native app and work on the driver backend behind it.",
    accent: "#F5B83D",
    updated: "2026-12-26",
    facts: [
      { label: "My role", value: "Mobile and backend engineer" },
      { label: "Company", value: "WEEL, Dubai" },
      { label: "Since", value: "May 2026" },
      { label: "Platforms", value: "iOS + Android" },
    ],
    stats: [],
    intro: [
      {
        heading: "What I worked on",
        points: [
          "Built the React Native app with one teammate, launched it in 3 days, and have kept it stable in daily production for hundreds of drivers since.",
          "The core trip flow: going online, receiving and accepting trips, moving through stops and proof of delivery.",
          "Location updates that keep working while the phone is locked.",
          "Over-the-air updates, so most fixes reach drivers without waiting for a store release.",
          "Backend work in Python / Django and PostgreSQL for the driver side.",
        ],
      },
      { heading: "Note", body: EMPLOYER_NOTE },
    ],
    decisions: [],
    shots: [],
    stack: ["React Native", "Expo", "TypeScript", "Python / Django", "PostgreSQL", "WebSockets"],
    links: [],
  },
  {
    slug: "weel-ride",
    name: "WEEL Ride",
    tagline: "The booking app for WEEL's riders in Dubai, which I built as the only engineer.",
    video: "/videos/weel-ride.mp4",
    poster: "/work/weel-ride/poster.jpg",
    summary:
      "The goal was to let WEEL's business and personal riders book and follow their rides from their phone. I built the app on its own, on top of WEEL's existing booking API.",
    accent: "#2563EB",
    updated: "2026-12-26",
    facts: [
      { label: "My role", value: "Solo mobile engineer" },
      { label: "Company", value: "WEEL, Dubai" },
      { label: "Started", value: "October 2026" },
      { label: "Platforms", value: "iOS + Android" },
    ],
    stats: [],
    intro: [
      {
        heading: "What I worked on",
        points: [
          "Built the app solo in React Native and Expo, from the first commit to its App Store release.",
          "Booking a ride now or ahead, with live tracking of the driver.",
          "Saved places and ride history with one-tap rebooking.",
          "A typed API layer: every response is checked with zod, and server data lives in TanStack Query.",
        ],
      },
      { heading: "Note", body: EMPLOYER_NOTE },
    ],
    decisions: [],
    shots: [],
    stack: ["React Native", "Expo", "TypeScript", "TanStack Query", "zod", "Zustand", "NativeWind"],
    links: [{ label: "Get it on the App Store", href: "https://apps.apple.com/ae/app/weel-ride/id6832452703" }],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

// Keyed by Sanity project _id so renaming a project in the Studio keeps its case-study link.
const caseStudyByProjectId: Record<string, string> = {
  "25bf9fe2-c1e8-4724-ac96-299e75606e53": "weel-driver",
  "9ab6d426-864d-48e0-b310-d7987c25948f": "weel-ride",
};

// Overrides the Sanity card for employer-owned apps: short description, and media or store links only where public.
interface PrivateCard {
  description: string;
  showVideo?: boolean;
  showAppStore?: boolean;
}

const privateCards: Record<string, PrivateCard> = {
  "25bf9fe2-c1e8-4724-ac96-299e75606e53": {
    description:
      "The driver app for a Dubai ride and delivery company. With one teammate I launched the React Native app in 3 days and have kept it stable for hundreds of drivers since; I also work on the Django + PostgreSQL backend behind it.",
    showVideo: true,
  },
  "9ab6d426-864d-48e0-b310-d7987c25948f": {
    description:
      "The booking app for WEEL's riders in Dubai, which I built solo in React Native and Expo and released on the App Store: booking now or ahead, live tracking, saved places and ride history.",
    showVideo: true,
    showAppStore: true,
  },
};

export const privateCardFor = (projectId: string): PrivateCard | undefined => privateCards[projectId];

export const caseStudyHrefForProject = (projectId: string) => {
  const slug = caseStudyByProjectId[projectId];
  return slug ? `/work/${slug}` : undefined;
};
