"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProductItem } from "@/data/fenestration";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import FaqAccordion from "@/components/FaqAccordion";
import ProductGallery from "@/components/ProductGallery";
import { ConsultationModal } from "@/components/Modals";
import {
  BUSINESS_ADDRESS,
  BUSINESS_INFO,
  BUSINESS_PHONE_SUMMARY,
  whatsappHref,
} from "@/data/business";
import { ArrowRightIcon, PhoneIcon } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";

interface ProductDetailClientProps {
  product: ProductItem;
  relatedProducts: ProductItem[];
}

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { isOpen, topic, openQuote, closeQuote } = useQuoteModal(product.title);
  // Mobile action bar appears once the hero (with its own CTAs) has scrolled away.
  const heroRef = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) =>
      setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const secondaryCta =
    "press inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg border border-[#D0D5DD] bg-white pl-2.5 pr-4 text-sm font-semibold text-navy-primary hover:border-navy-primary/40 hover:bg-[#F8FAFC] transition-colors";

  const specRows = [
    { label: "Service", value: product.title },
    { label: "Provider", value: BUSINESS_INFO.name },
    {
      label: "Location",
      value: BUSINESS_ADDRESS,
    },
    { label: "Project types", value: product.projectTypes },
    ...(product.specs ?? []),
    { label: "Includes", value: "Custom solution, supply and installation" },
    {
      label: "Contact",
      value: `${BUSINESS_INFO.phones[0].display} · ${BUSINESS_INFO.email}`,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101828]">
      <Navbar onOpenQuote={openQuote} />

      <main className="flex-1">
        <section ref={heroRef} className="bg-[#F4F6F8] py-12 sm:py-16">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <nav
                  aria-label="Breadcrumb"
                  className="flex items-center gap-1.5 text-xs font-medium text-teal-accent"
                >
                  <Link href="/" className="hover:underline">
                    Home
                  </Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/products" className="hover:underline">
                    Products
                  </Link>
                </nav>

                <h1 className="mt-2.5 text-2xl sm:text-3xl lg:text-[34px] font-bold text-navy-primary leading-[1.18]">
                  {product.title} in Nashik
                </h1>

                <p className="mt-3 text-xs sm:text-sm text-[#475467] leading-relaxed max-w-md">
                  {product.shortDescription}
                </p>

                <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openQuote(product.title)}
                    className="press group inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-navy-primary px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(10,22,40,0.22)] hover:bg-navy-secondary hover:shadow-[0_10px_24px_rgba(10,22,40,0.3)] cursor-pointer"
                  >
                    Get a Quote
                    <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
                  </button>

                  <div className="grid grid-cols-2 gap-3 sm:flex">
                    <a
                      href={BUSINESS_INFO.phones[0].href}
                      className={secondaryCta}
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-accent/15 text-navy-primary">
                        <PhoneIcon className="h-3.5 w-3.5" />
                      </span>
                      Call
                    </a>
                    <a
                      href={whatsappHref(product.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={secondaryCta}
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15 text-[#128C4B]">
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                      </span>
                      WhatsApp
                    </a>
                  </div>
                </div>

                <Link
                  href="/products"
                  className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#475467] hover:text-navy-primary transition-colors"
                >
                  Browse all products
                  <ArrowRightIcon className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
                </Link>
              </div>

              <div className="lg:col-span-7">
                <div className="relative h-[250px] sm:h-[320px] lg:h-[350px] w-full rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(10,22,40,0.08)] bg-slate-200">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 660px"
                    className="parallax-frame object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-16">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="reveal rounded-lg bg-[#EAF8F5] px-6 py-6 sm:px-8 sm:py-7">
              <h2 className="text-base sm:text-lg font-bold text-navy-primary">
                {product.whatIsTitle}
              </h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#344054]">
                {product.whatIsDescription}
              </p>
            </div>

            {product.gallery && (
              <ProductGallery
                title={product.title}
                images={[
                  { src: product.image, alt: product.imageAlt },
                  ...product.gallery,
                ]}
              />
            )}

            <div>
              <p className="reveal text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-accent">
                FEATURES
              </p>
              <h2 className="reveal mt-1 text-xl sm:text-2xl font-bold text-navy-primary">
                {product.featuresHeading}
              </h2>

              <div
                className={`mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5 ${
                  product.features.length % 5 === 0
                    ? "lg:grid-cols-5"
                    : "lg:grid-cols-4"
                }`}
              >
                {product.features.map((feat) => (
                  <div
                    key={feat.title}
                    className="reveal bg-[#F8FAFC] border border-[#E4E7EC] rounded-lg p-5"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block w-5 h-0.5 bg-teal-accent mb-3"
                    />
                    <h3 className="text-sm font-bold text-navy-primary">
                      {feat.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#475467] leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F4F6F8] py-12 sm:py-16">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
            <p className="reveal text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-accent">
              APPLICATIONS
            </p>
            <h2 className="reveal mt-1 text-xl sm:text-2xl font-bold text-navy-primary">
              Where it is used
            </h2>

            <div className="mt-4 flex flex-wrap gap-2.5">
              {product.applicationsList.map((app) => (
                <span
                  key={app}
                  className="bg-white border border-[#E4E7EC] rounded-full px-4 py-1.5 text-xs font-medium text-navy-primary"
                >
                  {app}
                </span>
              ))}
            </div>

            <div className="reveal mt-7 bg-white border border-[#E4E7EC] rounded-lg overflow-hidden">
              <dl className="divide-y divide-[#E4E7EC]">
                {specRows.map((row, idx) => (
                  <div
                    key={row.label}
                    className={`px-5 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-xs ${
                      idx % 2 === 0 ? "bg-[#F8FAFC]" : "bg-white"
                    }`}
                  >
                    <dt className="sm:col-span-3 font-semibold text-navy-primary">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-9 text-[#475467]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-16">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="reveal text-xl sm:text-2xl font-bold text-navy-primary text-center">
              Frequently asked questions
            </h2>
            <FaqAccordion
              key={product.id}
              items={product.faqs}
              idPrefix="product-faq"
            />
          </div>
        </section>

        <section className="bg-[#F4F6F8] py-12 sm:py-16">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
            <p className="reveal text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-accent">
              EXPLORE MORE
            </p>
            <h2 className="reveal mt-1 text-xl sm:text-2xl font-bold text-navy-primary">
              Related products
            </h2>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((related) => (
                <ProductCard
                  key={related.id}
                  product={related}
                  onQuote={openQuote}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer
        onOpenQuote={openQuote}
        ctaHeading={`Get a quotation for ${product.title.toLowerCase()}`}
        ctaSubtitle={`Call ${BUSINESS_PHONE_SUMMARY}`}
        ctaTopic={product.title}
      />

      {/* Mobile: spacer so the footer ends above the fixed bar. */}
      <div
        aria-hidden="true"
        className="h-[calc(73px+env(safe-area-inset-bottom))] bg-navy-secondary md:hidden"
      />
      <div
        inert={!pastHero}
        className={`md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#E4E7EC] bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md shadow-[0_-8px_24px_rgba(10,22,40,0.08)] motion-safe:transition-transform motion-safe:duration-300 ${
          pastHero ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex gap-2">
          <a
            href={BUSINESS_INFO.phones[0].href}
            aria-label={`Call ${BUSINESS_INFO.phones[0].display}`}
            className="press inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#D0D5DD] bg-white text-teal-hover"
          >
            <PhoneIcon className="h-5 w-5" aria-hidden="true" />
          </a>
          <a
            href={whatsappHref(product.title)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="press inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#D0D5DD] bg-white text-[#25D366]"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => openQuote(product.title)}
            className="press inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-navy-primary text-sm font-semibold text-white cursor-pointer"
          >
            Get a Quote
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <ConsultationModal
        key={topic}
        isOpen={isOpen}
        initialTopic={topic}
        onClose={closeQuote}
      />
    </div>
  );
}
