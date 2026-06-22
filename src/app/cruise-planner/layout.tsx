import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Icy Strait Point Cruise Planner | Build Your Port Day",
  description:
    "Plan your Icy Strait Point port day. Select excursions, check timing against your ship schedule, and build a return-to-ship-safe itinerary.",
  alternates: { canonical: "/cruise-planner" },
};

export default function CruisePlannerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
