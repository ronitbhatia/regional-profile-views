/** Demo data: one career timeline; US vs UK differ in framing and emphasis, not fake employers. */
export type RegionCode = "US" | "UK";

export type Experience = {
  title: string;
  company: string;
  period: string;
  description: string;
};

export type ProfileVersion = {
  region: RegionCode;
  headline: string;
  location: string;
  openTo: string;
  /** Short labels that make "why two versions" obvious at a glance */
  marketEmphasis: string[];
  about: string;
  experiences: Experience[];
  skills: string[];
};

export const PROFILES: Record<RegionCode, ProfileVersion> = {
  US: {
    region: "US",
    headline:
      "Staff Platform Engineer · US Enterprise SaaS · SOC 2 · Multi-tenant revenue stack",
    location: "San Francisco Bay Area, United States",
    openTo:
      "Staff+ / Principal IC · Hybrid (SF, NYC, Austin) or US-remote · US citizen; no sponsorship required",
    marketEmphasis: [
      "US enterprise GTM",
      "SOC 2 & security questionnaires",
      "Revenue & renewal impact",
      "US comp & equity norms",
    ],
    about:
      "I focus on the US enterprise motion: high-trust security posture, roadmap alignment with Sales and Customer Success, and systems that directly support pipeline, expansion, and renewals. Comfortable owning services that sit in critical path for ARR and participating in buyer-facing conversations (security reviews, QBRs, advisory input). Looking for roles where engineering is measured alongside revenue outcomes: not only shipping features, but protecting uptime, trust, and deal velocity for US buyers.",
    experiences: [
      {
        title: "Staff Platform Engineer",
        company: "Northbridge, Inc.",
        period: "2021 to Present",
        description:
          "Owns multi-tenant platform services for US enterprise accounts ($250k to $2M ACV). Drove SOC 2 Type II control work with Security; partnered with Sales Engineering on RFPs and vendor questionnaires. Cut Sev-1 pages by 40% YoY via SLOs, error budgets, and incident retros with GTM stakeholders.",
      },
      {
        title: "Senior Software Engineer",
        company: "Cascade Labs",
        period: "2017 to 2021",
        description:
          "Built analytics and integrations used by US mid-market and enterprise teams; partnered with PM and Sales on packaging and upsell surfaces. Mentored senior ICs on production ownership in a US-centric sales-led org.",
      },
    ],
    skills: [
      "TypeScript & React",
      "Node.js / distributed systems",
      "AWS (US regions)",
      "SOC 2 & enterprise security reviews",
      "Sales & CS tooling integrations",
      "ARR / NRR instrumentation",
    ],
  },
  UK: {
    region: "UK",
    headline:
      "Staff Platform Engineer · UK/EU data governance · ICO · GDPR · residency & SCCs",
    location: "London, United Kingdom",
    openTo:
      "Staff / Lead IC · Hybrid London or UK-remote (EU considered) · Settled Status (UK); right to work in UK & Ireland",
    marketEmphasis: [
      "UK GDPR & ICO accountability",
      "EU data residency & SCCs",
      "FCA-adjacent / regulated sectors",
      "IR35 & UK hiring context",
    ],
    about:
      "I lead engineering where UK and EU regulation meets product: UK GDPR, DPA 2018, Schrems II and Standard Contractual Clauses, DPIAs, and operational response to data subject requests. I work routinely with Legal, DPO, and Security as joint owners of shipping compliant behavior in production, not as a handoff. Experience with FCA-regulated financial services buyers and sector-specific expectations. Seeking roles with explicit ownership of privacy-by-design and cross-border data strategy, not generic checkbox GDPR work.",
    experiences: [
      {
        title: "Staff Platform Engineer",
        company: "Northbridge UK Ltd",
        period: "2021 to Present",
        description:
          "Engineering lead for EU/UK data residency, subprocessors, and DPIA-backed launches. Partnered with DPO on ICO-aligned documentation; implemented DSAR workflows, retention, and regional failover in eu-west-2 / London. Engaged Legal on NIS2-aligned operational resilience themes for critical services.",
      },
      {
        title: "Senior Software Engineer",
        company: "Cascade Labs",
        period: "2017 to 2021",
        description:
          "Shipped APIs and customer apps for UK and EU clients; supported incident comms under GDPR timelines; helped stand up EU-first onboarding and data mapping for cross-border teams.",
      },
    ],
    skills: [
      "TypeScript & React",
      "Privacy engineering patterns",
      "AWS (London / EU regions)",
      "UK GDPR, ICO guidance, DPA 2018",
      "EU SCCs & international transfers",
      "IR35 / UK contractor vs PAYE context",
    ],
  },
};

export const REGION_LABELS: Record<RegionCode, string> = {
  US: "United States",
  UK: "United Kingdom",
};
