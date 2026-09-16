export const SITE = {
  name: "Icy Strait Shore Excursion",
  domain: "icystraitshoreexcursion.com",
  url: "https://icystraitshoreexcursion.com",
  port: "Icy Strait Point / Hoonah, Alaska",
  tagline: "Cruise passenger guide to Icy Strait Point, Hoonah & Chichagof Island",
  description:
    "Independent shore excursion guide for cruise passengers visiting Icy Strait Point near Hoonah, Alaska — whale watching, bear viewing, wildlife, culture, and port-day planning on Chichagof Island.",
  email: "hello@icystraitshoreexcursion.com",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/excursions/", label: "Excursions" },
  { href: "/port-guide/", label: "Port Guide" },
  { href: "/one-day-in-icy-strait-point/", label: "One Day Plan" },
  { href: "/faq/", label: "FAQ" },
] as const;

export const THEME_LINKS = [
  { href: "/whale-watching-tours/", label: "Whale Watching" },
  { href: "/bear-viewing-tours/", label: "Bear Viewing" },
  { href: "/wildlife-tours/", label: "Wildlife" },
  { href: "/hoonah-tours/", label: "Hoonah" },
  { href: "/private-tours/", label: "Private Tours" },
  { href: "/family-friendly-excursions/", label: "Family-Friendly" },
] as const;

export type Experience = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  durationHint: string;
  activityLevel: "Easy" | "Moderate" | "Active";
  bestFor: string[];
  cruiseConfidence: "High Cruise Confidence" | "Medium Cruise Confidence" | "Plan Carefully";
  themes: string[];
  notes: string[];
};

