export const businessPhone = "7984309472";
export const businessCallPhone = "8799313130";
export const businessAddress = "Shop No. 10, Darsan Shaping, Silvassa Road, Dungra, Vapi, Gujarat - 396195.";
export const services = ["Manufacturing", "Sales", "Repair", "Spare Parts", "AMC"] as const;
export type Service = (typeof services)[number];

export function whatsappLink(topic?: string) {
  const message = topic
    ? `Hello KRUSHNAM ENTERPRISES, I am interested in ${topic}. Please contact me.`
    : "Hello KRUSHNAM ENTERPRISES, I am interested in your air compressor products and services. Please contact me.";
  return `https://wa.me/917984309472?text=${encodeURIComponent(message)}`;
}

export const mapsQuery = encodeURIComponent(businessAddress);
export const directionsLink = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

export function whatsappEnquiryLink(enquiry: {
  name: string; phone: string; email: string; service: string; message: string;
}) {
  const message = [
    "Hello KRUSHNAM ENTERPRISES, I would like to enquire.",
    "",
    `Full Name: ${enquiry.name}`,
    `Phone Number: ${enquiry.phone}`,
    `Email: ${enquiry.email || "Not provided"}`,
    `Service Required: ${enquiry.service}`,
    "",
    `Message: ${enquiry.message}`,
  ].join("\n");
  return `https://wa.me/917984309472?text=${encodeURIComponent(message)}`;
}
