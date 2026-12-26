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
  heading: "Fire Alarm & Fire Fighting AMC in Dubai & UAE",
  seoTitle: "Fire Alarm & Fire Fighting AMC Dubai, UAE",
  seoDescription:
    "Fire AMC in Dubai and across the UAE for alarms, sprinklers, pumps and extinguishers. Quarterly visits, 24/7 call-out and Civil Defence paperwork.",
  answer:
    "A fire AMC (annual maintenance contract) is a yearly agreement in which a Civil Defence approved company inspects, tests and services the fire alarm and fire fighting systems in your building. Lock Shield maintains these systems in Dubai, Abu Dhabi, Sharjah and all other emirates, with quarterly visits, a full annual test and priority 24/7 emergency call-out for contract holders.",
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
        "Fire AMC quotes in the UAE usually follow one of two models. Compare the scope, not only the price.",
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
      heading: "What affects the cost of a fire AMC in the UAE",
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
      q: "Is a fire AMC mandatory in Dubai and the UAE?",
      a: "Building owners in the UAE must have their fire safety systems maintained regularly by a company licensed by Civil Defence, and an annual maintenance contract is the normal way to show this. The exact paperwork depends on your building type and emirate, so we confirm it during the survey.",
    },
    {
      q: "How many maintenance visits are included?",
      a: "Our standard fire AMC has quarterly visits, which means four a year, including a full annual test. Some systems or sites need extra visits, and these are written into your quotation.",
    },
    {
      q: "How much does a fire AMC cost in the UAE?",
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
    { label: "Shop replacement fire alarm detectors on LockShield Cart", href: "https://www.lockshieldcart.com/product-category/lock-shield-cart/fire-alarm-detectors/" },
  ],
};

const FIRE_ALARM: ServicePageContent = {
  heading: "Fire Alarm Installation in Dubai & UAE",
  seoTitle: "Fire Alarm Installation Company Dubai, UAE",
  seoDescription:
    "Fire alarm installation in Dubai and across the UAE: design, Civil Defence drawings, panels, wiring, testing and handover. Free site survey.",
  answer:
    "Fire alarm installation in the UAE covers system design, Civil Defence drawing approval, wiring, device fitting, testing and handover, and must be done by a Civil Defence approved company. Lock Shield handles all of these stages for shops, offices, restaurants, warehouses and towers in Dubai, Abu Dhabi, Sharjah and all other emirates, and can maintain the system afterwards.",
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
      heading: "What affects fire alarm installation cost in the UAE",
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
      q: "Who can install a fire alarm system in Dubai and the UAE?",
      a: "The work must be done by a company approved by the Civil Defence authority for the emirate where the building is, using approved equipment and following approved drawings. Ask to see the company's current approval before you sign a contract.",
    },
    {
      q: "How much does fire alarm installation cost in the UAE?",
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
    {
      q: "Do you install fire alarm systems outside Dubai?",
      a: "Yes. We cover Dubai, Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah. Civil Defence approval steps differ between emirates, so tell us the site location when you ask for a quotation.",
    },
  ],
  related: [
    { label: "Fire alarm and fire fighting AMC", href: "/services/annual-maintenance-contract" },
    { label: "Civil Defence drawings and approval", href: "/services/designing-drawing-civil-defence-approval" },
    { label: "Project: Al Manara Pharmacy fire alarm", href: "/projects/al-manara-pharmacy" },
    { label: "Project: The Grey Restaurant fit-out", href: "/projects/the-grey-restaurant" },
  ],
};

