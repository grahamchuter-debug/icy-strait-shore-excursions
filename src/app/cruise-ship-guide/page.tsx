import type { Metadata } from "next";
import { Hero } from "@/components/content/Hero";
import {
  ContentSection,
  FAQSection,
  InternalLinks,
  ProseParagraph,
} from "@/components/content/ContentBlocks";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  CruisePassengerSnapshot,
  ExcursionCTA,
  ReturnToShipBlock,
} from "@/components/conversion/ConversionBlocks";
import { breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Icy Strait Point Cruise Ship Guide | Docking, Timing & Tips",
  description:
    "Cruise ship guide for Icy Strait Point. Dock vs tender, disembarkation timing, major cruise lines, and how to plan excursions around your ship's schedule.",
  alternates: { canonical: "/cruise-ship-guide" },
};

const faqs = [
  {
    question: "Which cruise lines visit Icy Strait Point?",
    answer:
      "Princess, Norwegian, Holland America, Celebrity, Royal Caribbean, Disney, and others include Icy Strait Point on Inside Passage itineraries. Port capacity is limited to 1–2 ships per day.",
  },
  {
    question: "Does my ship dock or tender at Icy Strait Point?",
    answer:
      "Most large ships use the two modern piers and dock directly. Some smaller or oversized vessels may tender. Check your cruise line's port guide or daily newsletter the night before.",
  },
  {
    question: "What time should I book excursions?",
    answer:
      "Match your tour to your ship's all-aboard time. Morning slots (7:30–9:00 AM start) work for most schedules. Avoid afternoon tours if your ship departs before 4 PM.",
  },
];

const sections = [
  {
    heading: "Understanding your ship's port day",
    content: [
      "Icy Strait Point typically receives 6–8 hours per ship. Your daily cruise newsletter lists arrival, all-aboard, and departure times — use these as the hard constraints for excursion booking.",
      "Ship time and Alaska local time may differ on some cruise lines. Always confirm which clock governs all-aboard.",
    ],
  },
  {
    heading: "Docking vs tendering",
    content: [
      "Direct docking: gangway to excursion hub in 2–5 minutes. This is the common experience for Princess, Norwegian, and Holland America ships.",
      "Tendering: adds 20–45 minutes each way during peak disembarkation. Book later excursion slots if you tender.",
    ],
  },
  {
    heading: "Major cruise lines at Icy Strait Point",
    content: [
      "Princess Cruises: frequent visitor; large ships dock at the main pier. Shore excursions desk competes with independent operators — compare prices.",
      "Norwegian Cruise Line: regular Inside Passage stop; passengers often combine ZipRider and whale watching.",
      "Holland America: longer port times common; good for combo wildlife tours.",
      "Celebrity & Royal Caribbean: growing presence; book popular excursions early on these large-ship days.",
    ],
  },
  {
    heading: "Excursion timing by ship departure",
    content: [
      "All-aboard before 3 PM: morning excursions only. ZipRider (1.5 hrs) or half-day whale watch (3 hrs).",
      "All-aboard 4–5 PM: morning whale watch or bear tour; afternoon ZipRider or kayaking.",
      "All-aboard after 5 PM: combo wildlife tours (5+ hrs) become viable.",
    ],
  },
];

export default function CruiseShipGuidePage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Cruise Ship Guide" },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            title: metadata.title as string,
            description: metadata.description as string,
            path: "/cruise-ship-guide",
          }),
          breadcrumbJsonLd(breadcrumbs),
          faqJsonLd(faqs),
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <Hero
        headline="Icy Strait Point Cruise Ship Guide"
        subheadline="Docking, disembarkation, cruise line specifics, and excursion timing for your ship's port day."
        imageAlt="Cruise ship gangway at Icy Strait Point pier with passengers disembarking"
        cta={{ href: "/cruise-planner", label: "Open Cruise Planner" }}
        secondaryCta={{ href: "/icy-strait-cruise-port-guide", label: "Port Guide" }}
      />
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {sections.map((section) => (
            <ContentSection key={section.heading} heading={section.heading}>
              {section.content.map((p) => (
                <ProseParagraph key={p.slice(0, 40)}>{p}</ProseParagraph>
              ))}
            </ContentSection>
          ))}
        </div>
        <div>
          <CruisePassengerSnapshot />
          <ReturnToShipBlock
            points={[
              "Confirm all-aboard time the night before — it can change.",
              "Build 45 minutes buffer after tour end time.",
              "Independent operators track ship schedules daily.",
              "Tendering ships need later excursion start times.",
            ]}
          />
        </div>
      </div>
      <FAQSection faqs={faqs} />
      <InternalLinks
        links={[
          {
            href: "/icy-strait-cruise-port-guide",
            title: "Port Guide",
            description: "Complete Icy Strait Point reference.",
          },
          {
            href: "/best-icy-strait-shore-excursions",
            title: "Best Excursions",
            description: "What to book for your ship day.",
          },
          {
            href: "/cruise-planner",
            title: "Cruise Planner",
            description: "Build your itinerary.",
          },
        ]}
      />
      <ExcursionCTA />
    </>
  );
}
