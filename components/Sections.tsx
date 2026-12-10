"use client";

import { ArrowRightIcon } from "lucide-react";
import { FAQ_ITEMS, PROCESS_STEPS, PRODUCTS } from "@/data/fenestration";
import FaqAccordion from "@/components/FaqAccordion";
import ProductCard from "@/components/ProductCard";

interface SectionsProps {
  onOpenQuote: (topic?: string) => void;
}

export default function Sections({ onOpenQuote }: SectionsProps) {
  return (
    <>
      <section id="products" className="bg-[#F4F6F8] py-12 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="reveal text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-accent">
            WHAT WE DO
          </p>
          <h2 className="reveal mt-1 text-xl sm:text-2xl font-bold text-navy-primary">
            Our products and services
          </h2>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuote={onOpenQuote}
              />
            ))}

            <article className="reveal sm:col-span-2 lg:col-span-4 bg-navy-primary text-white rounded-lg p-6 shadow-[0_6px_20px_rgba(10,22,40,0.16)] flex flex-col justify-center items-start">
              <h3 className="text-base sm:text-lg font-bold leading-snug">
                Need something custom?
              </h3>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Share your drawings or site details and we&apos;ll suggest the
                right setup.
              </p>
              <button
                type="button"
                onClick={() => onOpenQuote("Custom Fenestration Requirement")}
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
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="reveal text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-accent">
            HOW IT WORKS
          </p>
          <h2 className="reveal mt-1 text-xl sm:text-2xl font-bold text-navy-primary">
            From enquiry to installation
          </h2>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.title}
                className="reveal bg-[#F8FAFC] border border-[#E4E7EC] rounded-lg p-5"
              >
                <span
                  aria-hidden="true"
                  className="inline-block w-5 h-0.5 bg-teal-accent mb-3"
                />
                <h3 className="text-sm font-bold text-navy-primary">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#475467] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="reveal text-xl sm:text-2xl font-bold text-navy-primary text-center">
            Frequently asked questions
          </h2>
          <FaqAccordion items={FAQ_ITEMS} idPrefix="faq-panel" />
        </div>
      </section>
    </>
  );
}
