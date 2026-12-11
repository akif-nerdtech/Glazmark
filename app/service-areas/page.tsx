import type { Metadata } from "next";
import ServiceAreasPageClient from "@/components/ServiceAreasPageClient";
import { SERVICE_AREA_SAMPLE } from "@/data/business";
import type { AccordionItem } from "@/data/fenestration";
import { buildFaqSchema } from "@/lib/seo";

const title = "Service Areas Across Maharashtra | Glazmark Fenestration";
const description =
  "Glass facades, ACP cladding, glass railings, partitions and more across Maharashtra: Mumbai, Thane, Pune, Nashik, Aurangabad, Nagpur, Kolhapur and beyond.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/service-areas" },
  openGraph: {
    title,
    description,
    url: "/service-areas",
    siteName: "Glazmark Fenestration",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/hero-facade.jpg", alt: "Glass facade by Glazmark Fenestration" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/hero-facade.jpg"],
  },
};

const FAQS: AccordionItem[] = [
  {
    id: "where",
    question: "Which areas of Maharashtra does Glazmark Fenestration serve?",
    answer: `We are based in Nashik and take on projects across Maharashtra, including ${SERVICE_AREA_SAMPLE}, as well as North Maharashtra, Marathwada, Vidarbha and the Konkan.`,
  },
  {
    id: "outside",
    question: "Do you install glass railings, facades and partitions in Mumbai and Pune?",
    answer:
      "Yes. We take on glass facade, ACP cladding, glass railing, slim partition, shower cubicle, mosquito mesh and invisible grill projects in Mumbai, Thane, Navi Mumbai, Pune and Pimpri-Chinchwad.",
  },
  {
    id: "quote",
    question: "How do I get a quotation for a project outside Nashik?",
    answer:
      "Share your city, the product you need and, if available, drawings or site photos through the quote form, phone or WhatsApp. We'll discuss the requirement and plan a site visit for measurement and a detailed quotation.",
  },
  {
    id: "type",
    question: "Do you work on both residential and commercial projects across Maharashtra?",
    answer:
      "Yes. We work on apartments, villas and bungalows as well as offices, showrooms, commercial buildings, hotels and institutional projects.",
  },
];

export default function ServiceAreasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(FAQS)) }}
      />
      <ServiceAreasPageClient faqs={FAQS} />
    </>
  );
}
