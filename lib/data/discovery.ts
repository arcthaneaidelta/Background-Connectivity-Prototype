export interface EntityNode {
  id: string;
  label: string;
  type: "Person" | "Organization" | "ProfilePage" | "Article" | "WebSite";
  relationship: string;
  description: string;
  connectedPages: string[];
  referenceUrl: string;
  x: number;
  y: number;
}

export interface EntityEdge {
  from: string;
  to: string;
  label: string;
}

export const entityNodes: EntityNode[] = [
  {
    id: "adrian-mercer",
    label: "Adrian Mercer",
    type: "Person",
    relationship: "Primary Executive Entity",
    description:
      "Founder & Group Chief Executive of Meridian House. Central person entity anchored via stable @id and ProfilePage mainEntity.",
    connectedPages: ["/", "/about", "/work", "/insights", "/contact"],
    referenceUrl: "https://adrianmercer.example.com/#person",
    x: 50,
    y: 50
  },
  {
    id: "meridian-house",
    label: "Meridian House",
    type: "Organization",
    relationship: "worksFor / founder",
    description:
      "Strategic investment and institutional advisory group founded and led by Adrian Mercer.",
    connectedPages: ["/work", "/about", "/discovery"],
    referenceUrl: "https://meridianhouse.example.com/#organization",
    x: 20,
    y: 22
  },
  {
    id: "northline-ventures",
    label: "Northline Ventures",
    type: "Organization",
    relationship: "affiliation (Advisor)",
    description:
      "Enterprise innovation and applied technology venture group where Adrian Mercer serves as Non-Executive Strategic Advisor.",
    connectedPages: ["/work", "/discovery"],
    referenceUrl: "https://northlineventures.example.com/#organization",
    x: 80,
    y: 22
  },
  {
    id: "civic-futures",
    label: "Civic Futures Foundation",
    type: "Organization",
    relationship: "affiliation (Chair)",
    description:
      "Social impact and institutional research foundation chaired by Adrian Mercer.",
    connectedPages: ["/work", "/about", "/discovery"],
    referenceUrl: "https://civicfutures.example.org/#organization",
    x: 20,
    y: 78
  },
  {
    id: "executive-bio",
    label: "Executive Biography",
    type: "ProfilePage",
    relationship: "mainEntity",
    description:
      "Dedicated ProfilePage (/about) explicitly declaring Adrian Mercer as its mainEntity with career timeline and credentials.",
    connectedPages: ["/about"],
    referenceUrl: "https://adrianmercer.example.com/about",
    x: 80,
    y: 78
  },
  {
    id: "published-insights",
    label: "Published Insights",
    type: "Article",
    relationship: "author",
    description:
      "Long-form essays on leadership, governance, and capital allocation attributed to Adrian Mercer.",
    connectedPages: ["/insights", "/insights/architecture-of-long-term-leadership"],
    referenceUrl: "https://adrianmercer.example.com/insights",
    x: 50,
    y: 12
  }
];

export const entityEdges: EntityEdge[] = [
  { from: "adrian-mercer", to: "meridian-house", label: "founder / worksFor" },
  { from: "adrian-mercer", to: "northline-ventures", label: "advisor" },
  { from: "adrian-mercer", to: "civic-futures", label: "chair" },
  { from: "adrian-mercer", to: "executive-bio", label: "mainEntity" },
  { from: "adrian-mercer", to: "published-insights", label: "author" }
];

export const schemaSamples: Record<
  "Person" | "ProfilePage" | "Organization" | "Article" | "WebSite",
  { explanation: string; json: object }
> = {
  Person: {
    explanation:
      "Defines Adrian Mercer as a canonical Person entity with stable @id, jobTitle, worksFor, affiliation, and sameAs references.",
    json: {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": "https://adrianmercer.example.com/#person",
      name: "Adrian Mercer",
      jobTitle: "Founder & Group Chief Executive",
      description:
        "Executive focused on strategic investment, responsible innovation, and long-term enterprise development.",
      url: "https://adrianmercer.example.com",
      image: "https://adrianmercer.example.com/images/adrian-mercer-portrait.jpg",
      worksFor: {
        "@type": "Organization",
        "@id": "https://meridianhouse.example.com/#organization",
        name: "Meridian House"
      },
      affiliation: [
        {
          "@type": "Organization",
          name: "Northline Ventures"
        },
        {
          "@type": "Organization",
          name: "Civic Futures Foundation"
        }
      ],
      sameAs: [
        "https://linkedin.com/in/adrian-mercer-demo"
      ]
    }
  },
  ProfilePage: {
    explanation:
      "Identifies /about as a ProfilePage whose mainEntity is the Adrian Mercer Person @id, helping search engines resolve the authoritative biography.",
    json: {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "@id": "https://adrianmercer.example.com/about#profilepage",
      url: "https://adrianmercer.example.com/about",
      name: "About Adrian Mercer — Executive Biography",
      dateModified: "2026-11-02",
      mainEntity: {
        "@id": "https://adrianmercer.example.com/#person"
      }
    }
  },
  Organization: {
    explanation:
      "Documents Meridian House as a distinct Organization entity connected back to its founder via @id.",
    json: {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://meridianhouse.example.com/#organization",
      name: "Meridian House",
      url: "https://meridianhouse.example.com",
      description:
        "Independent strategic investment and institutional advisory group based in London and Zurich.",
      founder: {
        "@id": "https://adrianmercer.example.com/#person"
      },
      location: {
        "@type": "Place",
        name: "London & Zurich"
      }
    }
  },
  Article: {
    explanation:
      "Marks up executive essays with clear author attribution, publication dates, and publisher context.",
    json: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "The Architecture of Long-Term Leadership",
      datePublished: "2026-10-14",
      dateModified: "2026-11-02",
      author: {
        "@id": "https://adrianmercer.example.com/#person"
      },
      publisher: {
        "@type": "Person",
        name: "Adrian Mercer"
      },
      mainEntityOfPage:
        "https://adrianmercer.example.com/insights/architecture-of-long-term-leadership"
    }
  },
  WebSite: {
    explanation:
      "Establishes the root WebSite entity and links it to the executive publisher.",
    json: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://adrianmercer.example.com/#website",
      url: "https://adrianmercer.example.com",
      name: "Adrian Mercer — Executive Edition",
      publisher: {
        "@id": "https://adrianmercer.example.com/#person"
      }
    }
  }
};

