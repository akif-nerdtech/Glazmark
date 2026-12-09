"use client";

import {
  FAQ_ITEMS,
  PROCESS_STEPS,
  PRODUCTS,
  WHY_ITEMS,
} from "@/data/fenestration";
import FaqAccordion from "@/components/FaqAccordion";
import ProductCard from "@/components/ProductCard";

interface SectionsProps {
  onOpenQuote: (topic?: string) => void;
}

export default function Sections({ onOpenQuote }: SectionsProps) {
  return (
    <>
      <section id="about" className="bg-white py-10 sm:py-12">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-[920px] mx-auto rounded-lg bg-[#EAF8F5] px-6 py-6 sm:px-9 sm:py-8">
            <h2 className="text-base sm:text-lg font-bold text-[#062653]">
              Who is Glazmark Fenestration?
            </h2>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#344054]">
              Glazmark Fenestration is a Nashik business providing glass facade
              and ACP work, wardrobe profile doors, slim glass partitions, glass
              railings, shower cubicles, pleated mosquito mesh and invisible
              grills for residential and commercial projects, with custom
              solutions and professional installation.
            </p>
          </div>
        </div>
      </section>

      <section id="products" className="bg-[#F4F6F8] py-12 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00A88F]">
            WHAT WE DO
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#062653]">
            Our products and services
          </h2>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}

            <article className="bg-[#062653] text-white rounded-lg p-6 shadow-[0_6px_20px_rgba(6,38,83,0.16)] flex flex-col justify-center items-start">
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
                className="mt-5 bg-[#00A88F] hover:bg-[#008f79] text-white text-xs font-semibold px-4 py-2 rounded transition-colors cursor-pointer"
              >
                Talk to us
              </button>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00A88F]">
            WHY GLAZMARK
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#062653]">
            Built around your project
          </h2>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {WHY_ITEMS.map((item) => (
              <div
                key={item.title}
                className="bg-[#F8FAFC] border border-[#E4E7EC] rounded-lg p-5"
              >
                <span
                  aria-hidden="true"
                  className="inline-block w-5 h-0.5 bg-[#00A88F] mb-3"
                />
                <h3 className="text-sm font-bold text-[#062653]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#475467] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white pt-2 pb-12 sm:pb-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00A88F]">
            HOW IT WORKS
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#062653]">
            From enquiry to installation
          </h2>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.title}
                className="bg-[#F8FAFC] border border-[#E4E7EC] rounded-lg p-5"
              >
                <span
                  aria-hidden="true"
                  className="inline-block w-5 h-0.5 bg-[#00A88F] mb-3"
                />
                <h3 className="text-sm font-bold text-[#062653]">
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
          <h2 className="text-xl sm:text-2xl font-bold text-[#062653] text-center">
            Frequently asked questions
          </h2>
          <FaqAccordion items={FAQ_ITEMS} idPrefix="faq-panel" />
        </div>
      </section>
    </>
  );
}
