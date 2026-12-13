export interface PressItem {
  id: string;
  title: string;
  source: string;
  category: "Press Mention" | "Interview" | "Speaking Engagement" | "Publication";
  date: string;
  summary: string;
  sampleLabel: string;
  href: string;
  featured?: boolean;
}

export const pressItems: PressItem[] = [
  {
    id: "financial-review-feature",
    title: "Patient Capital in a Fractured Decade: Inside Meridian House's Long-Horizon Model",
    source: "Financial Review",
    category: "Press Mention",
    date: "October 2026",
    summary:
      "An illustrative profile examining how independent European investment houses are structuring multi-decade partnerships with founder-led industrial firms.",
    sampleLabel: "Illustrative feature",
    href: "#sample-source",
    featured: true
  },
  {
    id: "global-leadership-journal",
    title: "Designing Governance That Outlasts the Founder",
    source: "Global Leadership Journal",
    category: "Interview",
    date: "August 2026",
    summary:
      "A conversation with Adrian Mercer on board architecture, executive succession, and why quiet authority outperforms short-term visibility.",
    sampleLabel: "Illustrative interview",
    href: "#sample-source"
  },
  {
    id: "executive-perspectives",
    title: "The Case for Institutional Restraint in AI Adoption",
    source: "Executive Perspectives",
    category: "Publication",
    date: "June 2026",
    summary:
      "Illustrative commentary on how boards can evaluate emerging technologies through the lens of accountability and long-term resilience.",
    sampleLabel: "Illustrative commentary",
    href: "#sample-source"
  },
  {
    id: "zurich-capital-forum",
    title: "Keynote Address: Capital Allocation & European Industrial Renewal",
    source: "Zurich Institutional Forum",
    category: "Speaking Engagement",
    date: "May 2026",
    summary:
      "Opening remarks to institutional investors and family office principals on aligning capital horizons with real-economy transformation.",
    sampleLabel: "Illustrative speaking engagement",
    href: "#sample-source"
  },
  {
    id: "civic-futures-monograph",
    title: "Cities, Stewardship, and the Twenty-Year Horizon",
    source: "Civic Futures Monograph",
    category: "Publication",
    date: "March 2026",
    summary:
      "Foreword to the annual Civic Futures Foundation research volume on urban sustainability and public-private institutional trust.",
    sampleLabel: "Illustrative publication",
    href: "#sample-source"
  }
];
