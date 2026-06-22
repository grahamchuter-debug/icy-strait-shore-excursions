export const SITE = {
  name: "Icy Strait Shore Excursions",
  domain: "icystraitshoreexcursion.com",
  url: "https://icystraitshoreexcursion.com",
  tagline: "Independent Icy Strait Point shore excursion guide for cruise passengers",
  bookUrl: "/book",
  contactEmail: "enquiries@icystraitshoreexcursion.com",
} as const;

export const TOP_SEARCHES = [
  {
    rank: 1,
    query: "icy strait point shore excursions",
    intent: "transactional",
    primaryPage: "/excursions",
  },
  {
    rank: 2,
    query: "best icy strait point shore excursions",
    intent: "commercial comparison",
    primaryPage: "/best-icy-strait-shore-excursions",
  },
  {
    rank: 3,
    query: "icy strait point whale watching",
    intent: "transactional",
    primaryPage: "/excursions/whale-watching",
  },
  {
    rank: 4,
    query: "icy strait point ziprider",
    intent: "transactional",
    primaryPage: "/excursions/ziprider",
  },
  {
    rank: 5,
    query: "icy strait point bear viewing",
    intent: "transactional",
    primaryPage: "/excursions/bear-viewing",
  },
  {
    rank: 6,
    query: "things to do icy strait point cruise ship",
    intent: "commercial research",
    primaryPage: "/things-to-do-icy-strait-cruise-ship",
  },
  {
    rank: 7,
    query: "icy strait point cruise port guide",
    intent: "informational → commercial",
    primaryPage: "/icy-strait-cruise-port-guide",
  },
  {
    rank: 8,
    query: "is icy strait point worth visiting",
    intent: "decision stage",
    primaryPage: "/is-icy-strait-worth-visiting",
  },
  {
    rank: 9,
    query: "icy strait point excursions without cruise line",
    intent: "high buyer intent",
    primaryPage: "/best-icy-strait-shore-excursions",
  },
  {
    rank: 10,
    query: "icy strait whale watching tour",
    intent: "transactional",
    primaryPage: "/icy-strait-whale-watching-guide",
  },
] as const;

export type NavLink = { href: string; label: string };

export const MAIN_NAV: NavLink[] = [
  { href: "/excursions", label: "Excursions" },
  { href: "/icy-strait-cruise-port-guide", label: "Port Guide" },
  { href: "/best-icy-strait-shore-excursions", label: "Best Excursions" },
  { href: "/cruise-planner", label: "Cruise Planner" },
  { href: "/faq", label: "FAQ" },
];

export const FOOTER_NAV = {
  excursions: [
    { href: "/excursions/whale-watching", label: "Whale Watching" },
    { href: "/excursions/bear-viewing", label: "Bear Viewing" },
    { href: "/excursions/ziprider", label: "ZipRider" },
    { href: "/excursions/wilderness-tours", label: "Wilderness Tours" },
    { href: "/excursions/native-cultural-experiences", label: "Cultural Tours" },
    { href: "/excursions/fishing", label: "Fishing" },
    { href: "/excursions/kayaking", label: "Kayaking" },
    { href: "/excursions/wildlife-cruises", label: "Wildlife Cruises" },
  ],
  guides: [
    { href: "/icy-strait-cruise-port-guide", label: "Port Guide" },
    { href: "/icy-strait-whale-watching-guide", label: "Whale Watching Guide" },
    { href: "/icy-strait-bear-viewing-guide", label: "Bear Viewing Guide" },
    { href: "/things-to-do-icy-strait-cruise-ship", label: "Things To Do" },
    { href: "/cruise-ship-guide", label: "Cruise Ship Guide" },
  ],
  compare: [
    { href: "/is-icy-strait-worth-visiting", label: "Is It Worth Visiting?" },
    { href: "/icy-strait-point-vs-juneau", label: "Icy Strait vs Juneau" },
    { href: "/icy-strait-point-vs-ketchikan", label: "Icy Strait vs Ketchikan" },
  ],
} as const;
