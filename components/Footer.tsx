"use client";

import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/data/fenestration";
import {
  BUSINESS_INFO,
  BUSINESS_PHONE_SUMMARY,
  BUSINESS_ADDRESS,
  whatsappHref,
} from "@/data/business";
import { ArrowRightIcon, DownloadIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/Icons";

interface FooterProps {
  onOpenQuote: (topic?: string) => void;
  ctaHeading?: string;
  ctaSubtitle?: string;
  /** Topic the quote form opens with; a product title skips step 1. */
  ctaTopic?: string;
  showCtaBand?: boolean;
}

const COMPANY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/contact", label: "Contact" },
];

const heading =
  "text-xs font-semibold uppercase tracking-[0.14em] text-teal-accent";
const link = "text-sm text-slate-300 hover:text-white transition-colors";
const darkSecondary =
  "press inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/5 pl-2.5 pr-4 text-sm font-semibold text-white hover:bg-white/10 hover:border-white/30 transition-colors";

export default function Footer({
  onOpenQuote,
  ctaHeading = "Planning a new project? Let us work together.",
  ctaSubtitle = `Call ${BUSINESS_PHONE_SUMMARY}`,
  ctaTopic = "New Project Enquiry",
  showCtaBand = true,
}: FooterProps) {
  return (
    <footer id="contact" className="bg-navy-secondary text-white mt-auto">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        {showCtaBand && (
          <div className="reveal relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-navy-primary to-[#12294a] px-6 py-8 sm:px-10 sm:py-10 mt-14 sm:mt-16 shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-accent/20 blur-3xl"
            />
            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
              <div className="max-w-xl">
                <p className={heading}>Free consultation</p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold leading-tight text-white">
                  {ctaHeading}
                </h2>
                <p className="mt-2 text-sm text-slate-300">{ctaSubtitle}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenQuote(ctaTopic)}
                  className="press group inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-teal-accent px-6 text-sm font-semibold text-navy-primary hover:bg-white transition-colors cursor-pointer"
                >
                  Get a Quote
                  <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={BUSINESS_INFO.phones[0].href}
                    className={darkSecondary}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-accent/20 text-teal-accent">
                      <PhoneIcon className="h-3.5 w-3.5" />
                    </span>
                    Call
                  </a>
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={darkSecondary}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#25D366]/20 text-[#25D366]">
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                    </span>
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pt-14 pb-12">
          <div className="lg:col-span-3 sm:col-span-2">
            <Image
              src="/images/glazmark-logo-footer.png"
              alt={BUSINESS_INFO.name}
              width={1400}
              height={338}
              className="h-16 sm:h-[72px] w-auto object-contain"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Glass facades, ACP cladding, partitions, railings and more: custom
              fenestration with professional installation across Maharashtra, from our base in Nashik.
            </p>
            <a
              href="/glazmark-fenestration-brochure.pdf"
              download="GLAZMARK-Brochure.pdf"
              className="press mt-6 inline-flex h-11 items-center gap-2 rounded-lg border border-white/20 px-4 text-sm font-semibold text-white transition-colors hover:border-teal-accent hover:text-teal-accent"
            >
              <DownloadIcon className="h-4 w-4" />
              Download Brochure
            </a>
            <div className="mt-4 flex gap-3">
              <a
                href={BUSINESS_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GLAZMARK on Facebook"
                className="press inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:border-teal-accent hover:text-teal-accent"
              >
                <FacebookIcon />
              </a>
              <a
                href={BUSINESS_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GLAZMARK on Instagram"
                className="press inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:border-teal-accent hover:text-teal-accent"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className={heading}>Products</h3>
            <ul className="mt-4 grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-2.5">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link href={`/${product.slug}`} className={link}>
                    {product.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className={heading}>Company</h3>
            <ul className="mt-4 space-y-2.5">
              {COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className={heading}>Contact</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-300">
              <li className="flex gap-3">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-accent" />
                <span className="flex flex-col gap-1">
                  {BUSINESS_INFO.phones.map((phone) => (
                    <a key={phone.href} href={phone.href} className={link}>
                      {phone.display}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-accent" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className={`${link} break-all`}
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-accent" />
                <span className="leading-relaxed">{BUSINESS_ADDRESS}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-400">
          <p>&copy; {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>
            Designed by{" "}
            <a
              href="https://www.nerdtechsoftwares.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors hover:text-white"
            >
              Nerdtech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
