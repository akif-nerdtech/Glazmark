"use client";

import { ArrowRightIcon } from "lucide-react";
import { PRODUCTS } from "@/data/fenestration";
import { BUSINESS_PHONE_SUMMARY } from "@/data/business";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { ConsultationModal } from "@/components/Modals";

export default function ProductsPageClient() {
  const { isOpen, topic, openQuote, closeQuote } = useQuoteModal(
    "Custom Fenestration Requirement",
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F8] text-[#101828]">
      <Navbar onOpenQuote={openQuote} />

      <main className="flex-1 bg-[#F4F6F8] py-12 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-accent">
            PRODUCTS
          </p>
          <h1 className="mt-1.5 text-2xl sm:text-3xl lg:text-[34px] font-bold text-navy-primary leading-tight">
            Glass and Aluminium Products in Nashik & Maharashtra
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-[#475467] max-w-md leading-relaxed">
            Eight solutions for building exteriors and interiors. Choose one to
            see features, uses and answers to common questions.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                headingLevel="h2"
                onQuote={openQuote}
              />
            ))}

            <article className="reveal sm:col-span-2 lg:col-span-4 bg-navy-primary text-white rounded-lg p-6 shadow-[0_6px_20px_rgba(10,22,40,0.16)] flex flex-col justify-center items-start">
              <h2 className="text-base sm:text-lg font-bold leading-snug">
                Need something custom?
              </h2>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Share your drawing or site photos and we will suggest a
                solution.
              </p>
              <button
                type="button"
                onClick={() => openQuote("Custom Fenestration Requirement")}
                className="press group mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-teal-accent px-5 text-sm font-semibold text-navy-primary hover:bg-white cursor-pointer"
              >
                Talk to us
                <ArrowRightIcon
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </button>
            </article>
          </div>
        </div>
      </main>

      <Footer
        onOpenQuote={openQuote}
        ctaHeading="Not sure which solution fits your site?"
        ctaSubtitle={`Call ${BUSINESS_PHONE_SUMMARY}`}
      />

      <ConsultationModal
        key={topic}
        isOpen={isOpen}
        initialTopic={topic}
        onClose={closeQuote}
      />
    </div>
  );
}
