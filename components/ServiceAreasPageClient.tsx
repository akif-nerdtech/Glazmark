"use client";

import Link from "next/link";
import { SERVICE_REGIONS } from "@/data/business";
import { PRODUCTS, type AccordionItem } from "@/data/fenestration";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FaqAccordion from "@/components/FaqAccordion";
import { ConsultationModal } from "@/components/Modals";

const card =
  "bg-white rounded-lg border border-[#E4E7EC] p-5 shadow-[0_2px_8px_rgba(16,24,40,0.03)]";

export default function ServiceAreasPageClient({
  faqs,
}: {
  faqs: AccordionItem[];
}) {
  const { isOpen, topic, openQuote, closeQuote } = useQuoteModal();

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F8] text-[#101828]">
      <Navbar onOpenQuote={openQuote} />

      <main className="flex-1 bg-[#F4F6F8] py-12 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-accent">
            SERVICE AREAS
          </p>
          <h1 className="mt-1.5 text-2xl sm:text-3xl lg:text-[34px] font-bold text-navy-primary leading-tight">
            Glass &amp; Aluminium Work Across Maharashtra
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475467]">
            GLAZMARK is based in Nashik and takes on residential
            and commercial projects across Maharashtra: glass facades, ACP
            cladding, aluminium fins, glass railings, slim glass partitions,
            wardrobe profile doors, shower cubicles, invisible grills and
            pleated mosquito mesh.
          </p>

          <section aria-labelledby="regions" className="mt-10">
            <h2
              id="regions"
              className="text-lg sm:text-xl font-bold text-navy-primary"
            >
              Regions and cities we cover
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SERVICE_REGIONS.map((area) => (
                <div key={area.region} className={card}>
                  <h3 className="text-sm font-bold text-navy-primary">
                    {area.region}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#475467]">
                    {area.cities.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-[#475467]">
              Your city not listed? We still take projects anywhere in
              Maharashtra. Share your location in the enquiry.
            </p>
          </section>

          <section aria-labelledby="services" className="mt-12">
            <h2
              id="services"
              className="text-lg sm:text-xl font-bold text-navy-primary"
            >
              Services available across Maharashtra
            </h2>
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/${product.slug}`}
                    className={`${card} block text-sm font-semibold text-navy-primary hover:border-teal-accent transition-colors`}
                  >
                    {product.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="faq" className="mt-12">
            <h2
              id="faq"
              className="text-lg sm:text-xl font-bold text-navy-primary text-center"
            >
              Service area questions
            </h2>
            <FaqAccordion items={faqs} idPrefix="area-faq" />
          </section>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => openQuote("General Consultation")}
              className="press inline-flex h-12 items-center justify-center rounded-lg bg-navy-primary px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(10,22,40,0.22)] hover:bg-navy-secondary transition-colors cursor-pointer"
            >
              Get a quote for your city
            </button>
          </div>
        </div>
      </main>

      <Footer onOpenQuote={openQuote} />

      <ConsultationModal
        key={topic}
        isOpen={isOpen}
        initialTopic={topic}
        onClose={closeQuote}
      />
    </div>
  );
}
