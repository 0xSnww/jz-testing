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

export type ContentSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  cards?: ContentCard[];
  specifications?: Specification[];
  tone?: "paper" | "concrete" | "ink";
};

export type ContentAction = {
  label: string;
  href: string;
  external?: boolean;
};

export type ContentPageData = {
  key: string;
  division?: TemplateSlug;
  path: string;
  category: "company" | "values" | "safety" | "service" | "team" | "projects" | "sector" | "contact";
  title: string;
  introduction: string;
  stats?: Stat[];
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
        paragraphs: [
          "Jorge Balseiro began his entrepreneurial journey in 1998 after arriving in the United States from Cuba with his family. His dedication and work ethic fueled the establishment of J.Z. Drywall Inc., a business known for quality and reliability.",
          "In 2021, Jorge partnered with his grandson, Alexander DeArmas, to launch JZ Demolition. Together they carried a commitment to excellence, family, and innovation into a new generation of the construction industry.",
          "Jorge passed away in June 2023 after a brief battle with cancer. His resilience, vision, and commitment to his family's future continue through JZ Group and the companies it has grown to support.",
        ],
      },
      {
        id: "mission",
        title: "High-quality work, coordinated from one group.",
        paragraphs: [
          "JZ Group provides high-quality services in demolition, construction, property development, and waste removal. Its professionals are committed to quality and efficiency on every project.",
          "The group coordinates the machinery, tools, supplies, planning, and field support needed to complete the work. The goal is a clear process, dependable execution, and a result the client can stand behind.",
        ],
      },
      {
        id: "standards",
        title: "One standard for how the work gets done.",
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
        cards: leadershipCards,
      },
      {
        id: "field",
        title: "Experience where the work happens.",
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
      { title: "Across JZ projects", subtitle: "Browse work by company and market", href: "/projects" },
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
        paragraphs: [
          "Sensitive interior work is supported by barriers, containment, negative-air equipment, HEPA filtration, dust control, noise mitigation, and direct coordination with hospital staff and facility management.",
          "These measures support the larger goal: protect people and property while allowing critical operations beside the scope to continue.",
        ],
      },
      {
        id: "field-readiness",
        title: "Training and accountability at the point of work.",
        paragraphs: [
          "Field personnel use appropriate PPE and follow site-specific safety protocols. The workforce maintains CPR and first-aid credentials, OSHA 30-hour training, and equipment certifications for aerial lifts, forklifts, and telehandlers.",
          "Current credential records and project-specific safety documentation are available through estimating for qualification packages.",
        ],
      },
    ],
    related: [
      { title: "Active hospital demolition", subtitle: "JZ Demolition", href: "/demolition/projects#healthcare" },
      { title: "Request qualifications", subtitle: "Estimating", href: "/contact" },
    ],
    sourceUrl: "https://www.jz-groupmiami.com/",
  },
  projects: {
    key: "projects",
    path: "projects",
    category: "projects",
    title: "Browse the work by company and operating environment.",
    introduction:
      "The project library brings demolition sectors, construction markets, and development records into one clear path.",
    sections: [
      {
        id: "featured",
        title: "The right proof, one click away.",
        cards: [
          {
            title: "Baptist Medical Arts Building",
            subtitle: "Active healthcare / JZ Demolition",
            description: "Fourth-floor selective interior demolition planned around an active hospital and overnight execution.",
            href: "/demolition/projects#healthcare",
          },
          {
            title: "Broward Medical Office Building",
            subtitle: "Medical office / JZ Demolition",
            description: "Multi-floor demolition supported by concrete scanning and cutting within the same scope.",
            href: "/demolition/projects#healthcare",
          },
          {
            title: "South Florida commercial work",
            subtitle: "JZ Construction",
            description: "Healthcare and commercial construction delivered through general contracting and in-house trade capability.",
            href: "/construction/projects",
          },
        ],
      },
      {
        id: "markets",
        title: "Find the most comparable experience quickly.",
        cards: [
          { title: "Healthcare", subtitle: "50+ projects", href: "/demolition/projects#healthcare" },
          { title: "Education", subtitle: "25+ projects", href: "/demolition/projects#education" },
          { title: "Business / Community", subtitle: "33+ projects", href: "/demolition/projects#business-community" },
          { title: "Retail / Entertainment", subtitle: "45+ projects", href: "/demolition/projects#retail-entertainment" },
          { title: "Construction portfolio", subtitle: "Healthcare and commercial", href: "/construction/projects" },
          { title: "Development portfolio", subtitle: "South Florida residential", href: "/development/projects" },
        ],
      },
    ],
    related: [
      { title: "JZ Demolition projects", subtitle: "Healthcare, education, commercial, and retail", href: "/demolition/projects" },
      { title: "JZ Construction projects", subtitle: "Healthcare and commercial work", href: "/construction/projects" },
      { title: "JZ Development projects", subtitle: "South Florida development portfolio", href: "/development/projects" },
    ],
    sourceUrl: "https://www.jzdemolition.com/portfolio",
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
        cards: [
          { title: "JZ Demolition", subtitle: "estimating@jzdemo.com", href: "mailto:estimating@jzdemo.com" },
          { title: "JZ Construction", subtitle: "estimating@jzconstruction.com", href: "mailto:estimating@jzconstruction.com" },
          { title: "JZ Waste Management", subtitle: "estimating@jzwastemanagement.com", href: "mailto:estimating@jzwastemanagement.com" },
          { title: "JZ Development", subtitle: "estimating@jzdevelopment.com", href: "mailto:estimating@jzdevelopment.com" },
        ],
        paragraphs: [
          "Phone: (305) 793-2984",
          "Group office: 15219 NW 60th Ave, Miami Lakes, Florida 33014",
          "Operations yard: 8015 NW 37th Ave, Miami, Florida 33147",
        ],
      },
    ],
    sourceUrl: "https://www.jz-groupmiami.com/",
  },
};

