"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRODUCTS } from "@/data/fenestration";
import { BUSINESS_INFO, whatsappHref } from "@/data/business";
import { ArrowRightIcon, DownloadIcon, MenuIcon, PhoneIcon, XIcon } from "lucide-react";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/Icons";

interface NavbarProps {
  onOpenQuote: (topic?: string) => void;
}

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  // Full-screen menu: freeze the page behind it and close on Escape.
  useEffect(() => {
    if (!mobileOpen) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);
  const isProductRoute =
    pathname.startsWith("/products") ||
    PRODUCTS.some((product) => pathname === `/${product.slug}`);
  const activeHref = isProductRoute ? "/products" : pathname;

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#E4E7EC]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-6">
        <Link
          href="/"
          className="inline-flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent rounded"
          aria-label="GLAZMARK Home"
        >
          <Image
            src="/images/glazmark-logo-nav.png"
            alt="GLAZMARK"
            width={1200}
            height={290}
            className="h-8 sm:h-10 w-auto object-contain"
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-9"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative whitespace-nowrap py-1 text-sm transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-teal-accent after:transition-transform ${
                  isActive
                    ? "text-teal-accent font-semibold after:scale-x-100"
                    : "font-medium text-navy-primary/85 hover:text-teal-accent after:scale-x-0"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={BUSINESS_INFO.phones[0].href}
            className="press hidden xl:inline-flex items-center gap-2 border border-navy-primary/20 text-navy-primary hover:bg-[#F4F6F8] text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
          >
            <PhoneIcon className="h-4 w-4" />
            Call us
          </a>
          <button
            type="button"
            onClick={() => onOpenQuote("General Consultation")}
            className="press whitespace-nowrap bg-teal-accent hover:bg-teal-hover text-white text-sm font-semibold px-5 xl:px-6 py-3 rounded-lg transition-colors cursor-pointer"
          >
            Get a Quote
          </button>
          <a
            href="/glazmark-fenestration-brochure.pdf"
            download="GLAZMARK-Brochure.pdf"
            aria-label="Download brochure"
            className="press inline-flex items-center gap-2 bg-navy-primary hover:bg-navy-primary/90 text-white text-sm font-semibold px-3.5 xl:px-5 py-3 rounded-lg transition-colors"
          >
            <DownloadIcon className="h-4 w-4" />
            <span className="hidden xl:inline">Brochure</span>
          </a>
        </div>

        <div className="flex items-center gap-1 lg:-ml-3">
          <a
            href={BUSINESS_INFO.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GLAZMARK on Facebook"
            className="press inline-flex h-11 w-11 items-center justify-center rounded-lg text-navy-primary hover:bg-[#F4F6F8] hover:text-[#1877F2] transition-colors"
          >
            <FacebookIcon className="h-5 w-5" />
          </a>
          <a
            href={BUSINESS_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GLAZMARK on Instagram"
            className="press inline-flex h-11 w-11 items-center justify-center rounded-lg text-navy-primary hover:bg-[#F4F6F8] hover:text-[#E4405F] transition-colors"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-md text-navy-primary hover:bg-[#F4F6F8] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent"
          >
            {mobileOpen ? (
              <XIcon className="h-6 w-6" aria-hidden="true" />
            ) : (
              <MenuIcon className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="menu-in lg:hidden fixed inset-x-0 top-16 sm:top-[76px] bottom-0 z-50 flex flex-col overflow-y-auto bg-white"
        >
          <nav aria-label="Mobile Navigation" className="px-4 pt-4">
            {NAV_LINKS.map((link, i) => {
              const isActive = activeHref === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  aria-current={isActive ? "page" : undefined}
                  style={{ animationDelay: `${40 + i * 40}ms` }}
                  className={`menu-in group flex items-center justify-between border-b border-[#F0F2F5] py-4 text-2xl font-semibold tracking-tight ${
                    isActive ? "text-teal-accent" : "text-navy-primary"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 text-xs font-medium tabular-nums text-[#98A2B3]">
                      0{i + 1}
                    </span>
                    {link.label}
                  </span>
                  <ArrowRightIcon
                    aria-hidden="true"
                    className={`h-5 w-5 transition-transform group-active:translate-x-1 ${
                      isActive ? "text-teal-accent" : "text-[#98A2B3]"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div
            className="menu-in px-4 pt-6"
            style={{ animationDelay: "200ms" }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-accent">
              Products
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/${product.slug}`}
                    onClick={handleLinkClick}
                    className="press flex items-center gap-2.5 rounded-lg border border-[#E4E7EC] p-1.5 pr-2 text-xs font-medium leading-snug text-navy-primary"
                  >
                    <Image
                      src={product.image}
                      alt=""
                      width={40}
                      height={40}
                      className="h-10 w-10 shrink-0 rounded-lg object-cover"
                    />
                    {product.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="menu-in sticky bottom-0 mt-auto border-t border-[#E4E7EC] bg-[#F8FAFC] px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] grid grid-cols-3 gap-2"
            style={{ animationDelay: "240ms" }}
          >
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote("General Consultation");
              }}
              className="press col-span-3 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-navy-primary text-sm font-semibold text-white cursor-pointer"
            >
              Get a Quote
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={BUSINESS_INFO.phones[0].href}
              className="press inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#D0D5DD] bg-white text-sm font-semibold text-navy-primary"
            >
              <PhoneIcon
                className="h-4 w-4 text-teal-hover"
                aria-hidden="true"
              />
              Call
            </a>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#D0D5DD] bg-white text-sm font-semibold text-navy-primary"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              WhatsApp
            </a>
            <a
              href="/glazmark-fenestration-brochure.pdf"
              download="GLAZMARK-Brochure.pdf"
              className="press inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#D0D5DD] bg-white text-sm font-semibold text-navy-primary"
            >
              <DownloadIcon className="h-4 w-4 text-teal-hover" aria-hidden="true" />
              Brochure
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
