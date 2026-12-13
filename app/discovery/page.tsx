import type { Metadata } from "next";
import { DiscoveryClient } from "@/components/DiscoveryClient";

export const metadata: Metadata = {
  title: "Discovery Lab — GEO/AEO & Technical SEO",
  description:
    "Interactive demonstration of structured data (JSON-LD), entity relationships, crawlability checklist, and AI discovery readiness.",
  alternates: { canonical: "/discovery" },
};

export default function DiscoveryPage() {
  return <DiscoveryClient />;
}