const FM200: ServicePageContent = {
  heading: "FM-200 Fire Suppression System in Dubai & UAE",
  seoTitle: "FM200 Fire Suppression System Dubai, UAE",
  seoDescription:
    "FM200 system design, installation, refilling and room integrity testing in Dubai and across the UAE for server rooms, data centres and electrical rooms.",
  answer:
    "An FM-200 (FM200) system puts out a fire with a clean gas instead of water. It discharges in 10 seconds or less and leaves no residue, so servers and electrical equipment are not soaked. Lock Shield designs, installs, tests and refills FM-200 systems in Dubai, Abu Dhabi, Sharjah and all other emirates, including the Civil Defence drawings.",
  sections: [
    {
      heading: "Where FM-200 is used",
      intro: "FM-200 suits closed rooms where water would cause as much damage as the fire, or where work must restart quickly.",
      layout: "checks",
      items: [
        { text: "Server rooms and data centres" },
        { text: "Electrical, switchgear and UPS rooms" },
        { text: "Telecom and control rooms" },
        { text: "Archives, record stores and rooms holding valuable items" },
        { text: "Laboratories and rooms with sensitive equipment" },
      ],
    },
    {
      heading: "How an FM-200 system works",
      layout: "steps",
      items: [
        {
          term: "Detection",
          text: "Smoke detectors watch the room. Many systems wait for two detectors to agree, which helps prevent an accidental discharge.",
        },
        {
          term: "Warning",
          text: "Sounders and lights tell people to leave. A short delay gives them time to get out and close the door.",
        },
        {
          term: "Shutdown",
          text: "The panel can stop the air conditioning and close dampers, so the gas stays in the room.",
        },
        {
          term: "Discharge",
          text: "The cylinder valve opens and the gas fills the room through the nozzles in 10 seconds or less.",
        },
        {
          term: "Hold",
          text: "The gas must stay in the room long enough to stop the fire from starting again. This is why the room has to be well sealed.",
        },
      ],
    },
    {
      heading: "Our FM-200 services",
      layout: "cards",
      items: [
        {
          term: "Design and approval",
          text: "Room volume and gas quantity calculations, nozzle and pipe layout, and drawings for Civil Defence approval.",
        },
        {
          term: "Supply and installation",
          text: "UL listed and FM approved cylinders, valves and release solenoids, with pipework, nozzles, detection and control panel.",
        },
        {
          term: "Room integrity test",
          text: "A door fan test that measures how much the room leaks and whether it can hold the gas for the required time.",
        },
        {
          term: "Cylinder refilling",
          text: "Refilling after a discharge, or when a weight or pressure check shows the cylinder has lost gas.",
        },
        {
          term: "Hydrostatic testing",
          text: "Pressure testing of the cylinder itself when it is due, to confirm it is safe to refill and use.",
        },
        {
          term: "Early smoke detection",
          text: "Connection to aspirating (VESDA) detection, which samples the air and warns before smoke is visible.",
        },
      ],
    },
    {
      heading: "FM-200 or another system?",
      intro: "FM-200 is not right for every room. This is how the usual options compare:",
      layout: "cards",
      items: [
        {
          term: "FM-200 (HFC-227ea)",
          text: "Fast, compact and well proven. It has a high global warming potential, so supply is being reduced internationally.",
        },
        {
          term: "FK-5-1-12 (Novec 1230 type)",
          text: "Also a clean agent, with a very low global warming potential. 3M has left the Novec business, but other makers supply the same type of fluid.",
        },
        {
          term: "Carbon dioxide (CO2)",
          text: "Effective, but dangerous to people at the levels used to put out a fire, so it is not suitable for normally occupied rooms.",
        },
        {
          term: "Water sprinklers",
          text: "Protect the building itself and may still be required. Water can damage live equipment in the room.",
        },
      ],
    },
    {
      heading: "What affects FM-200 system and refilling prices",
      intro: "Prices are set per room or per cylinder. We need these details to quote:",
      layout: "checks",
      items: [
        { text: "Room length, width and height, including the ceiling void and raised floor" },
        { text: "How well the room is sealed around doors, cables and ducts" },
        { text: "Number and size of cylinders, and the length of pipework" },
        { text: "Detection type and connection to the main fire alarm panel" },
        { text: "For refilling: cylinder size, brand, amount of gas lost and hydrostatic test date" },
        { text: "The current market price of the gas" },
      ],
    },
  ],
  faqs: [
    {
      q: "Is FM-200 safe for people?",
      a: "FM-200 is designed for use in rooms where people work, at the correct design concentration. Everyone should still leave when the alarm sounds, because the fire and heated gas can produce harmful fumes. The room must be ventilated before anyone goes back in.",
    },
    {
      q: "Is FM-200 being phased out?",
      a: "FM-200 is an HFC gas, and HFC production is being reduced step by step under international agreements. That is a reduction, not an immediate ban, and existing systems can normally stay in service. For a new room, ask us to compare it with a low global warming alternative before you decide.",
    },
    {
      q: "How often should FM-200 cylinders be checked?",
      a: "Cylinder weight and pressure are normally checked every six months, along with the detection and release controls. We can include these checks in your fire maintenance contract.",
    },
    {
      q: "When does an FM-200 cylinder need refilling?",
      a: "It must be refilled after any discharge, and when a check shows that weight or pressure has dropped below the allowed limit. We also look for the cause of the leak, so the new gas is not lost in the same way.",
    },
    {
      q: "What is a room integrity test?",
      a: "A fan is fitted in the doorway to measure how much air leaks from the room. The result shows whether the gas would stay long enough to control a fire. The test should be repeated when new cables, ducts or walls change the room.",
    },
    {
      q: "Does an FM-200 system need Civil Defence approval in the UAE?",
      a: "Yes. The system should be designed and installed by a Civil Defence approved company, following approved drawings. We prepare and submit these drawings as part of the project.",
    },
    {
      q: "How much does an FM-200 system cost in the UAE?",
      a: "The main factors are the room volume and the amount of gas it needs. Send us the room size and its use, or book a free site visit, and we will prepare a written quotation.",
    },
    {
      q: "Do you install and refill FM-200 systems outside Dubai?",
      a: "Yes. We cover Dubai, Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah. Civil Defence approval steps differ between emirates, so tell us the site location when you ask for a quotation.",
    },
  ],
  related: [
    { label: "Project: Emirates NBD server rooms", href: "/projects/emirates-nbd" },
    { label: "Fire alarm installation", href: "/services/fire-alarm-installation" },
    { label: "Fire alarm and fire fighting AMC", href: "/services/annual-maintenance-contract" },
    { label: "Civil Defence drawings and approval", href: "/services/designing-drawing-civil-defence-approval" },
  ],
};

