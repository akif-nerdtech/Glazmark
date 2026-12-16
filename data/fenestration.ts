import { SERVICE_AREA_SAMPLE } from "@/data/business";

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
  specs?: { label: string; value: string }[];
  /** Gallery photos, different from the main image: client-supplied project photos, enhanced (2x upscale, denoise, contrast). */
  gallery?: { src: string; alt: string }[];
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
    eyebrow: "GLAZMARK · NASHIK · MAHARASHTRA",
    heading: "A considered exterior, in glass and ACP.",
    description:
      "Facade glazing and ACP cladding planned around your building and site requirements.",
    primaryCta: "Get Consultation",
    secondaryCta: "Explore Products",
    label: "Glass Facade & ACP Work",
    image: "/images/hero-facade.jpg",
    imageAlt:
      "Commercial building exterior with blue structural glass curtain wall facade",
  },
  {
    id: "railing",
    eyebrow: "GLAZMARK · NASHIK · MAHARASHTRA",
    heading: "A clear edge for balconies and terraces.",
    description:
      "Glass railing options planned around your setting, fixing type and project needs.",
    primaryCta: "Get Consultation",
    secondaryCta: "Explore Products",
    label: "Premium Glass Railing",
    image: "/images/hero-railing.jpg",
    imageAlt:
      "Luxury balcony terrace with frameless glass railing balustrade at golden hour",
  },
  {
    id: "partition",
    eyebrow: "GLAZMARK · NASHIK · MAHARASHTRA",
    heading: "Separate a room without losing the light.",
    description:
      "Slim glass partitions for offices and homes, with layouts to suit the space.",
    primaryCta: "Get Consultation",
    secondaryCta: "Explore Products",
    label: "Slim Glass Partition",
    image: "/images/hero-partition.jpg",
    imageAlt:
      "Modern corporate conference room with floor-to-ceiling slim framed glass partitions",
  },
  {
    id: "wardrobe",
    eyebrow: "GLAZMARK · NASHIK · MAHARASHTRA",
    heading: "Wardrobe doors made to suit your space.",
    description:
      "Slim aluminium profiles with glass or panel inserts, sized for your wardrobe opening.",
    primaryCta: "Get Consultation",
    secondaryCta: "Explore Products",
    label: "Wardrobe Profile Door",
    image: "/images/product-wardrobe.jpg",
    imageAlt:
      "Modern walk-in wardrobe featuring sleek dark aluminium-framed glass profile doors",
  },
  {
    id: "shower",
    eyebrow: "GLAZMARK · NASHIK · MAHARASHTRA",
    heading: "A shower enclosure that fits your bathroom.",
    description:
      "Choose a straight, corner or L-shaped cubicle to make better use of the available space.",
    primaryCta: "Get Consultation",
    secondaryCta: "Explore Products",
    label: "Bathroom Shower Cubicles",
    image: "/images/product-shower.jpg",
    imageAlt:
      "Modern luxury bathroom with frameless toughened glass shower cubicle",
  },
  {
    id: "grill",
    eyebrow: "GLAZMARK · NASHIK · MAHARASHTRA",
    heading: "A low-profile barrier for open views.",
    description:
      "Stainless steel invisible grills add a discreet barrier to balconies and windows.",
    primaryCta: "Get Consultation",
    secondaryCta: "Explore Products",
    label: "Invisible Grills",
    image: "/images/product-grill.jpg",
    imageAlt:
      "Residential apartment balcony fitted with vertical stainless steel invisible safety grills",
  },
  {
    id: "mesh",
    eyebrow: "GLAZMARK · NASHIK · MAHARASHTRA",
    heading: "Fresh air, with a finer barrier.",
    description:
      "Pleated mesh keeps insects out and folds neatly aside when you want the opening clear.",
    primaryCta: "Get Consultation",
    secondaryCta: "Explore Products",
    label: "Pleated Mosquito Mesh",
    image: "/images/product-mesh.jpg",
    imageAlt:
      "Modern sliding patio door fitted with pleated mosquito mesh screen",
  },
];

