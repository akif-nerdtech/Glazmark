"use client";

import Image from "next/image";
import Link from "next/link";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ConsultationModal } from "@/components/Modals";
import {
  BUSINESS_ADDRESS,
  BUSINESS_INFO,
  BUSINESS_PHONE_SUMMARY,
} from "@/data/business";
import { PROCESS_STEPS, PRODUCTS } from "@/data/fenestration";
import { ArrowRightIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";

const APPROACH_ITEMS = [
  {
    title: "Quality products",
    description:
      "The right glass, aluminium profile and hardware for each application, chosen for clarity, strength and finish.",
  },
  {
    title: "Customised solutions",
    description:
      "Every opening is measured on site and every system is designed around your layout, use and budget.",
  },
  {
    title: "Professional installation",
    description:
      "Clean, safe fitting with attention to lines and details, finished and handed over properly.",
  },
];

const eyebrow =
  "text-xs font-semibold uppercase tracking-[0.14em] text-teal-accent";
const h2 = "mt-2 text-2xl sm:text-3xl font-bold text-navy-primary";

export default function AboutPageClient() {
  const { isOpen, topic, openQuote, closeQuote } = useQuoteModal();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101828]">
      <Navbar onOpenQuote={openQuote} />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#F4F6F8] py-14 sm:py-20">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <p className={eyebrow}>About us</p>
              <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.1] text-navy-primary">
                From exterior envelope to interior elegance.
              </h1>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#475467]">
                Glazmark Fenestration is a Nashik business providing premium
                glass and aluminium solutions for residential and commercial
                projects across Maharashtra, from the facade of a building to the partitions,
                railings and doors inside it.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => openQuote("General Consultation")}
                  className="press group inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-navy-primary px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(10,22,40,0.22)] hover:bg-navy-secondary transition-colors cursor-pointer"
                >
                  Work with us
                  <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
                </button>
                <a
                  href={BUSINESS_INFO.phones[0].href}
                  className="press inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg border border-[#D0D5DD] bg-white pl-2.5 pr-4 text-sm font-semibold text-navy-primary hover:border-navy-primary/40 transition-colors"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-accent/15">
                    <PhoneIcon className="h-3.5 w-3.5" />
                  </span>
                  {BUSINESS_INFO.phones[0].display}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 relative">
              <div className="relative h-[280px] sm:h-[380px] lg:h-[440px] w-full overflow-hidden rounded-2xl bg-slate-200 shadow-[0_20px_50px_rgba(10,22,40,0.15)]">
                <Image
                  src="/images/hero-partition.jpg"
                  alt="Modern office interior with slim glass partitions"
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 660px"
                  className="parallax-frame object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Founder + approach */}
        <section className="bg-white py-16 sm:py-20">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-12">
              <p className={`reveal ${eyebrow}`}>Our approach</p>
              <h2 className={`reveal ${h2}`}>What you can expect</h2>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
                {APPROACH_ITEMS.map((item, i) => (
                  <div
                    key={item.title}
                    className="reveal rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] p-6"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-accent/15 text-sm font-bold text-navy-primary">
                      0{i + 1}
                    </span>
                    <h3 className="mt-5 text-base font-bold text-navy-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475467]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-[#F4F6F8] py-16 sm:py-20">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
            <p className={`reveal ${eyebrow}`}>How we work</p>
            <h2 className={`reveal ${h2}`}>From enquiry to installation</h2>
            <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROCESS_STEPS.map((step, i) => (
                <li key={step.title} className="reveal relative">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-primary text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    {i < PROCESS_STEPS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden lg:block h-px flex-1 bg-[#D0D5DD]"
                      />
                    )}
                  </div>
                  <h3 className="mt-4 text-base font-bold text-navy-primary">
                    {step.title.replace(/^\d+\.\s*/, "")}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475467]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Products */}
        <section className="bg-white py-16 sm:py-20">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <p className={`reveal ${eyebrow}`}>What we do</p>
                <h2 className={`reveal ${h2}`}>Solutions we provide</h2>
              </div>
              <Link
                href="/products"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-navy-primary hover:text-teal-accent transition-colors"
              >
                View all products
                <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
              </Link>
            </div>
            <ul className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {PRODUCTS.map((product) => (
                <li key={product.id} className="reveal">
                  <Link
                    href={`/${product.slug}`}
                    className="group relative block h-40 sm:h-48 overflow-hidden rounded-xl bg-slate-200"
                  >
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 50vw, 270px"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-navy-primary/85 via-navy-primary/20 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4 text-sm font-semibold text-white">
                      {product.title}
                      <ArrowRightIcon className="h-4 w-4 shrink-0 opacity-0 motion-safe:transition-opacity group-hover:opacity-100" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact details */}
        <section className="bg-white pb-16 sm:pb-20">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="reveal rounded-xl border border-[#E4E7EC] p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-accent/15 text-navy-primary">
                <PhoneIcon className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-sm font-semibold text-[#667085]">
                Call
              </h3>
              <div className="mt-1 flex flex-col">
                {BUSINESS_INFO.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="text-base font-semibold text-navy-primary hover:text-teal-accent transition-colors"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
            <div className="reveal rounded-xl border border-[#E4E7EC] p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-accent/15 text-navy-primary">
                <MailIcon className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-sm font-semibold text-[#667085]">
                Email
              </h3>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="mt-1 block break-all text-base font-semibold text-navy-primary hover:text-teal-accent transition-colors"
              >
                {BUSINESS_INFO.email}
              </a>
            </div>
            <div className="reveal rounded-xl border border-[#E4E7EC] p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-accent/15 text-navy-primary">
                <MapPinIcon className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-sm font-semibold text-[#667085]">
                Visit
              </h3>
              <p className="mt-1 text-base font-semibold leading-snug text-navy-primary">
                {BUSINESS_ADDRESS}
              </p>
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
