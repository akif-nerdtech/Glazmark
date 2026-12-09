import type { Metadata } from "next";
import { PRODUCTS, type ProductItem } from "@/data/fenestration";
import { BUSINESS_INFO, BUSINESS_STREET_ADDRESS } from "@/data/business";

export const SITE_URL = "https://glazmarkfenestration.com";

export const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BUSINESS_INFO.name,
  slogan: BUSINESS_INFO.slogan,
  telephone: BUSINESS_INFO.phones.map((phone) => phone.schemaTelephone),
  email: BUSINESS_INFO.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS_STREET_ADDRESS,
    addressLocality: BUSINESS_INFO.address.locality,
    addressRegion: BUSINESS_INFO.address.region,
    postalCode: BUSINESS_INFO.address.postalCode,
    addressCountry: BUSINESS_INFO.address.country,
  },
};

export function getRelatedProducts(currentId: string, count = 4): ProductItem[] {
  const index = PRODUCTS.findIndex((item) => item.id === currentId);
  if (index === -1) return PRODUCTS.slice(0, count);

  return Array.from({ length: count }, (_, offset) => {
    return PRODUCTS[(index + 1 + offset) % PRODUCTS.length];
  });
}

export function buildProductMetadata(
  product: ProductItem,
  options?: { indexable?: boolean }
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
      siteName: "Glazmark Fenestration",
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
    areaServed: "Nashik, Maharashtra",
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS_INFO.name,
    },
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: product.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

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
