export const contact = {
  phoneDisplay: "(305) 793-2984",
  phoneHref: "tel:+13057932984",
  email: "estimating@jzdemo.com",
  address: "15219 NW 60th Ave, Miami Lakes, Florida 33014",
};

export const divisions = [
  {
    number: "01",
    slug: "construction",
    name: "JZ Construction",
    short: "Construction",
    kicker: "General Contracting / Subcontracting",
    description:
      "Full-scope general contracting, commercial build-outs, framing, drywall, architectural finishes, and specialty trade coordination.",
    media: "/media/video/workflow-build.mp4",
    poster: "/media/jzg/division-construction.webp",
    type: "video" as const,
  },
  {
    number: "02",
    slug: "demolition",
    name: "JZ Demolition",
    short: "Demolition",
    kicker: "Specialty / Selective / Structural",
    description:
      "Selective interior, structural, concrete, and specialty demolition planned around active hospitals and occupied commercial environments.",
    media: "/media/jzg/mob-pompano-demolition.webp",
    type: "image" as const,
  },
  {
    number: "03",
    slug: "waste-management",
    name: "JZ Waste Management",
    short: "Waste",
    kicker: "Dumpsters / Hauling / Site Logistics",
    description:
      "Roll-off dumpsters, scheduled debris hauling, temporary fencing, site cleanup labor, and LEED-aligned scrap metal recycling.",
    media: "/media/video/workflow-waste.mp4",
    poster: "/media/jzg/division-waste.webp",
    type: "video" as const,
  },
  {
    number: "04",
    slug: "development",
    name: "JZ Development",
    short: "Development",
    kicker: "Acquire / Plan / Build / Manage",
    description:
      "Full lifecycle development spanning land acquisition, project planning, construction oversight, workforce housing, and property management.",
    media: "/media/development/workforce-housing-kitchen.webp",
    type: "image" as const,
  },
];

export const clientLogos = [
  { name: "Green Label Construction", src: "/media/client-green-label.png" },
  { name: "R & Associates", src: "/media/client-r-associates.png" },
  { name: "White Oak", src: "/media/client-white-oak.png" },
  { name: "Thornton Construction", src: "/media/client-thornton.png" },
  { name: "Lee Construction", src: "/media/client-lee.png" },
  { name: "John Bell Construction", src: "/media/client-john-bell.png" },
  { name: "Vilar Hoynack", src: "/media/client-vilar-hoynack.png" },
  { name: "Nicklaus Children's", src: "/media/client-nicklaus.png" },
  { name: "Turner Construction", src: "/media/client-turner.png" },
  { name: "UHealth", src: "/media/client-uhealth.png" },
];

export const publicPortfolioStats = [
  { value: "45+", label: "Commercial & GC build-outs", href: "/#projects" },
  { value: "50+", label: "Healthcare projects", href: "/#projects" },
  { value: "25+", label: "Education projects", href: "/#projects" },
  { value: "33+", label: "Business + community", href: "/#projects" },
] as const;
export const activeProcess = [
  {
    number: "01",
    title: "Plan",
    description: "Preconstruction estimating, constructability analysis, site logistics, and safety planning.",
    href: "/#capabilities",
  },
  {
    number: "02",
    title: "Protect",
    description: "ICRA infection-control barriers, containment, and selective demolition around active facilities.",
    href: "/#capabilities",
  },
  {
    number: "03",
    title: "Execute",
    description: "Commercial general contracting, self-performed framing and finishes, and coordinated site hauling.",
    href: "/#capabilities",
  },
  {
    number: "04",
    title: "Turn over",
    description: "Pristine site turnover, punch-list closeout, and handover ready for immediate operation.",
    href: "/#projects",
  },
];

