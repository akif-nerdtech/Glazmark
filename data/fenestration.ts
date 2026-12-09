export interface FeatureItem {
  title: string;
  description: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  whatIsTitle: string;
  whatIsDescription: string;
  featuresHeading: string;
  features: FeatureItem[];
  applicationsList: string[];
  projectTypes: string;
  faqs: AccordionItem[];
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  label: string;
  image: string;
  imageAlt: string;
}

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "facade",
    eyebrow: "GLAZMARK FENESTRATION · NASHIK",
    heading: "Glass Facade, Railing & Partition Solutions in Nashik",
    description:
      "From Exterior Envelope to Interior Elegance. Precision solutions for residential and commercial projects.",
    primaryCta: "Get Consultation",
    secondaryCta: "Explore Products",
    label: "Glass Facade & ACP Work",
    image: "/images/hero-facade.jpg",
    imageAlt:
      "Commercial building exterior with blue structural glass curtain wall facade",
  },
  {
    id: "wardrobe",
    eyebrow: "GLAZMARK FENESTRATION · NASHIK",
    heading: "Glass Facade, Railing & Partition Solutions in Nashik",
    description:
      "From Exterior Envelope to Interior Elegance. Precision solutions for residential and commercial projects.",
    primaryCta: "Get Consultation",
    secondaryCta: "Explore Products",
    label: "Wardrobe Profile Door",
    image: "/images/product-wardrobe.jpg",
    imageAlt:
      "Modern walk-in wardrobe featuring sleek dark aluminium-framed glass profile doors",
  },
  {
    id: "partition",
    eyebrow: "GLAZMARK FENESTRATION · NASHIK",
    heading: "Glass Facade, Railing & Partition Solutions in Nashik",
    description:
      "From Exterior Envelope to Interior Elegance. Precision solutions for residential and commercial projects.",
    primaryCta: "Get Consultation",
    secondaryCta: "Explore Products",
    label: "Slim Glass Partitions",
    image: "/images/hero-partition.jpg",
    imageAlt:
      "Modern corporate conference room with floor-to-ceiling slim framed glass partitions",
  },
  {
    id: "railing",
    eyebrow: "GLAZMARK FENESTRATION · NASHIK",
    heading: "Glass Facade, Railing & Partition Solutions in Nashik",
    description:
      "From Exterior Envelope to Interior Elegance. Precision solutions for residential and commercial projects.",
    primaryCta: "Get Consultation",
    secondaryCta: "Explore Products",
    label: "Premium Glass Railings",
    image: "/images/hero-railing.jpg",
    imageAlt:
      "Luxury balcony terrace with frameless glass railing balustrade at golden hour",
  },
  {
    id: "shower",
    eyebrow: "GLAZMARK FENESTRATION · NASHIK",
    heading: "Glass Facade, Railing & Partition Solutions in Nashik",
    description:
      "From Exterior Envelope to Interior Elegance. Precision solutions for residential and commercial projects.",
    primaryCta: "Get Consultation",
    secondaryCta: "Explore Products",
    label: "Bathroom Shower Cubicles",
    image: "/images/product-shower.jpg",
    imageAlt:
      "Modern luxury bathroom with frameless toughened glass shower cubicle",
  },
  {
    id: "mesh",
    eyebrow: "GLAZMARK FENESTRATION · NASHIK",
    heading: "Glass Facade, Railing & Partition Solutions in Nashik",
    description:
      "From Exterior Envelope to Interior Elegance. Precision solutions for residential and commercial projects.",
    primaryCta: "Get Consultation",
    secondaryCta: "Explore Products",
    label: "Pleated Mosquito Mesh",
    image: "/images/product-mesh.jpg",
    imageAlt:
      "Modern sliding patio door fitted with pleated mosquito mesh screen",
  },
  {
    id: "grill",
    eyebrow: "GLAZMARK FENESTRATION · NASHIK",
    heading: "Glass Facade, Railing & Partition Solutions in Nashik",
    description:
      "From Exterior Envelope to Interior Elegance. Precision solutions for residential and commercial projects.",
    primaryCta: "Get Consultation",
    secondaryCta: "Explore Products",
    label: "Invisible Grills",
    image: "/images/product-grill.jpg",
    imageAlt:
      "Residential apartment balcony fitted with vertical stainless steel invisible safety grills",
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "glass-facade-acp",
    slug: "glass-facade-acp-work-nashik",
    metaTitle: "Glass Facade & ACP Work in Nashik | Glazmark",
    metaDescription:
      "Curtain walls, structural glazing and aluminium composite panel cladding for building exteriors. Nashik.",
    title: "Glass Facade & ACP Work",
    shortDescription:
      "Curtain walls, structural glazing and aluminium composite panel cladding for building exteriors.",
    image: "/images/card-facade.jpg",
    imageAlt:
      "Modern commercial building exterior featuring structural glass facade and architectural cladding",
    whatIsTitle: "What is glass facade and ACP work?",
    whatIsDescription:
      "A glass facade is an outer wall of glass held by an aluminium framing system. ACP work clads a building with aluminium composite panels. Together they give a clean, modern exterior that protects the structure from weather.",
    featuresHeading: "Why choose glass facade & ACP work",
    features: [
      {
        title: "Daylight",
        description: "Large glazed areas bring natural light inside.",
      },
      {
        title: "Weather shield",
        description: "Sealed panels protect the wall behind from rain and sun.",
      },
      {
        title: "Light cladding",
        description: "ACP adds little load compared with stone.",
      },
      {
        title: "Design freedom",
        description: "Many glass tints and panel colours.",
      },
    ],
    applicationsList: ["Offices", "Showrooms", "Hospitals", "Commercial complexes"],
    projectTypes: "Residential and commercial",
    faqs: [
      {
        id: "facade-glass",
        question: "Which glass is used for a facade?",
        answer:
          "Toughened, laminated or double glazed units are common. The choice depends on height, heat control and safety needs.",
      },
      {
        id: "acp-exterior",
        question: "Is ACP suitable for exteriors?",
        answer:
          "Yes. Exterior-grade PVDF-coated ACP sheets resist UV fading, rain, and temperature changes for long-lasting exterior cladding.",
      },
      {
        id: "facade-price",
        question: "How is the price worked out?",
        answer:
          "Pricing depends on total sq. ft. area, glass specification (DGU or toughened), aluminium profile section, and ACP grade after site measurement.",
      },
    ],
  },
  {
    id: "wardrobe-profile-door",
    slug: "wardrobe-profile-doors-nashik",
    metaTitle: "Wardrobe Profile Door in Nashik | Glazmark",
    metaDescription:
      "Slim aluminium profile shutters with glass for modern wardrobes and walk-in closets. Nashik.",
    title: "Wardrobe Profile Door",
    shortDescription:
      "Slim aluminium profile shutters with glass for modern wardrobes and walk-in closets.",
    image: "/images/product-wardrobe.jpg",
    imageAlt:
      "Modern walk-in wardrobe featuring sleek dark aluminium-framed glass profile doors",
    whatIsTitle: "What is a wardrobe profile door?",
    whatIsDescription:
      "A wardrobe profile door is a shutter made of a slim aluminium frame with a glass or panel insert. It can be hinged or sliding, resists swelling from moisture and gives a wardrobe a light, premium look.",
    featuresHeading: "Why choose wardrobe profile door",
    features: [
      {
        title: "Slim frame",
        description: "Neat edges, less visible metal.",
      },
      {
        title: "Moisture resistant",
        description: "Aluminium does not swell or warp in damp air.",
      },
      {
        title: "Glass choices",
        description: "Clear, tinted, fluted or frosted.",
      },
      {
        title: "Made to size",
        description: "Built to your wardrobe opening.",
      },
    ],
    applicationsList: ["Bedrooms", "Walk-in closets", "Dressing rooms", "Display units"],
    projectTypes: "Residential and commercial",
    faqs: [
      {
        id: "wardrobe-hinged-sliding",
        question: "Sliding or hinged: which is better?",
        answer:
          "Sliding doors save tight space; hinged doors give full access to the wardrobe in one opening.",
      },
      {
        id: "wardrobe-existing",
        question: "Can profile doors fit an existing wardrobe?",
        answer:
          "Yes. As long as the existing wardrobe carcass is structurally sound and square, we can measure and retrofit custom profile shutters.",
      },
      {
        id: "wardrobe-clutter",
        question: "Which glass hides clutter best?",
        answer:
          "Fluted (ribbed), frosted, or dark smoked tinted glass obscures the interior while preserving a sleek reflective finish.",
      },
    ],
  },
  {
    id: "slim-glass-partitions",
    slug: "slim-glass-partitions-nashik",
    metaTitle: "Slim Glass Partitions in Nashik | Glazmark",
    metaDescription:
      "Thin-frame glass walls that divide offices and homes without blocking light. Nashik.",
    title: "Slim Glass Partitions",
    shortDescription:
      "Thin-frame glass walls that divide offices and homes without blocking light.",
    image: "/images/hero-partition.jpg",
    imageAlt:
      "Modern corporate conference room enclosed with slim dark-framed glass partitions",
    whatIsTitle: "What is a slim glass partition?",
    whatIsDescription:
      "A slim glass partition is an interior wall of glass set in a narrow aluminium frame. It separates rooms while keeping them bright and visually open, and can include sliding or swing doors.",
    featuresHeading: "Why choose slim glass partitions",
    features: [
      {
        title: "Keeps light",
        description: "Rooms stay bright and open.",
      },
      {
        title: "Saves space",
        description: "Much thinner than a masonry wall.",
      },
      {
        title: "Quick fitting",
        description: "Less dust than civil work.",
      },
      {
        title: "Door options",
        description: "Sliding, pivoted or fixed.",
      },
    ],
    applicationsList: ["Cabins", "Meeting rooms", "Kitchens", "Study areas"],
    projectTypes: "Residential and commercial",
    faqs: [
      {
        id: "partition-noise",
        question: "Do glass partitions reduce noise?",
        answer:
          "They reduce it to a degree. Thicker or laminated glass and good seals perform better.",
      },
      {
        id: "partition-safe",
        question: "Is the glass safe?",
        answer:
          "Yes. Toughened or laminated safety glass is used so panels withstand everyday office and home use safely.",
      },
      {
        id: "partition-privacy",
        question: "Can privacy be added?",
        answer:
          "Yes. Frosted films, gradient bands, fluted glass, or switchable privacy options can be integrated.",
      },
    ],
  },
  {
    id: "premium-glass-railings",
    slug: "glass-railings-nashik",
    metaTitle: "Premium Glass Railings in Nashik | Glazmark",
    metaDescription:
      "Safety glass railings for balconies, staircases and terraces with an open view. Nashik.",
    title: "Premium Glass Railings",
    shortDescription:
      "Safety glass railings for balconies, staircases and terraces with an open view.",
    image: "/images/hero-railing.jpg",
    imageAlt:
      "Luxury balcony terrace with frameless tempered glass railing balustrade at sunset",
    whatIsTitle: "What is a glass railing?",
    whatIsDescription:
      "A glass railing is a safety barrier made of toughened or laminated glass fitted with a base channel, spigots or posts. It protects balconies and staircases without blocking the view.",
    featuresHeading: "Why choose premium glass railings",
    features: [
      {
        title: "Open view",
        description: "No heavy bars in the sightline.",
      },
      {
        title: "Safety glass",
        description: "Toughened or laminated panels.",
      },
      {
        title: "Low upkeep",
        description: "Wipes clean; no repainting of posts.",
      },
      {
        title: "Fixing styles",
        description: "Channel, spigot or post mounted.",
      },
    ],
    applicationsList: ["Balconies", "Staircases", "Terraces", "Mezzanines"],
    projectTypes: "Residential and commercial",
    faqs: [
      {
        id: "railing-thickness",
        question: "Which glass thickness is used?",
        answer:
          "12 mm to laminated 13.52 mm / 17.52 mm, depending on height, span, fixing and safety.",
      },
      {
        id: "railing-children",
        question: "Are glass railings safe for children?",
        answer:
          "Yes. Toughened and laminated safety glass panels are anchored into heavy-duty channels or spigots with no climbable horizontal bars.",
      },
      {
        id: "railing-outdoors",
        question: "Do they work outdoors?",
        answer:
          "Yes. Anodized aluminium channels and SS 304/316 hardware resist rain, sun, and monsoon exposure without rusting.",
      },
    ],
  },
  {
    id: "bathroom-shower-cubicles",
    slug: "shower-cubicles-nashik",
    metaTitle: "Bathroom Shower Cubicles in Nashik | Glazmark",
    metaDescription:
      "Toughened glass enclosures that keep bathrooms dry and spacious. Nashik.",
    title: "Bathroom Shower Cubicles",
    shortDescription:
      "Toughened glass enclosures that keep bathrooms dry and spacious.",
    image: "/images/product-shower.jpg",
    imageAlt:
      "Modern luxury bathroom with frameless toughened glass shower cubicle",
    whatIsTitle: "What is a shower cubicle?",
    whatIsDescription:
      "A shower cubicle is a glass enclosure around the bathing area, usually of toughened glass with hinged or sliding doors. It keeps water contained so the rest of the bathroom stays dry.",
    featuresHeading: "Why choose bathroom shower cubicles",
    features: [
      {
        title: "Dry floor",
        description: "Separates wet and dry areas.",
      },
      {
        title: "Toughened glass",
        description: "Stronger than ordinary glass.",
      },
      {
        title: "Custom shapes",
        description: "Corner, straight or L-shaped.",
      },
      {
        title: "Quality hardware",
        description: "Hinges and handles in several finishes.",
      },
    ],
    applicationsList: ["Apartments", "Villas", "Hotels", "Renovations"],
    projectTypes: "Residential and commercial",
    faqs: [
      {
        id: "shower-small",
        question: "Can it fit a small bathroom?",
        answer:
          "Yes. Sliding doors or a single fixed panel work well where space is tight.",
      },
      {
        id: "shower-clean",
        question: "How do I clean the glass?",
        answer:
          "Wipe with a soft squeegee after use and clean periodically with a mild non-abrasive glass cleaner.",
      },
      {
        id: "shower-site",
        question: "Is a site visit needed?",
        answer:
          "Yes. We measure exact wall and floor levels after tiling is finished so the glass enclosure fits tightly.",
      },
    ],
  },
  {
    id: "pleated-mosquito-mesh",
    slug: "pleated-mosquito-mesh-nashik",
    metaTitle: "Pleated Mosquito Mesh in Nashik | Glazmark",
    metaDescription:
      "Folding insect screens for windows and doors that stack away when not in use. Nashik.",
    title: "Pleated Mosquito Mesh",
    shortDescription:
      "Folding insect screens for windows and doors that stack away when not in use.",
    image: "/images/product-mesh.jpg",
    imageAlt:
      "Modern sliding patio door fitted with pleated mosquito mesh screen",
    whatIsTitle: "What is pleated mosquito mesh?",
    whatIsDescription:
      "Pleated mosquito mesh is a folding insect screen that slides along a track on a window or door. It keeps mosquitoes out while letting air in, and folds into a narrow stack when open.",
    featuresHeading: "Why choose pleated mosquito mesh",
    features: [
      {
        title: "Fresh air",
        description: "Ventilation without insects.",
      },
      {
        title: "Space saving",
        description: "Folds into a slim side stack.",
      },
      {
        title: "Wide openings",
        description: "Suits large doors and balconies.",
      },
      {
        title: "Retrofit-friendly",
        description: "Can be added to many existing frames.",
      },
    ],
    applicationsList: ["Windows", "Balcony doors", "Kitchens", "French doors"],
    projectTypes: "Residential and commercial",
    faqs: [
      {
        id: "mesh-existing",
        question: "Can it be fitted on existing windows?",
        answer:
          "In most cases yes, if there is enough depth for the track.",
      },
      {
        id: "mesh-cleaning",
        question: "How is it cleaned?",
        answer:
          "Brush lightly with a soft vacuum nozzle or wipe gently with a damp cloth along the pleats.",
      },
      {
        id: "mesh-airflow",
        question: "Does it block airflow?",
        answer:
          "No. The fine pleated weave keeps mosquitoes and flies out while allowing steady natural cross-ventilation.",
      },
    ],
  },
  {
    id: "invisible-grills",
    slug: "invisible-grills-nashik",
    metaTitle: "Invisible Grills in Nashik | Glazmark",
    metaDescription:
      "Tensioned stainless steel cables that secure balconies without spoiling the view. Nashik.",
    title: "Invisible Grills",
    shortDescription:
      "Tensioned stainless steel cables that secure balconies without spoiling the view.",
    image: "/images/product-grill.jpg",
    imageAlt:
      "Residential apartment balcony fitted with vertical stainless steel invisible safety grills",
    whatIsTitle: "What are invisible grills?",
    whatIsDescription:
      "Invisible grills are thin tensioned stainless steel cables fixed in closely spaced lines across a balcony or window. They add fall protection while staying barely visible from a distance.",
    featuresHeading: "Why choose invisible grills",
    features: [
      {
        title: "Clear view",
        description: "Barely visible from a distance.",
      },
      {
        title: "Child and pet safety",
        description: "Close spacing helps prevent falls.",
      },
      {
        title: "Rust resistant",
        description: "Stainless steel cables.",
      },
      {
        title: "Air and light",
        description: "Nothing solid blocks the opening.",
      },
    ],
    applicationsList: [
      "High-rise balconies",
      "Windows",
      "Staircase voids",
      "Pet-friendly homes",
    ],
    projectTypes: "Residential and commercial",
    faqs: [
      {
        id: "grill-spacing",
        question: "What spacing is used?",
        answer:
          "Around 2 to 3 inches is common. Closer spacing is advised where there are small children or pets.",
      },
      {
        id: "grill-rust",
        question: "Do they rust?",
        answer:
          "No. Marine-grade SS 316 stainless steel cables with protective nylon coating resist rain and humidity without rusting.",
      },
      {
        id: "grill-emergency",
        question: "Can they be removed in an emergency?",
        answer:
          "Yes. In an emergency, the tensioned cables can be quickly cut using standard wire cutters or pliers for fire exit access.",
      },
    ],
  },
];