const BASE_PRODUCTS: ProductItem[] = [
  {
    id: "glass-facade",
    slug: "glass-facade-nashik",
    metaTitle: "Glass Facade Solutions in Nashik & Maharashtra | GLAZMARK",
    metaDescription:
      "Structural glazing, curtain wall and aluminium-supported glass facades for residential and commercial buildings in Nashik and across Maharashtra.",
    title: "Glass Facade",
    shortDescription:
      "Modern glass facade systems that bring daylight, weather protection and a premium exterior to homes and commercial buildings.",
    image: "/images/card-facade.jpg",
    imageAlt:
      "Modern commercial building exterior with a structural glass facade",
    gallery: [
      {
        src: "/images/gallery/facade-1.jpg",
        alt: "Glass curtain wall office block with external aluminium louvres",
      },
      {
        src: "/images/gallery/facade-2.jpg",
        alt: "Corner office building wrapped in floor-to-ceiling structural glazing",
      },
      {
        src: "/images/gallery/facade-3.jpg",
        alt: "Curved glass curtain wall facade glowing at dusk",
      },
      {
        src: "/images/gallery/facade-4.jpg",
        alt: "Rounded glass facade on a corner building with a glazed ground floor",
      },
      {
        src: "/images/gallery/facade-5.jpg",
        alt: "Double-height spider-fitted glass wall looking out over the city",
      },
      {
        src: "/images/gallery/facade-6.jpg",
        alt: "Corner office building with blue glass curtain wall and rounded mullions",
      },
    ],
    whatIsTitle: "What is a glass facade?",
    whatIsDescription:
      "A glass facade is an exterior building envelope that uses glass panels, generally supported by aluminium framing or other engineered structural systems. We plan structural glazing, curtain wall and aluminium-supported facades with toughened, laminated, double-glazed (DGU) or solar-control / Low-E glass. Building height, wind loads, glass thickness, safety and solar exposure are evaluated before the design is finalised.",
    featuresHeading: "Key features of glass facade systems",
    features: [
      {
        title: "Modern appearance",
        description:
          "A sophisticated, premium exterior for contemporary buildings.",
      },
      {
        title: "Natural daylight",
        description:
          "Lets sunlight into interiors, depending on glass and design.",
      },
      {
        title: "Customised designs",
        description:
          "Planned to suit different architectural styles and layouts.",
      },
      {
        title: "Multiple glazing options",
        description:
          "Toughened, laminated, double-glazed and solar-control glass.",
      },
      {
        title: "Aluminium framing",
        description: "Aluminium profiles designed for facade applications.",
      },
      {
        title: "Weather protection",
        description: "Engineered systems help keep wind and rain out.",
      },
      {
        title: "Thermal performance",
        description: "Suitable glazing can improve indoor thermal comfort.",
      },
      {
        title: "Sound insulation",
        description: "The right glass build-up reduces outside noise.",
      },
      {
        title: "Homes and businesses",
        description: "For offices, showrooms, complexes and modern residences.",
      },
      {
        title: "Project-specific engineering",
        description: "System chosen to suit structure and safety standards.",
      },
    ],
    applicationsList: [
      "Commercial offices",
      "Corporate headquarters",
      "Malls & complexes",
      "Retail & auto showrooms",
      "Hotels & resorts",
      "Residential high-rises",
      "Educational institutions",
      "Hospitals",
      "Restaurants",
      "Institutional & industrial offices",
    ],
    projectTypes: "Residential, commercial and institutional",
    faqs: [
      {
        id: "facade-what",
        question: "What is a glass facade?",
        answer:
          "A glass facade is an exterior building envelope system that uses glass panels, generally supported by aluminium framing or other engineered structural systems, to create a modern building exterior.",
      },
      {
        id: "facade-types",
        question: "What are the different types of glass facade systems?",
        answer:
          "Common systems include structural glazing, curtain wall systems, stick-built systems and unitised facade systems. The appropriate system depends on building height, design, structural requirements and project budget.",
      },
      {
        id: "facade-residential",
        question: "Is a glass facade suitable for residential buildings?",
        answer:
          "Yes. Glass facades can be used in residential buildings, apartments, villas and high-rise developments, subject to appropriate structural design, safety and building requirements.",
      },
      {
        id: "facade-commercial",
        question: "Is a glass facade suitable for commercial buildings?",
        answer:
          "Yes. Glass facades are widely used in office buildings, shopping complexes, showrooms, hotels and corporate structures to create modern architectural exteriors.",
      },
      {
        id: "facade-glass",
        question: "Which type of glass is used for facade systems?",
        answer:
          "Depending on the application, options include toughened glass, laminated glass, double-glazed units and solar-control glass. Selection should be based on safety, structural and thermal performance requirements.",
      },
      {
        id: "facade-daylight",
        question: "Does a glass facade improve natural lighting?",
        answer:
          "Yes. Properly designed glass facades allow natural daylight into indoor spaces, reducing dependence on artificial lighting during daylight hours.",
      },
      {
        id: "facade-nashik",
        question: "Where can I get glass facade solutions in Nashik?",
        answer:
          "Contact GLAZMARK to discuss glass facade requirements for your residential or commercial construction project in Nashik and across Maharashtra.",
      },
    ],
  },
  {
    id: "acp-cladding",
    slug: "acp-cladding-nashik",
    metaTitle: "ACP Cladding & Panelling Work in Nashik & Maharashtra | GLAZMARK",
    metaDescription:
      "Aluminium composite panel (ACP) elevation, cladding and wall panelling for homes, shop fronts and commercial buildings in Nashik and across Maharashtra.",
    title: "ACP Cladding & Panelling",
    shortDescription:
      "Aluminium composite panel cladding for elevations, shop fronts and interior walls: modern, weather resistant and low maintenance.",
    image: "/images/product-acp.jpg",
    imageAlt:
      "Commercial building with silver aluminium composite panel (ACP) cladding and a glass curtain wall",
    gallery: [
      {
        src: "/images/gallery/acp-1.jpg",
        alt: "Grey ACP cladding with a full-height glazed front on a commercial building",
      },
      {
        src: "/images/gallery/acp-2.jpg",
        alt: "Silver and black ACP panels framing a glass curtain wall",
      },
      {
        src: "/images/gallery/acp-3.jpg",
        alt: "Multi-storey office with grey ACP bands and ribbon windows",
      },
      {
        src: "/images/gallery/acp-4.jpg",
        alt: "Wood-finish ACP cladding panels on a building exterior",
      },
      {
        src: "/images/gallery/acp-5.jpg",
        alt: "Beige ACP cladding with a glass corner and vertical louvres",
      },
      {
        src: "/images/gallery/acp-6.jpg",
        alt: "Bright orange curved ACP cladding on a modern villa",
      },
    ],
    whatIsTitle: "What is ACP (aluminium composite panel)?",
    whatIsDescription:
      "ACP is two aluminium sheets bonded to a core material, giving a lightweight yet rigid panel. It is used for building elevations, facades, shop fronts, interior wall panelling, column coverings and branding. Finishes include wooden, metallic, matte, glossy, solid colour and stone-inspired textures, subject to availability. We handle measurement, panel selection, fabrication, support framework and installation, and suggest the right thickness, finish and fixing method for your project.",
    featuresHeading: "Key features of ACP panels",
    features: [
      {
        title: "Modern appearance",
        description: "Stylish, contemporary elevations and facades.",
      },
      {
        title: "Lightweight",
        description: "Lighter than many traditional solid cladding materials.",
      },
      {
        title: "Many colours",
        description: "A wide range of colours and surface finishes.",
      },
      {
        title: "Weather resistance",
        description:
          "Exterior-grade panels withstand common outdoor conditions.",
      },
      {
        title: "Durable finish",
        description: "Quality coatings hold their appearance with simple care.",
      },
      {
        title: "Design flexibility",
        description: "Fabricated into shapes, curves, grooves and patterns.",
      },
      {
        title: "Low maintenance",
        description: "Easy-to-clean surfaces cut routine upkeep.",
      },
      {
        title: "Inside and outside",
        description: "Facades, shop fronts, walls and decorative interiors.",
      },
      {
        title: "Custom fabrication",
        description: "Cut, routed and folded to project specifications.",
      },
      {
        title: "Professional installation",
        description: "Proper framework and joints for a neat, uniform finish.",
      },
    ],
    applicationsList: [
      "Residential elevations",
      "Commercial facades",
      "Shop fronts & showrooms",
      "Office interior panelling",
      "Hotels & hospitality",
      "Column & pillar cladding",
      "Industrial buildings",
    ],
    projectTypes: "Residential, commercial and industrial",
    faqs: [
      {
        id: "acp-what",
        question: "What is ACP (aluminium composite panel)?",
        answer:
          "ACP stands for Aluminium Composite Panel. It consists of two aluminium sheets bonded to a core material and is commonly used for building facades, exterior cladding, interior wall panelling and decorative architectural applications.",
      },
      {
        id: "acp-uses",
        question: "What are the main uses of ACP sheets?",
        answer:
          "Residential building elevations, commercial building facades, shop fronts, showroom exteriors, office interiors, reception walls, column cladding and decorative partitions.",
      },
      {
        id: "acp-exterior",
        question: "Is ACP suitable for exterior building elevations?",
        answer:
          "Yes. Exterior-grade ACP panels with suitable coatings, fire performance and installation systems are commonly used for elevations. Product selection should consider weather exposure, wind loads and applicable fire-safety requirements.",
      },
      {
        id: "acp-thickness",
        question: "What thickness of ACP sheet is best for cladding?",
        answer:
          "ACP sheets are commonly available in 3 mm and 4 mm thicknesses, among other options. The right thickness and aluminium skin specification depend on the application, panel size, support structure and project requirements.",
      },
      {
        id: "acp-finishes",
        question: "Are ACP panels available in different colours and designs?",
        answer:
          "Yes. Finishes include matte, glossy, metallic, wooden and stone-inspired textures, depending on the manufacturer.",
      },
      {
        id: "acp-maintenance",
        question: "Is ACP cladding easy to maintain?",
        answer:
          "Yes. ACP panels generally need simple cleaning with suitable solutions and regular inspection of joints and fixings. Requirements depend on the finish and environmental exposure.",
      },
      {
        id: "acp-nashik",
        question: "Does GLAZMARK install ACP in Nashik?",
        answer:
          "Yes. We offer ACP cladding and panelling for residential and commercial projects in Nashik and across Maharashtra. Enquire about design options, fabrication and installation for your project.",
      },
    ],
  },
  {
    id: "aluminium-fins",
    slug: "aluminium-fins-nashik",
    metaTitle: "Aluminium Fins in Nashik & Maharashtra | GLAZMARK",
    metaDescription:
      "Architectural aluminium facade fins for sun shading, privacy and modern elevations on residential and commercial buildings in Nashik and across Maharashtra.",
    title: "Aluminium Fins",
    shortDescription:
      "Architectural aluminium fins for modern elevations, sunlight control and privacy, in custom profiles, colours and finishes.",
    image: "/images/product-fins.jpg",
    imageAlt:
      "Modern building elevation with dark vertical aluminium fins over a concrete facade",
    gallery: [
      {
        src: "/images/gallery/fins-1.jpg",
        alt: "Office block wrapped in closely spaced vertical aluminium fins",
      },
      {
        src: "/images/gallery/fins-2.jpg",
        alt: "Residential elevation with beige aluminium fin screens and a pergola",
      },
      {
        src: "/images/gallery/fins-3.jpg",
        alt: "Black vertical aluminium fins beside grey facade panels",
      },
      {
        src: "/images/gallery/fins-4.jpg",
        alt: "Tall wood-finish aluminium fin feature wall",
      },
      {
        src: "/images/gallery/fins-5.jpg",
        alt: "Wood-finish aluminium fins shading a multi-storey building",
      },
      {
        src: "/images/gallery/fins-6.jpg",
        alt: "Wood-finish vertical fins across apartment balconies",
      },
    ],
    whatIsTitle: "What are aluminium fins?",
    whatIsDescription:
      "Aluminium fins are architectural elements fixed to a building's exterior to enhance the elevation while providing solar shading, privacy and controlled natural light. We supply customised fins in different sizes, shapes, orientations and finishes, in vertical and horizontal configurations, for facades, windows, balconies and exterior feature walls. Appropriately designed and positioned fins reduce direct sunlight through windows, which can help manage indoor heat gain and improve visual comfort, depending on building orientation and design. Aluminium profiles are lightweight, corrosion resistant and need relatively little maintenance.",
    featuresHeading: "Key features of aluminium fins",
    features: [
      {
        title: "Modern architectural design",
        description: "Sleek, contemporary styling for building elevations.",
      },
      {
        title: "Sunlight control",
        description:
          "Strategically positioned fins minimise direct solar exposure.",
      },
      {
        title: "Customised profiles",
        description: "Different shapes, dimensions and profile designs.",
      },
      {
        title: "Premium aluminium",
        description: "Lightweight construction suited to architectural use.",
      },
      {
        title: "Weather resistance",
        description: "Good resistance to corrosion and outdoor conditions.",
      },
      {
        title: "Multiple finishes",
        description: "Powder-coated, anodised and wood-finish options.",
      },
      {
        title: "Vertical & horizontal",
        description: "Suits different facade concepts and shading needs.",
      },
      {
        title: "Low maintenance",
        description: "Easier upkeep than many conventional exterior materials.",
      },
      {
        title: "Design flexibility",
        description: "Integrates with glass facades, windows and cladding.",
      },
      {
        title: "Long-term performance",
        description: "Durable exterior use with suitable installation.",
      },
    ],
    applicationsList: [
      "Bungalows, homes & apartments",
      "Offices, IT parks & commercial complexes",
      "Showrooms & retail spaces",
      "Hotels, resorts & restaurants",
      "Windows & glass facades",
      "Architectural feature walls",
    ],
    projectTypes: "Residential, commercial and hospitality",
    faqs: [
      {
        id: "fins-uses",
        question: "What are aluminium fins used for?",
        answer:
          "Aluminium fins are architectural elements used to enhance building elevations, control direct sunlight, improve privacy and create modern exterior designs. They are commonly installed on residential and commercial buildings.",
      },
      {
        id: "fins-types",
        question: "What types of aluminium fins are available?",
        answer:
          "Aluminium fins are available in vertical, horizontal, rectangular, box-shaped, aerofoil and customised profiles. The selection depends on the architectural design and functional requirements.",
      },
      {
        id: "fins-exterior",
        question: "Are aluminium fins suitable for exterior applications?",
        answer:
          "Yes. Aluminium offers corrosion resistance, durability and lightweight construction. Appropriate surface treatment and installation are important for long-term performance.",
      },
      {
        id: "fins-custom",
        question: "Can aluminium fins be customised to the building design?",
        answer:
          "Yes. Dimensions, profile shapes, spacing, orientation, colours and surface finishes can all be customised to project requirements.",
      },
      {
        id: "fins-heat",
        question: "Do aluminium fins help reduce heat inside buildings?",
        answer:
          "Yes. Properly designed and positioned fins reduce direct solar radiation entering through windows, helping manage indoor heat gain and improve thermal comfort.",
      },
      {
        id: "fins-finishes",
        question: "What colours and finishes are available for aluminium fins?",
        answer:
          "Depending on the product range, options include powder-coated finishes, anodised finishes, metallic shades and wood-finish appearances. Custom colours can also be discussed.",
      },
      {
        id: "fins-price",
        question: "What is the price of aluminium fins in Nashik?",
        answer:
          "The price depends on profile dimensions, aluminium thickness, design, finish, quantity, installation requirements and project complexity. Contact GLAZMARK for a customised quotation.",
      },
      {
        id: "fins-nashik",
        question: "Where can I get aluminium fins in Nashik?",
        answer:
          "Contact GLAZMARK for customised aluminium fin solutions for residential and commercial projects in Nashik and across Maharashtra.",
      },
    ],
  },
  {
    id: "premium-glass-railings",
    slug: "glass-railings-nashik",
    metaTitle: "Premium Glass Railing in Nashik & Maharashtra | GLAZMARK",
    metaDescription:
      "Modern balcony, staircase and frameless glass railings for homes and commercial projects in Nashik and across Maharashtra. Enquire today.",
    title: "Premium Glass Railing",
    shortDescription:
      "Toughened or laminated safety glass railings for balconies, staircases and terraces, with an open view and a modern finish.",
    image: "/images/hero-railing.jpg",
    imageAlt:
      "Premium frameless glass balcony railing on a luxury terrace at sunset",
    gallery: [
      {
        src: "/images/gallery/railing-1.jpg",
        alt: "Staircase with frosted glass railing and steel handrail",
      },
      {
        src: "/images/gallery/railing-2.jpg",
        alt: "Balcony with glass railing and stainless steel top rail",
      },
      {
        src: "/images/gallery/railing-3.jpg",
        alt: "Terrace edge with frameless glass railing on spigots",
      },
      {
        src: "/images/gallery/railing-4.jpg",
        alt: "Terrace with frameless glass railing at a new home",
      },
      {
        src: "/images/gallery/railing-5.jpg",
        alt: "Glass balustrade with stainless steel handrail and standoff posts",
      },
      {
        src: "/images/gallery/railing-6.jpg",
        alt: "Staircase with black-framed glass railing and step lights",
      },
    ],
    whatIsTitle: "What is a premium glass railing?",
    whatIsDescription:
      "A premium glass railing is a modern railing system made with safety glass panels and specially designed supporting hardware. Unlike metal or concrete railings, it keeps views open and lets natural light through. We offer frameless, stainless steel and aluminium-profile systems in toughened or laminated safety glass, with clear, tinted or frosted finishes and a choice of hardware.",
    featuresHeading: "Key features of premium glass railings",
    features: [
      {
        title: "Toughened safety glass",
        description: "Strength and safety when built to applicable standards.",
      },
      {
        title: "Frameless designs",
        description: "A minimal look for contemporary spaces.",
      },
      {
        title: "High transparency",
        description: "Open views with natural light flowing through.",
      },
      {
        title: "Strong supports",
        description: "Engineered aluminium or stainless steel systems.",
      },
      {
        title: "Weather-resistant hardware",
        description: "Hardware suited to indoor and outdoor use.",
      },
      {
        title: "Custom glass",
        description: "Clear, tinted, frosted and decorative finishes.",
      },
      {
        title: "Elegant appearance",
        description: "Enhances the look of modern buildings.",
      },
      {
        title: "Easy to clean",
        description: "Smooth glass wipes clean with suitable cleaners.",
      },
      {
        title: "Mounting options",
        description: "Top-mounted, side-mounted or post-supported.",
      },
      {
        title: "Made for your site",
        description: "Designed around your layout and site needs.",
      },
    ],
    applicationsList: [
      "Balconies",
      "Staircases",
      "Terraces",
      "Commercial buildings",
      "Hotels & hospitality",
      "Luxury villas & duplexes",
    ],
    projectTypes: "Residential and commercial",
    specs: [
      {
        label: "Glass type",
        value: "Toughened / laminated safety glass",
      },
      {
        label: "Glass thickness",
        value: "10 mm, 12 mm, 15 mm or as per engineering requirements",
      },
      {
        label: "Glass finish",
        value: "Clear, tinted, frosted",
      },
      {
        label: "Railing design",
        value: "Frameless, semi-frameless, post-based",
      },
      {
        label: "Supporting material",
        value: "Stainless steel / aluminium",
      },
      {
        label: "Hardware options",
        value: "Clamps, spigots, channels, brackets",
      },
      {
        label: "Mounting options",
        value: "Top-mounted / side-mounted",
      },
      {
        label: "Application",
        value: "Indoor and outdoor",
      },
      {
        label: "Note",
        value:
          "Specifications are indicative. Final glass thickness, height, hardware and fixing are set by site conditions, applicable codes and structural engineering.",
      },
    ],
    faqs: [
      {
        id: "railing-what",
        question: "What is a premium glass railing?",
        answer:
          "A modern railing system made using safety glass panels and specially designed supporting hardware, commonly used for balconies, staircases, terraces and commercial buildings.",
      },
      {
        id: "railing-glass",
        question: "Which type of glass is best for glass railings?",
        answer:
          "Toughened and laminated safety glass are commonly used. The selection depends on the application, support system and safety requirements; for some applications laminated toughened glass may be recommended.",
      },
      {
        id: "railing-thickness",
        question: "What is the standard thickness of a glass railing?",
        answer:
          "It varies with design, height, loading and installation method. Common options are 10 mm, 12 mm and 15 mm, but the final specification must be set through engineering assessment.",
      },
      {
        id: "railing-outdoors",
        question: "Are glass railings suitable for outdoor balconies?",
        answer:
          "Yes, using suitable safety glass, corrosion-resistant hardware and properly engineered fixing systems.",
      },
      {
        id: "railing-frameless-safe",
        question: "Are frameless glass railings safe?",
        answer:
          "Yes, when designed and installed correctly with appropriate safety glass, structural supports and compliant hardware. Professional installation is essential.",
      },
      {
        id: "railing-maintenance",
        question: "How do I maintain a glass railing?",
        answer:
          "Clean regularly with a soft cloth and suitable glass cleaner, and periodically inspect fittings, fasteners and supporting components.",
      },
      {
        id: "railing-custom",
        question: "Can glass railings be customised to my building?",
        answer:
          "Yes. Systems can be tailored to balcony dimensions, staircase layouts, architectural requirements, glass finishes and hardware preferences.",
      },
      {
        id: "railing-nashik",
        question: "Where can I get premium glass railing in Nashik?",
        answer:
          "Contact GLAZMARK for customised glass railing solutions for residential and commercial projects in Nashik and across Maharashtra.",
      },
    ],
  },
  {
    id: "slim-glass-partitions",
    slug: "slim-glass-partitions-nashik",
    metaTitle: "Slim Glass Partition in Nashik & Maharashtra | GLAZMARK",
    metaDescription:
      "Slim aluminium frame glass partitions for offices, cabins and homes in Nashik and across Maharashtra. Modern space division that keeps the light.",
    title: "Slim Glass Partition",
    shortDescription:
      "Slim aluminium frame glass partitions that divide offices and homes while keeping interiors bright and open.",
    image: "/images/hero-partition.jpg",
    imageAlt:
      "Modern corporate conference room enclosed with slim dark-framed glass partitions",
    gallery: [
      {
        src: "/images/gallery/partition-1.jpg",
        alt: "Black-framed glass office cabin with frosted privacy bands",
      },
      {
        src: "/images/gallery/partition-2.jpg",
        alt: "Frameless glass partition and door for a private office",
      },
      {
        src: "/images/gallery/partition-3.jpg",
        alt: "Frosted glass double door with a decorative wave pattern",
      },
      {
        src: "/images/gallery/partition-4.jpg",
        alt: "Frameless clear glass partition dividing an open office",
      },
      {
        src: "/images/gallery/partition-5.jpg",
        alt: "Corridor of glass office partitions with frosted film stripes",
      },
      {
        src: "/images/gallery/partition-6.jpg",
        alt: "Clear glass meeting room partition with a frosted band and pull handle",
      },
    ],
    whatIsTitle: "What is a slim glass partition?",
    whatIsDescription:
      "A slim glass partition is an interior space-dividing system that uses glass panels supported by narrow aluminium profiles. It creates separate areas, such as office cabins, meeting rooms or living and dining zones, while keeping an open, modern look and letting natural light flow through. Glass options, frame finishes, sizes and configurations are chosen to suit each project.",
    featuresHeading: "Key features of slim glass partitions",
    features: [
      {
        title: "Slim aluminium frame",
        description: "Sleek profiles with minimal visual obstruction.",
      },
      {
        title: "Premium glass panels",
        description: "Glass chosen for residential or commercial use.",
      },
      {
        title: "Natural light",
        description: "Daylight flows freely between divided spaces.",
      },
      {
        title: "Modern aesthetics",
        description: "Lifts the look of contemporary interiors.",
      },
      {
        title: "Customised designs",
        description: "Panel sizes, configurations and finishes made to suit.",
      },
      {
        title: "Strong support",
        description: "Quality aluminium framing gives a stable system.",
      },
      {
        title: "Space optimisation",
        description: "Separate areas without a congested feel.",
      },
      {
        title: "Easy maintenance",
        description: "Smooth glass and aluminium are simple to clean.",
      },
      {
        title: "Versatile configurations",
        description: "Fixed partitions with compatible door options.",
      },
      {
        title: "Professional finish",
        description: "Made for premium homes and commercial spaces.",
      },
    ],
    applicationsList: [
      "Office cabins",
      "Conference & meeting rooms",
      "Living & dining areas",
      "Showrooms",
      "Hotel receptions & lounges",
      "Commercial buildings",
      "Interior design projects",
    ],
    projectTypes: "Residential and commercial",
    faqs: [
      {
        id: "partition-what",
        question: "What is a slim glass partition?",
        answer:
          "An interior space-dividing system that uses glass panels supported by narrow aluminium profiles. It creates separate areas while maintaining an open and modern appearance.",
      },
      {
        id: "partition-benefits",
        question: "What are the benefits of slim aluminium glass partitions?",
        answer:
          "A modern appearance, improved natural lighting, efficient use of space, flexible designs and easy maintenance.",
      },
      {
        id: "partition-glass",
        question: "Which glass options are available?",
        answer:
          "Depending on the system, options include clear toughened glass, laminated glass, frosted glass and tinted glass.",
      },
      {
        id: "partition-office",
        question: "Are slim glass partitions suitable for offices?",
        answer:
          "Yes. They are ideal for office cabins, conference rooms, meeting spaces, reception areas and modern commercial interiors.",
      },
      {
        id: "partition-custom",
        question: "Can slim glass partitions be customised?",
        answer:
          "Yes. Glass type, thickness, aluminium frame finish, dimensions and configuration can be selected to suit project requirements and system compatibility.",
      },
      {
        id: "partition-home",
        question: "Are slim glass partitions suitable for homes?",
        answer:
          "Absolutely. They can separate living and dining areas, create study spaces, divide kitchens and enhance contemporary home interiors.",
      },
      {
        id: "partition-maintenance",
        question: "Are slim glass partitions easy to maintain?",
        answer:
          "Yes. Regular cleaning with a suitable glass cleaner and a soft cloth keeps them looking good, and the aluminium profiles need minimal routine care.",
      },
      {
        id: "partition-nashik",
        question: "Where can I get slim glass partitions in Nashik?",
        answer:
          "Contact GLAZMARK for slim glass partition solutions for your residential or commercial project in Nashik and across Maharashtra.",
      },
    ],
  },
  {
    id: "wardrobe-profile-door",
    slug: "wardrobe-profile-doors-nashik",
    metaTitle: "Wardrobe Profile Door in Nashik & Maharashtra | GLAZMARK",
    metaDescription:
      "Slim aluminium profile shutters with glass for modern wardrobes and walk-in closets in Nashik and across Maharashtra.",
    title: "Wardrobe Profile Door",
    shortDescription:
      "Slim aluminium profile shutters with glass for modern wardrobes and walk-in closets.",
    image: "/images/product-wardrobe.jpg",
    imageAlt:
      "Modern walk-in wardrobe featuring sleek dark aluminium-framed glass profile doors",
    gallery: [
      {
        src: "/images/gallery/wardrobe-1.jpg",
        alt: "Walk-in wardrobe enclosed in black-framed smoked glass doors",
      },
      {
        src: "/images/gallery/wardrobe-2.jpg",
        alt: "Floor-to-ceiling fluted glass wardrobe doors in a bedroom",
      },
      {
        src: "/images/gallery/wardrobe-3.jpg",
        alt: "Fluted glass wardrobe shutters with long brass handles",
      },
      {
        src: "/images/gallery/wardrobe-4.jpg",
        alt: "Bronze fluted glass wardrobe doors with slim dark profiles",
      },
      {
        src: "/images/gallery/wardrobe-5.jpg",
        alt: "Textured glass wardrobe doors with slim black handles",
      },
      {
        src: "/images/gallery/wardrobe-6.jpg",
        alt: "Close-up of a woven-texture glass wardrobe door and handle",
      },
    ],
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
    applicationsList: [
      "Bedrooms",
      "Walk-in closets",
      "Dressing rooms",
      "Display units",
    ],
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
    id: "bathroom-shower-cubicles",
    slug: "shower-cubicles-nashik",
    metaTitle: "Bathroom Shower Cubicles in Nashik & Maharashtra | GLAZMARK",
    metaDescription:
      "Frameless, semi-frameless and framed glass shower cubicles for homes, hotels and commercial bathrooms in Nashik and across Maharashtra.",
    title: "Bathroom Shower Cubicles",
    shortDescription:
      "Toughened glass shower enclosures, frameless, semi-frameless or framed, that keep bathrooms dry and elegant.",
    image: "/images/product-shower.jpg",
    imageAlt:
      "Modern luxury bathroom with frameless toughened glass shower cubicle",
    gallery: [
      {
        src: "/images/gallery/shower-1.jpg",
        alt: "Frameless corner glass shower enclosure with marble walls",
      },
      {
        src: "/images/gallery/shower-2.jpg",
        alt: "Black-framed corner shower cubicle in a dark tiled bathroom",
      },
      {
        src: "/images/gallery/shower-3.jpg",
        alt: "Sliding frosted glass shower door on a barn-style track",
      },
      {
        src: "/images/gallery/shower-4.jpg",
        alt: "Black-framed square shower enclosure beside a wall-hung vanity",
      },
      {
        src: "/images/gallery/shower-5.jpg",
        alt: "Three-panel black-framed glass shower cubicle",
      },
      {
        src: "/images/gallery/shower-6.jpg",
        alt: "Frosted glass shower screen in a black frame within a stone niche",
      },
    ],
    whatIsTitle: "What is a bathroom shower cubicle?",
    whatIsDescription:
      "A bathroom shower cubicle is an enclosed bathing space made with glass panels and suitable hardware. It separates the shower from the rest of the bathroom, controls water splashes and keeps the surrounding floor comparatively dry. We offer frameless cubicles, glass shower partitions, sliding shower doors and corner enclosures in toughened safety glass, with a choice of glass finishes, hardware, opening styles and configurations to suit your layout.",
    featuresHeading: "Key features of bathroom shower cubicles",
    features: [
      {
        title: "Toughened glass",
        description: "Toughened safety glass suited to bathroom use.",
      },
      {
        title: "Frameless design",
        description: "A minimal look for contemporary bathrooms.",
      },
      {
        title: "Custom dimensions",
        description: "Made to your bathroom layout and space.",
      },
      {
        title: "Splash protection",
        description: "Keeps water within the shower area.",
      },
      {
        title: "Durable hardware",
        description: "Quality hinges, handles and brackets.",
      },
      {
        title: "Door options",
        description: "Sliding, hinged and fixed-panel configurations.",
      },
      {
        title: "Glass finishes",
        description: "Clear, frosted, tinted and more.",
      },
      {
        title: "Space optimisation",
        description: "Works in compact and spacious bathrooms.",
      },
      {
        title: "Easy maintenance",
        description: "Smooth glass is simple to keep clean.",
      },
      {
        title: "Professional installation",
        description: "Measured, fitted and finished neatly.",
      },
    ],
    applicationsList: [
      "Residential apartments",
      "Luxury villas",
      "Residential projects",
      "Hotels & resorts",
      "Commercial buildings",
      "Guest houses",
      "Spas & wellness centres",
      "Bathroom renovations",
    ],
    projectTypes: "Residential and commercial",
    faqs: [
      {
        id: "shower-what",
        question: "What is a bathroom shower cubicle?",
        answer:
          "An enclosed bathing space made with glass panels and suitable hardware. It separates the shower area from the rest of the bathroom and helps control water splashes.",
      },
      {
        id: "shower-glass",
        question: "Which glass is used for shower cubicles?",
        answer:
          "Toughened safety glass is commonly used because it offers greater impact resistance than ordinary annealed glass. Thickness is chosen according to the design, dimensions and applicable safety requirements.",
      },
      {
        id: "shower-types",
        question: "What types of glass shower cubicles are available?",
        answer:
          "Frameless, semi-frameless and fully framed cubicles, as well as sliding, hinged and corner shower enclosures.",
      },
      {
        id: "shower-custom",
        question: "Can shower cubicles be customised?",
        answer:
          "Yes. They can be tailored to bathroom dimensions, layout, glass selection, door opening style, hardware finish and design preferences.",
      },
      {
        id: "shower-small",
        question: "Are glass shower cubicles suitable for small bathrooms?",
        answer:
          "Yes. Sliding-door and corner cubicles are especially useful in compact bathrooms because they make the most of the available space.",
      },
      {
        id: "shower-clean",
        question: "Are shower cubicles easy to maintain?",
        answer:
          "Yes. Clean regularly with a soft cloth and a suitable glass cleaner, and periodically inspect hinges, seals and hardware.",
      },
      {
        id: "shower-commercial",
        question:
          "Can shower cubicles be installed in hotels and commercial buildings?",
        answer:
          "Yes. They suit hotels, resorts, guest houses, spas and other commercial projects, with design and hardware chosen for the expected usage.",
      },
      {
        id: "shower-nashik",
        question: "Where can I buy premium shower cubicles in Nashik?",
        answer:
          "Contact GLAZMARK for customised bathroom shower cubicle solutions in Nashik and across Maharashtra.",
      },
    ],
  },
  {
    id: "invisible-grills",
    slug: "invisible-grills-nashik",
    metaTitle: "Invisible Grills in Nashik & Maharashtra | GLAZMARK",
    metaDescription:
      "High-tensile stainless steel invisible grills for balconies and windows in Nashik and across Maharashtra. Safety with an unobstructed view.",
    title: "Invisible Grills",
    shortDescription:
      "High-tensile stainless steel cable grills that add balcony and window safety without blocking the view.",
    image: "/images/product-grill.jpg",
    imageAlt:
      "Residential apartment balcony fitted with vertical stainless steel invisible safety grills",
    gallery: [
      {
        src: "/images/gallery/grill-1.jpg",
        alt: "Child at a balcony protected by stainless steel invisible grills",
      },
      {
        src: "/images/gallery/grill-2.jpg",
        alt: "Apartment balcony with invisible grills and an open view",
      },
      {
        src: "/images/gallery/grill-3.jpg",
        alt: "Sit-out balcony with floor-to-ceiling invisible grill cables",
      },
      {
        src: "/images/gallery/grill-4.jpg",
        alt: "Invisible grill cables behind a sliding window",
      },
      {
        src: "/images/gallery/grill-5.jpg",
        alt: "Children at a high-rise balcony with invisible safety grills",
      },
      {
        src: "/images/gallery/grill-6.jpg",
        alt: "Invisible grills on a balcony overlooking the city at night",
      },
    ],
    whatIsTitle: "What is an invisible grill?",
    whatIsDescription:
      "An invisible grill is a modern safety barrier made from thin, high-tensile stainless steel cables installed vertically or horizontally across balconies and windows with precision-engineered fixings. Unlike heavy metal grills, it keeps the view, natural light and ventilation open. Cables come with protective coatings for corrosion resistance, and secure anchoring keeps them correctly tensioned. Each installation is customised to the balcony or window size.",
    featuresHeading: "Key features of invisible grills",
    features: [
      {
        title: "High-tensile cables",
        description: "Strong stainless steel for safety and durability.",
      },
      {
        title: "Unobstructed views",
        description: "Slim cables keep the outlook clear.",
      },
      {
        title: "Contemporary design",
        description: "A minimal look for modern architecture.",
      },
      {
        title: "Secure fixing system",
        description: "Anchoring that keeps cables correctly tensioned.",
      },
      {
        title: "Protective coating",
        description: "Finishes that resist environmental exposure.",
      },
      {
        title: "Custom installation",
        description: "Sized to your balcony, window and site.",
      },
      {
        title: "Light and ventilation",
        description: "Daylight and airflow pass freely.",
      },
      {
        title: "Low visual impact",
        description: "Balconies and windows stay open.",
      },
      {
        title: "Multiple applications",
        description: "Homes, offices, hotels and commercial buildings.",
      },
      {
        title: "Easy maintenance",
        description: "Periodic cleaning and inspection keep it performing.",
      },
    ],
    applicationsList: [
      "Residential apartments",
      "Windows",
      "Villas & bungalows",
      "Commercial buildings",
      "Hotels & hospitality",
      "Builder & developer projects",
    ],
    projectTypes: "Residential and commercial",
    faqs: [
      {
        id: "grill-what",
        question: "What is an invisible grill?",
        answer:
          "A modern safety barrier made with thin, high-tensile stainless steel cables, installed across balconies and windows to add protection while keeping the outside view.",
      },
      {
        id: "grill-balcony",
        question: "Is an invisible grill suitable for balconies?",
        answer:
          "Yes. They are commonly installed on residential and commercial balconies. Proper cable spacing, anchoring, tensioning and installation are essential for effective safety.",
      },
      {
        id: "grill-material",
        question: "Which material is used in invisible grills?",
        answer:
          "Most systems use stainless steel cables, commonly SS 304 or SS 316, with suitable fixing accessories. The material should suit the installation environment.",
      },
      {
        id: "grill-view",
        question: "Does an invisible grill block the outside view?",
        answer:
          "No. The thin cable arrangement keeps visual obstruction to a minimum, so you keep your view, natural light and ventilation.",
      },
      {
        id: "grill-highrise",
        question: "Is an invisible grill suitable for high-rise buildings?",
        answer:
          "Yes, subject to applicable building regulations, project approvals, structural suitability and safety requirements.",
      },
      {
        id: "grill-custom",
        question: "Can invisible grills be customised?",
        answer:
          "Yes. They can be tailored to balcony dimensions, window sizes, cable arrangement, spacing and architectural requirements.",
      },
      {
        id: "grill-maintenance",
        question: "How do I maintain an invisible grill?",
        answer:
          "Clean the cables and fittings periodically, and regularly inspect cable tension, anchors, fasteners and protective coatings. Arrange a professional inspection when needed.",
      },
      {
        id: "grill-nashik",
        question: "Where can I get invisible grills in Nashik?",
        answer:
          "Contact GLAZMARK for invisible grill solutions in Nashik and across Maharashtra, including customisation and installation.",
      },
    ],
  },
  {
    id: "pleated-mosquito-mesh",
    slug: "pleated-mosquito-mesh-nashik",
    metaTitle: "Pleated Mosquito Mesh in Nashik & Maharashtra | GLAZMARK",
    metaDescription:
      "Space-saving pleated mosquito mesh for sliding doors, balconies and windows in Nashik and across Maharashtra. Fresh air in, insects out.",
    title: "Pleated Mosquito Mesh",
    shortDescription:
      "Space-saving folding insect screens for doors, balconies and windows: fresh air and light in, mosquitoes out.",
    image: "/images/product-mesh.jpg",
    imageAlt:
      "Modern sliding patio door fitted with pleated mosquito mesh screen",
    gallery: [
      {
        src: "/images/gallery/mesh-1.jpg",
        alt: "Pleated mosquito mesh across a wide sliding patio door",
      },
      {
        src: "/images/gallery/mesh-2.jpg",
        alt: "Pleated mesh screen on a full-height glass wall facing a garden",
      },
      {
        src: "/images/gallery/mesh-3.jpg",
        alt: "Close-up of pleated mosquito mesh in a sliding window frame",
      },
      {
        src: "/images/gallery/mesh-4.jpg",
        alt: "Pleated insect screen pulled across a timber-framed window",
      },
    ],
    whatIsTitle: "What is pleated mosquito mesh?",
    whatIsDescription:
      "Pleated mosquito mesh, also called folding or retractable pleated mosquito net, is an insect screen with an accordion-style folding design. It slides sideways on a smooth track in a durable aluminium frame and stacks neatly to one side when not in use, leaving the view and access clear. The fine mesh keeps mosquitoes, flies and other insects out while letting fresh air and natural light in. Each system is customised to the size of your door or window.",
    featuresHeading: "Key features of pleated mosquito mesh",
    features: [
      {
        title: "Space-saving folding",
        description: "Accordion mesh folds neatly to one side.",
      },
      {
        title: "Insect protection",
        description: "Keeps mosquitoes, flies and insects out.",
      },
      {
        title: "Smooth sliding",
        description: "Easy side-to-side movement every day.",
      },
      {
        title: "Aluminium frame",
        description: "Durable profiles with an elegant finish.",
      },
      {
        title: "Custom dimensions",
        description: "Made to fit your door and window openings.",
      },
      {
        title: "Ventilation",
        description: "Fresh air circulates while insects stay out.",
      },
      {
        title: "Clear visibility",
        description: "Fine mesh keeps the view and daylight.",
      },
      {
        title: "Modern look",
        description: "Suits contemporary homes and interiors.",
      },
      {
        title: "Easy maintenance",
        description: "Simple routine cleaning keeps it fresh.",
      },
      {
        title: "Versatile installation",
        description: "Balconies, sliding doors, windows and wide openings.",
      },
    ],
    applicationsList: [
      "Balcony doors",
      "Residential windows",
      "French doors",
      "Commercial buildings",
      "Villas & bungalows",
      "Interior & architectural projects",
    ],
    projectTypes: "Residential and commercial",
    faqs: [
      {
        id: "mesh-what",
        question: "What is pleated mosquito mesh?",
        answer:
          "A retractable insect screen with an accordion-style folding design. It slides horizontally and folds neatly to one side when not needed, helping keep mosquitoes and insects out.",
      },
      {
        id: "mesh-vs-regular",
        question: "How is it better than a regular mosquito net?",
        answer:
          "It has a space-saving folding mechanism, convenient operation and a modern appearance. Unlike a fixed net, you can open and close it whenever you need.",
      },
      {
        id: "mesh-balcony",
        question: "Can it be installed on balcony sliding doors?",
        answer:
          "Yes. It is especially suited to balcony doors, large sliding openings, French doors and other wide openings, subject to site dimensions and system compatibility.",
      },
      {
        id: "mesh-custom",
        question: "Is it available in customised sizes?",
        answer:
          "Yes. Each system is customised to the dimensions and configuration of your doors and windows.",
      },
      {
        id: "mesh-cleaning",
        question: "Is pleated mosquito mesh easy to maintain?",
        answer:
          "Yes. Clean it routinely with a soft brush or gentle cloth to remove dust, and avoid excessive force while operating or cleaning it.",
      },
      {
        id: "mesh-airflow",
        question: "Does it let in fresh air and sunlight?",
        answer:
          "Yes. The mesh lets in ventilation and natural light while helping keep mosquitoes and common insects out.",
      },
      {
        id: "mesh-builders",
        question: "Is it suitable for architects and builders?",
        answer:
          "Absolutely. Its custom sizing and modern folding design suit apartments, villas, commercial buildings and architectural projects.",
      },
      {
        id: "mesh-nashik",
        question: "Where can I buy pleated mosquito mesh in Nashik?",
        answer:
          "Contact GLAZMARK with your door and window dimensions and preferences to receive product details and a quotation.",
      },
    ],
  },
];

