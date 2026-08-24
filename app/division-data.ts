export type TemplateSlug =
  | "demolition"
  | "waste-management"
  | "construction"
  | "development";

export type DivisionSpecification = {
  title: string;
  dimensions: string[];
  bestFor: string[];
};

export type DivisionTeamMember = {
  name: string;
  role: string;
  image?: string;
};

export type DivisionTemplateData = {
  slug: TemplateSlug;
  index: string;
  name: string;
  shortName: string;
  legalName: string;
  discipline: string;
  headline: string;
  introduction: string;
  email: string;
  hero: {
    type: "video" | "triptych" | "image";
    media?: string;
    poster?: string;
    mobileMedia?: string;
    alt?: string;
    triptych?: Array<{ media: string; poster: string }>;
  };
  proof: Array<{ label: string; value: string }>;
  servicesLead: string;
  services: Array<{ name: string; detail: string; href?: string }>;
  specifications?: {
    title: string;
    items: DivisionSpecification[];
  };
  feature: {
    title: string;
    description: string;
    media: string;
    mediaType: "image" | "video";
    poster?: string;
    facts: Array<{ label: string; value: string }>;
  };
  record?: {
    title: string;
    stats?: Array<{ value: string; label: string }>;
    sectors: Array<{
      id:
        | "healthcare"
        | "education"
        | "business-community"
        | "retail-entertainment"
        | "commercial"
        | "portfolio";
      title: string;
      paragraph: string;
      cards: Array<{ title: string; subtitle?: string; description?: string }>;
    }>;
  };
  about: {
    title: string;
    paragraphs: string[];
  };
  team?: DivisionTeamMember[];
  process: Array<{ number: string; title: string; description: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  close: string;
};

/* General contracting leads the group; specialty demolition supports it. This
   order drives the homepage card sequence, the sitemap, and the 01-04 indices. */
export const templateOrder: TemplateSlug[] = [
  "construction",
  "demolition",
  "waste-management",
  "development",
];

export const templates: Record<TemplateSlug, DivisionTemplateData> = {
  demolition: {
    slug: "demolition",
    index: "02",
    name: "JZ Demolition",
    shortName: "Demolition",
    legalName: "A JZ Group company",
    discipline: "Specialty / Selective / Structural / Concrete",
    headline: "Specialty demolition where the building cannot stop.",
    introduction:
      "Selective interior, structural, concrete, and robotic demolition for active hospitals, occupied facilities, and complex commercial sites across South Florida.",
    email: "estimating@jzdemo.com",
    hero: {
      type: "video",
      media: "/media/video/hero-demolition.mp4",
      mobileMedia: "/media/video/hero-demolition-mobile.mp4",
      poster: "/media/website-photos/demolition-active-interior.webp",
    },
    proof: [
      { label: "Featured scope", value: "16,300 SF" },
      { label: "Operating condition", value: "Active hospital" },
      { label: "Execution window", value: "Overnight" },
    ],
    servicesLead:
      "Organized demolition capabilities engineered for precision, containment, and seamless turnover to the next trade.",
    services: [
      { name: "Specialty demolition", detail: "Infection-control containment, HEPA air filtration, dust barriers, and low-vibration techniques for active hospitals and live commercial facilities.", href: "/demolition#healthcare" },
      { name: "Selective interior demolition", detail: "Precision strip-outs of interior partitions, ceilings, MEP disconnects, millwork, and finishes while adjacent structures and occupied spaces remain protected.", href: "/demolition#healthcare" },
      { name: "Total and structural demolition", detail: "Full building takedowns, structural separations, slab and foundation removals, and engineered demolition sequencing planned around utilities and permits." },
      { name: "Site preparation and clearing", detail: "Mass site clearing, structure removal, grading preparation, excavation support, and site logistics for new construction.", href: "/demolition#record" },
      { name: "Concrete scanning, cutting, and repair", detail: "Ground-penetrating radar (GPR) utility scanning, precision slab sawing, core drilling, trenching, pour-backs, and structural concrete repair." },
      { name: "Robotic and precision demolition", detail: "Remote-controlled electric and hydraulic demolition robots for zero-emission, low-noise, and confined-space interior removal." },
      { name: "Preconstruction, permitting, and logistics", detail: "Site assessments, engineered demolition plans, environmental controls, utility disconnects, and coordinated hauling schedules." },
    ],
    feature: {
      title: "Baptist Medical Arts Building",
      description:
        "Fourth-floor selective interior demolition completed overnight while hospital operations continued around the work.",
      media: "/media/field-story/demolition-floor.webp",
      mediaType: "image",
      facts: [
        { label: "Floor area", value: "16,300 SF" },
        { label: "Environment", value: "Active hospital" },
        { label: "Result", value: "Ready for next phase" },
      ],
    },
    record: {
      title: "Demolition experience organized around the environment.",
      stats: [
        { value: "50+", label: "Healthcare projects" },
        { value: "25+", label: "Education projects" },
        { value: "33+", label: "Business + community" },
        { value: "45+", label: "Retail + entertainment" },
      ],
      sectors: [
        {
          id: "healthcare",
          title: "Healthcare - Work planned around spaces of healing.",
          paragraph:
            "JZ Demolition specializes in sensitive medical environments, from interior-floor renovations to clinic clear-outs. Crews coordinate closely with facility stakeholders and contractors to reduce disruption to patients, staff, access, and essential services.",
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
          paragraph:
            "Education work ranges from classroom renovation to full-building interior gut scopes. The team coordinates with school administrators, contractors, and project stakeholders to limit disruption while maintaining safety and cleanliness.",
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
          paragraph:
            "Interior demolition for offices, corporate spaces, restaurants, housing, mixed-use property, and community environments. Work ranges from reconfiguration to full interior renovation, coordinated with property managers and contractors around productivity and neighboring occupants.",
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
          paragraph:
            "Store renovations, shopping environments, fitness facilities, entertainment spaces, and complex clear-outs, coordinated with property managers, developers, contractors, and adjacent businesses around patrons, deadlines, and cleanliness.",
          cards: [
            { title: "Luxury shopping districts" },
            { title: "Malls and shops" },
            { title: "Fitness / Entertainment" },
          ],
        },
      ],
    },
    about: {
      title: "A hands-on partner for difficult scopes.",
      paragraphs: [
        "JZ Demolition works with contractors, developers, and property owners across South Florida on structural demolition, selective interior demolition, site clearing, interior gut-outs, and debris hauling. The mission is simple: safe, efficient, reliable demolition without unnecessary stress, delivered through clear communication, transparent pricing, and professional execution.",
        "The company grew from the family business Jorge Balseiro founded after arriving from Cuba in 1998, and it carries that legacy through modern equipment, experienced field leadership, and respect for the people and property around every scope.",
      ],
    },
    team: [
      { name: "Alexander DeArmas", role: "President", image: "/media/jzg/team-alex-dearmas.webp" },
      { name: "Christopher Carter", role: "Vice President / Lead Estimator", image: "/media/jzg/team-chris-carter.webp" },
      { name: "Zenaida Balseiro", role: "Secretary" },
      { name: "Juan Machado", role: "Project Manager", image: "/media/jzg/team-juan-machado.webp" },
      { name: "Yacel Frontela", role: "Superintendent" },
      { name: "Yeser Martinez", role: "Superintendent" },
      { name: "Alejandro Osorio", role: "Superintendent" },
      { name: "Miguel Muniz", role: "Superintendent", image: "/media/jzg/team-miguel-munoz.webp" },
    ],
    process: [
      { number: "01", title: "Define", description: "Walk the site, document the conditions, and isolate the exact scope." },
      { number: "02", title: "Protect", description: "Plan around the people, systems, and operations that remain active." },
      { number: "03", title: "Remove", description: "Execute with experienced crews, clear supervision, and the right equipment." },
      { number: "04", title: "Turn over", description: "Clear the area and leave the next trade with a work-ready site." },
    ],
    faqs: [
      { question: "What sets JZ Demolition apart from other demolition contractors?", answer: "Skilled crews, specialty experience in active facilities, modern equipment, and in-house waste management keep demolition and debris movement on one schedule with one accountable team." },
      { question: "How is safety maintained during interior demolition?", answer: "Every project starts with a site assessment, safety plan, and containment setup. Barriers, negative-air equipment, and HEPA filtration control dust and debris, and crews coordinate directly with facility staff in occupied buildings." },
      { question: "Why scan concrete before cutting or coring?", answer: "Ground-penetrating radar locates hidden utilities, rebar, conduit, and post-tension cables so cuts can be planned safely and costly damage avoided." },
      { question: "What happens to demolition debris?", answer: "Materials are sorted on site, hauled with in-house trucks and containers, and recycled where practical. Load tracking and documentation are available to support LEED and project sustainability goals." },
      { question: "Can JZ work in tight or urban environments?", answer: "Yes. Confined and high-traffic settings are handled with precision equipment, dust suppression, and deliberate sequencing." },
      { question: "What happens after demolition is complete?", answer: "The team completes cleanup and debris removal so the area is clear, documented, and ready for the next construction phase." },
    ],
    close: "Send the plans. We will define the demolition approach.",
  },
  "waste-management": {
    slug: "waste-management",
    index: "03",
    name: "JZ Waste Management",
    shortName: "Waste Management",
    legalName: "A JZ Group company",
    discipline: "Dumpsters / Hauling / Site Logistics",
    headline: "Keep the site clear and productive.",
    introduction:
      "Roll-off dumpsters, scheduled debris hauling, temporary fencing, and site cleanup labor coordinated around the pace of construction.",
    email: "estimating@jzwastemanagement.com",
    hero: {
      type: "video",
      media: "/media/video/workflow-waste.mp4",
      poster: "/media/video/workflow-waste-poster.jpg",
    },
    proof: [
      { label: "Service", value: "Deliver" },
      { label: "Response", value: "Swap" },
      { label: "Closeout", value: "Haul" },
    ],
    servicesLead:
      "One accountable service lane for the equipment, labor, and hauling that keep a commercial site clear and productive.",
    services: [
      { name: "Dumpster rentals", detail: "15, 20, and 30-yard roll-off containers with upfront pricing and same-day or next-day delivery in many cases." },
      { name: "Debris hauling", detail: "Scheduled and on-demand removal that follows the actual pace of field production." },
      { name: "Temporary fencing", detail: "6 and 8-foot panels with delivery, setup, removal, and optional privacy screening included." },
      { name: "Site cleanup labor", detail: "Hourly crews for sweeping, debris pickup, egress maintenance, and common-area upkeep." },
      { name: "Material handling", detail: "Unloading deliveries and moving supplies where the project team needs them." },
      { name: "Scrap-metal recycling", detail: "Steel, aluminum, and copper separated and returned to the supply chain, with tracking that supports LEED goals." },
    ],
    specifications: {
      title: "Choose the right container for the job.",
      items: [
        {
          title: "15-yard pull trailer",
          dimensions: ["15 ft length", "8 ft width", "6 ft height"],
          bestFor: ["Tight driveways and restricted access", "Neighborhood placement limits", "Smaller renovation or cleanup jobs", "Sites where a dumpster cannot remain overnight"],
        },
        {
          title: "15-yard roll-off bin",
          dimensions: ["15 ft length", "8 ft width", "4 ft height"],
          bestFor: ["Small to medium renovations", "Garage, attic, or property cleanouts", "Roofing projects", "Landscaping and yard debris"],
        },
        {
          title: "20-yard roll-off bin",
          dimensions: ["20 ft length", "8 ft width", "4 ft height"],
          bestFor: ["Medium construction and remodeling", "Roofing or flooring removal", "Multi-room renovation", "Sites where a container can remain for several days"],
        },
        {
          title: "30-yard roll-off bin",
          dimensions: ["20 ft length", "8 ft width", "6 ft height"],
          bestFor: ["Large construction and demolition", "Major cleanouts and commercial remodels", "Bulky or high-volume material", "Longer projects requiring hauling efficiency"],
        },
      ],
    },
    feature: {
      title: "The site stays productive when material keeps moving.",
      description:
        "JZ Waste Management coordinates containers, hauling, fencing, and labor around the contractor's schedule rather than treating each request as an isolated delivery.",
      media: "/media/field-story/waste-truck.webp",
      mediaType: "image",
      facts: [
        { label: "Coverage", value: "South Florida" },
        { label: "Support", value: "Commercial sites" },
        { label: "Program", value: "Ongoing GC service" },
      ],
    },
    about: {
      title: "More than a dumpster rental company.",
      paragraphs: [
        "Every jobsite comes with its own access, timing, and material challenges. JZ Waste Management is built around being available when the project needs support — from container delivery and debris hauling to temporary fencing and hands-on cleanup — and tailoring service around the job rather than forcing every project into the same package.",
        "The mission is to make cleanup simple and dependable: clear pricing with no hidden fees, on-time deliveries and pickups, and solutions aligned with the project's timeline and budget, so the project team can stay focused on production.",
      ],
    },
    process: [
      { number: "01", title: "Size", description: "Match the container and support plan to the project and access conditions." },
      { number: "02", title: "Deliver", description: "Coordinate placement with the superintendent and active site logistics." },
      { number: "03", title: "Move", description: "Swap and haul around production so debris does not become a bottleneck." },
      { number: "04", title: "Leave clean", description: "Support ongoing cleanup and a deliberate final closeout." },
    ],
    faqs: [
      { question: "What size dumpster do I need?", answer: "A 15-yard container fits smaller cleanup work, a 20-yard fits most renovations and roofing scopes, and a 30-yard supports larger construction projects. JZ can confirm the best fit from the material and access conditions." },
      { question: "How quickly can a dumpster be delivered or swapped?", answer: "Same-day or next-day service is available in many cases across the service area, subject to schedule and availability." },
      { question: "Are concrete-specific dumpsters available?", answer: "Yes. Concrete-specific containers handle heavy material such as concrete, asphalt, and brick." },
      { question: "What fencing options are available?", answer: "6-foot and 8-foot panels in 5-foot and 10-foot widths, with delivery, installation, and removal included and green or orange privacy screening available." },
      { question: "How does site-support labor work?", answer: "Semi-skilled crews are billed hourly and can usually be scheduled within 24 to 48 hours for cleanup, debris handling, material movement, and egress maintenance." },
      { question: "What areas does JZ Waste Management serve?", answer: "Miami, Fort Lauderdale, West Palm Beach, and surrounding South Florida communities." },
    ],
    close: "Tell us the site, the material, and the schedule.",
  },
  construction: {
    slug: "construction",
    index: "01",
    name: "JZ Construction",
    shortName: "Construction",
    legalName: "A JZ Group company",
    discipline: "General Contracting / Subcontracting / Commercial Interiors",
    headline: "General contracting and disciplined trade execution.",
    introduction:
      "Full-scope general contracting, preconstruction, commercial build-outs, multifamily construction, and self-performed specialty trades across South Florida.",
    email: "estimating@jzconstruction.com",
    hero: {
      type: "video",
      media: "/media/video/workflow-build.mp4",
      poster: "/media/website-photos/construction-framed-interior.webp",
    },
    proof: [
      { label: "Delivery model", value: "GC + Subcontracting" },
      { label: "Self-performed", value: "Framing / Drywall / Finishes" },
      { label: "Field reach", value: "South Florida" },
    ],
    servicesLead:
      "Comprehensive general contracting and self-performed trade packages for commercial, healthcare, and multifamily projects.",
    services: [
      { name: "General contracting", detail: "Preconstruction, budgeting, scheduling, permitting, subcontractor coordination, and turnkey delivery managed from one accountable team.", href: "/construction#commercial" },
      { name: "Commercial build-outs and remodeling", detail: "Interior fit-outs, tenant improvements, retail spaces, and facility modernizations executed with visible field control.", href: "/construction#commercial" },
      { name: "Framing and drywall", detail: "Heavy-gauge metal framing, shaft walls, drywall, taping, and level-5 finishing sequenced with adjacent trades.", href: "/construction#healthcare" },
      { name: "Acoustical ceiling systems", detail: "Layout, suspension systems, and panel installation coordinated with lighting, HVAC, and fire protection." },
      { name: "Healthcare construction specialties", detail: "Infection-control containment, wall protection, crash rails, handrails, and impact-resistant systems for hospitals and clinics.", href: "/construction#healthcare" },
      { name: "Concrete support and pour-backs", detail: "GPR scanning coordination, selective concrete removal, pour-backs, and structural repairs aligned with engineering specs." },
      { name: "Owner representation and advisory", detail: "Constructability review, budget verification, risk assessment, and quality control that protect the owner's investment." },
    ],
    feature: {
      title: "Memorial Cancer Institute",
      description:
        "Healthcare interior build-out demonstrating JZ Construction's metal framing, drywall installation, specialty finishes, and coordinated trade delivery.",
      media: "/media/website-photos/construction-framed-interior.webp",
      mediaType: "image",
      facts: [
        { label: "Market", value: "Active healthcare" },
        { label: "Capability", value: "Framing / Drywall / Glazing" },
        { label: "Delivery", value: "Coordinated trade package" },
      ],
    },
    record: {
      title: "General contracting and commercial construction project records.",
      stats: [
        { value: "50+", label: "Healthcare projects" },
        { value: "45+", label: "Commercial & GC build-outs" },
        { value: "5+", label: "Years of group service" },
      ],
      sectors: [
        {
          id: "healthcare",
          title: "Healthcare - Build-outs planned around essential operations.",
          paragraph:
            "JZ Construction delivers healthcare interior build-outs and clinic renovations with strict ICRA compliance. Crews coordinate with facility teams to safeguard patient care, staff access, and life-safety systems while construction proceeds.",
          cards: [
            { title: "Memorial Cancer Institute", subtitle: "Interior build-out & finishes" },
            { title: "Joe DiMaggio Children's Hospital", subtitle: "Specialized clinical spaces" },
            { title: "UHealth Medical Center", subtitle: "Floor build-outs & renovations" },
          ],
        },
        {
          id: "commercial",
          title: "Commercial - High-traffic spaces transformed with control.",
          paragraph:
            "Commercial work includes general contracting, full tenant build-outs, retail and office renovations, and municipal facility upgrades, coordinated with owners, property managers, and adjacent tenants.",
          cards: [
            { title: "Integrated Cooling Solutions", subtitle: "West Palm Beach / Commercial general contracting" },
            { title: "Clerk of County Commissioners", subtitle: "Ninth-floor vault expansion & secure renovation" },
            { title: "Coral Gables Minorca Garage", subtitle: "Commercial fit-out & temporary offices" },
          ],
        },
      ],
    },
    about: {
      title: "Grown from disciplined field execution.",
      paragraphs: [
        "JZ Construction operates as both an integrated general contractor and a specialized trade contractor, managing complete project delivery while self-performing drywall, framing, acoustical ceilings, and specialty finishes across South Florida.",
        "The team provides single-source accountability from preconstruction estimating and scheduling through final inspections and closeout. Every project is backed by OSHA 30-hour leadership, job-hazard analyses, and seamless field coordination with JZ Demolition and JZ Waste Management.",
      ],
    },
    team: [
      { name: "Alexander DeArmas", role: "President", image: "/media/jzg/team-alex-dearmas.webp" },
      { name: "Christopher Carter", role: "Vice President / Lead Estimator", image: "/media/jzg/team-chris-carter.webp" },
      { name: "Luis Perez", role: "Director of Construction" },
      { name: "Alberto DeArmas", role: "Head of Development" },
      { name: "Zenaida Balseiro", role: "Secretary" },
      { name: "Alfredo Valdez", role: "Project Manager" },
      { name: "Alejandro Osorio", role: "Superintendent" },
    ],
    process: [
      { number: "01", title: "Scope", description: "Confirm constructability, field conditions, project plans, and milestones." },
      { number: "02", title: "Schedule", description: "Sequence labor, materials, and trade handoffs around project targets." },
      { number: "03", title: "Build", description: "Execute with direct supervision, self-performed trades, and field quality control." },
      { number: "04", title: "Handover", description: "Complete punch-list items, close out documentation, and turn over clean space." },
    ],
    faqs: [
      { question: "Does JZ work as a general contractor or a subcontractor?", answer: "Both. JZ Construction delivers full general-contracting and owner-representation services, and also self-performs metal framing, drywall, acoustical ceilings, and specialty finishes as a specialized subcontractor." },
      { question: "What happens in preconstruction?", answer: "Cost estimating, constructability analysis, value engineering, risk identification, phasing logistics, and procurement planning to eliminate unknowns before ground-break." },
      { question: "How is safety managed on site?", answer: "Field crews follow site-specific safety plans with OSHA 30-hour supervisory oversight, daily job-hazard analyses (JHA), mandatory PPE, and equipment certifications for lifts and machinery." },
      { question: "Can JZ handle work in active healthcare facilities?", answer: "Yes. Healthcare build-outs are executed with strict ICRA infection-control barriers, negative air machines, HEPA filtration, and close coordination with hospital facilities staff." },
      { question: "What geographic areas are served?", answer: "Miami-Dade, Broward, Palm Beach, and surrounding South Florida commercial markets." },
    ],
    close: "Bring us the scope. We will bring the field plan.",
  },
  development: {
    slug: "development",
    index: "04",
    name: "JZ Development",
    shortName: "Development",
    legalName: "A JZ Group company",
    discipline: "Acquire / Plan / Build / Manage",
    headline: "Think beyond completion.",
    introduction:
      "Land acquisition, project planning, construction oversight, and property management under one accountable team.",
    email: "estimating@jzdevelopment.com",
    hero: {
      type: "image",
      media: "/media/development/workforce-housing-kitchen.webp",
      alt: "Completed workforce housing unit interior delivered by JZ Development",
    },
    proof: [
      { label: "Start", value: "Land acquisition" },
      { label: "Delivery", value: "Project oversight" },
      { label: "Long term", value: "Property management" },
    ],
    servicesLead:
      "JZ Development connects opportunity, delivery, and long-term ownership through one clear development lifecycle.",
    services: [
      { name: "Land acquisition", detail: "Identify and evaluate opportunities that align with the development strategy." },
      { name: "Project planning", detail: "Shape the program, team, schedule, and delivery path before work begins." },
      { name: "Construction oversight", detail: "Maintain owner-side visibility as the project moves from plan to field." },
      { name: "Property management", detail: "Carry accountability beyond completion into the operation of the asset." },
      { name: "Workforce housing", detail: "Development focused on practical housing needs and long-term community value.", href: "/development#record" },
      { name: "Redevelopment", detail: "Reposition existing property through a coordinated plan and delivery strategy.", href: "/development#record" },
    ],
    feature: {
      title: "Workforce housing development",
      description:
        "A development model built around acquisition, execution, and operation — creating communities that are functional, safe, welcoming, and sustainable.",
      media: "/media/video/development-kitchen.mp4",
      mediaType: "video",
      poster: "/media/video/development-kitchen-poster.jpg",
      facts: [
        { label: "Asset type", value: "Workforce housing" },
        { label: "Model", value: "Full lifecycle" },
        { label: "Region", value: "South Florida" },
      ],
    },
    record: {
      title: "South Florida residential development.",
      sectors: [
        {
          id: "portfolio",
          title: "Projects across Coral Gables and Las Olas.",
          paragraph:
            "Boutique and waterfront condominium developments across Coral Gables and Fort Lauderdale, delivered through one accountable lifecycle from acquisition to management.",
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
      ],
    },
    about: {
      title: "Development built around long-term value.",
      paragraphs: [
        "JZ Development is a Miami-based development company focused on residential, commercial, mixed-use, workforce-housing, luxury, and entertainment opportunities across South Florida. The team brings more than 20 years of combined real-estate-development experience across land acquisition, planning, design, construction oversight, partnerships, and property management.",
        "The mission is to create communities that are functional, innovative, safe, welcoming, and sustainable — supporting the needs of residents, investors, and the wider community while pursuing quality and long-term performance.",
      ],
    },
    team: [
      { name: "Alexander DeArmas", role: "President", image: "/media/jzg/team-alex-dearmas.webp" },
      { name: "Alberto DeArmas", role: "Head of Development" },
      { name: "Christopher Carter", role: "Vice President", image: "/media/jzg/team-chris-carter.webp" },
      { name: "Zenaida Balseiro", role: "Secretary" },
    ],
    process: [
      { number: "01", title: "Acquire", description: "Find the opportunity and establish a grounded investment thesis." },
      { number: "02", title: "Plan", description: "Define the program, partners, approvals, schedule, and delivery model." },
      { number: "03", title: "Build", description: "Oversee execution with owner-level visibility from start to completion." },
      { number: "04", title: "Manage", description: "Operate the finished asset with long-term performance in view." },
    ],
    close: "Start with the opportunity. Build toward the long term.",
  },
};

export function isTemplateSlug(value: string): value is TemplateSlug {
  return templateOrder.includes(value as TemplateSlug);
}
