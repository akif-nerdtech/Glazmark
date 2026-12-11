import type { Metadata } from "next";
import AboutPageClient from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: "About Glazmark Fenestration, Nashik",
  description:
    "Meet Glazmark Fenestration, glass and aluminium solutions for residential and commercial projects across Maharashtra.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Glazmark Fenestration, Nashik",
    description:
      "Meet Glazmark Fenestration, glass and aluminium solutions for residential and commercial projects across Maharashtra.",
    url: "/about",
    siteName: "Glazmark Fenestration",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero-partition.jpg",
        alt: "Modern office interior with Glazmark slim glass partitions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Glazmark Fenestration, Nashik",
    description:
      "Meet Glazmark Fenestration, glass and aluminium solutions for residential and commercial projects across Maharashtra.",
    images: ["/images/hero-partition.jpg"],
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