export interface ChecklistItem {
  id: string;
  title: string;
  status: "Implemented in demo" | "Configuration required at launch" | "External verification required";
  explanation: string;
  whyItMatters: string;
  verification: string;
}

export const crawlabilityChecklist: ChecklistItem[] = [
  {
    id: "public-access",
    title: "Public pages accessible without authentication",
    status: "Implemented in demo",
    explanation: "All 9 routes render publicly without login walls or client-only gating.",
    whyItMatters: "Search crawlers and AI retrieval systems cannot index content behind authentication.",
    verification: "Inspected all routes in Next.js App Router; zero auth middleware present."
  },
  {
    id: "robots-txt",
    title: "Robots.txt configuration",
    status: "Implemented in demo",
    explanation: "Standard /robots.txt route allows crawling of public pages and references sitemap.xml.",
    whyItMatters: "Directs crawlers cleanly and prevents accidental disallow rules.",
    verification: "Verified app/robots.ts output."
  },
  {
    id: "xml-sitemap",
    title: "XML sitemap availability",
    status: "Implemented in demo",
    explanation: "Dynamic /sitemap.xml generated via Next.js App Router for all core routes and articles.",
    whyItMatters: "Accelerates discovery of new essays, press items, and profile updates.",
    verification: "Verified app/sitemap.ts output."
  },
  {
    id: "canonical-urls",
    title: "Canonical URLs",
    status: "Implemented in demo",
    explanation: "Each route declares a clean canonical URL via Next.js Metadata API.",
    whyItMatters: "Prevents duplicate-content dilution across query parameters or trailing slashes.",
    verification: "Checked metadata exports across all page.tsx files."
  },
  {
    id: "semantic-html",
    title: "Semantic HTML & heading hierarchy",
    status: "Implemented in demo",
    explanation: "Single H1 per page, logical H2/H3 nesting, and proper main/nav/footer/article landmarks.",
    whyItMatters: "Helps both screen readers and automated parsers extract document structure accurately.",
    verification: "Audited landmark and heading structure across all routes."
  },
  {
    id: "structured-data",
    title: "Structured data (JSON-LD)",
    status: "Implemented in demo",
    explanation: "Person, ProfilePage, Organization, Article, and WebSite schemas with consistent @id links.",
    whyItMatters: "Clarifies entity relationships without relying on ambiguous text inference.",
    verification: "Validated JSON syntax; external Rich Results Test required post-launch."
  },
  {
    id: "https-domain",
    title: "HTTPS & production domain DNS",
    status: "Configuration required at launch",
    explanation: "Requires connecting the client-owned domain and SSL certificate on Vercel.",
    whyItMatters: "HTTPS is a baseline trust and ranking signal.",
    verification: "Configured during production DNS handover."
  },
  {
    id: "search-console",
    title: "Google Search Console & indexing verification",
    status: "External verification required",
    explanation: "Live indexing status can only be confirmed after deploying to a public production domain.",
    whyItMatters: "Confirms actual crawl coverage, canonical selection, and any manual/technical issues.",
    verification: "Verified in Google Search Console post-launch."
  }
];

export interface SimulatorQA {
  question: string;
  answer: string;
  sources: { label: string; route: string }[];
}

export const simulatorQAs: SimulatorQA[] = [
  {
    question: "Who is Adrian Mercer?",
    answer:
      "Adrian Mercer is presented in this demonstration as the Founder & Group Chief Executive of Meridian House, a London- and Zurich-based strategic investment and institutional advisory group.",
    sources: [
      { label: "Official Biography (/about)", route: "/about" },
      { label: "Homepage Executive Profile (/)", route: "/" }
    ]
  },
  {
    question: "What organisations is Adrian Mercer associated with?",
    answer:
      "Adrian Mercer is presented as the Founder & Group Chief Executive of Meridian House, Non-Executive Strategic Advisor at Northline Ventures, and Chair of the Board of Trustees at the Civic Futures Foundation.",
    sources: [
      { label: "Professional Ecosystem (/work)", route: "/work" },
      { label: "Entity Relationship Graph (/discovery)", route: "/discovery" }
    ]
  },
  {
    question: "What is Adrian Mercer's professional background?",
    answer:
      "His illustrative 18-year career spans corporate development, European cross-border strategy, and long-horizon direct investment, supported by academic training at Oxford and the LSE.",
    sources: [
      { label: "Career Timeline (/about)", route: "/about" },
      { label: "Press & Recognition (/press)", route: "/press" }
    ]
  },
  {
    question: "What topics does Adrian Mercer write about?",
    answer:
      "His published essays focus on institutional longevity, patient capital allocation, corporate governance, executive succession, and responsible innovation.",
    sources: [
      { label: "Editorial Insights (/insights)", route: "/insights" },
      { label: "The Architecture of Long-Term Leadership", route: "/insights/architecture-of-long-term-leadership" }
    ]
  }
];