/** Editorial experience types — no invented prices or inventory. */
export const EXPERIENCES: Experience[] = [
  {
    id: "whale-marine",
    slug: "whale-watching-marine-mammals",
    title: "Whale Watching & Marine Mammals",
    shortDescription:
      "Boat time on Icy Strait toward productive feeding waters near Point Adolphus — humpbacks in season, plus other marine life when present.",
    description:
      "Icy Strait and nearby waters are among Southeast Alaska’s better summer whale-watching areas, especially around Point Adolphus. Local boats typically leave from the Icy Strait Point area with naturalist commentary. Sightings are seasonal and never guaranteed — plan for weather, swell, and return-to-ship buffers.",
    durationHint: "Often about 2–3 hours (operator-dependent)",
    activityLevel: "Easy",
    bestFor: ["Wildlife lovers", "First-time Alaska cruisers", "Photographers"],
    cruiseConfidence: "High Cruise Confidence",
    themes: ["whale", "wildlife", "family"],
    notes: [
      "No whale sighting is guaranteed",
      "Confirm meeting point and all-aboard time before booking",
      "Dress for wind and spray even on calm-looking days",
    ],
  },
  {
    id: "whale-bear-combo",
    slug: "whale-wildlife-bear-search",
    title: "Whale, Wildlife & Bear Search",
    shortDescription:
      "Common combo pattern: water time for whales, then a guided land search in rainforest/muskeg habitat such as the Spasski River Valley area.",
    description:
      "Many cruise passengers choose a combined day: a whale cruise plus a guided bear/wildlife search inland on Chichagof Island. Official Icy Strait Point materials describe Spasski River Valley boardwalks and platforms overlooking salmon habitat. Bears are wild — sightings are common in summer but never promised.",
    durationHint: "Often about 4–6 hours when combined (operator-dependent)",
    activityLevel: "Moderate",
    bestFor: ["Wildlife focus", "Active sightseers", "Half-day port windows"],
    cruiseConfidence: "Medium Cruise Confidence",
    themes: ["whale", "bear", "wildlife"],
    notes: [
      "Bear sightings not guaranteed",
      "Allow extra buffer if your ship uses Wilderness Landing and gondola time",
      "Uneven boardwalks and remote roads — mobility varies by operator",
    ],
  },
  {
    id: "spasski-bear",
    slug: "spasski-bear-wildlife-search",
    title: "Spasski River Valley Bear & Wildlife Search",
    shortDescription:
      "Land-based guided search through Hoonah and into Spasski River Valley rainforest and muskeg for coastal brown bears and other wildlife.",
    description:
      "Chichagof Island supports a dense coastal brown bear population. Guided searches typically travel through or past Hoonah into valley habitat with boardwalks and viewing platforms. Expect rainforest weather, interpretive guidance, and honest uncertainty about whether bears appear during your window.",
    durationHint: "Often about 2–3 hours (operator-dependent)",
    activityLevel: "Easy",
    bestFor: ["Bear enthusiasts", "Families with older kids", "Nature walkers"],
    cruiseConfidence: "High Cruise Confidence",
    themes: ["bear", "wildlife", "hoonah", "family"],
    notes: [
      "Wild animals — no guarantees",
      "Routes often pass the community of Hoonah",
      "Bring rain layers and quiet footwear",
    ],
  },
  {
    id: "hoonah-culture",
    slug: "hoonah-sightseeing-culture",
    title: "Hoonah Sightseeing & Culture",
    shortDescription:
      "Time in the living Tlingit community of Hoonah — distinct from the Icy Strait Point cruise complex — with cultural interpretation when offered.",
    description:
      "Hoonah is Alaska’s largest Tlingit village and the community context for Icy Strait Point. Cultural and sightseeing experiences may include community orientation and heritage programming connected to Huna Totem / local hosts. Treat this as a visit to a living community, not a theme-park “Native show.”",
    durationHint: "Often about 1–2 hours (operator-dependent)",
    activityLevel: "Easy",
    bestFor: ["Culture seekers", "First-time visitors", "Families"],
    cruiseConfidence: "High Cruise Confidence",
    themes: ["hoonah", "family", "private"],
    notes: [
      "Icy Strait Point ≠ downtown Hoonah — plan transport",
      "Be respectful guests in a residential community",
      "Offerings vary by day and operator",
    ],
  },
  {
    id: "adventure-zip",
    slug: "ziprider-and-adventure",
    title: "ZipRider & Adventure Activities",
    shortDescription:
      "On-site adventure options at Icy Strait Point such as the long ZipRider and other active tours when offered on ship days.",
    description:
      "Icy Strait Point markets adventure products including the ZipRider (a very long zipline experience with weight/height restrictions) plus other active options such as UTVs, jeep routes, kayaking, and ocean rafting depending on the day’s program. These are facility-based or operator-run — confirm restrictions and timing against your all-aboard.",
    durationHint: "Often about 1–3 hours depending on activity",
    activityLevel: "Active",
    bestFor: ["Thrill seekers", "Teens and adults", "Short port windows"],
    cruiseConfidence: "High Cruise Confidence",
    themes: ["adventure", "family"],
    notes: [
      "Physical restrictions apply to ziplines and rafts",
      "SkyGlider gondola to the mountain is separate from the free pier Transporter Gondola",
      "Enquire for current availability — not listed as live inventory here",
    ],
  },
  {
    id: "private-custom",
    slug: "private-custom-port-day",
    title: "Private / Custom Port Day",
    shortDescription:
      "Private guiding or small-party pacing for wildlife, Hoonah, or scenic priorities when operators can accommodate your ship window.",
    description:
      "Private arrangements suit families, photographers, and guests who need flexible timing between Wilderness Landing, the cannery complex, Hoonah, and wildlife sites. Availability is not guaranteed on every call — enquire early with your all-aboard time and pier assignment.",
    durationHint: "Flexible within your port window",
    activityLevel: "Easy",
    bestFor: ["Private groups", "Accessibility needs", "Photo priorities"],
    cruiseConfidence: "Medium Cruise Confidence",
    themes: ["private", "wildlife", "hoonah"],
    notes: [
      "Share ship name, pier if known, and all-aboard time when enquiring",
      "No live checkout on this site",
      "Weather and wildlife still control the day",
    ],
  },
];

export function getExperiencesByTheme(theme: string): Experience[] {
  return EXPERIENCES.filter((e) => e.themes.includes(theme));
}
