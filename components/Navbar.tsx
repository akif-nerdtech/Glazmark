"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRODUCTS } from "@/data/fenestration";
import { BUSINESS_INFO } from "@/data/business";
import { MenuIcon, PhoneIcon, XIcon } from "lucide-react";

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
          aria-label="Glazmark Fenestration Home"
        >
          <Image
            src="/images/glazmark-logo-nav.png"
            alt="Glazmark Fenestration"
            width={1200}
            height={281}
            className="h-8 sm:h-10 w-auto object-contain"
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-9"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 text-sm transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-teal-accent after:transition-transform ${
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

        <div className="hidden md:flex items-center gap-3">
          <a
            href={BUSINESS_INFO.phones[0].href}
            className="press inline-flex items-center gap-2 border border-navy-primary/20 text-navy-primary hover:bg-[#F4F6F8] text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
          >
            <PhoneIcon className="h-4 w-4" />
            Call us
          </a>
          <button
            type="button"
            onClick={() => onOpenQuote("General Consultation")}
            className="press bg-teal-accent hover:bg-teal-hover text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors cursor-pointer"
          >
            Get a Quote
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-navy-primary hover:bg-[#F4F6F8] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent"
        >
          {mobileOpen ? (
            <XIcon className="h-6 w-6" aria-hidden="true" />
          ) : (
            <MenuIcon className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        id="mobile-navigation"
        hidden={!mobileOpen}
        className="md:hidden bg-white border-t border-[#E4E7EC] px-4 py-4 space-y-3 shadow-md"
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              aria-current={activeHref === link.href ? "page" : undefined}
              className={`px-3 py-2.5 rounded-md text-sm transition-colors ${
                activeHref === link.href
                  ? "bg-teal-accent/10 font-semibold text-teal-accent"
                  : "font-medium text-navy-primary hover:bg-[#F4F6F8] hover:text-teal-accent"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="pt-2 border-t border-[#E4E7EC] grid gap-2">
          <a
            href={BUSINESS_INFO.phones[0].href}
            className="press inline-flex items-center justify-center gap-2 border border-navy-primary/20 text-navy-primary text-sm font-semibold px-5 py-2.5 rounded-lg"
          >
            <PhoneIcon className="h-4 w-4" />
            Call us
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote("General Consultation");
            }}
            className="press w-full bg-teal-accent hover:bg-teal-hover text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
          >
            Get a Quote
          </button>
        </div>
      </div>
    </header>
  );
}
