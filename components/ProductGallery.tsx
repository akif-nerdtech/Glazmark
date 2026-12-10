"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react";

export interface GalleryImage {
  src: string;
  alt: string;
}

/** Product photo grid; tap a photo to view it large. Native <dialog> handles Escape, focus and the backdrop. */
export default function ProductGallery({
  title,
  images,
}: {
  title: string;
  images: GalleryImage[];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const step = (by: number) =>
    setIndex((i) => (i + by + images.length) % images.length);
  const current = images[index];

  return (
    <div>
      <p className="reveal text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-accent">
        GALLERY
      </p>
      <h2 className="reveal mt-1 text-xl sm:text-2xl font-bold text-navy-primary">
        {title} gallery
      </h2>

      <ul className="mt-6 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {images.map((image, i) => (
          <li key={image.src} className="reveal">
            <button
              type="button"
              onClick={() => {
                setIndex(i);
                dialogRef.current?.showModal();
              }}
              className="press group relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-slate-200 cursor-zoom-in"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 380px"
                className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`${title} photos`}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="dialog-in m-auto w-[min(1100px,calc(100vw-2rem))] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-navy-primary/85 backdrop:backdrop-blur-sm"
      >
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg bg-navy-primary">
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            fill
            sizes="(max-width: 1100px) 100vw, 1100px"
            className="step-in object-contain"
          />
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 text-white">
          <p className="text-sm text-slate-300 tabular-nums">
            {index + 1} / {images.length}
          </p>
          <div className="flex gap-2">
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="press inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                >
                  <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="press inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                >
                  <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close gallery"
              className="press inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              <XIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