const EXTINGUISHER: ServicePageContent = {
  heading: "Fire Extinguisher Refilling & Testing in Dubai & UAE",
  seoTitle: "Fire Extinguisher Refilling Dubai, UAE",
  seoDescription:
    "Fire extinguisher refilling, hydrostatic testing and certification in Dubai and the UAE for CO2, DCP, foam and water units, with Civil Defence tags.",
  answer:
    "Fire extinguishers must be refilled after any use, when the pressure gauge leaves the green zone, and at their scheduled service interval, with hydrostatic pressure testing of the cylinder when due. Lock Shield refills, tests and certifies CO2, dry chemical powder (DCP), foam and water extinguishers in Dubai, Abu Dhabi, Sharjah and all other emirates, and tags each unit for Civil Defence inspection.",
  sections: [
    {
      heading: "Extinguisher types we refill and test",
      layout: "cards",
      items: [
        { term: "CO2 extinguishers", text: "For electrical rooms and equipment fires. Checked by weight, refilled with carbon dioxide, and hydrostatic tested when due." },
        { term: "Dry chemical powder (DCP)", text: "The common multi-purpose extinguisher for offices, warehouses and vehicles. Powder condition, pressure and seals are checked at every refill." },
        { term: "Foam extinguishers", text: "For flammable liquid risks such as fuel stores and workshops. Foam concentrate is replaced at its service interval." },
        { term: "Water extinguishers", text: "For wood, paper and textile fires. Never use water on electrical or oil fires — we advise on the right type for each area." },
        { term: "Clean agent extinguishers", text: "For server rooms and sensitive equipment where powder or water would cause damage." },
        { term: "Trolley and wheeled units", text: "Larger wheeled extinguishers for warehouses, factories and fuel areas, serviced on site or at our workshop." },
      ],
    },
    {
      heading: "How refilling and testing works",
      layout: "steps",
      items: [
        { term: "Inspection", text: "We check the cylinder body, valve, hose, gauge, weight and service history, and confirm the extinguisher type suits the risk in that area." },
        { term: "Discharge and internal check", text: "The extinguisher is safely discharged, opened and inspected inside for corrosion or powder caking." },
        { term: "Hydrostatic test when due", text: "Cylinders are pressure tested with water at their due interval to confirm the body is still safe. A cylinder that fails is condemned, not refilled." },
        { term: "Refill and pressurise", text: "Refilled with the correct agent quantity and pressurised to the manufacturer's specification, with new seals where needed." },
        { term: "Tag and certify", text: "Each unit gets a dated service tag and is recorded on the service certificate your Civil Defence inspection and AMC file need." },
        { term: "Return and placement", text: "Units are returned to their wall brackets or cabinets. Ask us about loan extinguishers so your premises are never left unprotected during service." },
      ],
    },
    {
      heading: "When does an extinguisher need service?",
      layout: "checks",
      items: [
        { text: "After any use, even a short discharge — pressure and agent are no longer guaranteed" },
        { text: "When the pressure gauge needle is outside the green zone" },
        { text: "When the service tag date has passed, or the tag is missing" },
        { text: "Visible damage, corrosion, a cracked hose or a broken safety pin/seal" },
        { text: "Before a Civil Defence inspection, trade licence renewal or insurance survey" },
        { text: "Hydrostatic test due date reached for the cylinder type" },
      ],
    },
    {
      heading: "What affects refilling prices",
      intro: "Refilling is priced per unit. To quote accurately we need:",
      layout: "checks",
      items: [
        { text: "Extinguisher type and size (for example 6 kg DCP, 5 kg CO2)" },
        { text: "Number of units and whether collection/delivery is needed" },
        { text: "Whether hydrostatic testing is due" },
        { text: "Condition of valves, hoses and gauges if parts must be replaced" },
        { text: "Site location and access hours" },
      ],
    },
  ],
  faqs: [
    { q: "How often should fire extinguishers be refilled in the UAE?", a: "Extinguishers are inspected at every scheduled maintenance visit, refilled after any use or pressure loss, and serviced at the interval for their type. Cylinders also need hydrostatic pressure testing when due. If your service tag is expired, book a refill before your next Civil Defence inspection." },
    { q: "Can you refill extinguishers at our premises?", a: "Basic inspection and exchange can be done on site. Refilling and hydrostatic testing are workshop processes, so units are collected and returned, with loan extinguishers available so your building stays protected." },
    { q: "What is hydrostatic testing?", a: "The empty cylinder is filled with water and pressurised above its working pressure to prove the body is still safe. It is done at set intervals for each extinguisher type. A cylinder that fails must be taken out of service." },
    { q: "Do we get a certificate after refilling?", a: "Yes. Each extinguisher receives a dated service tag, and we issue a service record listing the units serviced, which supports Civil Defence inspections, AMC documentation and insurance requirements." },
    { q: "Which extinguisher type do we need?", a: "It depends on the fire risk: DCP for general areas, CO2 for electrical equipment, foam for flammable liquids, water for ordinary combustibles, and wet chemical for commercial kitchens. During a free site visit we check each area and advise." },
    { q: "Do you supply new extinguishers as well?", a: "Yes. If a cylinder fails testing or is beyond economical repair, we supply certified replacement extinguishers, wall brackets, cabinets and signage, and dispose of the condemned unit safely." },
    { q: "Do you cover areas outside Dubai?", a: "Yes. We collect and deliver across Dubai, Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah. Share your unit list and location for a written quotation." },
  ],
  related: [
    { label: "Fire alarm and fire fighting AMC", href: "/services/annual-maintenance-contract" },
    { label: "Kitchen fire suppression systems", href: "/services/kitchen-fire-suppression-systems" },
    { label: "Fire system products supply", href: "/services/fire-system-products-supply" },
    { label: "Civil Defence drawings and approval", href: "/services/designing-drawing-civil-defence-approval" },
    { label: "Buy new fire extinguishers on LockShield Cart", href: "https://www.lockshieldcart.com/product-category/fire-extinguishers/" },
  ],
};

