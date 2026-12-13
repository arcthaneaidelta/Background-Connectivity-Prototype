export interface Dimension {
  number: string;
  title: string;
  summary: string;
  detail: string;
  href: string;
}

export interface ImpactMetric {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  note: string;
}

export interface TimelineEntry {
  year: string;
  position: string;
  organisation: string;
  description: string;
}

export const executiveProfile = {
  name: "Adrian Mercer",
  brandSignature: "ADRIAN MERCER",
  descriptor: "Founder. Investor. Strategic Advisor.",
  position: "Founder & Group Chief Executive",
  organisation: "Meridian House",
  location: "London & Zurich",
  email: "office@adrianmercer.example.com",
  linkedin: "https://linkedin.com/in/adrian-mercer-demo",
  headline: "Building institutions.\nCreating lasting value.",
  subheadline:
    "Adrian Mercer works at the intersection of strategic investment, responsible innovation and long-term enterprise development.",
  introQuote:
    "Leadership is not defined by position. It is defined by what you build.",
  introBody:
    "Over two decades of founding, advising and stewarding complex organisations, my focus has remained consistent: aligning capital with conviction, building governance that endures, and supporting leaders who think in decades rather than quarters.",
  shortBio:
    "Adrian Mercer is the Founder and Group Chief Executive of Meridian House, an independent strategic investment and institutional advisory group. He serves on the boards of Northline Ventures and the Civic Futures Foundation.",
  fullBio: [
    "Adrian Mercer is the Founder and Group Chief Executive of Meridian House, a London- and Zurich-based strategic investment and institutional development group. Over an illustrative 18-year executive career, he has focused on the architecture of durable enterprises—combining patient capital, disciplined governance, and thoughtful organisational design.",
    "Prior to establishing Meridian House, Adrian led operational turnarounds and cross-border expansion initiatives across European industrial, technology, and civic sectors. His work bridges the gap between founder-led agility and institutional resilience.",
    "Alongside his executive responsibilities, Adrian advises boards and chief executives on capital allocation, succession architecture, and responsible innovation. He writes regularly on institutional longevity and serves as Chair of the Civic Futures Foundation."
  ],
  philosophy:
    "Institutions endure when their incentives, governance, and culture are designed for the second and third decade—not merely the next reporting cycle. True strategic clarity requires stepping back from noise to ask what remains essential.",
  values: [
    {
      title: "Patient Conviction",
      description: "Allocating capital and attention to enterprises built for compounding relevance over 10 to 20 years."
    },
    {
      title: "Architectural Governance",
      description: "Designing decision-making structures that empower leadership while protecting institutional integrity."
    },
    {
      title: "Quiet Authority",
      description: "Measuring progress by the strength of the organisations built rather than the volume of public commentary."
    }
  ],
  education: [
    {
      degree: "MSc in Economic History & Institutional Strategy",
      institution: "London School of Economics (Illustrative)",
      year: "2006"
    },
    {
      degree: "BA (Hons) in Philosophy, Politics & Economics",
      institution: "University of Oxford (Illustrative)",
      year: "2004"
    }
  ],
  expertise: [
    "Strategic Leadership",
    "Investment Strategy",
    "Enterprise Development",
    "Corporate Governance",
    "Responsible Innovation",
    "Organisational Transformation"
  ],
  demoNotice:
    "Illustrative Demo Profile — Adrian Mercer is a fictional executive persona created to demonstrate premium digital identity architecture and GEO/AEO implementation."
};

export const fiveDimensions: Dimension[] = [
  {
    number: "01",
    title: "Founder",
    summary: "Establishing Meridian House as a home for patient capital and institutional stewardship.",
    detail: "Building enduring platforms from first principles with clear governance and aligned incentives.",
    href: "/work#leadership"
  },
  {
    number: "02",
    title: "Investor",
    summary: "Backing high-conviction European enterprises across industrial resilience and applied technology.",
    detail: "Partnering with founders and management teams through multi-year growth and transformation.",
    href: "/work#investments"
  },
  {
    number: "03",
    title: "Strategist",
    summary: "Advising boards on capital allocation, market positioning, and structural inflection points.",
    detail: "Translating complex macroeconomic and technological shifts into disciplined operational roadmaps.",
    href: "/about#expertise"
  },
  {
    number: "04",
    title: "Advisor",
    summary: "Serving as a trusted sounding board to chief executives, founders, and family offices.",
    detail: "Supporting leadership transitions, succession planning, and cross-border governance.",
    href: "/work#advisory"
  },
  {
    number: "05",
    title: "Author",
    summary: "Publishing essays on institutional longevity, governance, and responsible innovation.",
    detail: "Contributing thoughtful perspectives to executive journals and public leadership forums.",
    href: "/insights"
  }
];

export const impactMetrics: ImpactMetric[] = [
  {
    value: 18,
    suffix: "+",
    label: "Years of Leadership",
    note: "Illustrative demo figure"
  },
  {
    value: 6,
    suffix: "",
    prefix: "0",
    label: "Organisations Supported",
    note: "Illustrative demo figure"
  },
  {
    value: 12,
    suffix: "",
    label: "Markets Reached",
    note: "Illustrative demo figure"
  },
  {
    value: 4,
    suffix: "",
    prefix: "0",
    label: "Strategic Ventures",
    note: "Illustrative demo figure"
  }
];

export const careerTimeline: TimelineEntry[] = [
  {
    year: "2019 — Present",
    position: "Founder & Group Chief Executive",
    organisation: "Meridian House",
    description:
      "Established Meridian House to unite strategic direct investments with hands-on institutional advisory across Europe."
  },
  {
    year: "2021 — Present",
    position: "Non-Executive Advisor",
    organisation: "Northline Ventures",
    description:
      "Guiding enterprise innovation strategy, governance frameworks, and Series B–C institutional readiness."
  },
  {
    year: "2017 — Present",
    position: "Chair of the Board",
    organisation: "Civic Futures Foundation",
    description:
      "Leading philanthropic capital allocation toward urban sustainability, civic education, and public-interest research."
  },
  {
    year: "2013 — 2019",
    position: "Managing Director, European Strategy",
    organisation: "Alder & Co. Partners (Illustrative)",
    description:
      "Directed cross-border operational transformations and M&A integration across 9 European markets."
  },
  {
    year: "2008 — 2013",
    position: "Principal, Corporate Development",
    organisation: "Vanguardia Industrial Group (Illustrative)",
    description:
      "Led long-term capital planning, joint ventures, and post-acquisition governance for mid-market industrial assets."
  }
];
