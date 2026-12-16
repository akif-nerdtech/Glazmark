"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { MessageCircleQuestionMarkIcon, XIcon } from "lucide-react";
import { PRODUCTS } from "@/data/fenestration";
import { BUSINESS_HOURS, BUSINESS_INFO, isOpenNowIST } from "@/data/business";
import { validateEnquiry } from "@/lib/validation";

const FORMSPREE_URL = "https://formspree.io/f/xdezekqo";

const isProduct = (topic: string) =>
  PRODUCTS.some((product) => product.title === topic);

const tile =
  "press flex flex-col justify-start rounded-lg border p-2 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent";
const tileIdle =
  "border-[#E4E7EC] hover:border-navy-primary/40 hover:bg-[#F8FAFC]";
const tileActive =
  "border-teal-accent bg-teal-accent/10 ring-1 ring-teal-accent";
const label = "block text-xs font-semibold text-navy-primary mb-1";
const input =
  "w-full rounded-lg border border-[#D0D5DD] px-3 py-2.5 text-sm text-[#101828] focus:outline-none focus:border-navy-primary";

interface QuoteFormProps {
  initialTopic: string;
  /** Focus the first control on mount (popup). Off inline, so the page doesn't jump. */
  autoFocus?: boolean;
  /** Shows a close button in the header (popup). */
  onClose?: () => void;
  titleId?: string;
}

