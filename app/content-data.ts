import type { TemplateSlug } from "@/app/division-data";

export type Stat = { value: string; label: string };
export type ContentCard = {
  title: string;
  subtitle?: string;
  description?: string;
  href?: string;
  image?: string;
};

export type Specification = {
  title: string;
  dimensions?: string[];
  bestFor: string[];
};

export type ContentLayout =
  | "editorial"
  | "chapter"
  | "media-split"
  | "roster"
  | "principles"
  | "directory"
  | "portfolio"
  | "specifications"
  | "contact";

export type ContentSection = {
  id: string;
  title: string;
  layout: ContentLayout;
  align?: "center";
  paragraphs?: string[];
  bullets?: string[];
  cards?: ContentCard[];
  specifications?: Specification[];
};

export type ContentAction = {
  label: string;
  href: string;
  external?: boolean;
};

export type ContentPageData = {
  key: string;
  path: string;
  category: "company" | "safety" | "contact";
  title: string;
  introduction: string;
  actions?: ContentAction[];
  sections: ContentSection[];
  faqs?: Array<{ question: string; answer: string }>;
  related?: ContentCard[];
  sourceUrl: string;
};

export const divisionContacts: Record<TemplateSlug, { email: string; address: string; phone: string }> = {
  demolition: {
    email: "estimating@jzdemo.com",
    address: "8015 NW 37th Ave, Miami, Florida 33147",
    phone: "(305) 793-2984",
  },
  construction: {
    email: "estimating@jzconstruction.com",
    address: "8015 NW 37th Ave, Miami, Florida 33147",
    phone: "(305) 793-2984",
  },
  "waste-management": {
    email: "estimating@jzwastemanagement.com",
    address: "8015 NW 37th Ave, Miami, Florida 33147",
    phone: "(305) 793-2984",
  },
  development: {
    email: "estimating@jzdevelopment.com",
    address: "15219 NW 60th Ave, Miami Lakes, Florida 33014",
    phone: "(305) 793-2984",
  },
};

export const divisionLabels: Record<TemplateSlug, string> = {
  demolition: "JZ Demolition",
  construction: "JZ Construction",
  "waste-management": "JZ Waste Management",
  development: "JZ Development",
};

const leadershipCards: ContentCard[] = [
  { title: "Alexander DeArmas", subtitle: "President", image: "/media/jzg/team-alex-dearmas.webp" },
  { title: "Jonathan Lantigua", subtitle: "Vice President / Chief Estimator" },
  { title: "Zenaida Balseiro", subtitle: "Secretary" },
  { title: "Katherine Lantigua", subtitle: "Treasurer" },
  { title: "Christopher Carter", subtitle: "Project leadership / Estimating", image: "/media/jzg/team-chris-carter.webp" },
  { title: "Alberto DeArmas", subtitle: "Development leadership" },
  { title: "Luis Perez", subtitle: "Director of Construction" },
  { title: "Bryan Gonzalez", subtitle: "Marketing" },
];

