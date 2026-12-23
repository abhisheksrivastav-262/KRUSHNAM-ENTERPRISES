export type PagePath =
  | "/gallery" | "/products/air-dryers" | "/products/air-receiver-tanks" | "/about" | "/services" | "/products" | "/products/industrial-air-compressors"
  | "/products/screw-air-compressors" | "/products/reciprocating-air-compressors"
  | "/products/spare-parts" | "/services/manufacturing" | "/services/sales"
  | "/services/repair-maintenance" | "/services/air-dryer-service" | "/services/amc" | "/contact";

export type ContentPage = {
  path: PagePath;
  title: string;
  eyebrow: string;
  intro: string;
  image: string;
  alt: string;
  sections: { title: string; text: string }[];
  applications: string[];
  topic: string;
};

export const products: ContentPage[] = [
  {
    path: "/products/industrial-air-compressors", title: "Industrial Air Compressors",
    eyebrow: "Product range", image: "/products/industrial-compressor.jpg", alt: "Industrial compressor enclosure",
    intro: "Explore compressed air equipment for manufacturing facilities and industrial operations.",
    topic: "industrial air compressors",
    sections: [
      { title: "Application-led selection", text: "Discuss your air demand, operating pattern and installation space with our team to identify suitable equipment." },
      { title: "Equipment considerations", text: "Operating hours, available space and the needs of downstream equipment all inform category selection." },
      { title: "Lifecycle support", text: "Connect with us for servicing, spare parts and maintenance planning throughout equipment ownership." },
    ],
    applications: ["Manufacturing facilities", "Production workshops", "Industrial utilities"],
  },
  {
    path: "/products/screw-air-compressors", title: "Screw Air Compressors",
    eyebrow: "Product range", image: "/screw-compressor.jpg", alt: "Blue screw compressor assembly",
    intro: "Discuss screw compressor options for applications that need sustained compressed air supply.",
    topic: "screw air compressors",
    sections: [
      { title: "Continuous air requirements", text: "Screw compressors are an option to consider for sustained demand. Selection depends on your duty cycle and application." },
      { title: "Selection considerations", text: "Share your operating schedule and air demand so the team can discuss suitable screw compressor options." },
      { title: "Equipment support", text: "Ask about servicing, replacement components and maintenance planning for your compressor." },
    ],
    applications: ["Production lines", "Industrial workshops", "Continuous air applications"],
  },
  {
    path: "/products/reciprocating-air-compressors", title: "Reciprocating Air Compressors",
    eyebrow: "Product range", image: "/products/blue-piston-compressor.jpg", alt: "Reciprocating air compressor",
    intro: "Explore piston compressor options for workshops and intermittent compressed air requirements.",
    topic: "reciprocating air compressors",
    sections: [
      { title: "Workshop applications", text: "Reciprocating compressors can suit intermittent air use. Share the tools and processes you operate to discuss your requirements." },
      { title: "Operating pattern", text: "Consider how often your air tools run and whether demand is intermittent when discussing a compressor." },
      { title: "Maintenance support", text: "Our team can discuss inspection, servicing and replacement parts for your equipment." },
    ],
    applications: ["General workshops", "Maintenance facilities", "Intermittent air tools"],
  },
  {
    path: "/products/spare-parts", title: "Air Compressor Spare Parts",
    eyebrow: "Product range", image: "/products/compressor-filters.jpg", alt: "Oil, air and separator filters",
    intro: "Find support for compressor components and replacement parts used in maintenance and repair.",
    topic: "air compressor spare parts",
    sections: [
      { title: "Parts identification", text: "Share your compressor model and the component details when enquiring so our team can help identify the relevant part." },
      { title: "Compatibility information", text: "Include the equipment identification and any available part reference when requesting a replacement." },
      { title: "Maintenance components", text: "Enquire about filters and other replacement components needed for your maintenance work." },
    ],
    applications: ["Scheduled servicing", "Component replacement", "Repair planning"],
  },
  {
    path: "/products/air-dryers", title: "Air Dryers",
    eyebrow: "Product range", image: "/products/air-dryer.jpg", alt: "Blue industrial air dryer",
    intro: "Enquire about air dryer sales and servicing for compressed air systems.",
    topic: "air dryer sales and service",
    sections: [
      { title: "Air dryer sales", text: "Discuss dryer selection based on your compressor and operating requirements." },
      { title: "Service support", text: "Contact our team to discuss dryer inspection, servicing and maintenance needs." },
    ],
    applications: ["Industrial compressed air", "Production workshops", "Plant utilities"],
  },
  {
    path: "/products/air-receiver-tanks", title: "Air Receiver Tanks",
    eyebrow: "Product range", image: "/products/air-receiver-tank.jpg", alt: "Vertical air receiver tank",
    intro: "Enquire about air receiver tanks from 100 to 3,000 liters.",
    topic: "air receiver tanks from 100 to 3,000 liters",
    sections: [
      { title: "Capacity range", text: "Air receiver tanks are available for enquiry in the 100 to 3,000 liter range." },
      { title: "Selection assistance", text: "Share your air demand and installation requirements to discuss a suitable receiver tank." },
    ],
    applications: ["Compressed air storage", "Industrial workshops", "Plant utilities"],
  },
];

