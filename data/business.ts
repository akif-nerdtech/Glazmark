export const BUSINESS_INFO = {
  name: "Glazmark Fenestration",
  slogan: "From Exterior Envelope to Interior Elegance.",
  phones: [
    {
      display: "+91 89836 31496",
      href: "tel:+918983631496",
      schemaTelephone: "+91-8983631496",
    },
    {
      display: "+91 94233 88755",
      href: "tel:+919423388755",
      schemaTelephone: "+91-9423388755",
    },
  ],
  // ponytail: assumes WhatsApp is on the primary number; change here if not.
  whatsapp: "918983631496",
  email: "glazmark.fenes@gmail.com",
  address: {
    streetAddress: "7, Akash Appt-1, Near Kamal Nagar",
    area: "Kamatwade",
    locality: "Nashik",
    region: "Maharashtra",
    postalCode: "422008",
    country: "IN",
  },
} as const;

export const BUSINESS_STREET_ADDRESS = `${BUSINESS_INFO.address.streetAddress}, ${BUSINESS_INFO.address.area}`;

export const BUSINESS_ADDRESS = [
  BUSINESS_STREET_ADDRESS,
  `${BUSINESS_INFO.address.locality} ${BUSINESS_INFO.address.postalCode}`,
].join(", ");

export const BUSINESS_PHONE_SUMMARY = BUSINESS_INFO.phones
  .map((phone) => phone.display)
  .join(" or ");

export const whatsappHref = (topic?: string) =>
  `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
    topic
      ? `Hi, I'm interested in ${topic}.`
      : "Hi, I'd like to enquire about your services.",
  )}`;