const DCD_APPROVAL: ServicePageContent = {
  heading: "Civil Defence Drawing & Approval in Dubai & UAE",
  seoTitle: "Civil Defence Approval Dubai, UAE",
  seoDescription:
    "Fire design, shop drawings and Dubai Civil Defence approval for fit-outs, restaurants and warehouses in the UAE, through to completion certificate.",
  answer:
    "Most commercial fit-outs and buildings in Dubai need fire protection drawings approved by Dubai Civil Defence (DCD) before installation, and a completion certificate after inspection. Lock Shield's engineers prepare fire alarm, fire fighting and suppression designs and shop drawings, submit them through the Civil Defence portal, answer comments, and support the project through installation, testing and final approval in Dubai and other emirates.",
  sections: [
    {
      heading: "What needs Civil Defence approval",
      layout: "checks",
      items: [
        { text: "Office, retail and restaurant fit-outs that change layout, occupancy or kitchen equipment" },
        { text: "New warehouses, factories and industrial units" },
        { text: "Fire alarm, sprinkler, fire pump and hose reel installations or major modifications" },
        { text: "Kitchen hood suppression and FM-200 / clean agent systems" },
        { text: "Changes of use, mezzanines and additional floors" },
        { text: "Trade licence activities that require a Civil Defence no-objection or completion certificate" },
      ],
    },
    {
      heading: "How the approval process works",
      layout: "steps",
      items: [
        { term: "Site survey and scope", text: "We review the premises, existing systems and the authority requirements for your activity and building type." },
        { term: "Design and calculations", text: "Fire alarm layout, sprinkler and hose reel coverage, pump duty and hydraulic calculations, and suppression design where required, to UAE Fire and Life Safety Code and NFPA standards." },
        { term: "Shop drawings", text: "AutoCAD drawings showing devices, pipework, equipment locations and details in the format Civil Defence reviewers expect." },
        { term: "Submission and comments", text: "Drawings are submitted through the Civil Defence portal. We respond to reviewer comments and resubmit revisions until approval." },
        { term: "Installation to approved drawings", text: "Systems are installed exactly as approved, using certified materials, so inspection does not fail on deviations." },
        { term: "Testing, inspection and certificate", text: "We test and commission the systems, attend the Civil Defence inspection, clear any snags, and support issuance of the completion certificate." },
      ],
    },
    {
      heading: "Systems we design and get approved",
      layout: "cards",
      items: [
        { term: "Fire alarm systems", text: "Addressable and conventional detection, voice evacuation, and cause-and-effect programming for the building." },
        { term: "Fire fighting systems", text: "Sprinklers, hose reels, landing valves, breeching inlets and fire pump sets sized by hydraulic calculation." },
        { term: "Kitchen hood suppression", text: "UL-300 wet chemical systems for restaurant and hotel kitchens, including gas shut-off interlocks." },
        { term: "FM-200 and clean agent", text: "Gas suppression design for server, electrical and control rooms, with room integrity requirements." },
        { term: "Emergency lighting and exit signs", text: "Escape route lighting and signage layouts for safe evacuation." },
        { term: "Fire extinguishers and cabinets", text: "Correct extinguisher types and locations shown on the approved layout." },
      ],
    },
    {
      heading: "What affects approval time and cost",
      layout: "checks",
      items: [
        { text: "Premises size, occupancy type and whether it is a fit-out or a new building" },
        { text: "Number of systems involved: alarm only, or alarm plus sprinklers, pumps and suppression" },
        { text: "Quality of existing drawings — a measured survey may be needed first" },
        { text: "Authority comments and how quickly the landlord or consultant provides documents" },
        { text: "Whether installation and AMC are included with the design package" },
      ],
    },
  ],
  faqs: [
    { q: "Do I need DCD approval for a small office fit-out?", a: "Usually yes if the fit-out changes partitions, ceilings, occupancy or fire system coverage. The building management and Civil Defence requirements for your activity decide. Send us the layout and we will confirm what approval is needed before you commit." },
    { q: "How long does Dubai Civil Defence approval take?", a: "It depends on project size, drawing quality and reviewer comments. Straightforward fit-outs move faster when drawings are complete and calculations are included first time. We give a realistic timeline after reviewing your layout and documents." },
    { q: "Can you take over a project another contractor started?", a: "Yes. We review existing drawings, approval status and installed work, identify gaps against the approved design and code, and prepare revised submissions or rectification plans." },
    { q: "What documents do you need from us?", a: "Typically the tenancy contract or title documents, trade licence, existing architectural layout, and any previous Civil Defence approvals for the premises. We confirm the exact list for your emirate and activity at the start." },
    { q: "Do you only prepare drawings, or install as well?", a: "Both. We can provide design and approval only, or a full package: design, approval, supply, installation, testing, completion certificate and annual maintenance. One responsible contractor avoids gaps between drawing and site work." },
    { q: "Do you handle approvals outside Dubai?", a: "Yes. We support Civil Defence approvals in Abu Dhabi, Sharjah and the other emirates. Requirements and portals differ by emirate, so tell us the site location when you enquire." },
    { q: "What happens after the completion certificate?", a: "Your fire systems must be maintained under an annual maintenance contract (AMC) with periodic testing and records for renewal inspections. We can include AMC from handover so compliance never lapses." },
  ],
  related: [
    { label: "Fire alarm installation", href: "/services/fire-alarm-installation" },
    { label: "Kitchen fire suppression systems", href: "/services/kitchen-fire-suppression-systems" },
    { label: "FM-200 fire suppression systems", href: "/services/fm-200-special-systems" },
    { label: "Fire alarm and fire fighting AMC", href: "/services/annual-maintenance-contract" },
  ],
};

