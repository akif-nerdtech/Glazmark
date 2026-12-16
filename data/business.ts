export const BUSINESS_INFO = {
  name: "GLAZMARK",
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
  email: "sales@glazmark.com",
  facebook: "https://www.facebook.com/share/1ckxkRtPL5/",
  instagram: "https://www.instagram.com/glazmarkfenestration/",
  // Only the city is published (no street address).
  address: {
    locality: "Nashik",
    region: "Maharashtra",
    country: "IN",
  },
} as const;

/** Maharashtra regions and cities we take projects in. Office stays Nashik-only (see address). */
export const SERVICE_REGIONS = [
  {
    region: "Nashik & North Maharashtra",
    cities: ["Nashik", "Malegaon", "Sinnar", "Igatpuri", "Dhule", "Jalgaon", "Nandurbar"],
  },
  {
    region: "Mumbai Metropolitan Region",
    cities: ["Mumbai", "Thane", "Navi Mumbai", "Kalyan-Dombivli", "Vasai-Virar", "Panvel", "Palghar"],
  },
  {
    region: "Pune & Western Maharashtra",
    cities: ["Pune", "Pimpri-Chinchwad", "Ahilyanagar (Ahmednagar)", "Shirdi", "Satara", "Sangli", "Kolhapur", "Solapur"],
  },
  {
    region: "Marathwada",
    cities: ["Chhatrapati Sambhajinagar (Aurangabad)", "Jalna", "Beed", "Latur", "Nanded", "Dharashiv (Osmanabad)"],
  },
  {
    region: "Vidarbha",
    cities: ["Nagpur", "Amravati", "Akola", "Wardha", "Chandrapur", "Yavatmal"],
  },
  {
    region: "Konkan",
    cities: ["Raigad", "Alibag", "Ratnagiri", "Sindhudurg"],
  },
] as const;

export const SERVICE_CITIES = SERVICE_REGIONS.flatMap((r) => r.cities);

export const SERVICE_AREA_SAMPLE =
  "Mumbai, Thane, Navi Mumbai, Pune, Chhatrapati Sambhajinagar (Aurangabad), Nagpur and Kolhapur";

export const BUSINESS_ADDRESS = `${BUSINESS_INFO.address.locality}, ${BUSINESS_INFO.address.region}`;

export const BUSINESS_PHONE_SUMMARY = BUSINESS_INFO.phones
  .map((phone) => phone.display)
  .join(" or ");

export const whatsappHref = (topic?: string) =>
  `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
    topic
      ? `Hi, I'm interested in ${topic}.`
      : "Hi, I'd like to enquire about your services.",
  )}`;