export const groupPages: Record<string, ContentPageData> = {
  about: {
    key: "about",
    path: "about",
    category: "company",
    title: "A family legacy built into one operating group.",
    introduction:
      "JZ Group brings general contracting, construction, specialty demolition, waste management, and development together under one umbrella — giving clients single-source accountability, disciplined field execution, and fewer handoffs.",
    actions: [{ label: "Explore the four companies", href: "/#companies" }],
    sections: [
      {
        id: "identity",
        title: "Local accountability with the resources of one coordinated group.",
        layout: "media-split",
        paragraphs: [
          "JZ Group is a South Florida general contractor and family-led operating group built for projects where schedule, safety, and continuity matter. Clients work with one accountable team while drawing on four specialized in-house companies.",
          "The group supports the complete project lifecycle: preconstruction and estimating, specialty demolition, commercial construction, site logistics and waste hauling, clean turnover, and long-term development oversight.",
        ],
      },
      {
        id: "record",
        title: "A record built across active, occupied, and complex environments.",
        layout: "portfolio",
        cards: [
          { title: "45+", subtitle: "Commercial and general-contracting build-outs" },
          { title: "50+", subtitle: "Healthcare projects" },
          { title: "25+", subtitle: "Education projects" },
          { title: "33+", subtitle: "Business and community projects" },
        ],
      },
      {
        id: "history",
        title: "Founder - Jorge Balseiro",
        layout: "chapter",
        paragraphs: [
          "Jorge Balseiro began his entrepreneurial journey in 1998 after arriving in the United States from Cuba with his family. His dedication and work ethic fueled the establishment of J.Z. Drywall Inc., a business known for quality and reliability.",
          "In 2021, Jorge partnered with his grandson, Alexander DeArmas, to launch JZ Demolition. Together they carried a commitment to excellence, family, and innovation into a new generation of the construction industry.",
          "Jorge passed away in June 2023 after a brief battle with cancer. His resilience, vision, and commitment to his family's future continue through JZ Group and the companies it has grown to support.",
        ],
      },
      {
        id: "mission",
        title: "High-quality project delivery, coordinated from one group.",
        layout: "chapter",
        paragraphs: [
          "JZ Group provides comprehensive general contracting, commercial construction, specialty demolition, waste management, and property development across South Florida.",
          "By coordinating preconstruction, labor, machinery, specialty trades, and site hauling under one umbrella, JZ eliminates friction between phases and delivers predictable, accountable results.",
        ],
      },
      {
        id: "standards",
        title: "One standard across every trade and handoff.",
        layout: "principles",
        paragraphs: [
          "Each company in the JZ portfolio brings distinct capabilities, but all operate under one standard of field discipline. JZ Demolition clears the scope with precision. JZ Waste Management keeps site logistics moving. JZ Construction drives general contracting, framing, and finishes. JZ Development extends the lifecycle through long-term value.",
        ],
        cards: [
          {
            title: "Safety first",
            description:
              "Every project operates under site-specific safety protocols, OSHA 30-hour supervision, and infection-control standards that protect crews, clients, and active facilities.",
          },
          {
            title: "Integrity",
            description:
              "JZ Group operates with transparency, direct communication, and dependable follow-through from initial estimating to final punch-list closeout.",
          },
          {
            title: "Excellence",
            description:
              "Preconstruction planning, self-performed craftsmanship, clean turnover, and schedule adherence are treated as essential parts of one deliverable.",
          },
          {
            title: "Community commitment",
            description:
              "The work extends beyond jobsites. JZ Group supports safer, cleaner, and stronger South Florida communities through every project lane.",
          },
        ],
      },
      {
        id: "markets",
        title: "Where the operating model creates the most value.",
        layout: "directory",
        paragraphs: [
          "JZ is structured for scopes that reward tight coordination between planning, field protection, construction, and turnover.",
        ],
        cards: [
          {
            title: "Active healthcare",
            description: "Contained demolition and construction sequenced around patients, staff, infection-control requirements, and overnight work windows.",
          },
          {
            title: "Commercial interiors",
            description: "General contracting, framing, drywall, ceilings, glazing, finishes, and specialty trade coordination for occupied and fast-track environments.",
          },
          {
            title: "Education and civic work",
            description: "Controlled field execution, clean logistics, and dependable turnover for facilities that continue serving the public during construction.",
          },
          {
            title: "Site logistics and hauling",
            description: "Roll-off dumpsters, scheduled debris removal, temporary fencing, cleanup labor, and recycling coordinated with the active construction schedule.",
          },
        ],
      },
      {
        id: "leadership",
        title: "The leadership behind every project.",
        layout: "roster",
        cards: leadershipCards,
      },
      {
        id: "field",
        title: "Field leadership where the work happens.",
        layout: "roster",
        paragraphs: [
          "JZ Group deploys verified, experienced superintendents to manage every jobsite according to project specifications, milestone schedules, and strict safety standards.",
        ],
        cards: [
          { title: "Yacel Frontela", subtitle: "Lead Superintendent" },
          { title: "Miguel Muniz", subtitle: "Superintendent", image: "/media/jzg/team-miguel-munoz.webp" },
          { title: "Kaleb Perez", subtitle: "Superintendent" },
          { title: "Yeser Martinez", subtitle: "Superintendent" },
        ],
      },
    ],
    related: [
      { title: "Safety standard", subtitle: "The operational discipline behind the work", href: "/safety" },
      { title: "Across JZ projects", subtitle: "Browse work by company and market", href: "/#projects" },
      { title: "Discuss a project", subtitle: "Route your scope to estimating", href: "/contact" },
    ],
    sourceUrl: "https://www.jz-groupmiami.com/about-us",
  },
  safety: {
    key: "safety",
    path: "safety",
    category: "safety",
    title: "Safety is part of the deliverable.",
    introduction:
      "Across general contracting, specialty demolition, and field execution, safe work depends on preconstruction planning, controlled access, OSHA-certified supervision, and active-facility protections.",
    sections: [
      {
        id: "planning",
        title: "Plan around the building that remains active.",
        layout: "editorial",
        paragraphs: [
          "Every JZ scope begins with site assessment, hazard review, logistics planning, and clear definition of the work zone. Access, sequencing, material movement, occupied areas, and turnover requirements are considered before production begins.",
          "Construction work runs on a site-specific program supported by training, accountability, safety meetings, job hazard analyses, and regular inspections.",
        ],
        bullets: [
          "Site and hazard assessment",
          "Access and logistics planning",
          "Work-zone protection",
          "Crew communication and supervision",
          "Clean, deliberate turnover",
        ],
      },
      {
        id: "active-facilities",
        title: "Control dust, noise, debris, and disruption.",
        layout: "media-split",
        paragraphs: [
          "Sensitive interior work is supported by barriers, containment, negative-air equipment, HEPA filtration, dust control, noise mitigation, and direct coordination with hospital staff and facility management.",
          "These measures support the larger goal: protect people and property while allowing critical operations beside the scope to continue.",
        ],
      },
      {
        id: "field-readiness",
        title: "Training and accountability at the point of work.",
        layout: "editorial",
        paragraphs: [
          "Field personnel use appropriate PPE and follow site-specific safety protocols. The workforce maintains CPR and first-aid credentials, OSHA 30-hour training, and equipment certifications for aerial lifts, forklifts, and telehandlers.",
          "Current credential records and project-specific safety documentation are available through estimating for qualification packages.",
        ],
      },
    ],
    related: [
      { title: "Active hospital demolition", subtitle: "JZ Demolition", href: "/demolition#healthcare" },
      { title: "Commercial build-outs", subtitle: "JZ Construction", href: "/construction#commercial" },
      { title: "Request qualifications", subtitle: "Estimating", href: "/contact" },
    ],
    sourceUrl: "https://www.jz-groupmiami.com/",
  },
  contact: {
    key: "contact",
    path: "contact",
    category: "contact",
    title: "Send the scope once. We route it to the right company.",
    introduction:
      "Share the project type, location, facility status, timeline, and available plans. JZ Group coordinates intake for General Contracting, Demolition, Construction, Waste Management, and Development inquiries.",
    sections: [
      {
        id: "contacts",
        title: "Four service lanes. One phone number.",
        layout: "contact",
        cards: [
          { title: "JZ Construction", subtitle: "estimating@jzconstruction.com", href: "mailto:estimating@jzconstruction.com" },
          { title: "JZ Demolition", subtitle: "estimating@jzdemo.com", href: "mailto:estimating@jzdemo.com" },
          { title: "JZ Waste Management", subtitle: "estimating@jzwastemanagement.com", href: "mailto:estimating@jzwastemanagement.com" },
          { title: "JZ Development", subtitle: "estimating@jzdevelopment.com", href: "mailto:estimating@jzdevelopment.com" },
        ],
        paragraphs: [
          "Operations yard: 8015 NW 37th Ave, Miami, Florida 33147",
        ],
      },
    ],
    sourceUrl: "https://www.jz-groupmiami.com/",
  },
};

export const groupPageList = Object.values(groupPages);

export const publicContentRoutes = groupPageList.map((page) => `/${page.path}`);
