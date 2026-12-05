/**
 * Fixed copy for the site. Everything here comes from the current menukcranes.com site
 * or the approved relaunch plan. No figures or invented claims.
 */

export const brandBlurbs = {
  kato: "High-performance Kato cranes designed for demanding lifting operations and construction projects.",
  tadano: "Reliable, efficient Tadano cranes engineered for performance across a wide range of lifting work.",
  kobelco: "Kobelco machinery built for durability and productivity on every project.",
} as const;

export const whyMenuk = [
  { title: "Direct imports from Japan", text: "Every crane is sourced in Japan and imported by our own team, so you know where the machine comes from." },
  { title: "Kato, Tadano and Kobelco", text: "We focus on three trusted Japanese brands that operators and mechanics in Sri Lanka know well." },
  { title: "Inspect before you buy", text: "See the crane in person, discuss the specifications, and ask for extra photos, videos and technical information." },
  { title: "Spare parts and support", text: "Genuine spare parts and ongoing technical support keep your crane working after the sale." },
] as const;

export const importSteps = [
  { title: "Tell us what you need", text: "Share the lifting work, site conditions and budget. We help you choose the right crane." },
  { title: "We source it in Japan", text: "We find a suitable Kato, Tadano or Kobelco crane and check its condition before purchase." },
  { title: "Shipping and clearance", text: "We handle shipping to Sri Lanka and the import process, and keep you updated on arrival." },
  { title: "Inspection and handover", text: "Inspect the crane at our yard, then take delivery with its documents and our after-sales support." },
] as const;

/** The four questions and answers from the current site. Add more once Menuk confirms the answers. */
export const faqs = [
  {
    q: "Do you import genuine Japanese cranes?",
    a: "Yes. We import cranes from Kato, Tadano and Kobelco, and select each crane for reliability, performance and long-term value.",
  },
  {
    q: "How do I choose the right crane for my project?",
    a: "Our experienced team will help you select the most suitable crane based on your lifting capacity, project needs, working environment and budget.",
  },
  {
    q: "Can I inspect the crane before purchasing?",
    a: "Yes. You are welcome to inspect the crane and discuss the specifications with us. We can also send extra photos, videos and technical information.",
  },
  {
    q: "Do you provide spare parts and after-sales support?",
    a: "Yes. We supply genuine spare parts and provide ongoing support after your purchase.",
  },
] as const;

export const services = [
  {
    id: "import-on-order",
    image: "serviceImportOnOrder",
    title: "Import on order",
    text: "Can't find the crane you need in our stock? Tell us the brand, model or capacity and we will look for it in Japan for you.",
    points: ["Sourcing of Kato, Tadano and Kobelco cranes", "Condition checked before purchase", "Updates from purchase to arrival"],
  },
  {
    id: "inspection",
    image: "serviceInspection",
    title: "Pre-delivery inspection",
    text: "Every crane can be inspected at our yard before you buy, with our team on hand to walk you through it.",
    points: ["Inspect the crane in person", "Discuss specifications with our team", "Extra photos and videos on request"],
  },
  {
    id: "handover",
    image: "serviceHandover",
    title: "Delivery and handover",
    text: "We prepare the crane and its documents for handover so you can put it to work.",
    points: ["Import documents", "Handover at our yard", "Guidance on next steps"],
  },
  {
    id: "after-sales",
    image: "serviceAfterSales",
    title: "After-sales and spare parts",
    text: "Genuine spare parts and technical support to keep your crane running after the sale.",
    points: ["Genuine spare parts", "Technical support", "Parts enquiries by photo or part number"],
  },
  {
    id: "operator-guidance",
    image: "serviceOperatorGuidance",
    title: "Operator guidance",
    text: "Practical guidance on the controls and safety systems of the crane you buy.",
    points: ["Controls and safety systems", "Daily checks", "Support by phone and WhatsApp"],
  },
] as const;

export const partCategories = [
  { title: "Filters", image: "partsFilters", text: "Oil, fuel, air and hydraulic filters." },
  { title: "Hydraulics", image: "partsHydraulics", text: "Pumps, cylinders, seals, hoses and valves." },
  { title: "Wire rope", image: "partsWireRope", text: "Hoist and boom wire rope." },
  { title: "Engine parts", image: "partsEngine", text: "Engine components and service parts." },
  { title: "Electrical", image: "partsElectrical", text: "Sensors, switches, lighting and wiring." },
  { title: "Tyres", image: "partsTyres", text: "Tyres for rough terrain and truck cranes." },
] as const;