export const featuredProjects = [
  {
    index: "01",
    title: "Baptist Medical Arts Building",
    market: "Active healthcare",
    location: "South Florida",
    scope: "Fourth-floor selective interior demolition",
    summary:
      "A complex demolition scope planned around an active hospital environment and an overnight execution window behind sealed containment.",
    facts: [
      ["Company", "JZ Demolition"],
      ["Role", "Specialty Subcontractor"],
      ["Market", "Active healthcare"],
      ["Scope", "16,300 SF"],
      ["Execution", "Overnight / Contained"],
    ],
    image: "/media/website-photos/demolition-active-interior.webp",
    imageAlt: "JZ crews performing selective interior demolition inside an active healthcare facility",
    imagePosition: "center 50%",
    href: "/#projects",
  },
  {
    index: "02",
    title: "Memorial Cancer Institute",
    market: "Healthcare construction",
    location: "South Florida",
    scope: "Healthcare interior framing, drywall & architectural finishes",
    summary:
      "A recognizable healthcare build-out demonstrating JZ Construction's framing, drywall, and specialty finish craftsmanship.",
    facts: [
      ["Company", "JZ Construction"],
      ["Role", "Commercial Subcontractor"],
      ["Market", "Healthcare"],
      ["Scope", "Interior build-out"],
      ["Trades", "Framing / Drywall / Glazing"],
    ],
    image: "/media/website-photos/construction-framed-interior.webp",
    imageAlt: "Interior framing and glazing during a JZ Construction healthcare build-out",
    imagePosition: "center",
    href: "/#projects",
  },
  {
    index: "03",
    title: "Broward Medical Office Building",
    market: "Medical office",
    location: "Pompano Beach, Florida",
    scope: "Multi-floor demolition and precision concrete work",
    summary:
      "Three stories of interior demolition with concrete GPR scanning and cutting coordinated within the same scope.",
    facts: [
      ["Company", "JZ Demolition"],
      ["Role", "Demolition & Concrete"],
      ["Market", "Medical office"],
      ["Building", "3 stories"],
      ["Concrete", "GPR scanning + cutting"],
    ],
    image: "/media/jzg/mob-pompano-demolition.webp",
    imageAlt: "Controlled interior demolition underway at the Pompano Beach medical office building",
    imagePosition: "center 45%",
    href: "/#projects",
  },
  {
    index: "04",
    title: "Integrated Cooling Solutions",
    market: "Commercial renovation",
    location: "West Palm Beach, Florida",
    scope: "Commercial facility build-out and renovation",
    summary:
      "Commercial facility transformation delivered with single-source general contracting accountability in West Palm Beach.",
    facts: [
      ["Company", "JZ Construction"],
      ["Role", "General Contractor"],
      ["Market", "Commercial / Office"],
      ["Location", "West Palm Beach"],
      ["Delivery", "Complete fit-out"],
    ],
    image: "/media/website-photos/construction-project-coordination.webp",
    imageAlt: "JZ Construction team coordinating commercial facility build-out",
    imagePosition: "center",
    href: "/#projects",
  },
  {
    index: "05",
    title: "Villa Valencia",
    market: "Residential development",
    location: "Coral Gables, Florida",
    scope: "39 ultra-luxury residential condominium residences",
    summary:
      "Estate-sized condominium development in Coral Gables delivered with full lifecycle development and project oversight.",
    facts: [
      ["Company", "JZ Development"],
      ["Role", "Development & Oversight"],
      ["Market", "Luxury residential"],
      ["Units", "39 residences"],
      ["Location", "Coral Gables"],
    ],
    image: "/media/development/workforce-housing-kitchen.webp",
    imageAlt: "Completed luxury interior delivered with JZ Development project oversight",
    imagePosition: "center",
    href: "/#projects",
  },
] as const;

export const qualificationRecords = [
  {
    title: "General contracting & single-source accountability",
    description: "One coordinated organization managing preconstruction, demolition, framing, drywall, waste, and final delivery.",
  },
  {
    title: "Site-specific planning & active-facility experience",
    description: "Access, work zones, material movement, sequencing, infection control, and active facility protections are planned around each site.",
  },
  {
    title: "Self-performed trades & direct field supervision",
    description: "Dedicated field leadership and skilled crews for framing, drywall, selective demolition, concrete cutting, and hauling.",
  },
  {
    title: "Clean turnover & predictable scheduling",
    description: "Every work zone is cleared, inspected, and turned over on schedule with clear closeout documentation.",
  },
] as const;
