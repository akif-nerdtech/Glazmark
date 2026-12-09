import Image from "next/image";
import Link from "next/link";
import type { ProductItem } from "@/data/fenestration";

interface ProductCardProps {
  product: ProductItem;
  headingLevel?: "h2" | "h3";
}

export default function ProductCard({
  product,
  headingLevel = "h3",
}: ProductCardProps) {
  const Heading = headingLevel;

  return (
    <article className="group bg-white rounded-lg overflow-hidden border border-[#E4E7EC] shadow-[0_2px_10px_rgba(16,24,40,0.04)] hover:shadow-[0_10px_24px_rgba(6,38,83,0.12)] motion-safe:transition-all motion-safe:duration-300 flex flex-col">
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
          <Heading className="text-sm font-bold text-[#062653] leading-snug">
            {product.title}
          </Heading>
          <p className="mt-1.5 text-xs text-[#475467] leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-4">
          <Link
            href={`/${product.slug}`}
            className="text-xs font-semibold text-[#00A88F] hover:text-[#008f79] transition-colors"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
