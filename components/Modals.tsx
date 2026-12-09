"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { PRODUCTS } from "@/data/fenestration";
import { validateEnquiry } from "@/lib/validation";

interface ConsultationModalProps {
  isOpen: boolean;
  initialTopic: string;
  onClose: () => void;
}

export function ConsultationModal({
  isOpen,
  initialTopic,
  onClose,
}: ConsultationModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("Nashik");
  const [solution, setSolution] = useState(initialTopic);
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleResetAndClose = useCallback(() => {
    setSubmitted(false);
    setErrorMsg("");
    setName("");
    setPhone("");
    setNotes("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleResetAndClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleResetAndClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const error = validateEnquiry(name, phone);
    if (error) {
      setErrorMsg(error);
      return;
    }
    setErrorMsg("");
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#062653]/70 backdrop-blur-[2px] p-4"
      onClick={handleResetAndClose}
    >
      <div
        className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl border border-[#E4E7EC]"
        onClick={(e) => e.stopPropagation()}
      >
        {submitted ? (
          <div className="py-6 text-center space-y-3">
            <h3
              id="quote-modal-title"
              className="text-xl sm:text-2xl font-bold text-[#062653]"
            >
              Thank you!
            </h3>
            <p className="text-xs sm:text-sm text-[#475467] leading-relaxed max-w-xs mx-auto">
              Your enquiry has been noted. We will contact you shortly.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="bg-[#00A88F] hover:bg-[#008f79] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-md transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#00A88F]">
                  Glazmark Fenestration · Nashik
                </p>
                <h3
                  id="quote-modal-title"
                  className="text-xl font-bold text-[#062653] mt-1"
                >
                  Request a Free Consultation
                </h3>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close consultation modal"
                className="text-[#475467] hover:text-[#062653] text-xl font-bold leading-none cursor-pointer"
              >
                &times;
              </button>
            </div>
            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              <div>
                <label
                  htmlFor="quote-name"
                  className="block text-xs font-semibold text-[#062653] mb-1"
                >
                  Full Name
                </label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rajesh Kulkarni"
                  className="w-full rounded-md border border-[#D0D5DD] px-3 py-2 text-sm text-[#101828] focus:outline-none focus:border-[#00A88F]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-xs font-semibold text-[#062653] mb-1"
                  >
                    Phone Number
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 89836 XXXXX"
                    className="w-full rounded-md border border-[#D0D5DD] px-3 py-2 text-sm text-[#101828] focus:outline-none focus:border-[#00A88F]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="quote-location"
                    className="block text-xs font-semibold text-[#062653] mb-1"
                  >
                    Project Location
                  </label>
                  <input
                    id="quote-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full rounded-md border border-[#D0D5DD] px-3 py-2 text-sm text-[#101828] focus:outline-none focus:border-[#00A88F]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-solution"
                  className="block text-xs font-semibold text-[#062653] mb-1"
                >
                  Solution Needed
                </label>
                <select
                  id="quote-solution"
                  value={solution || initialTopic}
                  onChange={(e) => setSolution(e.target.value)}
                  className="w-full rounded-md border border-[#D0D5DD] px-3 py-2 text-sm text-[#101828] bg-white focus:outline-none focus:border-[#00A88F]"
                >
                  {PRODUCTS.map((product) => (
                    <option key={product.id} value={product.title}>
                      {product.title}
                    </option>
                  ))}
                  <option value="General Consultation">
                    General Fenestration Consultation
                  </option>
                  <option value="Custom Fenestration Requirement">
                    Custom Fenestration Requirement
                  </option>
                  <option value="New Project Enquiry">
                    New Project Enquiry
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="block text-xs font-semibold text-[#062653] mb-1"
                >
                  Project Requirements (Optional)
                </label>
                <textarea
                  id="quote-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Approx. sq. ft., commercial or residential site..."
                  className="w-full rounded-md border border-[#D0D5DD] px-3 py-2 text-sm text-[#101828] focus:outline-none focus:border-[#00A88F]"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-red-600">
                  {errorMsg}
                </p>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-4 py-2 rounded text-xs sm:text-sm font-semibold border border-[#D0D5DD] text-[#062653] hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded text-xs sm:text-sm font-semibold bg-[#00A88F] hover:bg-[#008f79] text-white cursor-pointer"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
