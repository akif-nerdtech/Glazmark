import Image from "next/image";
import Link from "next/link";
import type { ProductItem } from "@/data/fenestration";
import { BUSINESS_INFO, whatsappHref } from "@/data/business";
import { ArrowRightIcon, PhoneIcon } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";

interface ProductCardProps {
  product: ProductItem;
  headingLevel?: "h2" | "h3";
  onQuote: (topic: string) => void;
}

export default function ProductCard({
  product,
  headingLevel = "h3",
  onQuote,
}: ProductCardProps) {
  const Heading = headingLevel;
  const secondary =
    "press inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#D0D5DD] bg-white pl-1.5 pr-3 text-xs font-semibold text-navy-primary hover:border-navy-primary/40 hover:bg-[#F8FAFC] transition-colors";

  return (
    <article className="reveal group relative bg-white rounded-lg overflow-hidden border border-[#E4E7EC] shadow-[0_2px_10px_rgba(16,24,40,0.04)] hover:shadow-[0_10px_24px_rgba(10,22,40,0.12)] motion-safe:transition-shadow motion-safe:duration-300 flex flex-col">
      <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-slate-200">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 270px"
          className="object-cover object-center motion-safe:group-hover:scale-105 motion-safe:transition-transform motion-safe:duration-300"
        />
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <Heading className="text-sm font-bold text-navy-primary leading-snug">
            {product.title}
          </Heading>
          <p className="mt-1.5 text-xs text-[#475467] leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-4">
          <Link
            href={`/${product.slug}`}
            className="text-xs font-semibold text-teal-accent hover:text-teal-hover transition-colors after:absolute after:inset-0 after:content-['']"
          >
            View details
          </Link>

          <div className="relative z-10 mt-3 grid grid-cols-2 gap-2">
            <a
              href={BUSINESS_INFO.phones[0].href}
              aria-label={`Call about ${product.title}`}
              className={secondary}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-accent/15 text-navy-primary">
                <PhoneIcon className="h-3 w-3" />
              </span>
              Call
            </a>
            <a
              href={whatsappHref(product.title)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp about ${product.title}`}
              className={secondary}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15 text-[#128C4B]">
                <WhatsAppIcon className="h-3 w-3" />
              </span>
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => onQuote(product.title)}
              aria-label={`Get a quote for ${product.title}`}
              className="press group/quote col-span-2 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-navy-primary text-xs font-semibold text-white shadow-[0_6px_16px_rgba(10,22,40,0.18)] hover:bg-navy-secondary transition-colors cursor-pointer"
            >
              Get Quote
              <ArrowRightIcon className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:group-hover/quote:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
