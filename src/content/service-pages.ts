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
    { label: "Fire alarm installation", href: "/services/fire-alarm-installation" },
    { label: "Fire extinguisher refilling and testing", href: "/services/fire-extinguisher-refilling" },
    { label: "Kitchen fire suppression systems", href: "/services/kitchen-fire-suppression-systems" },
    { label: "FM-200 fire suppression systems", href: "/services/fm-200-special-systems" },
    { label: "Civil Defence drawings and approval", href: "/services/designing-drawing-civil-defence-approval" },
  ],
};

const FIRE_ALARM: ServicePageContent = {
  heading: "Fire Alarm Installation in Dubai",
  seoTitle: "Fire Alarm Installation Company in Dubai",
  seoDescription:
    "Fire alarm installation in Dubai: design, Civil Defence drawings, addressable or conventional panels, wiring, testing and handover. Free site survey.",
  answer:
    "Fire alarm installation in Dubai covers system design, Civil Defence drawing approval, wiring, device fitting, testing and handover, and must be done by a Civil Defence approved company. Lock Shield handles all of these stages for shops, offices, restaurants, warehouses and towers, and can maintain the system afterwards.",
  sections: [
    {
      heading: "What we install",
      intro:
        "A fire alarm is a chain of devices, and it is only as good as its weakest link. We supply and connect the full system.",
      layout: "cards",
      items: [
        {
          term: "Control panel",
          text: "The brain of the system. It receives every signal, shows where the alarm is and triggers the sounders.",
        },
        {
          term: "Smoke and heat detectors",
          text: "Smoke detectors for offices, corridors and shops. Heat detectors where steam, dust or cooking would cause false alarms.",
        },
        {
          term: "Manual call points",
          text: "Red break-glass units at exits and along escape routes, so anyone can raise the alarm.",
        },
        {
          term: "Sounders and flashers",
          text: "Audible and visual warnings that people can notice in every occupied area, including noisy ones.",
        },
        {
          term: "Fire-rated cabling",
          text: "Cable that keeps the circuit working during a fire, with batteries that run the panel if the power fails.",
        },
        {
          term: "Links to other systems",
          text: "Signals to sprinklers, kitchen hood suppression, FM-200, lifts and door releases where the approved design needs them.",
        },
      ],
    },
    {
      heading: "Addressable or conventional fire alarm?",
      intro: "The right choice depends on the size and layout of the building and on what Civil Defence approves for it.",
      layout: "cards",
      items: [
        {
          term: "Conventional",
          text: "Devices are wired in zones, so the panel shows the area of the alarm but not the exact device. It costs less and often suits a small shop or office.",
        },
        {
          term: "Addressable",
          text: "Every device has its own address, so the panel shows exactly which detector was activated. Faults are quicker to find, which suits towers, hotels, clinics and large warehouses.",
        },
      ],
    },
    {
      heading: "Installation steps, from survey to handover",
      layout: "steps",
      items: [
        {
          term: "Site survey",
          text: "We check the layout, the use of each room and any existing system in the building.",
        },
        {
          term: "Design and drawings",
          text: "Our engineers prepare the detector layout, zoning and shop drawings.",
        },
        {
          term: "Civil Defence approval",
          text: "We submit the drawings and answer any comments. Installation follows the approved drawings.",
        },
        {
          term: "Wiring and device fitting",
          text: "Cables go in before the ceiling closes. Detectors, call points, sounders and the panel follow.",
        },
        {
          term: "Testing and commissioning",
          text: "The panel is programmed, then each device is tested to confirm the right response.",
        },
        {
          term: "Inspection and handover",
          text: "We attend the Civil Defence inspection, hand over the documents and show your staff how to use the panel.",
        },
      ],
    },
    {
      heading: "Fit-outs, upgrades and replacements",
      intro: "Not every job is a new building. We also work on systems that are already in place:",
      layout: "checks",
      items: [
        { text: "Shop, office, clinic and restaurant fit-outs that connect to the landlord's main fire alarm" },
        { text: "Moving or adding detectors after new partitions or ceilings change the layout" },
        { text: "Replacing old panels when spare parts are no longer available" },
        { text: "Finding the cause of repeated false alarms and panel faults" },
        { text: "Extending an existing system to a new floor, store or warehouse bay" },
      ],
    },
    {
      heading: "What affects fire alarm installation cost in Dubai",
      intro: "We quote after seeing the site or drawings, because these points change the price:",
      layout: "checks",
      items: [
        { text: "Floor area, ceiling height and number of rooms" },
        { text: "Number of detectors, call points and sounders in the approved design" },
        { text: "Addressable or conventional system, and the panel brand" },
        { text: "New wiring, or existing wiring that can be tested and reused" },
        { text: "Connections to the landlord's panel, sprinklers, lifts or kitchen hood" },
        { text: "Working hours, such as night work in malls and occupied buildings" },
      ],
    },
  ],
  faqs: [
    {
      q: "Who can install a fire alarm system in Dubai?",
      a: "The work must be done by a company approved by Dubai Civil Defence, using approved equipment and following approved drawings. Ask to see the company's current approval before you sign a contract.",
    },
    {
      q: "How much does fire alarm installation cost in Dubai?",
      a: "It depends on the size of the site, the number of devices, the type of panel and the condition of any existing wiring. Send us your drawings or book a free site visit, and we will prepare a written quotation.",
    },
    {
      q: "How long does fire alarm installation take?",
      a: "The time depends on the size of the site, the Civil Defence approval and when the ceiling and electrical work are ready. We give you a schedule with the quotation once we have seen the site.",
    },
    {
      q: "Do I need Civil Defence approval for a shop or office fit-out?",
      a: "Changes to the layout usually affect the fire alarm, so the revised drawings normally need Civil Defence approval before work starts. We check what your unit needs during the survey.",
    },
    {
      q: "Can you connect to the building's main fire alarm panel?",
      a: "Yes. In malls and towers the unit normally has to report to the landlord's panel. We coordinate the connection and testing with building management.",
    },
    {
      q: "Can you upgrade an old fire alarm system without replacing everything?",
      a: "Sometimes. We test the wiring and devices first, then tell you what can stay and what must be replaced. Reuse depends on the condition, compatibility with the new panel and Civil Defence requirements.",
    },
    {
      q: "Does a new fire alarm need maintenance?",
      a: "Yes. Detectors get dirty and batteries weaken, so the system needs regular testing. We can include it in an annual maintenance contract with quarterly visits.",
    },
  ],
  related: [
    { label: "Fire alarm and fire fighting AMC", href: "/services/annual-maintenance-contract" },
    { label: "Civil Defence drawings and approval", href: "/services/designing-drawing-civil-defence-approval" },
    { label: "Project: Al Manara Pharmacy fire alarm", href: "/projects/al-manara-pharmacy" },
    { label: "Project: The Grey Restaurant fit-out", href: "/projects/the-grey-restaurant" },
  ],
};

