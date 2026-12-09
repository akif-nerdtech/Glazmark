import type { Metadata } from "next";
import ProductsPageClient from "@/components/ProductsPageClient";

export const metadata: Metadata = {
  title: "Glass & Aluminium Products in Nashik | Glazmark",
  description:
    "Explore seven glass and aluminium solutions for homes and commercial projects in Nashik.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Glass & Aluminium Products in Nashik | Glazmark",
    description:
      "Explore seven glass and aluminium solutions for homes and commercial projects in Nashik.",
    url: "/products",
    siteName: "Glazmark Fenestration",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/card-facade.jpg",
        alt: "Glazmark Fenestration glass and aluminium products in Nashik",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Glass & Aluminium Products in Nashik | Glazmark",
    description:
      "Explore seven glass and aluminium solutions for homes and commercial projects in Nashik.",
    images: ["/images/card-facade.jpg"],
  },
};

export default function ProductsPage() {
  return <ProductsPageClient />;
}