const demolitionProjects: ContentPageData = {
  key: "demolition/projects",
  division: "demolition",
  path: "projects",
  category: "projects",
  title: "Demolition experience organized around the environment.",
  introduction:
    "JZ Demolition's portfolio spans healthcare, education, business and community, retail and entertainment, along with commercial, industrial, and residential work across South Florida.",
  stats: [
    { value: "50+", label: "Healthcare projects" },
    { value: "25+", label: "Education projects" },
    { value: "33+", label: "Business + community" },
    { value: "45+", label: "Retail + entertainment" },
  ],
  sections: [
    {
      id: "healthcare",
      title: "Healthcare - Work planned around spaces of healing.",
      paragraphs: [
        "JZ Demolition specializes in sensitive medical environments, from interior-floor renovations to clinic clear-outs. Crews coordinate closely with facility stakeholders and contractors to reduce disruption to patients, staff, access, and essential services.",
      ],
      cards: [
        { title: "Baptist Health" },
        { title: "UHealth" },
        { title: "Memorial Healthcare" },
        { title: "Broward Health" },
        { title: "Jackson Health" },
        { title: "Nicklaus Children's Hospital" },
        { title: "Joe DiMaggio Children's Hospital" },
      ],
    },
    {
      id: "education",
      title: "Education - Modern learning environments begin with precise removal.",
      paragraphs: [
        "Education work ranges from classroom renovation to full-building interior gut scopes. The team coordinates with school administrators, contractors, and project stakeholders to limit disruption while maintaining safety and cleanliness.",
      ],
      cards: [
        { title: "Gulliver Prep" },
        { title: "Columbus High School" },
        { title: "Miami Dade College" },
        { title: "Florida International University" },
      ],
    },
    {
      id: "business-community",
      title: "Business and community - Built for business continuity.",
      paragraphs: [
        "Interior demolition for offices, corporate spaces, restaurants, housing, mixed-use property, and community environments. Work ranges from reconfiguration to full interior renovation, coordinated with property managers and contractors around productivity and neighboring occupants.",
      ],
      cards: [
        { title: "Offices" },
        { title: "Restaurants" },
        { title: "Single-family homes" },
        { title: "Apartments / Condominiums" },
        { title: "Community facilities" },
      ],
    },
    {
      id: "retail-entertainment",
      title: "Retail and entertainment - Clear the path for the next customer experience.",
      paragraphs: [
        "Store renovations, shopping environments, fitness facilities, entertainment spaces, and complex clear-outs, coordinated with property managers, developers, contractors, and adjacent businesses around patrons, deadlines, and cleanliness.",
      ],
      cards: [
        { title: "Luxury shopping districts" },
        { title: "Malls and shops" },
        { title: "Fitness / Entertainment" },
      ],
    },
    {
      id: "approach",
      title: "The same standard at every scale.",
      paragraphs: [
        "From selective interior tear-outs to complete structural removals, JZ approaches each project around safety, quality, environmental responsibility, modern equipment, and a clean site prepared for the next construction phase.",
      ],
    },
  ],
  related: [
    { title: "JZ Demolition capabilities", subtitle: "Selective, structural, and concrete work", href: "/demolition#capabilities" },
    { title: "JZ Construction projects", subtitle: "Healthcare and commercial work", href: "/construction/projects" },
    { title: "Send a demolition scope", subtitle: "Estimating", href: "/contact?division=demolition" },
  ],
  sourceUrl: "https://www.jzdemolition.com/portfolio",
};

