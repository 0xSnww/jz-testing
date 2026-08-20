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
      "JZ Group brings demolition, construction, waste management, and development together so clients can move through complex work with fewer handoffs and one shared standard.",
    actions: [{ label: "Meet the four companies", href: "/#group" }],
    sections: [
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
        title: "High-quality work, coordinated from one group.",
        layout: "chapter",
        paragraphs: [
          "JZ Group provides high-quality services in demolition, construction, property development, and waste removal. Its professionals are committed to quality and efficiency on every project.",
          "The group coordinates the machinery, tools, supplies, planning, and field support needed to complete the work. The goal is a clear process, dependable execution, and a result the client can stand behind.",
        ],
      },
      {
        id: "standards",
        title: "One standard for how the work gets done.",
        layout: "principles",
        paragraphs: [
          "The divisions have different responsibilities, but they operate around the same expectations. JZ Demolition defines and clears the scope. JZ Waste Management keeps material and site logistics moving. JZ Construction carries the project into the build. JZ Development extends the view through planning, delivery, and long-term value.",
        ],
        cards: [
          {
            title: "Safety first",
            description:
              "Every project is approached with safety protocols intended to protect the team, the client, the public, and the operations around the work.",
          },
          {
            title: "Integrity",
            description:
              "JZ Group operates with honesty, accountability, and transparency, including clear communication and dependable follow-through.",
          },
          {
            title: "Excellence",
            description:
              "Planning, execution, cleanup, craftsmanship, and reliability are treated as parts of the same deliverable.",
          },
          {
            title: "Community commitment",
            description:
              "The work affects more than buildings. JZ Group aims to support safer, cleaner, and stronger communities through every service lane.",
          },
        ],
      },
      {
        id: "leadership",
        title: "The company behind every handoff.",
        layout: "roster",
        cards: leadershipCards,
      },
      {
        id: "field",
        title: "Experience where the work happens.",
        layout: "roster",
        paragraphs: [
          "JZ Group hires verified, experienced people and relies on field leadership to manage work according to project requirements, schedule, safety expectations, and the conditions around each scope.",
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
      { title: "Safety", subtitle: "The operating standard behind the work", href: "/safety" },
      { title: "Across JZ projects", subtitle: "Browse work by company and market", href: "/#projects" },
      { title: "Discuss a project", subtitle: "Route the scope to the right division", href: "/contact" },
    ],
    sourceUrl: "https://www.jz-groupmiami.com/about-us",
  },
  safety: {
    key: "safety",
    path: "safety",
    category: "safety",
    title: "Safety is part of the deliverable.",
    introduction:
      "In active hospitals, occupied facilities, and complex commercial environments, safe work depends on planning, communication, controlled access, experienced supervision, and disciplined execution.",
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
      { title: "Request qualifications", subtitle: "Estimating", href: "/contact" },
    ],
    sourceUrl: "https://www.jz-groupmiami.com/",
  },
  contact: {
    key: "contact",
    path: "contact",
    category: "contact",
    title: "Send the scope once. We will route it to the right company.",
    introduction:
      "Share the project type, location, facility status, timeline, and available documents. The group can route demolition, construction, waste management, and development inquiries from one intake.",
    sections: [
      {
        id: "contacts",
        title: "Four service lanes. One phone number.",
        layout: "contact",
        cards: [
          { title: "JZ Demolition", subtitle: "estimating@jzdemo.com", href: "mailto:estimating@jzdemo.com" },
          { title: "JZ Construction", subtitle: "estimating@jzconstruction.com", href: "mailto:estimating@jzconstruction.com" },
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
