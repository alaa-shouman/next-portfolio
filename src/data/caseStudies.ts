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
  video: string;
  poster: string;
  ogImage: string;
  accent: string;
  updated: string;
  facts: { label: string; value: string }[];
  stats: CaseStudyStat[];
  statsNote?: string;
  intro: CaseStudySection[];
  showDiagram?: boolean;
  decisions: CaseStudyDecision[];
  incident?: CaseStudySection;
  shots: CaseStudyShot[];
  stack: string[];
  links: CaseStudyLink[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "weel-driver",
    name: "WEEL Driver",
    tagline: "A driver app shipped in 3 days, and the platform that has run 40,000+ trips since.",
    summary:
      "WEEL runs rides and deliveries for businesses in Dubai. It needed its own driver app instead of a third-party one, without breaking the integrations its business customers already relied on. I built the app, a teammate built the first backend, and we shipped in 3 days. Since then I have led the driver app and the driver backend.",
    video: "/videos/weel-driver.mp4",
    poster: "/work/weel-driver/poster.jpg",
    ogImage: "/work/weel-driver/og.jpg",
    accent: "#F5B83D",
    updated: "2026-12-25",
    facts: [
      { label: "My role", value: "Lead on the driver app and driver backend" },
      { label: "Team", value: "2 engineers" },
      { label: "Since", value: "May 2026" },
      { label: "Platforms", value: "iOS + Android" },
    ],
    stats: [
      { value: "3 days", label: "to ship the first version" },
      { value: "40,000+", label: "trips completed" },
      { value: "795,000+", label: "customer webhooks delivered" },
      { value: "11,000+", label: "invoices and driver bills synced to Zoho" },
      { value: "200", label: "drivers, 80 online at peak" },
      { value: "15", label: "services we deploy and run, two engineers" },
    ],
    statsNote: "Numbers as of December 2026.",
    intro: [
      {
        heading: "The problem",
        body:
          "Drivers were on a third-party app WEEL could not change. Business customers had wired their systems to that app's webhook events, so the new app had to produce the same events, in the same shape, from day one. Otherwise every customer integration would break on launch day.",
      },
      {
        heading: "The 3-day launch",
        body:
          "I built the React Native app while my teammate built the first backend. Version one did only what a driver needs to finish a trip: go online, get an offer, accept it, move through the stops and take proof of delivery. Schedules, earnings, points and chat came in the months after, on top of real-time offers over WebSockets and background GPS that keeps reporting with the screen off.",
      },
    ],
    showDiagram: true,
    decisions: [
      {
        title: "Keep the old webhook contract instead of migrating customers",
        problem:
          "Customers parsed the old provider's events. Asking each of them to change their code would have delayed the switch by months.",
        options:
          "Ask customers to migrate, put a translation layer in front of a new format, or emit the old events ourselves.",
        choice:
          "We emit the same events from our own pipeline and check them against a recorded window of the old provider's real events. Every status change goes through one function with an ordering guard, so a late or repeated event can never move an order backwards.",
        result:
          "Customers kept their existing integrations through the switch. 795,000+ webhooks delivered so far, each signed and retried with backoff; the few that keep failing land in a dead-letter queue that we replay.",
      },
      {
        title: "Move the APIs next to the database",
        problem:
          "Our Postgres lives in Seoul, but the APIs and background jobs ran in Paris and Frankfurt. Every request crossed Eurasia several times before a driver saw a response.",
        options: "Migrate the database to Europe, add read replicas, or move the compute to the database.",
        choice:
          "Moving the database meant a risky live migration with money tables in it. Compute is stateless, so I moved the driver API, admin API, webhook services and jobs to Fly.io's Tokyo region, a short hop from Seoul.",
        result:
          "Every database round trip went from cross-continent to regional, with no data migration and a one-line revert per service.",
      },
      {
        title: "Gate money behind an audit, not behind people",
        problem:
          "Customer invoices and driver payouts both come from the same trip data. A wrong distance or a missed discount reaches a customer's invoice and a driver's pay at once.",
        options: "Review every invoice by hand, trust the data and fix mistakes later, or hold only the orders that look wrong.",
        choice:
          "An audit step flags orders whose numbers do not add up and holds them before they are pushed to Zoho Books. Every fix updates the invoice line and the driver bill together, and paid documents are never touched.",
        result:
          "11,000+ invoices and driver bills synced to Zoho, with finance reviewing a short list of flagged orders instead of every line.",
      },
    ],
    incident: {
      heading: "Incident: a release crashed the trip screen for every driver",
      points: [
        "Symptom: right after an over-the-air release on 16 November, drivers opening a trip saw \"Something went wrong\". It hit every driver, not only users of the new feature.",
        "Diagnosis: the app uses React Compiler, which only treats functions named use* as hooks. A new state store was named proofStore, so the compiler memoized the call, the hook order changed and the screen threw.",
        "Fix: renamed it to useOperatorProofStore and shipped a new over-the-air update. The fix was committed 41 minutes after the release.",
        "After: type checks, lint and tests had all passed on the broken build; only a real device caught it. Every update that touches a shared screen now gets a device test first, and stores must use the use prefix.",
      ],
    },
    shots: [
      { src: "/work/weel-driver/01-online.jpg", alt: "Home screen with the online toggle, a reliability score of 92 and a waiting-for-trip state", caption: "Go online" },
      { src: "/work/weel-driver/02-availability.jpg", alt: "Availability screen where drivers choose tomorrow's start and finish time", caption: "Set your own hours" },
      { src: "/work/weel-driver/03-schedule.jpg", alt: "Schedule screen showing the next assigned trip with time, stops and distance", caption: "Next pickup" },
      { src: "/work/weel-driver/04-performance.jpg", alt: "Performance screen with orders delivered, on-time rate, acceptance rate and rating", caption: "On-time rate" },
      { src: "/work/weel-driver/05-earnings.jpg", alt: "Earnings screen with a monthly total, daily bars and a fare breakdown", caption: "Earnings" },
      { src: "/work/weel-driver/06-gold-unlocked.jpg", alt: "Profile screen with the points total and the Gold tier unlocked", caption: "Points and Gold" },
    ],
    stack: ["React Native", "Expo", "TypeScript", "Python / Django", "PostgreSQL", "WebSockets", "Fly.io", "Zoho Books API"],
    links: [{ label: "Download the app", href: "https://dispatch.weel.ae/download" }],
  },
  {
    slug: "weel-ride",
    name: "WEEL Ride",
    tagline: "The booking app for WEEL's business and personal riders, built solo.",
    summary:
      "WEEL Ride lets company departments and personal riders in Dubai book, track and manage WEEL rides. I built it alone, from the first commit on 29 October 2026, on top of WEEL's existing booking API. It is on the App Store, with an Android build at weel.ae/app.",
    video: "/videos/weel-ride.mp4",
    poster: "/work/weel-ride/poster.jpg",
    ogImage: "/work/weel-ride/og.jpg",
    accent: "#2563EB",
    updated: "2026-12-25",
    facts: [
      { label: "My role", value: "Solo engineer" },
      { label: "Started", value: "October 2026" },
      { label: "Platforms", value: "iOS (App Store) + Android" },
      { label: "Users", value: "Company departments and personal riders" },
    ],
    stats: [],
    intro: [
      {
        heading: "The problem",
        body:
          "Business customers booked WEEL rides from the weel.ae web dashboard. They wanted the same power in their pocket: book for any employee, see every ride their department booked, and find a ride by rider, phone, order ID or their own ERP ID. Personal riders needed the simple version of the same flow.",
      },
      {
        heading: "What I built",
        points: [
          "Leave now or book ahead, with a pickup window or a set time.",
          "Pin the exact meeting spot on the map, and plan the return trip in the same flow.",
          "Live tracking of the assigned driver.",
          "Saved places, and ride history with search and one-tap rebooking.",
          "Department roles: members can see rides; only owners and admins can change them or open invoices.",
        ],
      },
    ],
    decisions: [
      {
        title: "Show money, never compute it",
        problem:
          "Prices, cancellation charges and wait charges have many rules. If the app calculated any of them, sooner or later the app and the invoice would disagree.",
        options: "Mirror the pricing rules in the app, or treat the server as the only source of every amount.",
        choice: "The app never computes an amount. It shows what the server returns and only formats it, in dirhams and Dubai time.",
        result: "There is no second copy of the pricing rules to drift, so what a rider sees is what lands on the company's invoice.",
      },
      {
        title: "Validate every response at the boundary",
        problem:
          "The app talks to a backend that keeps evolving for the web dashboard. A renamed field would otherwise crash a screen deep inside the app.",
        options: "Trust the TypeScript types, or parse every response at runtime.",
        choice:
          "Every response is parsed with a zod schema in one layer before any screen sees it, and server data lives in TanStack Query, never in app state.",
        result: "A contract change fails loudly in one known place with a clear error, instead of as a blank screen for a rider.",
      },
    ],
    shots: [
      { src: "/work/weel-ride/01-ride.jpg", alt: "Home screen with a where-to search, ride now or reserve, and saved places", caption: "Book a ride" },
      { src: "/work/weel-ride/02-reserve.jpg", alt: "Timing screen: pickup within 30 minutes or reserve for later", caption: "Now or later" },
      { src: "/work/weel-ride/03-pickup.jpg", alt: "Map screen where the rider drags a pin to confirm the pickup spot", caption: "Pin the pickup" },
      { src: "/work/weel-ride/04-return.jpg", alt: "Return trip screen with one way or round trip options", caption: "Return trip" },
      { src: "/work/weel-ride/05-places.jpg", alt: "Add place screen with a name and an address", caption: "Saved places" },
      { src: "/work/weel-ride/06-rebook.jpg", alt: "Activity screen listing past rides with search by rider, phone, order ID or ERP ID and rebook buttons", caption: "Rebook" },
    ],
    stack: ["React Native", "Expo", "TypeScript", "TanStack Query", "zod", "Zustand", "NativeWind"],
    links: [
      { label: "Get it on the App Store", href: "https://apps.apple.com/ae/app/weel-ride/id6832452703" },
      { label: "iOS and Android: weel.ae/app", href: "https://weel.ae/app" },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

// Keyed by Sanity project _id so renaming a project in the Studio keeps its case-study link.
const caseStudyByProjectId: Record<string, string> = {
  "25bf9fe2-c1e8-4724-ac96-299e75606e53": "weel-driver",
  "9ab6d426-864d-48e0-b310-d7987c25948f": "weel-ride",
};

export const caseStudyHrefForProject = (projectId: string) => {
  const slug = caseStudyByProjectId[projectId];
  return slug ? `/work/${slug}` : undefined;
};
