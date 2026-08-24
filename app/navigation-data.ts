export type NavigationLink = {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
};

export type NavigationGroup = {
  title: string;
  links: NavigationLink[];
};

export type NavigationFeature = {
  eyebrow: string;
  title: string;
  description?: string;
  href: string;
  image: string;
  imageAlt: string;
};

export type PrimaryNavigationItem = NavigationLink & {
  intro?: {
    title: string;
    description: string;
    cta?: NavigationLink;
  };
  groups?: NavigationGroup[];
  feature?: NavigationFeature;
};

/* JZ-specific routes only. The Turner reference supplies the information
   architecture and interaction pattern; it is not a license to invent pages
   for services, careers, news, offices, or portals JZ does not currently own. */
export const featuredProjectNavigation: NavigationFeature = {
  eyebrow: "Featured Project",
  title: "Baptist Medical Arts Building",
  description: "Contained selective demolition inside an active healthcare environment.",
  href: "/#projects",
  image: "/media/website-photos/demolition-active-interior.webp",
  imageAlt: "Selective interior demolition inside an active healthcare facility",
};

export const primaryNavigation: PrimaryNavigationItem[] = [
  {
    label: "Our Company",
    href: "/about",
    intro: {
      title: "One operating group",
      description:
        "A family-led South Florida general contractor coordinating four specialized companies under one accountable team.",
      cta: { label: "Get to know JZ", href: "/about" },
    },
    groups: [
      {
        title: "Who We Are",
        links: [
          { label: "About JZ Group", href: "/about" },
          { label: "History and legacy", href: "/about#history" },
          { label: "Leadership", href: "/about#leadership" },
          { label: "Field leadership", href: "/about#field" },
        ],
      },
      {
        title: "Our Network",
        links: [
          { label: "JZ Construction", href: "/construction" },
          { label: "JZ Demolition", href: "/demolition" },
          { label: "JZ Waste Management", href: "/waste-management" },
          { label: "JZ Development", href: "/development" },
        ],
      },
      {
        title: "Standards and Resources",
        links: [
          { label: "Safety", href: "/safety" },
          { label: "Markets", href: "/about#markets" },
          { label: "Project record", href: "/#projects" },
          { label: "General inquiries", href: "/contact" },
        ],
      },
    ],
    feature: {
      eyebrow: "Work with JZ",
      title: "Put the scope in front of the right team.",
      description: "One intake routes the opportunity across all four companies.",
      href: "/contact",
      image: "/media/field-story/one-group.webp",
      imageAlt: "JZ Group field team",
    },
  },
  {
    label: "Our Services",
    href: "/#companies",
    intro: {
      title: "Complete project continuity",
      description:
        "Planning, demolition, construction, site logistics, and development coordinated through one operating group.",
    },
    groups: [
      {
        title: "Approach",
        links: [
          { label: "General contracting", href: "/construction#capabilities" },
          { label: "Specialty demolition", href: "/demolition#capabilities" },
          { label: "Waste and site logistics", href: "/waste-management#capabilities" },
          { label: "Development oversight", href: "/development#capabilities" },
        ],
      },
      {
        title: "Expertise",
        links: [
          { label: "Preconstruction and estimating", href: "/construction#capabilities" },
          { label: "Active healthcare facilities", href: "/demolition#healthcare" },
          { label: "Framing, drywall, and finishes", href: "/construction#healthcare" },
          { label: "Concrete scanning and cutting", href: "/demolition#capabilities" },
          { label: "Roll-off dumpsters and hauling", href: "/waste-management#capabilities" },
          { label: "Safety planning", href: "/safety#planning" },
        ],
      },
    ],
    feature: {
      eyebrow: "Our Markets",
      title: "Active, occupied, and complex environments.",
      description: "Healthcare, commercial interiors, education, civic work, and site logistics.",
      href: "/about#markets",
      image: "/media/website-photos/construction-project-coordination.webp",
      imageAlt: "JZ team coordinating a commercial project",
    },
  },
  {
    label: "Our Projects",
    href: "/#projects",
    intro: {
      title: "Selected project records",
      description:
        "Comparable work across healthcare, commercial interiors, education, and development, organized by company and market.",
      cta: { label: "View selected projects", href: "/#projects" },
    },
    groups: [
      {
        title: "By Company",
        links: [
          { label: "JZ Construction", href: "/construction#record" },
          { label: "JZ Demolition", href: "/demolition#record" },
          { label: "JZ Waste Management", href: "/waste-management" },
          { label: "JZ Development", href: "/development#record" },
        ],
      },
      {
        title: "By Market",
        links: [
          { label: "Active healthcare", href: "/demolition#healthcare" },
          { label: "Commercial interiors", href: "/construction#commercial" },
          { label: "Education and civic", href: "/demolition#education" },
          { label: "Residential development", href: "/development#portfolio" },
          { label: "All markets", href: "/about#markets" },
        ],
      },
      {
        title: "Selected Work",
        links: [
          { label: "Baptist Medical Arts Building", href: "/#projects" },
          { label: "Memorial Cancer Institute", href: "/#projects" },
          { label: "Broward Medical Office Building", href: "/#projects" },
          { label: "Integrated Cooling Solutions", href: "/#projects" },
          { label: "Villa Valencia", href: "/#projects" },
        ],
      },
    ],
    feature: featuredProjectNavigation,
  },
  {
    label: "Safety",
    href: "/safety",
    intro: {
      title: "Safety is part of the deliverable",
      description:
        "Site-specific planning, trained field leadership, and active-facility controls protect people, property, and continuity.",
      cta: { label: "Review the safety approach", href: "/safety" },
    },
    groups: [
      {
        title: "Field Standard",
        links: [
          { label: "Preconstruction planning", href: "/safety#planning" },
          { label: "Active-facility protection", href: "/safety#active-facilities" },
          { label: "Training and readiness", href: "/safety#field-readiness" },
        ],
      },
      {
        title: "Qualification Resources",
        links: [
          { label: "Healthcare demolition", href: "/demolition#healthcare" },
          { label: "Commercial construction", href: "/construction#commercial" },
          { label: "Request qualifications", href: "/contact" },
        ],
      },
    ],
    feature: {
      eyebrow: "Active Facilities",
      title: "Plan around what cannot stop.",
      description: "Containment, clean logistics, and direct coordination around ongoing operations.",
      href: "/safety#active-facilities",
      image: "/media/field-story/safety-detail.webp",
      imageAlt: "JZ safety equipment prepared for field operations",
    },
  },
  {
    label: "Our Team",
    href: "/about#leadership",
    intro: {
      title: "Leadership close to the work",
      description:
        "Company and field leaders remain accountable from estimating through final turnover.",
      cta: { label: "Meet the team", href: "/about#leadership" },
    },
    groups: [
      {
        title: "People",
        links: [
          { label: "Company leadership", href: "/about#leadership" },
          { label: "Field leadership", href: "/about#field" },
          { label: "History and legacy", href: "/about#history" },
        ],
      },
      {
        title: "The JZ Standard",
        links: [
          { label: "Mission", href: "/about#mission" },
          { label: "Operating standards", href: "/about#standards" },
          { label: "Safety", href: "/safety" },
        ],
      },
    ],
    feature: {
      eyebrow: "Start a Conversation",
      title: "Connect with the JZ operating group.",
      href: "/contact",
      image: "/media/jzg/team-alex-dearmas.webp",
      imageAlt: "Alexander DeArmas, President of JZ Group",
    },
  },
];

export const utilityNavigation: NavigationLink[] = [
  { label: "General inquiries", href: "/contact" },
  { label: "Become a subcontractor", href: "mailto:estimating@jzconstruction.com?subject=Subcontractor%20Prequalification" },
  { label: "Our markets", href: "/about#markets" },
  { label: "Leadership", href: "/about#leadership" },
  { label: "Safety", href: "/safety" },
];
