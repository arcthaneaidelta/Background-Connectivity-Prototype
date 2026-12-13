import type { Metadata } from "next";
import { InsightsClient } from "@/components/InsightsClient";

export const metadata: Metadata = {
  title: "Insights — Executive Journal",
  description:
    "Essays and perspectives by Adrian Mercer on long-term leadership, patient capital, governance, and responsible innovation (Illustrative Demo).",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return <InsightsClient />;
}
