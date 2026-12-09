"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { PRODUCTS } from "@/data/fenestration";
import { BUSINESS_INFO } from "@/data/business";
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
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("Nashik");
  const [solution, setSolution] = useState(initialTopic);
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submissionUnavailable, setSubmissionUnavailable] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const handleResetAndClose = useCallback(() => {
    setErrorMsg("");
    setSubmissionUnavailable(false);
    setName("");
    setPhone("");
    setLocation("Nashik");
    setSolution(initialTopic);
    setNotes("");
    onClose();
  }, [initialTopic, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const dialog = dialogRef.current;
    const getFocusableElements = () =>
      dialog?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

    getFocusableElements()?.[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleResetAndClose();
        return;
      }

      if (event.key !== "Tab" || !dialog) return;
      const focusableElements = getFocusableElements();
      const firstElement = focusableElements?.[0];
      const lastElement = focusableElements?.[focusableElements.length - 1];

      if (!firstElement || !lastElement) {
        event.preventDefault();
        dialog.focus();
      } else if (
        event.shiftKey &&
        document.activeElement === firstElement
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, handleResetAndClose]);

  if (!isOpen) return null;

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
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      tabIndex={-1}
      ref={dialogRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#062653]/70 backdrop-blur-[2px] p-4"
      onClick={handleResetAndClose}
    >
      <div
        className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl border border-[#E4E7EC]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#00A88F]">
              {BUSINESS_INFO.name} · Nashik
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
              onChange={(e) => {
                setName(e.target.value);
                setSubmissionUnavailable(false);
              }}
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
                onChange={(e) => {
                  setPhone(e.target.value);
                  setSubmissionUnavailable(false);
                }}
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
                onChange={(e) => {
                  setLocation(e.target.value);
                  setSubmissionUnavailable(false);
                }}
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
              onChange={(e) => {
                setSolution(e.target.value);
                setSubmissionUnavailable(false);
              }}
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
              <option value="New Project Enquiry">New Project Enquiry</option>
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
              onChange={(e) => {
                setNotes(e.target.value);
                setSubmissionUnavailable(false);
              }}
              placeholder="Approx. sq. ft., commercial or residential site..."
              className="w-full rounded-md border border-[#D0D5DD] px-3 py-2 text-sm text-[#101828] focus:outline-none focus:border-[#00A88F]"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-red-600">
              {errorMsg}
            </p>
          )}
          {submissionUnavailable && (
            <p role="status" className="text-xs leading-relaxed text-amber-800">
              Your details have not been sent because online submissions are
              not connected yet. Please call{" "}
              {BUSINESS_INFO.phones[0].display} or email {BUSINESS_INFO.email}.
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
      </div>
    </div>
  );
}
