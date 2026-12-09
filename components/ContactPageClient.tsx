"use client";

import { useState, type FormEvent } from "react";
import { PRODUCTS } from "@/data/fenestration";
import { BUSINESS_INFO, BUSINESS_STREET_ADDRESS } from "@/data/business";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import { validateEnquiry } from "@/lib/validation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ConsultationModal } from "@/components/Modals";

export default function ContactPageClient() {
  const { isOpen, topic, openQuote, closeQuote } = useQuoteModal();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [product, setProduct] = useState("");
  const [details, setDetails] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submissionUnavailable, setSubmissionUnavailable] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const error = validateEnquiry(name, phone);
    if (error) {
      setErrorMsg(error);
      setSubmissionUnavailable(false);
      return;
    }
    setErrorMsg("");
    setSubmissionUnavailable(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F8] text-[#101828]">
      <Navbar onOpenQuote={openQuote} />

      <main className="flex-1 bg-[#F4F6F8] py-12 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00A88F]">
            CONTACT
          </p>
          <h1 className="mt-1.5 text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#062653] leading-tight">
            Contact Glazmark Fenestration in Nashik
          </h1>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-lg border border-[#E4E7EC] p-5 shadow-[0_2px_8px_rgba(16,24,40,0.03)]">
                <p className="text-xs font-semibold text-[#00A88F]">Call</p>
                <div className="mt-1.5 space-y-1 text-sm font-bold text-[#062653]">
                  {BUSINESS_INFO.phones.map((phone) => (
                    <p key={phone.href}>
                      <a
                        href={phone.href}
                        className="hover:text-[#00A88F] transition-colors"
                      >
                        {phone.display}
                      </a>
                    </p>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg border border-[#E4E7EC] p-5 shadow-[0_2px_8px_rgba(16,24,40,0.03)]">
                <p className="text-xs font-semibold text-[#00A88F]">Email</p>
                <p className="mt-1.5 text-sm font-bold text-[#062653] break-all">
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="hover:text-[#00A88F] transition-colors"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </p>
              </div>

              <div className="bg-white rounded-lg border border-[#E4E7EC] p-5 shadow-[0_2px_8px_rgba(16,24,40,0.03)]">
                <p className="text-xs font-semibold text-[#00A88F]">Visit</p>
                <p className="mt-1.5 text-sm font-bold text-[#062653] leading-relaxed">
                  {BUSINESS_STREET_ADDRESS},
                  <br />
                  {BUSINESS_INFO.address.locality}{" "}
                  {BUSINESS_INFO.address.postalCode}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-lg border border-[#E4E7EC] p-6 sm:p-8 shadow-[0_2px_10px_rgba(16,24,40,0.04)]">
              <h2 className="text-base sm:text-lg font-bold text-[#062653]">
                Send an enquiry
              </h2>
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#062653] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSubmissionUnavailable(false);
                    }}
                    placeholder="Your name"
                    className="w-full rounded-md border border-[#E4E7EC] px-3.5 py-2.5 text-xs sm:text-sm text-[#101828] placeholder:text-[#98A2B3] focus:outline-none focus:border-[#00A88F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold text-[#062653] mb-1.5"
                  >
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setSubmissionUnavailable(false);
                    }}
                    placeholder="+91"
                    className="w-full rounded-md border border-[#E4E7EC] px-3.5 py-2.5 text-xs sm:text-sm text-[#101828] placeholder:text-[#98A2B3] focus:outline-none focus:border-[#00A88F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-product"
                    className="block text-xs font-semibold text-[#062653] mb-1.5"
                  >
                    Product
                  </label>
                  <select
                    id="contact-product"
                    value={product}
                    onChange={(e) => {
                      setProduct(e.target.value);
                      setSubmissionUnavailable(false);
                    }}
                    className={`w-full rounded-md border border-[#E4E7EC] px-3.5 py-2.5 text-xs sm:text-sm bg-white focus:outline-none focus:border-[#00A88F] ${
                      product === "" ? "text-[#98A2B3]" : "text-[#101828]"
                    }`}
                  >
                    <option value="">Select a product</option>
                    {PRODUCTS.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-xs font-semibold text-[#062653] mb-1.5"
                  >
                    Project details
                  </label>
                  <textarea
                    id="contact-details"
                    rows={4}
                    value={details}
                    onChange={(e) => {
                      setDetails(e.target.value);
                      setSubmissionUnavailable(false);
                    }}
                    placeholder="Site location, approx. size..."
                    className="w-full rounded-md border border-[#E4E7EC] px-3.5 py-2.5 text-xs sm:text-sm text-[#101828] placeholder:text-[#98A2B3] focus:outline-none focus:border-[#00A88F]"
                  />
                </div>

                <div className="pt-1 space-y-2">
                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-red-600"
                    >
                      {errorMsg}
                    </p>
                  )}
                  {submissionUnavailable && (
                    <p
                      role="status"
                      className="text-xs leading-relaxed text-amber-800"
                    >
                      Your details have not been sent because online
                      submissions are not connected yet. Please call{" "}
                      {BUSINESS_INFO.phones[0].display} or email{" "}
                      {BUSINESS_INFO.email}.
                    </p>
                  )}
                  <button
                    type="submit"
                    className="bg-[#00A88F] hover:bg-[#008f79] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded transition-colors cursor-pointer"
                  >
                    Submit Enquiry
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="mt-8 rounded-lg overflow-hidden bg-[#E2E8F0] border border-[#E4E7EC] h-[240px] sm:h-[280px] relative">
            <iframe
              title="Glazmark Fenestration — Kamatwade, Nashik"
              src="https://maps.google.com/maps?q=Kamatwade%2C%20Nashik%20422008&t=&z=14&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0 relative z-10"
            />
            <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-[#062653]">
              Google Map embed — Kamatwade, Nashik
            </span>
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
