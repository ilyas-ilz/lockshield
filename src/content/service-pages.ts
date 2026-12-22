import type { FAQItem } from "@/components/frontend/FAQAccordion";

/**
 * Long-form copy for service pages that have outgrown the generic template.
 * A slug without an entry here keeps the short "capabilities" layout.
 *
 * Claims about Lock Shield must be ones the business has confirmed, and legal
 * statements must hold for every emirate: customers and Civil Defence
 * inspectors both read these pages.
 */
export interface ServicePageContent {
  /** Search-facing H1. The admin title stays the short name used in menus and forms. */
  heading: string;
  seoTitle: string;
  seoDescription: string;
  /** Direct answer to the main query, readable on its own when quoted by an AI answer. */
  answer: string;
  sections: ServiceSection[];
  faqs: FAQItem[];
  related: { label: string; href: string }[];
}

export interface ServiceSection {
  heading: string;
  intro?: string;
  /** "steps" is numbered; "cards" pairs a term with its explanation. */
  layout: "cards" | "steps" | "checks";
  items: { term?: string; text: string }[];
}

const AMC: ServicePageContent = {
  heading: "Fire Alarm & Fire Fighting AMC in Dubai",
  seoTitle: "Fire Alarm & Fire Fighting AMC in Dubai",
  seoDescription:
    "Fire AMC in Dubai for alarms, sprinklers, pumps, extinguishers and suppression systems. Quarterly visits, 24/7 call-out and Civil Defence paperwork.",
  answer:
    "A fire AMC (annual maintenance contract) is a yearly agreement in which a Civil Defence approved company inspects, tests and services the fire alarm and fire fighting systems in your building. Lock Shield maintains these systems across Dubai and the UAE, with quarterly visits, a full annual test and priority 24/7 emergency call-out for contract holders.",
  sections: [
    {
      heading: "What our fire AMC covers",
      intro:
        "One contract can cover every fire system on your site. We list each panel, pump and cylinder during the survey, so you know exactly what is included.",
      layout: "cards",
      items: [
        {
          term: "Fire alarm system",
          text: "Control panel, batteries, smoke and heat detectors, manual call points, sounders and wiring faults.",
        },
        {
          term: "Fire pumps",
          text: "Electric, diesel and jockey pumps: starting, pressure, flow testing, controllers, fuel and batteries.",
        },
        {
          term: "Sprinklers and hose reels",
          text: "Valves, gauges, flow switches, sprinkler heads, hose reels, landing valves and breeching inlets.",
        },
        {
          term: "Fire extinguishers",
          text: "Pressure, weight, seals, hoses and tags, with refilling and hydrostatic testing when they are due.",
        },
        {
          term: "FM-200 and special systems",
          text: "Cylinder weight and pressure, release controls and detection for clean agent, foam and water mist systems.",
        },
        {
          term: "Kitchen hood suppression",
          text: "Nozzles and caps, fusible links, pull station, gas shut-off and wet chemical cylinder.",
        },
        {
          term: "Emergency and exit lights",
          text: "Lamp, charging and battery backup checks along every escape route.",
        },
      ],
    },
    {
      heading: "How the contract works",
      layout: "steps",
      items: [
        {
          term: "Free site survey",
          text: "An engineer checks your systems, counts the equipment and notes existing faults.",
        },
        {
          term: "Written quotation",
          text: "You get the scope, visit schedule and price, with any repairs needed first listed separately.",
        },
        {
          term: "Contract and Civil Defence paperwork",
          text: "Once you sign, we handle the maintenance contract documents Civil Defence asks for.",
        },
        {
          term: "Quarterly visits",
          text: "Technicians inspect, test and service each system, then record the results in a maintenance log.",
        },
        {
          term: "Report and repairs",
          text: "You receive a report of faults found. Work outside the contract is quoted before it starts.",
        },
        {
          term: "Annual test and renewal",
          text: "We carry out the full annual test and review the scope with you before renewal.",
        },
      ],
    },
    {
      heading: "Labour-only or comprehensive AMC?",
      intro:
        "Fire AMC quotes in Dubai usually follow one of two models. Compare the scope, not only the price.",
      layout: "cards",
      items: [
        {
          term: "Labour-only (non-comprehensive)",
          text: "Covers scheduled visits, testing and servicing. Spare parts and major repairs are charged separately. It often suits newer systems with few faults.",
        },
        {
          term: "Comprehensive",
          text: "Also includes agreed spare parts or repairs. The yearly price is higher but more predictable. It often suits older buildings, provided the exclusions are clear.",
        },
      ],
    },
    {
      heading: "What affects the cost of a fire AMC in Dubai",
      intro:
        "There is no single price, because a small shop and a tower need very different work. These points decide your quotation:",
      layout: "checks",
      items: [
        { text: "Building size, number of floors and how many sites are included" },
        { text: "Number of detectors, panels, pumps, extinguishers and suppression cylinders" },
        { text: "Age and condition of the systems, and faults that must be repaired first" },
        { text: "Brand of the alarm panel and availability of its spare parts" },
        { text: "Labour-only or comprehensive scope" },
        { text: "Access limits, such as night work in malls, hotels and restaurants" },
      ],
    },
    {
      heading: "Check these before you sign any fire AMC",
      layout: "checks",
      items: [
        { text: "The company holds a current Civil Defence approval for your emirate" },
        { text: "Every system on site is named in the scope, including pumps and kitchen hoods" },
        { text: "The number of visits and the emergency call-out terms are written down" },
        { text: "Included and excluded spare parts are listed" },
        { text: "You will receive a written report after every visit" },
      ],
    },
  ],
  faqs: [
    {
      q: "Is a fire AMC mandatory in Dubai?",
      a: "Building owners in the UAE must have their fire safety systems maintained regularly by a company licensed by Civil Defence, and an annual maintenance contract is the normal way to show this. The exact paperwork depends on your building type and emirate, so we confirm it during the survey.",
    },
    {
      q: "How many maintenance visits are included?",
      a: "Our standard fire AMC has quarterly visits, which means four a year, including a full annual test. Some systems or sites need extra visits, and these are written into your quotation.",
    },
    {
      q: "How much does a fire AMC cost in Dubai?",
      a: "The price depends on the building size, the number and type of systems, their condition and whether spare parts are included. We visit the site free of charge and then send a written quotation.",
    },
    {
      q: "Can you take over a system installed by another company?",
      a: "Yes. We survey the system first, report any existing faults and agree the repairs with you before the maintenance contract starts.",
    },
    {
      q: "What happens if the fire alarm fails between visits?",
      a: "Contract holders get priority call-out, and our field team is on call 24/7. Call us and describe the fault shown on the panel, so the technician can prepare for it.",
    },
    {
      q: "Does the AMC include fire extinguisher refilling?",
      a: "Extinguishers are checked at every scheduled visit. Whether refilling and hydrostatic testing are included or charged per cylinder depends on the scope you choose, and your quotation states which.",
    },
    {
      q: "Do you offer fire AMC outside Dubai?",
      a: "Yes. We cover Dubai, Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah. Approval steps differ between emirates, so tell us the site location when you ask for a quotation.",
    },
  ],
  related: [
    { label: "Fire extinguisher refilling and testing", href: "/services/fire-extinguisher-refilling" },
    { label: "Kitchen fire suppression systems", href: "/services/kitchen-fire-suppression-systems" },
    { label: "FM-200 fire suppression systems", href: "/services/fm-200-special-systems" },
    { label: "Civil Defence drawings and approval", href: "/services/designing-drawing-civil-defence-approval" },
  ],
};

const SERVICE_PAGES: ReadonlyMap<string, ServicePageContent> = new Map([
  ["annual-maintenance-contract", AMC],
]);

export function servicePageContent(slug: string): ServicePageContent | null {
  return SERVICE_PAGES.get(slug) ?? null;
}

/** Maintenance articles that should send readers, and link value, to the AMC page. */
const AMC_POSTS: ReadonlySet<string> = new Set([
  "why-annual-maintenance-contracts-amc-mandatory-uae",
  "why-fire-pumps-fail-and-how-proper-servicing-prevents-it",
  "the-role-and-impact-of-fire-pump-rectification-on-fire-safety-in-uae",
  "why-fire-alarm-system-is-important",
]);

export function relatedServiceForPost(slug: string): { label: string; href: string } | null {
  return AMC_POSTS.has(slug)
    ? { label: AMC.heading, href: "/services/annual-maintenance-contract" }
    : null;
}