const KITCHEN: ServicePageContent = {
  heading: "Kitchen Fire Suppression System in Dubai & UAE",
  seoTitle: "Kitchen Fire Suppression System Dubai, UAE",
  seoDescription:
    "UL-300 kitchen hood fire suppression design, installation and maintenance in Dubai and the UAE for restaurants and hotels, with Civil Defence approval.",
  answer:
    "A kitchen fire suppression system automatically detects a fire under the cooking hood and discharges wet chemical agent over the appliances and into the duct, while shutting off the gas or power supply. Lock Shield designs, installs and maintains UL-300 certified kitchen hood suppression systems for restaurants, hotels, cafes and commercial kitchens in Dubai, Abu Dhabi, Sharjah and all other emirates, including Civil Defence drawings and approval.",
  sections: [
    {
      heading: "What the system protects",
      layout: "cards",
      items: [
        { term: "Cooking appliances", text: "Fryers, grills, ranges, ovens and other equipment under the hood, each with correctly aimed discharge nozzles." },
        { term: "Hood and plenum", text: "The extraction hood where grease collects and fires spread quickly." },
        { term: "Extraction duct", text: "Nozzles inside the duct stop fire travelling through the building's ductwork." },
        { term: "Gas and power supply", text: "Automatic shut-off of gas and electrical supply to cooking equipment when the system discharges." },
        { term: "People and premises", text: "Fast automatic action plus a manual pull station at the exit, so staff can activate the system while evacuating." },
      ],
    },
    {
      heading: "How a kitchen suppression system works",
      layout: "steps",
      items: [
        { term: "Detection", text: "Heat-sensitive fusible links in the hood melt at a set temperature when flames or extreme heat reach them." },
        { term: "Release", text: "The control head releases the wet chemical cylinder. Staff can also pull the manual station near the exit." },
        { term: "Discharge", text: "Wet chemical sprays through nozzles over appliances, hood and duct, cooling the oil and forming a foam blanket that prevents re-ignition." },
        { term: "Shut-off", text: "Gas valves close and power to cooking equipment is cut, removing the heat source." },
        { term: "Alarm", text: "The system can signal the building fire alarm panel so occupants are alerted immediately." },
      ],
    },
    {
      heading: "Our kitchen suppression services",
      layout: "cards",
      items: [
        { term: "Design and DCD approval", text: "System sizing for your hood and appliance line-up, drawings and Civil Defence submission for restaurant licensing." },
        { term: "Supply and installation", text: "UL-300 listed wet chemical systems installed and commissioned by certified technicians." },
        { term: "Semi-annual maintenance", text: "Inspection of nozzles, caps, fusible links, pull station, cylinder pressure and gas shut-off, as manufacturers and NFPA 96 require." },
        { term: "Refilling after discharge", text: "Cylinder refill, link and cap replacement, clean-up guidance and re-commissioning after any activation." },
        { term: "Modification for new equipment", text: "Re-design when appliances are added, moved or replaced, so nozzle coverage stays correct." },
        { term: "Wet chemical extinguishers", text: "Class K / wet chemical portable extinguishers for kitchen staff as a second line of defence." },
      ],
    },
    {
      heading: "What affects kitchen suppression prices",
      layout: "checks",
      items: [
        { text: "Hood length and number of appliances to protect" },
        { text: "Duct length and number of duct nozzles required" },
        { text: "Cylinder size and number of cylinders" },
        { text: "Gas shut-off valve size and fire alarm interface requirements" },
        { text: "Whether Civil Defence drawings and approval are included" },
        { text: "Maintenance contract length and visit frequency" },
      ],
    },
  ],
  faqs: [
    { q: "Is a kitchen suppression system mandatory in Dubai restaurants?", a: "Commercial kitchens in the UAE are required to have approved fire protection for cooking operations, and Civil Defence approval for restaurant fit-outs normally includes a UL-300 hood suppression system. We confirm the exact requirement for your premises and activity during the survey." },
    { q: "How often must the system be maintained?", a: "Kitchen suppression systems need semi-annual inspection and maintenance by a competent company, including fusible link replacement and nozzle cap checks, plus after any discharge or appliance change. We provide maintenance contracts with records for inspection." },
    { q: "What happens after the system discharges?", a: "Do not restart cooking. The area must be cleaned, the cause investigated, and the system refilled, recharged and re-commissioned by a certified technician before the kitchen reopens. Call us for emergency refill service." },
    { q: "Can you install a system in an existing kitchen?", a: "Yes. Most of our installations are in operating or fitted kitchens. We survey the hood, appliances and duct, design nozzle coverage, and schedule installation to minimise closure time." },
    { q: "What if we change or add cooking equipment?", a: "Tell us before the change. Nozzle positions and agent quantity are designed for a specific appliance line-up; moving a fryer or adding a grill without updating the system can leave it unprotected and fail inspection." },
    { q: "Do you cover hotels and central kitchens?", a: "Yes, from single cafe hoods to hotel and central production kitchens with multiple hoods. We also maintain systems installed by other manufacturers, subject to parts availability." },
    { q: "Do you provide Civil Defence approval with installation?", a: "Yes. Design drawings, submission and inspection support are available as part of the package, together with fire alarm and extinguisher requirements for the premises." },
  ],
  related: [
    { label: "Civil Defence drawings and approval", href: "/services/designing-drawing-civil-defence-approval" },
    { label: "Fire extinguisher refilling and testing", href: "/services/fire-extinguisher-refilling" },
    { label: "Fire alarm and fire fighting AMC", href: "/services/annual-maintenance-contract" },
    { label: "Project: Farsi Restaurant kitchen suppression", href: "/projects/farsi-restaurant" },
    { label: "Shop kitchen fire safety supplies on LockShield Cart", href: "https://www.lockshieldcart.com/" },
  ],
};

