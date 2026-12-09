"use client";

import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/data/fenestration";

interface FooterProps {
  onOpenQuote: (topic?: string) => void;
  ctaHeading?: string;
  ctaSubtitle?: string;
  showCtaBand?: boolean;
}

export default function Footer({
  onOpenQuote,
  ctaHeading = "Planning a new project? Let us work together.",
  ctaSubtitle = "Call +91 89836 31496 or +91 94233 88755",
  showCtaBand = true,
}: FooterProps) {
  return (
    <footer id="contact" className="bg-[#062653] text-white mt-auto">
      {showCtaBand && (
        <div className="border-b border-[#00A88F] py-12 px-4 text-center">
          <div className="max-w-xl mx-auto">
            <h2 className="text-lg sm:text-2xl font-bold text-white">
              {ctaHeading}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-300">
              {ctaSubtitle}
            </p>
            <button
              type="button"
              onClick={() => onOpenQuote("New Project Enquiry")}
              className="mt-5 bg-[#00A88F] hover:bg-[#008f79] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded transition-colors cursor-pointer"
            >
              Send an Enquiry
            </button>
          </div>
        </div>
      )}

      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <Image
              src="/images/glazmark-logo-footer.png"
              alt="Glazmark Fenestration"
              width={902}
              height={210}
              loading="eager"
              className="h-11 sm:h-12 w-auto object-contain"
            />
            <p className="text-sm leading-relaxed text-slate-300 max-w-xs">
              From Exterior Envelope to Interior Elegance.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-white">Products</h3>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/${product.slug}`}
                    className="hover:text-[#00A88F] transition-colors"
                  >
                    {product.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold text-white">Contact</h3>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li>
                <a
                  href="tel:+918983631496"
                  className="hover:text-[#00A88F] transition-colors"
                >
                  +91 89836 31496
                </a>
              </li>
              <li>
                <a
                  href="tel:+919423388755"
                  className="hover:text-[#00A88F] transition-colors"
                >
                  +91 94233 88755
                </a>
              </li>
              <li>
                <a
                  href="mailto:glazmark.fenes@gmail.com"
                  className="hover:text-[#00A88F] transition-colors"
                >
                  glazmark.fenes@gmail.com
                </a>
              </li>
              <li className="pt-1 leading-relaxed text-slate-300">
                7, Akash Appt-1, Near Kamal Nagar, Kamatwade, Nashik
                <br />
                422008
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 text-[11px] text-slate-400">
          <p>&copy; Glazmark Fenestration. Photos are illustrative.</p>
        </div>
      </div>
    </footer>
  );
}
