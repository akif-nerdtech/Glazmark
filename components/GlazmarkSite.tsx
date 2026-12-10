"use client";

import { useRouter } from "next/navigation";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import Sections from "@/components/Sections";
import ProductMarquee from "@/components/ProductMarquee";
import Footer from "@/components/Footer";
import { ConsultationModal } from "@/components/Modals";

export default function GlazmarkSite() {
  const { isOpen, topic, openQuote, closeQuote } =
    useQuoteModal("Glass Facade");
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101828]">
      <Navbar onOpenQuote={openQuote} />

      <main className="flex-1">
        {/* Hero + marquee fill the first screen below the sticky header (65px / 77px). */}
        <div className="relative flex flex-col min-h-[calc(100svh-65px)] sm:min-h-[calc(100svh-77px)]">
          <HeroCarousel
            onConsult={openQuote}
            onExplore={() => router.push("/products")}
          />
          <ProductMarquee />
        </div>
        <Sections onOpenQuote={openQuote} />
      </main>

      <Footer onOpenQuote={openQuote} />

      <ConsultationModal
        key={topic}
        isOpen={isOpen}
        initialTopic={topic}
        onClose={closeQuote}
      />
    </div>
  );
}