const SERVICE_PAGES: ReadonlyMap<string, ServicePageContent> = new Map([
  ["annual-maintenance-contract", AMC],
  ["fire-alarm-installation", FIRE_ALARM],
]);

export function servicePageContent(slug: string): ServicePageContent | null {
  return SERVICE_PAGES.get(slug) ?? null;
}

/** Maintenance articles that should send readers, and link value, to the AMC page. */
const AMC_POSTS: ReadonlySet<string> = new Set([
  "why-annual-maintenance-contracts-amc-mandatory-uae",
  "why-fire-pumps-fail-and-how-proper-servicing-prevents-it",
  "the-role-and-impact-of-fire-pump-rectification-on-fire-safety-in-uae",
]);

/** Fire alarm articles that lead to the installation page. */
const FIRE_ALARM_POSTS: ReadonlySet<string> = new Set([
  "benefits-of-fire-alarm-system-in-uae",
  "best-fire-alarm-system-in-uae",
  "fire-detection-and-notification-system",
  "new-regulation-fire-alarms-now-mandatory-for-all-uae-homeowners",
  "protect-your-home-and-business-with-fire-alarms",
  "uae-fire-alarm-and-fire-fighting-fit-out-services-for-all-properties",
  "what-is-fire-alarm-system",
  "why-fire-alarm-system-is-important",
]);

export function relatedServiceForPost(slug: string): { label: string; href: string } | null {
  if (AMC_POSTS.has(slug)) return { label: AMC.heading, href: "/services/annual-maintenance-contract" };
  if (FIRE_ALARM_POSTS.has(slug)) return { label: FIRE_ALARM.heading, href: "/services/fire-alarm-installation" };
  return null;
}