export const servicePages: ContentPage[] = [
  {
    path: "/services/manufacturing", title: "Air Compressor Manufacturing", eyebrow: "Our services",
    image: "/workshop.jpg", alt: "Industrial compressor assembly workshop",
    intro: "Discuss air compressor manufacturing solutions around the needs of your industrial operation.",
    topic: "air compressor manufacturing",
    sections: [
      { title: "Manufacturing solutions", text: "We discuss application needs, operating conditions and equipment requirements before planning a solution." },
      { title: "Application review", text: "Discuss how the compressor will be used, the operating environment and the space available for installation." },
      { title: "Quality approach", text: "Our approach focuses on equipment suitability, component considerations and support over the operating life." },
    ],
    applications: ["Industrial production", "Workshop operations", "Plant utilities"],
  },
  {
    path: "/services/sales", title: "Air Compressor Sales", eyebrow: "Our services",
    image: "/compressors-display.jpg", alt: "Air compressors on display",
    intro: "Get help exploring compressor categories and selecting equipment for your operation.",
    topic: "air compressor sales",
    sections: [
      { title: "Explore the range", text: "Discuss industrial, screw and reciprocating compressors with our team." },
      { title: "Enquiry preparation", text: "Share your current equipment, operating hours and air requirements to help frame the selection discussion." },
      { title: "Selection assistance", text: "Tell us about your application, operating schedule and available space to guide the conversation." },
    ],
    applications: ["Manufacturing", "Workshops", "Industrial facilities"],
  },
  {
    path: "/services/repair-maintenance", title: "Repair & Maintenance", eyebrow: "Our services",
    image: "/screw-compressor.jpg", alt: "Compressor motor and internal components",
    intro: "Enquire about compressor inspection, servicing and repair support for your equipment.",
    topic: "air compressor repair and maintenance",
    sections: [
      { title: "Inspection and servicing", text: "Share the symptoms and equipment details so the team can discuss an appropriate inspection." },
      { title: "Maintenance planning", text: "Discuss recurring maintenance needs and the work required to keep your equipment serviced." },
      { title: "Repair and parts support", text: "Discuss repair needs, replacement components and ongoing maintenance options." },
    ],
    applications: ["Equipment inspection", "Repair enquiries", "Maintenance planning"],
  },
  {
    path: "/services/amc", title: "Annual Maintenance Contract", eyebrow: "Maintenance support",
    image: "/workshop.jpg", alt: "Compressor workshop assembly floor",
    intro: "Plan regular compressor maintenance with an annual maintenance contract consultation.",
    topic: "an annual maintenance contract (AMC)",
    sections: [
      { title: "Why regular maintenance matters", text: "Scheduled checks help identify maintenance needs and support consistent equipment operation." },
      { title: "Plan the consultation", text: "Provide your compressor details and operating schedule when requesting an AMC discussion." },
      { title: "Discuss service coverage", text: "Coverage depends on your equipment and operating needs. Discuss inspection schedules, servicing and parts with our team." },
    ],
    applications: ["Planned inspections", "Service scheduling", "Maintenance consultations"],
  },
  {
    path: "/services/air-dryer-service", title: "Air Dryer Sales & Service", eyebrow: "Our services",
    image: "/products/air-dryer.jpg", alt: "Blue industrial air dryer",
    intro: "Discuss air dryer sales, servicing and maintenance for your compressed air system.",
    topic: "air dryer sales and service",
    sections: [
      { title: "Air dryer sales", text: "Share your compressor and air requirements to discuss suitable dryer options." },
      { title: "Dryer servicing", text: "Contact us with your dryer model and maintenance requirements to discuss service support." },
    ],
    applications: ["Industrial air systems", "Manufacturing facilities", "Workshop air supply"],
  },
];

export const informationPages: { path: PagePath; title: string; description: string }[] = [
  { path: "/about", title: "About Us", description: "Learn about KRUSHNAM ENTERPRISES and our air compressor manufacturing and service work in Vapi." },
  { path: "/products", title: "Products", description: "Explore industrial, screw and reciprocating air compressors and spare parts." },
  { path: "/contact", title: "Contact Us", description: "Contact KRUSHNAM ENTERPRISES in Vapi for compressor sales, service, parts and AMC enquiries." },
];

export function pageHead(title: string, description: string, path: string) {
  const fullTitle = `${title} | KRUSHNAM ENTERPRISES`;
  return {
    meta: [
      { title: fullTitle }, { name: "description", content: description },
      { property: "og:title", content: fullTitle }, { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}