// Every product answers the "do you work in my city?" question (AEO for Maharashtra-wide searches).
export const PRODUCTS: ProductItem[] = BASE_PRODUCTS.map((product) => ({
  ...product,
  faqs: [
    ...product.faqs,
    {
      id: `${product.id}-maharashtra`,
      question: `Do you provide ${product.title.toLowerCase()} outside Nashik, across Maharashtra?`,
      answer: `Yes. GLAZMARK is based in Nashik and takes on ${product.title.toLowerCase()} projects across Maharashtra, including ${SERVICE_AREA_SAMPLE}. Share your city and project details for a site visit and quotation.`,
    },
  ],
}));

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
    question: "Which services does GLAZMARK offer?",
    answer:
      "Glass facades, ACP cladding and panelling, aluminium fins, premium glass railings, slim glass partitions, wardrobe profile doors, bathroom shower cubicles, invisible grills and pleated mosquito mesh: from the outside of a building to the interiors.",
  },
  {
    id: "location",
    question: "Where is GLAZMARK located?",
    answer:
      "We are based in Nashik and take on projects across Maharashtra, including Mumbai, Thane, Navi Mumbai, Pune, Chhatrapati Sambhajinagar (Aurangabad), Nagpur, Kolhapur and Ahilyanagar (Ahmednagar).",
  },
  {
    id: "projects",
    question: "Do you work on both homes and commercial projects?",
    answer:
      "Yes. We work on apartments, villas and bungalows as well as offices, showrooms, commercial buildings and hospitality spaces.",
  },
  {
    id: "custom",
    question: "Are your products made to measure?",
    answer:
      "Yes. Every opening is measured on site, and each system is customised to your dimensions, design preferences and how the space is used.",
  },
  {
    id: "architects",
    question: "Do you work with architects, builders and interior designers?",
    answer:
      "Yes. We regularly support architects, builders, developers and interior designers with product selection, customised solutions and professional installation.",
  },
  {
    id: "choose",
    question: "I'm not sure which product I need. Can you help?",
    answer:
      'Of course. Choose "Something else" in the quote form or call us, describe the space and what you want to achieve, and we\'ll recommend the right solution.',
  },
  {
    id: "quotation",
    question: "How do I get a quotation?",
    answer:
      "Tap Get a Quote, pick a product and share your name, phone number and project location, or call or WhatsApp us directly. We'll discuss your requirements and arrange a site measurement for a detailed quotation.",
  },
];
