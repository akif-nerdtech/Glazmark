import type { Metadata } from "next";
import ContactPageClient from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Glazmark Fenestration | Kamatwade, Nashik",
  description:
    "Call +91 89836 31496 or email glazmark.fenes@gmail.com for a quotation.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Glazmark Fenestration | Kamatwade, Nashik",
    description:
      "Call +91 89836 31496 or email glazmark.fenes@gmail.com for a quotation.",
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
    description:
      "Call +91 89836 31496 or email glazmark.fenes@gmail.com for a quotation.",
    images: ["/images/hero-facade.jpg"],
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
