import type { Metadata } from "next";
import ContactPageClient from "@/components/ContactPageClient";
import { BUSINESS_INFO } from "@/data/business";

export const metadata: Metadata = {
  title: "Contact Glazmark Fenestration | Kamatwade, Nashik",
  description:
    `Call ${BUSINESS_INFO.phones[0].display} or email ${BUSINESS_INFO.email} for a quotation.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Glazmark Fenestration | Kamatwade, Nashik",
    description: `Call ${BUSINESS_INFO.phones[0].display} or email ${BUSINESS_INFO.email} for a quotation.`,
    url: "/contact",
    siteName: "Glazmark Fenestration",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero-facade.jpg",
        alt: "Contact Glazmark Fenestration in Kamatwade, Nashik",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Glazmark Fenestration | Kamatwade, Nashik",
    description: `Call ${BUSINESS_INFO.phones[0].display} or email ${BUSINESS_INFO.email} for a quotation.`,
    images: ["/images/hero-facade.jpg"],
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
