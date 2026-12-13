export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface InsightArticle {
  slug: string;
  title: string;
  category: "Leadership" | "Investment" | "Innovation" | "Strategy" | "Governance";
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  excerpt: string;
  coverImage: string;
  featured?: boolean;
  sections: ArticleSection[];
}

export const insightArticles: InsightArticle[] = [
  {
    slug: "architecture-of-long-term-leadership",
    title: "The Architecture of Long-Term Leadership",
    category: "Leadership",
    publishedAt: "2026-10-14",
    updatedAt: "2026-11-02",
    readingTime: "6 min read",
    excerpt:
      "Why enduring organisations are designed less like campaigns and more like institutions—and what that demands of the chief executive.",
    coverImage: "/images/hero-architecture.jpg",
    featured: true,
    sections: [
      {
        id: "beyond-charisma",
        heading: "1. Beyond Charismatic Momentum",
        paragraphs: [
          "Early-stage enterprises often survive on the energy and intuition of a single founder. Decisions are informal, context is shared around a single table, and speed substitutes for structure. Yet the very qualities that carry an organisation through its first five years frequently become its primary constraint in year ten.",
          "Long-term leadership requires a deliberate shift from personal heroics to institutional architecture. The chief executive's task is no longer to make every consequential decision, but to design the environment in which sound decisions are made consistently without them."
        ]
      },
      {
        id: "governance-as-craft",
        heading: "2. Governance as a Creative Discipline",
        paragraphs: [
          "Governance is too often treated as a compliance burden—something added reluctantly before a financing round or regulatory review. In practice, thoughtful governance is a creative discipline. It clarifies authority, protects minority perspectives, and ensures that capital allocation reflects stated conviction.",
          "At Meridian House, we look for leadership teams who treat board composition, reporting cadence, and succession planning with the same rigour they apply to product or market strategy."
        ]
      },
      {
        id: "compounding-trust",
        heading: "3. The Compounding Nature of Institutional Trust",
        paragraphs: [
          "Trust is the only asset that appreciates when tested under pressure. Organisations that communicate transparently with partners, honour long-term commitments to employees, and resist opportunistic shortcuts build a moat that competitors cannot easily replicate."
        ]
      }
    ]
  },
  {
    slug: "why-institutions-need-to-think-beyond-the-quarter",
    title: "Why Institutions Need to Think Beyond the Quarter",
    category: "Investment",
    publishedAt: "2026-09-08",
    updatedAt: "2026-09-20",
    readingTime: "5 min read",
    excerpt:
      "Short-term reporting cycles distort capital allocation. Patient capital creates space for structural resilience and compounding advantage.",
    coverImage: "/images/closing-architecture.jpg",
    sections: [
      {
        id: "tyranny-of-90-days",
        heading: "1. The Tyranny of Ninety-Day Cycles",
        paragraphs: [
          "When performance is judged exclusively in ninety-day increments, organisations naturally gravitate toward initiatives with immediate, legible payoffs. Research, talent development, and infrastructure renewal—all of which require years to mature—are quietly deferred.",
          "Over time, this creates brittle enterprises: profitable on paper in the near term, yet structurally unprepared for technological or geopolitical shifts."
        ]
      },
      {
        id: "patient-capital-framework",
        heading: "2. A Framework for Patient Capital",
        paragraphs: [
          "Patient capital does not mean passive capital. It means aligning investment horizons with the actual physics of the business. Industrial transformation, enterprise software adoption, and brand stewardship each operate on multi-year clocks.",
          "By matching capital structure to operational reality, boards free management teams to pursue durable moats rather than quarterly optics."
        ]
      }
    ]
  },
  {
    slug: "responsible-innovation-in-an-accelerating-world",
    title: "Responsible Innovation in an Accelerating World",
    category: "Innovation",
    publishedAt: "2026-07-22",
    updatedAt: "2026-08-05",
    readingTime: "7 min read",
    excerpt:
      "Technological capability is advancing faster than institutional wisdom. How boards can adopt emerging systems without eroding human judgement.",
    coverImage: "/images/adrian-mercer-portrait.jpg",
    sections: [
      {
        id: "velocity-vs-direction",
        heading: "1. Velocity Is Not Direction",
        paragraphs: [
          "In periods of rapid technological change, organisations face immense pressure to adopt new tools simply to signal modernity. Yet velocity without direction merely accelerates strategic drift.",
          "Responsible innovation begins with a clear articulation of what should never be automated: accountability, ethical judgement, and the stewardship of human relationships."
        ]
      },
      {
        id: "practical-stewardship",
        heading: "2. Practical Stewardship for Boards",
        paragraphs: [
          "Boards do not need to become software engineering committees, but they must ask sharper questions about data provenance, operational resilience, and long-term societal impact. The most enduring enterprises will be those that pair technical ambition with institutional restraint."
        ]
      }
    ]
  },
  {
    slug: "capital-allocation-as-strategy",
    title: "Capital Allocation as the Truest Expression of Strategy",
    category: "Strategy",
    publishedAt: "2026-05-19",
    updatedAt: "2026-05-19",
    readingTime: "5 min read",
    excerpt:
      "A strategy document is only a hypothesis. Where an organisation commits its capital and executive attention reveals its actual priorities.",
    coverImage: "/images/hero-architecture.jpg",
    sections: [
      {
        id: "revealed-preferences",
        heading: "1. Revealed Preferences Over Stated Ambitions",
        paragraphs: [
          "Every annual report speaks of innovation, talent, and long-term value. Yet a brief review of capital expenditure and executive calendars often tells a different story. Strategy is not what is written in the offsite deck; it is what survives the budget process."
        ]
      },
      {
        id: "discipline-of-no",
        heading: "2. The Discipline of Saying No",
        paragraphs: [
          "Great capital allocators are defined as much by what they decline as by what they fund. Concentrating resources on three decisive initiatives almost always outperforms spreading capital thinly across twelve."
        ]
      }
    ]
  },
  {
    slug: "succession-as-continuous-practice",
    title: "Succession as a Continuous Practice",
    category: "Governance",
    publishedAt: "2026-03-11",
    updatedAt: "2026-03-15",
    readingTime: "4 min read",
    excerpt:
      "Waiting until a leadership transition is imminent turns succession into a crisis. The healthiest boards treat it as an ongoing cultural habit.",
    coverImage: "/images/closing-architecture.jpg",
    sections: [
      {
        id: "quiet-preparation",
        heading: "1. Quiet Preparation",
        paragraphs: [
          "Succession planning is often postponed because it feels awkward to discuss while a capable leader is firmly in place. Yet the best time to build leadership depth is precisely when the organisation is stable."
        ]
      },
      {
        id: "mentoring-next-generation",
        heading: "2. Developing Institutional Stewards",
        paragraphs: [
          "True succession is not merely naming a replacement; it is cultivating a bench of leaders who understand the institution's history, values, and unspoken standards."
        ]
      }
    ]
  }
];
