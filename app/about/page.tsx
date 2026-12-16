import type { Metadata } from "next";
import AboutPageClient from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: "About GLAZMARK, Nashik",
  description:
    "Meet GLAZMARK, glass and aluminium solutions for residential and commercial projects across Maharashtra.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About GLAZMARK, Nashik",
    description:
      "Meet GLAZMARK, glass and aluminium solutions for residential and commercial projects across Maharashtra.",
    url: "/about",
    siteName: "GLAZMARK",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero-partition.jpg",
        alt: "Modern office interior with GLAZMARK slim glass partitions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About GLAZMARK, Nashik",
    description:
      "Meet GLAZMARK, glass and aluminium solutions for residential and commercial projects across Maharashtra.",
    images: ["/images/hero-partition.jpg"],
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