const constructionProjects: ContentPageData = {
  key: "construction/projects",
  division: "construction",
  path: "projects",
  category: "projects",
  title: "Construction work organized for rapid project review.",
  introduction:
    "The portfolio centers on healthcare and commercial work delivered through general contracting and in-house trade capability across South Florida.",
  stats: [
    { value: "50+", label: "Healthcare projects" },
    { value: "45+", label: "Retail + commercial" },
    { value: "5+", label: "Years of service" },
  ],
  sections: [
    {
      id: "healthcare",
      title: "Healthcare - Build-outs planned around essential operations.",
      paragraphs: [
        "JZ Construction works in sensitive medical environments, including interior floor build-outs and complete clinic renovations. Crews coordinate with the project and facility teams to limit disruption to patients, staff, access, and essential services.",
      ],
      cards: [
        { title: "Joe DiMaggio Children's Hospital" },
        { title: "UHealth" },
        { title: "Memorial Healthcare" },
      ],
    },
    {
      id: "commercial",
      title: "Commercial - High-traffic spaces transformed with control.",
      paragraphs: [
        "Commercial work includes interior store build-outs, retail and entertainment environments, office support, and active commercial facilities, coordinated with owners, property managers, developers, and surrounding businesses.",
      ],
      cards: [
        { title: "Integrated Cooling Solutions", subtitle: "West Palm Beach" },
        { title: "Clerk of County Commissioners", subtitle: "Ninth-floor vault expansion" },
        { title: "Coral Gables Minorca Garage", subtitle: "Temporary offices" },
      ],
    },
    {
      id: "delivery",
      title: "General contracting and self-performed scopes in one view.",
      paragraphs: [
        "JZ Construction combines planning and project management with in-house drywall, framing, ceilings, specialties, concrete, and waste support. That operating model gives reviewers one place to understand both management capability and field execution.",
      ],
    },
  ],
  related: [
    { title: "JZ Construction capabilities", subtitle: "General contracting and trades", href: "/construction#capabilities" },
    { title: "JZ Demolition projects", subtitle: "Healthcare, education, commercial, and retail", href: "/demolition/projects" },
    { title: "Send a construction scope", subtitle: "Estimating", href: "/contact?division=construction" },
  ],
  sourceUrl: "https://chris16166.wixsite.com/website/portfolio",
};

const developmentProjects: ContentPageData = {
  key: "development/projects",
  division: "development",
  path: "projects",
  category: "projects",
  title: "South Florida residential development.",
  introduction:
    "Boutique and waterfront condominium developments across Coral Gables and Fort Lauderdale, delivered through one accountable lifecycle from acquisition to management.",
  sections: [
    {
      id: "portfolio",
      title: "Projects across Coral Gables and Las Olas.",
      cards: [
        {
          title: "Villa Valencia",
          subtitle: "515 Valencia Avenue / Coral Gables",
          description: "A collection of 39 ultra-luxury condominium residences with estate-sized units up to 6,263 square feet, combining tropical-modern interiors with Mediterranean design.",
        },
        {
          title: "AquaVue Las Olas",
          subtitle: "133 Isle of Venice Drive / Fort Lauderdale",
          description: "An eight-unit condominium development completed in 2018, with unit sizes from 2,849 to 2,865 square feet.",
        },
        {
          title: "AquaMar Las Olas",
          subtitle: "Fort Lauderdale",
          description: "A 24-unit, five-story waterfront condominium with private boat-slip access.",
        },
        {
          title: "AquaBlu Fort Lauderdale",
          subtitle: "Fort Lauderdale",
          description: "A 45-unit, 24-story waterfront condominium near the Galleria Mall, currently in design.",
        },
        {
          title: "1800 Las Olas",
          subtitle: "East Las Olas Boulevard / Fort Lauderdale",
          description: "An eight-unit, five-story waterfront condominium with private boat-slip access.",
        },
        {
          title: "AquaLuna Las Olas",
          subtitle: "Fort Lauderdale",
          description: "A 16-unit, five-story waterfront condominium with private boat-slip access.",
        },
        {
          title: "AquaVita Las Olas",
          subtitle: "Fort Lauderdale",
          description: "A 22-unit, five-story waterfront condominium with private boat-slip access.",
        },
      ],
    },
    {
      id: "lifecycle",
      title: "Acquire, plan, oversee, and manage.",
      paragraphs: [
        "JZ Development covers land acquisition, project planning, construction oversight, property management, partnership, and investment conversations across the full life of a property.",
      ],
    },
  ],
  related: [
    { title: "About JZ Development", subtitle: "Lifecycle and leadership", href: "/development#about" },
    { title: "Discuss a partnership", subtitle: "Estimating", href: "/contact?division=development" },
  ],
  sourceUrl: "https://jz-developments.com/our-projects",
};

export const divisionPageList = [
  demolitionProjects,
  constructionProjects,
  developmentProjects,
];

export const divisionPageMap = new Map(
  divisionPageList.map((page) => [page.key, page]),
);

export function getDivisionPage(division: string, path: string[]) {
  return divisionPageMap.get(`${division}/${path.join("/")}`);
}

export const groupPageList = Object.values(groupPages);

export const publicContentRoutes = [
  ...groupPageList.map((page) => `/${page.path}`),
  ...divisionPageList.map((page) => `/${page.key}`),
];
