"use client";

import { BUSINESS_ADDRESS, BUSINESS_INFO } from "@/data/business";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ConsultationModal, QuoteForm } from "@/components/Modals";

export default function ContactPageClient() {
  const { isOpen, topic, openQuote, closeQuote } = useQuoteModal();

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F8] text-[#101828]">
      <Navbar onOpenQuote={openQuote} />

      <main className="flex-1 bg-[#F4F6F8] py-12 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-accent">
            CONTACT
          </p>
          <h1 className="mt-1.5 text-2xl sm:text-3xl lg:text-[34px] font-bold text-navy-primary leading-tight">
            Contact Glazmark Fenestration in Nashik
          </h1>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-lg border border-[#E4E7EC] p-5 shadow-[0_2px_8px_rgba(16,24,40,0.03)]">
                <p className="text-xs font-semibold text-teal-accent">Call</p>
                <div className="mt-1.5 space-y-1 text-sm font-bold text-navy-primary">
                  {BUSINESS_INFO.phones.map((phone) => (
                    <p key={phone.href}>
                      <a
                        href={phone.href}
                        className="hover:text-teal-accent transition-colors"
                      >
                        {phone.display}
                      </a>
                    </p>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg border border-[#E4E7EC] p-5 shadow-[0_2px_8px_rgba(16,24,40,0.03)]">
                <p className="text-xs font-semibold text-teal-accent">Email</p>
                <p className="mt-1.5 text-sm font-bold text-navy-primary break-all">
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="hover:text-teal-accent transition-colors"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </p>
              </div>

              <div className="bg-white rounded-lg border border-[#E4E7EC] p-5 shadow-[0_2px_8px_rgba(16,24,40,0.03)]">
                <p className="text-xs font-semibold text-teal-accent">
                  Location
                </p>
                <p className="mt-1.5 text-sm font-bold text-navy-primary leading-relaxed">
                  {BUSINESS_ADDRESS}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E4E7EC] p-6 sm:p-8 shadow-[0_2px_10px_rgba(16,24,40,0.04)]">
              <QuoteForm
                initialTopic="Contact Page Enquiry"
                autoFocus={false}
              />
            </div>
          </div>
        </div>
      </main>

      <Footer onOpenQuote={openQuote} showCtaBand={false} />

      <ConsultationModal
        key={topic}
        isOpen={isOpen}
        initialTopic={topic}
        onClose={closeQuote}
      />
    </div>
  );
}
