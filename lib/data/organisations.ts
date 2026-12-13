export interface Organisation {
  id: string;
  name: string;
  category: "Leadership" | "Investments" | "Board & Advisory" | "Initiatives" | "Philanthropy";
  tagline: string;
  relationship: string;
  role: string;
  sector: string;
  location: string;
  since: string;
  description: string;
  initiatives: string[];
  websitePlaceholder: string;
  featured?: boolean;
}

export const organisations: Organisation[] = [
  {
    id: "meridian-house",
    name: "Meridian House",
    category: "Leadership",
    tagline: "Strategic Investment & Institutional Stewardship",
    relationship: "Founder & Group Chief Executive",
    role: "Executive Leadership & Capital Allocation",
    sector: "Strategic Investment",
    location: "London & Zurich",
    since: "2019",
    description:
      "Meridian House is an independent strategic investment and advisory group dedicated to building resilient, founder-aligned enterprises across Europe. Rather than pursuing short-term financial engineering, Meridian House partners with leadership teams over multi-year horizons.",
    initiatives: [
      "Direct long-horizon equity partnerships in industrial & B2B technology",
      "Executive governance & board architecture advisory",
      "Cross-border European market expansion"
    ],
    websitePlaceholder: "https://meridianhouse.example.com",
    featured: true
  },
  {
    id: "northline-ventures",
    name: "Northline Ventures",
    category: "Board & Advisory",
    tagline: "Enterprise Innovation & Applied Technology",
    relationship: "Non-Executive Strategic Advisor",
    role: "Advisory Board Member",
    sector: "Enterprise Innovation",
    location: "London & Stockholm",
    since: "2021",
    description:
      "Northline Ventures backs early-growth enterprise software and climate-resilient infrastructure companies. Adrian Mercer advises the investment committee on institutional governance, founder coaching, and late-stage strategic partnerships.",
    initiatives: [
      "Annual European Enterprise Resilience Summit",
      "Founder-to-CEO governance transition programme",
      "Responsible AI deployment charter for portfolio companies"
    ],
    websitePlaceholder: "https://northlineventures.example.com",
    featured: true
  },
  {
    id: "civic-futures",
    name: "Civic Futures Foundation",
    category: "Philanthropy",
    tagline: "Social Impact & Institutional Research",
    relationship: "Chair of the Board of Trustees",
    role: "Governance & Endowment Strategy",
    sector: "Social Impact & Education",
    location: "London",
    since: "2017",
    description:
      "The Civic Futures Foundation funds independent research and fellowships focused on urban sustainability, civic leadership, and long-term public-sector capability. Adrian chairs the board and oversees endowment stewardship.",
    initiatives: [
      "Civic Leadership Fellowship (18 fellows annually)",
      "European Urban Architecture & Sustainability Grant",
      "Open-access institutional governance archive"
    ],
    websitePlaceholder: "https://civicfutures.example.org",
    featured: true
  },
  {
    id: "kestrel-industrial",
    name: "Kestrel Precision Systems",
    category: "Investments",
    tagline: "Advanced Manufacturing & Supply Chain",
    relationship: "Lead Strategic Investor (via Meridian House)",
    role: "Board Observer",
    sector: "Industrial Technology",
    location: "Munich & Zurich",
    since: "2022",
    description:
      "A precision engineering group modernising European industrial supply chains through low-emission manufacturing and predictive maintenance systems.",
    initiatives: [
      "Zero-waste precision tooling facility in Bavaria",
      "Long-term apprenticeship & engineering academy"
    ],
    websitePlaceholder: "https://kestrel-systems.example.com"
  },
  {
    id: "meridian-fellowship",
    name: "The Meridian Dialogue",
    category: "Initiatives",
    tagline: "Closed-Door Executive Roundtable",
    relationship: "Convenor & Host",
    role: "Editorial & Programme Chair",
    sector: "Executive Leadership",
    location: "Zurich & London",
    since: "2020",
    description:
      "A biannual, Chatham House Rule gathering of 25 chief executives, institutional investors, and policy thinkers examining 20-year structural shifts.",
    initiatives: [
      "Annual Monograph on Institutional Longevity",
      "Biannual Zurich & London executive roundtables"
    ],
    websitePlaceholder: "https://meridiandialogue.example.com"
  }
];
