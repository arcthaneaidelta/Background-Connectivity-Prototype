import type { Metadata } from "next";
import { WorkClient } from "@/components/WorkClient";
import { schemaSamples } from "@/lib/data/discovery";

export const metadata: Metadata = {
  title: "Work — Organisations & Ventures",
  description:
    "Explore Adrian Mercer's professional ecosystem: Meridian House, Northline Ventures, Civic Futures Foundation, and strategic initiatives (Illustrative Demo).",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaSamples.Organization.json),
        }}
      />
      <WorkClient />
    </>
  );
}
