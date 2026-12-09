"use client";

import Image from "next/image";
import Link from "next/link";
import type { ProductItem } from "@/data/fenestration";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import FaqAccordion from "@/components/FaqAccordion";
import { ConsultationModal } from "@/components/Modals";
import { BUSINESS_INFO, BUSINESS_PHONE_SUMMARY } from "@/data/business";

interface ProductDetailClientProps {
  product: ProductItem;
  relatedProducts: ProductItem[];
}

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { isOpen, topic, openQuote, closeQuote } = useQuoteModal(product.title);

  const specRows = [
    { label: "Service", value: product.title },
    { label: "Provider", value: BUSINESS_INFO.name },
    {
      label: "Location",
      value: `${BUSINESS_INFO.address.area}, ${BUSINESS_INFO.address.locality} ${BUSINESS_INFO.address.postalCode}, ${BUSINESS_INFO.address.region}`,
    },
    { label: "Project types", value: product.projectTypes },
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
        <section className="bg-[#F4F6F8] py-12 sm:py-16">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <nav
                  aria-label="Breadcrumb"
                  className="flex items-center gap-1.5 text-xs font-medium text-[#00A88F]"
                >
                  <Link href="/" className="hover:underline">
                    Home
                  </Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/products" className="hover:underline">
                    Products
                  </Link>
                </nav>

                <h1 className="mt-2.5 text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#062653] leading-[1.18]">
                  {product.title} in Nashik
                </h1>

                <p className="mt-3 text-xs sm:text-sm text-[#475467] leading-relaxed max-w-md">
                  {product.shortDescription}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openQuote(product.title)}
                    className="bg-[#00A88F] hover:bg-[#008f79] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded transition-colors cursor-pointer"
                  >
                    Get a Quotation
                  </button>
                  <Link
                    href="/products"
                    className="bg-white hover:bg-slate-50 border border-[#062653]/30 text-[#062653] text-xs sm:text-sm font-semibold px-5 py-2.5 rounded transition-colors"
                  >
                    All Products
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative h-[250px] sm:h-[320px] lg:h-[350px] w-full rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(6,38,83,0.08)] bg-slate-200">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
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
            <div className="rounded-lg bg-[#EAF8F5] px-6 py-6 sm:px-8 sm:py-7">
              <h2 className="text-base sm:text-lg font-bold text-[#062653]">
                {product.whatIsTitle}
              </h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#344054]">
                {product.whatIsDescription}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00A88F]">
                FEATURES
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#062653]">
                {product.featuresHeading}
              </h2>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {product.features.map((feat) => (
                  <div
                    key={feat.title}
                    className="bg-[#F8FAFC] border border-[#E4E7EC] rounded-lg p-5"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block w-5 h-0.5 bg-[#00A88F] mb-3"
                    />
                    <h3 className="text-sm font-bold text-[#062653]">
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
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00A88F]">
              APPLICATIONS
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#062653]">
              Where it is used
            </h2>

            <div className="mt-4 flex flex-wrap gap-2.5">
              {product.applicationsList.map((app) => (
                <span
                  key={app}
                  className="bg-white border border-[#E4E7EC] rounded-full px-4 py-1.5 text-xs font-medium text-[#062653]"
                >
                  {app}
                </span>
              ))}
            </div>

            <div className="mt-7 bg-white border border-[#E4E7EC] rounded-lg overflow-hidden">
              <dl className="divide-y divide-[#E4E7EC]">
                {specRows.map((row, idx) => (
                  <div
                    key={row.label}
                    className={`px-5 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-xs ${
                      idx % 2 === 0 ? "bg-[#F8FAFC]" : "bg-white"
                    }`}
                  >
                    <dt className="sm:col-span-3 font-semibold text-[#062653]">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-9 text-[#475467]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-16">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#062653] text-center">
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
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00A88F]">
              EXPLORE MORE
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#062653]">
              Related products
            </h2>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((related) => (
                <ProductCard key={related.id} product={related} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer
        onOpenQuote={openQuote}
        ctaHeading={`Get a quotation for ${product.title.toLowerCase()}`}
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
