"use client";

import Image from "next/image";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ConsultationModal } from "@/components/Modals";
import {
  BUSINESS_ADDRESS,
  BUSINESS_INFO,
  BUSINESS_PHONE_SUMMARY,
} from "@/data/business";
import { PRODUCTS } from "@/data/fenestration";

const APPROACH_ITEMS = [
  {
    title: "Quality products",
    description: "Right glass, profile and hardware for the job.",
  },
  {
    title: "Customised solutions",
    description: "Every opening is measured and designed.",
  },
  {
    title: "Professional installation",
    description: "Clean, safe fitting on site.",
  },
];

const COMPANY_ROWS = [
  { label: "Business name", value: BUSINESS_INFO.name },
  { label: "Founder", value: "Pankaj D. Thorat" },
  {
    label: "Address",
    value: BUSINESS_ADDRESS,
  },
  {
    label: "Products",
    value: PRODUCTS.map((product) => product.title).join(", "),
  },
  {
    label: "Phone",
    value: BUSINESS_INFO.phones.map((phone) => phone.display).join(", "),
  },
  { label: "Email", value: BUSINESS_INFO.email },
];

export default function AboutPageClient() {
  const { isOpen, topic, openQuote, closeQuote } = useQuoteModal();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101828]">
      <Navbar onOpenQuote={openQuote} />

      <main className="flex-1">
        <section className="bg-[#F4F6F8] py-12 sm:py-16">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00A88F]">
                  ABOUT US
                </p>

                <h1 className="mt-2 text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#062653] leading-[1.18]">
                  About Glazmark Fenestration, Nashik
                </h1>

                <p className="mt-4 text-xs sm:text-sm text-[#475467] leading-relaxed">
                  We provide premium glass and aluminium solutions for
                  residential and commercial projects, from the exterior envelope
                  of a building to the elegance of its interiors.
                </p>

                <p className="mt-3 text-xs sm:text-sm text-[#475467] leading-relaxed">
                  We would be happy to collaborate on your upcoming projects,
                  offering quality products, customised solutions and
                  professional installation.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="relative h-[250px] sm:h-[320px] lg:h-[340px] w-full rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(6,38,83,0.08)] bg-slate-200">
                  <Image
                    src="/images/hero-partition.jpg"
                    alt="Modern office interior with Glazmark slim glass partitions"
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 660px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-16">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="bg-[#062653] rounded-lg px-7 py-7 sm:px-9 sm:py-8 text-white">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                Pankaj D. Thorat
              </h2>
              <p className="mt-1 text-xs sm:text-sm font-medium text-[#00A88F]">
                Founder &amp; Business Development
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00A88F]">
                OUR APPROACH
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#062653]">
                What you can expect
              </h2>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                {APPROACH_ITEMS.map((item) => (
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

            <div className="bg-white border border-[#E4E7EC] rounded-lg overflow-hidden">
              <dl className="divide-y divide-[#E4E7EC]">
                {COMPANY_ROWS.map((row, idx) => (
                  <div
                    key={row.label}
                    className={`px-5 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-xs ${
                      idx % 2 === 0 ? "bg-[#F8FAFC]" : "bg-white"
                    }`}
                  >
                    <dt className="sm:col-span-3 font-semibold text-[#062653]">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-9 text-[#475467] leading-relaxed">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>

      <Footer
        onOpenQuote={openQuote}
        ctaHeading="Looking forward to working together"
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