const PRODUCTS: ServicePageContent = {
  heading: "Fire System Products Supply in Dubai & UAE",
  seoTitle: "Fire Equipment Supplier Dubai, UAE",
  seoDescription:
    "Certified fire equipment supply in Dubai and the UAE: alarm panels, detectors, extinguishers, hose reels, valves and emergency lights.",
  answer:
    "Lock Shield supplies certified fire fighting and fire alarm equipment across Dubai, Abu Dhabi, Sharjah and all other emirates: UL listed and FM approved alarm panels and detectors, fire extinguishers, hose reels, landing valves, sprinkler heads, emergency and exit lights, and central battery systems. Supply can include installation, testing and Civil Defence documentation, so equipment arrives compliant, not just delivered.",
  sections: [
    {
      heading: "Equipment we supply",
      layout: "cards",
      items: [
        { term: "Fire alarm panels and devices", text: "UL listed and FM approved conventional and addressable panels, optical smoke and heat detectors, manual call points, sounders and beacons." },
        { term: "Fire extinguishers", text: "CO2, dry chemical powder, foam, water and wet chemical extinguishers, plus wall brackets, cabinets and signage." },
        { term: "Hose reels and landing valves", text: "Fire hose reels, landing valves, breeching inlets, fire hoses, hydrants and cabinets for building fire fighting systems." },
        { term: "Sprinkler system parts", text: "Sprinkler heads (pendent, upright and sidewall), valves, flow switches, gauges and fire rated cables." },
        { term: "Emergency and exit lighting", text: "Certified emergency lights, exit signs and central battery systems for escape routes." },
        { term: "Suppression system parts", text: "FM-200 and kitchen suppression cylinders, nozzles, fusible links, release controls and detection for special hazard systems." },
      ],
    },
    {
      heading: "Supply with compliance, not just delivery",
      layout: "steps",
      items: [
        { term: "Requirement review", text: "Send your BOQ, approved drawings or equipment list. We check compatibility with your existing systems before quoting." },
        { term: "Certified sourcing", text: "Genuine equipment from approved manufacturers, with certificates and datasheets for consultant and Civil Defence approval." },
        { term: "Delivery across the UAE", text: "Delivery to site in Dubai and other emirates, scheduled around your project programme." },
        { term: "Installation and testing", text: "Optional installation, testing and commissioning by our own engineers, so supplied equipment is proven working." },
        { term: "Documentation and AMC", text: "Test certificates and as-built records for handover, with annual maintenance available from day one." },
      ],
    },
    {
      heading: "Who we supply",
      layout: "checks",
      items: [
        { text: "Fit-out and MEP contractors who need certified equipment fast" },
        { text: "Facility management companies maintaining multiple buildings" },
        { text: "Hotels, restaurants, hospitals, schools and retail operators" },
        { text: "Warehouse and factory owners replacing failed or expired equipment" },
        { text: "Building owners upgrading systems after a Civil Defence inspection" },
      ],
    },
    {
      heading: "What affects equipment prices",
      layout: "checks",
      items: [
        { text: "Brand and certification required by the consultant or Civil Defence approval" },
        { text: "Quantity and whether it is a project order or urgent replacement" },
        { text: "Compatibility with existing panels and systems on site" },
        { text: "Delivery location and whether installation/testing is included" },
        { text: "Warranty and maintenance requirements" },
      ],
    },
  ],
  faqs: [
    { q: "Do you supply equipment without installation?", a: "Yes. Supply-only orders are welcome for contractors and facility teams with their own installers. We still provide certificates and datasheets, and can test and commission equipment installed by others." },
    { q: "Is your equipment Civil Defence approved?", a: "We supply certified equipment from approved manufacturers, selected to match your approved drawings and consultant requirements. Share the approval documents and we will match the specification exactly." },
    { q: "Can you match equipment to our existing fire alarm panel?", a: "Usually yes. Tell us the panel brand and model and the devices you need; addressable devices must be protocol-compatible, and we confirm that before quoting so nothing arrives unusable." },
    { q: "Do you keep stock in Dubai?", a: "Common items such as extinguishers, detectors, call points, hose reels and emergency lights are stocked or available at short notice. Project quantities are scheduled with the manufacturer. Ask us for current availability with your list." },
    { q: "Can we buy extinguishers and have them serviced by you?", a: "Yes. Supplied extinguishers can be added to our refilling and maintenance programme, with service tags and records from the first day." },
    { q: "Do you deliver outside Dubai?", a: "Yes, across Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah. Delivery cost and timing depend on order size and location and are confirmed in the quotation." },
    { q: "How do we get a quotation?", a: "Send your equipment list, BOQ or approved drawings through the quote form, WhatsApp or email. We reply with a written quotation including brand, certification and delivery terms." },
  ],
  related: [
    { label: "Fire extinguisher refilling and testing", href: "/services/fire-extinguisher-refilling" },
    { label: "Fire alarm installation", href: "/services/fire-alarm-installation" },
    { label: "Fire alarm and fire fighting AMC", href: "/services/annual-maintenance-contract" },
    { label: "Civil Defence drawings and approval", href: "/services/designing-drawing-civil-defence-approval" },
    { label: "Browse fire safety equipment on LockShield Cart", href: "https://www.lockshieldcart.com/" },
    { label: "Shop fire extinguishers on LockShield Cart", href: "https://www.lockshieldcart.com/product-category/fire-extinguishers/" },
  ],
};

