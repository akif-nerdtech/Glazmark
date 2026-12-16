import type { Metadata } from "next";
import { PRODUCTS, type ProductItem } from "@/data/fenestration";
import { BUSINESS_INFO, SERVICE_CITIES } from "@/data/business";

export const SITE_URL = "https://www.glazmark.com";

const AREA_SERVED = [
  { "@type": "State", name: "Maharashtra" },
  ...SERVICE_CITIES.map((name) => ({ "@type": "City", name })),
];

export const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${SITE_URL}/#business`,
  name: BUSINESS_INFO.name,
  alternateName: ["GLAZMARK Fenestration", "Glazmark Fenestration"],
  url: SITE_URL,
  logo: `${SITE_URL}/images/glazmark-logo.png`,
  image: `${SITE_URL}/images/hero-facade.jpg`,
  description:
    "Fenestration and glass solutions: glass facades, ACP cladding, aluminium fins, glass railings, slim glass partitions, wardrobe profile doors, shower cubicles, invisible grills and pleated mosquito mesh. Based in Nashik, serving all of Maharashtra.",
  slogan: BUSINESS_INFO.slogan,
  openingHours: "Mo-Sa 09:30-19:00",
  sameAs: [BUSINESS_INFO.facebook, BUSINESS_INFO.instagram],
  telephone: BUSINESS_INFO.phones.map((phone) => phone.schemaTelephone),
  email: BUSINESS_INFO.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: BUSINESS_INFO.address.locality,
    addressRegion: BUSINESS_INFO.address.region,
    addressCountry: BUSINESS_INFO.address.country,
  },
  areaServed: AREA_SERVED,
  knowsAbout: PRODUCTS.map((product) => product.title),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Glass and aluminium solutions",
    itemListElement: PRODUCTS.map((product) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: product.title,
        url: `${SITE_URL}/${product.slug}`,
      },
    })),
  },
};

export function buildFaqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function getRelatedProducts(
  currentId: string,
  count = 4,
): ProductItem[] {
  const index = PRODUCTS.findIndex((item) => item.id === currentId);
  if (index === -1) return PRODUCTS.slice(0, count);

  return Array.from({ length: count }, (_, offset) => {
    return PRODUCTS[(index + 1 + offset) % PRODUCTS.length];
  });
}

export function buildProductMetadata(
  product: ProductItem,
  options?: { indexable?: boolean },
): Metadata {
  const indexable = options?.indexable ?? true;

  return {
    title: product.metaTitle,
    description: product.metaDescription,
    alternates: {
      canonical: `/${product.slug}`,
    },
    ...(indexable ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      title: product.metaTitle,
      description: product.metaDescription,
      url: `/${product.slug}`,
      siteName: "GLAZMARK Fenestration",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: product.image,
          alt: product.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: product.metaTitle,
      description: product.metaDescription,
      images: [product.image],
    },
  };
}

export function buildProductSchemas(product: ProductItem) {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: product.title,
    description: product.metaDescription,
    url: `${SITE_URL}/${product.slug}`,
    serviceType: product.title,
    areaServed: AREA_SERVED,
    provider: { "@id": `${SITE_URL}/#business` },
  };

  const faq = buildFaqSchema(product.faqs);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${SITE_URL}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.title,
        item: `${SITE_URL}/${product.slug}`,
      },
    ],
  };

  return [service, faq, breadcrumb];
}