export const WHY_ITEMS = [
  {
    title: "Quality products",
    description: "Materials chosen for clarity, strength, and finish.",
  },
  {
    title: "Customised solutions",
    description: "Designed and sized for your opening, layout, and use.",
  },
  {
    title: "Professional installation",
    description: "Fitted neatly with attention to lines and details.",
  },
];

export const PROCESS_STEPS = [
  {
    title: "1. Enquiry",
    description: "Tell us what you need.",
  },
  {
    title: "2. Site measurement",
    description: "We check dimensions and site setup.",
  },
  {
    title: "3. Quotation",
    description: "Clear quote, scope, and timeline.",
  },
  {
    title: "4. Installation",
    description: "Clean fitting and final handover.",
  },
];

export const FAQ_ITEMS: AccordionItem[] = [
  {
    id: "services",
    question: "Which services does Glazmark Fenestration offer?",
    answer:
      "We provide glass facade and ACP work, wardrobe profile doors, slim glass partitions, glass railings, shower cubicles, pleated mosquito mesh and invisible grills.",
  },
  {
    id: "location",
    question: "Where is Glazmark Fenestration located?",
    answer:
      "We are based in Kamatwade, Nashik, Maharashtra (422008), and serve residential and commercial projects across Nashik and nearby regions.",
  },
  {
    id: "projects",
    question: "Do you handle both homes and commercial projects?",
    answer:
      "Yes. We execute custom installations for apartments, bungalows, and villas as well as commercial towers, offices, showrooms, clinics, and hospitality spaces.",
  },
  {
    id: "quotation",
    question: "How do I get a quotation?",
    answer:
      "Click Get a Quote or Send an Enquiry to share your requirements, or call our Nashik team directly to schedule a site measurement and detailed quotation.",
  },
];
