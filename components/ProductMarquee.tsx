import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/data/fenestration";

export default function ProductMarquee() {
  return (
    <section
      aria-labelledby="product-marquee-heading"
      className="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 bg-navy-primary/35 py-4 sm:py-5 backdrop-blur-md"
    >
      <h2 id="product-marquee-heading" className="sr-only">
        Browse our products
      </h2>
      <div className="marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <ul className="marquee-track flex w-max gap-4">
          {[...PRODUCTS, ...PRODUCTS].map((product, i) => {
            const isCopy = i >= PRODUCTS.length;
            return (
              <li key={`${product.id}-${i}`} aria-hidden={isCopy || undefined}>
                <Link
                  href={`/${product.slug}`}
                  tabIndex={isCopy ? -1 : undefined}
                  className="group flex items-center gap-3 rounded-full border border-white/20 bg-white/10 py-1.5 pl-1.5 pr-5 text-sm font-semibold text-white hover:border-teal-accent hover:bg-white/15 transition-colors"
                >
                  <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-slate-700">
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </span>
                  <span className="whitespace-nowrap group-hover:text-teal-accent transition-colors">
                    {product.title}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