/** Two-step quote form: pick a solution, then name / phone / location. Used by the popup and the contact page. */
export function QuoteForm({
  initialTopic,
  autoFocus = true,
  onClose,
  titleId,
}: QuoteFormProps) {
  const uid = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  // Only a product counts as already chosen; other entry points start with nothing selected.
  const [solution, setSolution] = useState(
    isProduct(initialTopic) ? initialTopic : "",
  );
  // Opened from a product: the product is already chosen, so start on step 2.
  const [step, setStep] = useState<1 | 2>(isProduct(initialTopic) ? 2 : 1);
  const [errorMsg, setErrorMsg] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle",
  );
  const [afterHours, setAfterHours] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const skipFocus = useRef(!autoFocus);

  useEffect(() => {
    if (skipFocus.current) {
      skipFocus.current = false;
      return;
    }
    rootRef.current
      ?.querySelector<HTMLElement>(
        step === 2 ? "[data-first-field]" : "[data-tile]",
      )
      ?.focus();
  }, [step]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const error = validateEnquiry(name, phone);
    if (error) {
      setErrorMsg(error);
      setStatus("idle");
      return;
    }
    setErrorMsg("");
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          location: location.trim(),
          solution,
          page: window.location.href,
          _subject: `New enquiry: ${solution || "General"} – ${name.trim()}`,
          // Honeypot: bots fill hidden fields, Formspree drops those submissions.
          _gotcha: new FormData(e.currentTarget).get("_gotcha") ?? "",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setAfterHours(!isOpenNowIST());
      setStatus("sent");
      const w = window as unknown as { dataLayer?: unknown[] };
      w.dataLayer?.push({ event: "generate_lead", solution });
    } catch {
      setStatus("failed");
    }
  };

  const choose = (value: string) => {
    setSolution(value);
    setStatus("idle");
    setStep(2);
  };
  // Non-product entry points (navbar, footer, custom card) keep their topic for "something else".
  const otherTopic = isProduct(initialTopic)
    ? "General Consultation"
    : initialTopic;
  const solutionLabel =
    solution === "General Consultation" ? "General consultation" : solution;

  return (
    <div ref={rootRef}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-accent">
            Step {step} of 2 ·{" "}
            {step === 1 ? "Choose a solution" : "Your details"}
          </p>
          <h3 id={titleId} className="text-xl font-bold text-navy-primary mt-1">
            Request a Free Consultation
          </h3>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close consultation modal"
            className="-m-1 rounded-md p-1 text-[#475467] hover:bg-[#F4F6F8] hover:text-navy-primary transition-colors cursor-pointer"
          >
            <XIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div aria-hidden="true" className="mt-4 grid grid-cols-2 gap-1.5">
        <span className="h-1 rounded-full bg-teal-accent" />
        <span
          className={`h-1 rounded-full transition-colors ${
            step === 2 ? "bg-teal-accent" : "bg-[#E4E7EC]"
          }`}
        />
      </div>

      {status === "sent" && afterHours ? (
        <div
          role="status"
          className="step-in mt-6 space-y-2 rounded-lg bg-[#EAF8F5] border border-[#BFE8DF] p-5 text-xs leading-relaxed text-[#475467]"
        >
          <p className="text-sm font-semibold text-navy-primary">
            Thank you for contacting GLAZMARK FENESTRATION.
          </p>
          <p>
            We have received your message. Our team is currently unavailable.
          </p>
          <p>We will get back to you as soon as possible during business hours.</p>
          <p>
            <span className="font-semibold text-navy-primary">Business Hours:</span>{" "}
            {BUSINESS_HOURS}.
          </p>
          <p>Thank you for your patience!</p>
          <p className="font-semibold text-navy-primary">
            GLAZMARK FENESTRATION
            <br />
            <span className="font-normal text-[#475467]">Nashik, Maharashtra.</span>
          </p>
        </div>
      ) : status === "sent" ? (
        <div
          role="status"
          className="step-in mt-6 rounded-lg bg-[#EAF8F5] border border-[#BFE8DF] p-5"
        >
          <p className="text-sm font-semibold text-navy-primary">
            Thank you, {name.trim().split(" ")[0]}. Your request has been sent.
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#475467]">
            Our team will call you on {phone.trim()} shortly. For anything
            urgent, call {BUSINESS_INFO.phones[0].display}.
          </p>
        </div>
      ) : step === 1 ? (
        <div key="step-1" className="step-in mt-5">
          <p className="text-sm text-[#475467]">
            What would you like a consultation for?
          </p>
          <div
            role="group"
            aria-label="Solution needed"
            className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5"
          >
            {PRODUCTS.map((product) => (
              <button
                key={product.id}
                type="button"
                data-tile
                aria-pressed={solution === product.title}
                onClick={() => choose(product.title)}
                className={`${tile} ${
                  solution === product.title ? tileActive : tileIdle
                }`}
              >
                <span className="relative block h-16 w-full overflow-hidden rounded-md bg-slate-200">
                  <Image
                    src={product.image}
                    alt=""
                    fill
                    sizes="140px"
                    className="object-cover"
                  />
                </span>
                <span className="mt-2 block text-xs font-semibold leading-snug text-navy-primary">
                  {product.title}
                </span>
              </button>
            ))}
            <button
              type="button"
              data-tile
              aria-pressed={solution === otherTopic}
              onClick={() => choose(otherTopic)}
              className={`${tile} ${
                solution === otherTopic ? tileActive : tileIdle
              }`}
            >
              <span className="relative flex h-16 w-full items-center justify-center overflow-hidden rounded-md bg-gradient-to-br from-navy-primary to-[#12294a]">
                <span
                  aria-hidden="true"
                  className="absolute -right-6 -top-6 h-16 w-16 rounded-full bg-teal-accent/25 blur-xl"
                />
                <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-teal-accent/20 text-teal-accent ring-1 ring-teal-accent/40">
                  <MessageCircleQuestionMarkIcon className="h-4.5 w-4.5" />
                </span>
              </span>
              <span className="mt-2 block text-xs font-semibold leading-snug text-navy-primary">
                Something else
              </span>
              <span className="block text-[11px] leading-snug text-[#667085]">
                Not sure? We&apos;ll advise
              </span>
            </button>
          </div>
        </div>
      ) : (
        <form
          key="step-2"
          onSubmit={handleSubmit}
          className="step-in mt-5 space-y-3.5"
        >
          <div className="flex items-center justify-between gap-3 rounded-lg bg-[#F4F6F8] px-3.5 py-2.5">
            <p className="text-xs text-[#475467]">
              Solution:{" "}
              <span className="font-semibold text-navy-primary">
                {solutionLabel}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-xs font-semibold text-teal-hover hover:underline cursor-pointer"
            >
              Change
            </button>
          </div>

          <div>
            <label htmlFor={`${uid}-name`} className={label}>
              Full Name
            </label>
            <input
              id={`${uid}-name`}
              data-first-field
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setStatus("idle");
              }}
              placeholder="e.g. Rajesh Kulkarni"
              className={input}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor={`${uid}-phone`} className={label}>
                Phone Number
              </label>
              <input
                id={`${uid}-phone`}
                type="tel"
                required
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setStatus("idle");
                }}
                placeholder="+91 89836 XXXXX"
                className={input}
              />
            </div>
            <div>
              <label htmlFor={`${uid}-location`} className={label}>
                Project Location
              </label>
              <input
                id={`${uid}-location`}
                type="text"
                value={location}
                placeholder="City, e.g. Nashik, Pune, Mumbai"
                onChange={(e) => {
                  setLocation(e.target.value);
                  setStatus("idle");
                }}
                className={input}
              />
            </div>
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-red-600">
              {errorMsg}
            </p>
          )}
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          {status === "failed" && (
            <p role="alert" className="text-xs leading-relaxed text-red-600">
              Sorry, your request could not be sent. Please try again, or call{" "}
              {BUSINESS_INFO.phones[0].display} or email {BUSINESS_INFO.email}.
            </p>
          )}

          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="press px-4 py-2.5 rounded-lg text-sm font-semibold border border-[#D0D5DD] text-navy-primary hover:bg-slate-50 cursor-pointer"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={status === "sending"}
              className="press px-5 py-2.5 rounded-lg text-sm font-semibold bg-navy-primary hover:bg-navy-secondary text-white shadow-[0_8px_20px_rgba(10,22,40,0.2)] cursor-pointer disabled:opacity-60 disabled:cursor-wait"
            >
              {status === "sending" ? "Sending…" : "Submit Request"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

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
  const dialogRef = useRef<HTMLDivElement>(null);

  // The form unmounts on close, so it starts fresh every time it opens.
  useEffect(() => {
    if (!isOpen) return;
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const dialog = dialogRef.current;
    const getFocusableElements = () =>
      dialog?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialog) return;
      const focusableElements = getFocusableElements();
      const firstElement = focusableElements?.[0];
      const lastElement = focusableElements?.[focusableElements.length - 1];

      if (!firstElement || !lastElement) {
        event.preventDefault();
        dialog.focus();
      } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      tabIndex={-1}
      ref={dialogRef}
      className="backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-navy-primary/70 backdrop-blur-[2px] p-4"
      onClick={onClose}
    >
      <div
        className="dialog-in bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 shadow-2xl border border-[#E4E7EC]"
        onClick={(e) => e.stopPropagation()}
      >
        <QuoteForm
          initialTopic={initialTopic}
          onClose={onClose}
          titleId="quote-modal-title"
        />
      </div>
    </div>
  );
}
