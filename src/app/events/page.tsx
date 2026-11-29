import type { Metadata } from "next";
import { EventsSection } from "@/components/EventsSection";
import { JoinCTA } from "@/components/JoinCTA";
import { PartnerDisclaimer } from "@/components/PartnerDisclaimer";

export const metadata: Metadata = {
  title: "Events",
  description:
    "LifeWave Brand Partner events with Muaz Poh — recruiting labs, SEO bootcamps, and product experience nights.",
};

export default function EventsPage() {
  return (
    <>
      <EventsSection />
      <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <PartnerDisclaimer className="max-w-3xl" />
      </div>
      <JoinCTA />
    </>
  );
}