const SERVICE_PAGES: ReadonlyMap<string, ServicePageContent> = new Map([
  ["annual-maintenance-contract", AMC],
  ["fire-alarm-installation", FIRE_ALARM],
  ["fm-200-special-systems", FM200],
  ["fire-extinguisher-refilling", EXTINGUISHER],
  ["designing-drawing-civil-defence-approval", DCD_APPROVAL],
  ["kitchen-fire-suppression-systems", KITCHEN],
  ["fire-system-products-supply", PRODUCTS],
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

/** Gas suppression articles that lead to the FM-200 page. */
const FM200_POSTS: ReadonlySet<string> = new Set([
  "protecting-data-centers-fm-200-clean-agent-suppression",
  "suppression-and-special-hazard-systems",
]);

/** Extinguisher articles that lead to the refilling page. */
const EXTINGUISHER_POSTS: ReadonlySet<string> = new Set([
  "choosing-the-right-extinguisher-for-oil-and-gas-facilities",
  "fire-extinguisher-types",
  "your-guide-to-fire-safety-and-fire-extinguishers",
]);

/** Approval articles that lead to the Civil Defence approval page. */
const DCD_POSTS: ReadonlySet<string> = new Set([
  "how-to-get-dcd-approval-for-restaurants-and-other-fit-outs-in-uae",
  "understanding-dubai-civil-defence-approval-commercial-fitouts",
]);

export function relatedServiceForPost(slug: string): { label: string; href: string } | null {
  if (AMC_POSTS.has(slug)) return { label: AMC.heading, href: "/services/annual-maintenance-contract" };
  if (FIRE_ALARM_POSTS.has(slug)) return { label: FIRE_ALARM.heading, href: "/services/fire-alarm-installation" };
  if (FM200_POSTS.has(slug)) return { label: FM200.heading, href: "/services/fm-200-special-systems" };
  if (EXTINGUISHER_POSTS.has(slug)) return { label: EXTINGUISHER.heading, href: "/services/fire-extinguisher-refilling" };
  if (DCD_POSTS.has(slug)) return { label: DCD_APPROVAL.heading, href: "/services/designing-drawing-civil-defence-approval" };
  return null;
}
