import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";
import { schemaSamples } from "@/lib/data/discovery";

export const metadata: Metadata = {
  title: "Adrian Mercer — Founder & Group Chief Executive | Meridian House",
  description:
    "Illustrative executive digital identity for Adrian Mercer, Founder & Group Chief Executive of Meridian House. Strategic investment, responsible innovation, and long-term value creation.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([schemaSamples.WebSite.json, schemaSamples.Person.json]),
        }}
      />
      <HomeClient />
    </>
  );
}
