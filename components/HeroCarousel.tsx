"use client";

import { ArrowRightIcon } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";
import { HERO_SLIDES } from "@/data/fenestration";

interface HeroCarouselProps {
  onConsult: (topic: string) => void;
  onExplore: () => void;
}

export default function HeroCarousel({
  onConsult,
  onExplore,
}: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [autoPlayAfterPointerSelection, setAutoPlayAfterPointerSelection] =
    useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updatePreference = () =>
      setPrefersReducedMotion(motionPreference.matches);

    updatePreference();
    motionPreference.addEventListener("change", updatePreference);
    return () =>
      motionPreference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const shouldPause =
      !autoPlayAfterPointerSelection && (isHovered || hasFocus);
    if (shouldPause || prefersReducedMotion) return;

    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => clearTimeout(timer);
  }, [
    activeIndex,
    autoPlayAfterPointerSelection,
    hasFocus,
    isHovered,
    prefersReducedMotion,
  ]);

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="home"
      aria-label="Glazmark Fenestration Featured Solutions"
      // Pause only for a mouse hover or keyboard focus. On touch screens a tap also fires
      // pointerenter and focuses the button, which used to stop the slides for good on mobile.
      onPointerEnter={(event) =>
        event.pointerType === "mouse" && setIsHovered(true)
      }
      onPointerLeave={() => setIsHovered(false)}
      onFocusCapture={(event) => {
        if (
          !(event.target instanceof HTMLElement) ||
          !event.target.matches(":focus-visible")
        )
          return;
        setHasFocus(true);
        setAutoPlayAfterPointerSelection(false);
      }}
      onKeyDownCapture={() => setAutoPlayAfterPointerSelection(false)}
      onBlurCapture={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setHasFocus(false);
        }
      }}
      className="relative w-full flex-1 min-h-[520px] sm:min-h-[570px] lg:min-h-[610px] pb-20 sm:pb-24 overflow-hidden flex items-end sm:items-center bg-navy-primary"
    >
      <div aria-hidden="true" className="parallax-bg absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => (
          <Image
            key={slide.id}
            src={slide.image}
            alt={idx === activeIndex ? slide.imageAlt : ""}
            aria-hidden={idx !== activeIndex}
            fill
            sizes="100vw"
            preload={idx === 0}
            className={`object-cover object-center motion-safe:transition-all motion-safe:duration-700 motion-safe:ease-smooth ${
              idx === activeIndex
                ? "opacity-100 scale-100"
                : "opacity-0 scale-[1.03] pointer-events-none"
            }`}
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 hidden sm:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(10,22,40, 0.96) 0%, rgba(10,22,40, 0.88) 40%, rgba(10,22,40, 0.45) 72%, rgba(10,22,40, 0.14) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 sm:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,22,40, 0.25) 0%, rgba(10,22,40, 0.55) 40%, rgba(10,22,40, 0.92) 70%, rgba(10,22,40, 0.96) 100%)",
        }}
      />

      <div className="parallax-fore relative z-10 w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-xl">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-teal-accent">
            {activeSlide.eyebrow}
          </p>

          <h1 className="mt-2.5 text-2xl sm:text-4xl lg:text-[42px] font-bold leading-[1.14] tracking-tight text-white">
            {activeSlide.heading}
          </h1>

          <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-slate-200 max-w-md">
            {activeSlide.description}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:flex">
            <button
              type="button"
              onClick={() => onConsult(activeSlide.label)}
              className="press group inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-teal-accent px-6 text-sm font-semibold text-navy-primary hover:bg-white cursor-pointer"
            >
              {activeSlide.primaryCta}
              <ArrowRightIcon
                aria-hidden="true"
                className="hidden h-4 w-4 transition-transform group-hover:translate-x-0.5 min-[400px]:block"
              />
            </button>
            <button
              type="button"
              onClick={onExplore}
              className="press inline-flex h-12 items-center justify-center whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 cursor-pointer"
            >
              {activeSlide.secondaryCta}
            </button>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <div
              className="flex items-center gap-1.5"
              role="group"
              aria-label="Choose a featured solution"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-pressed={isActive}
                    aria-label={`Show ${slide.label}`}
                    onClick={(event) => {
                      setActiveIndex(idx);
                      if (event.detail > 0 && !prefersReducedMotion) {
                        setAutoPlayAfterPointerSelection(true);
                      }
                    }}
                    className={`h-1.5 rounded-full motion-safe:transition-all cursor-pointer ${
                      isActive
                        ? "w-6 bg-teal-accent"
                        : "w-1.5 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                );
              })}
            </div>
            <span className="text-xs font-medium text-slate-200">
              {activeSlide.label}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
