"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRODUCTS } from "@/data/fenestration";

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

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#E4E7EC]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-6">
        <Link
          href="/"
          className="inline-flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A88F] rounded"
          aria-label="Glazmark Fenestration Home"
        >
          <Image
            src="/images/glazmark-logo-nav.png"
            alt="Glazmark Fenestration"
            width={902}
            height={210}
            preload
            className="h-8 sm:h-10 w-auto object-contain"
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-9"
        >
          {NAV_LINKS.map((link) => {
            const isProductRoute =
              pathname.startsWith("/products") ||
              PRODUCTS.some((p) => pathname === `/${p.slug}`);
            const isActive =
              (link.href === "/" && pathname === "/") ||
              (link.href === "/products" && isProductRoute) ||
              (link.href === "/about" && pathname === "/about") ||
              (link.href === "/contact" && pathname === "/contact");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#062653] font-semibold"
                    : "text-[#062653]/85 hover:text-[#00A88F]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center">
          <button
            type="button"
            onClick={() => onOpenQuote("General Consultation")}
            className="bg-[#00A88F] hover:bg-[#008f79] text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors cursor-pointer"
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
          className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-[#062653] hover:bg-[#F4F6F8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A88F]"
        >
          {mobileOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden bg-white border-t border-[#E4E7EC] px-4 py-4 space-y-3 shadow-md"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="px-3 py-2.5 rounded-md text-sm font-medium text-[#062653] hover:bg-[#F4F6F8] hover:text-[#00A88F] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#E4E7EC]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote("General Consultation");
              }}
              className="w-full bg-[#00A88F] hover:bg-[#008f79] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              Get a Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
