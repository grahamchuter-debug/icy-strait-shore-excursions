export type FitnessLevel = "Easy" | "Moderate" | "Strenuous";

export type FAQ = {
  question: string;
  answer: string;
};

export type InternalLink = {
  href: string;
  title: string;
  description: string;
};

export type Excursion = {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImageAlt: string;
  overview: string[];
  cruisePassengerSuitability: string[];
  duration: string;
  fitnessLevel: FitnessLevel;
  wildlifeOpportunities: string[];
  returnToShip: string[];
  whyChoose: string[];
  bestFor: string[];
  faqs: FAQ[];
  relatedLinks: InternalLink[];
  priceRange: string;
  category: string;
  searchPriority: number;
};

export type EditorialPage = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImageAlt: string;
  sections: { heading: string; content: string[] }[];
  faqs: FAQ[];
  relatedLinks: InternalLink[];
  recommendedExcursion: { slug: string; reason: string };
  searchPriority: number;
};

export type BreadcrumbItem = {
  name: string;
  href?: string;
};
