import { useRef } from 'react';
import type { Product } from '../data/products';

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function ChevronIcon({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      {dir === 'left' ? <polyline points="15 18 9 12 15 6" /> : <polyline points="9 18 15 12 9 6" />}
    </svg>
  );
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col">
      <div
        className={`relative aspect-[4/5] w-full bg-[#f2f2f2] overflow-hidden flex items-center justify-center ${
          product.fit === 'cover' ? 'p-0' : 'p-5'
        }`}
      >
        {product.tag && (
          <span className="absolute top-3 left-3 z-10 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#333333] bg-white px-2 py-1 border border-[#e5e5e5]">
            {product.tag}
          </span>
        )}

        <button
          type="button"
          className="snipcart-add-item absolute top-3 right-3 z-10 w-8 h-8 bg-white/90 text-[#111111] flex items-center justify-center border border-[#e5e5e5] opacity-90 md:opacity-0 md:group-hover:opacity-100 hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-all duration-200"
          data-item-id={product.id}
          data-item-price={product.price}
          data-item-name={product.name}
          data-item-url={product.url}
          data-item-image={product.image}
          aria-label={`Quick add ${product.name}`}
          title="Quick Add"
        >
          <PlusIcon />
        </button>

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
            product.fit === 'cover' ? 'object-cover object-center' : 'object-contain'
          } ${product.multiplyBg ? 'mix-blend-multiply' : ''}`}
        />
      </div>

      <div className="pt-3 flex flex-col gap-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[12px] font-normal text-[#333333] leading-snug tracking-[0.01em]">
            {product.name}
          </h3>
          <span className="text-[12px] font-normal text-[#666666] whitespace-nowrap">
            ${product.price}
          </span>
        </div>
        <button
          type="button"
          className="snipcart-add-item text-left text-[10px] font-medium uppercase tracking-[0.14em] text-[#666666] hover:text-[#111111] underline underline-offset-4 decoration-transparent hover:decoration-[#111111] transition-all w-fit mt-0.5"
          data-item-id={product.id}
          data-item-price={product.price}
          data-item-name={product.name}
          data-item-url={product.url}
          data-item-image={product.image}
        >
          Add to Bag
        </button>
      </div>
    </article>
  );
}

interface ProductCarouselProps {
  products: Product[];
  ctaLabel?: string;
  ctaHref?: string;
}

export default function ProductCarousel({
  products,
  ctaLabel = 'Shop All',
  ctaHref = '#shop',
}: ProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.max(el.clientWidth * 0.75, 320), behavior: 'smooth' });
  };

  return (
    <section className="relative bg-white py-8 md:py-10 px-4 md:px-6 lg:px-8">
      <div className="relative">
        <button
          type="button"
          onClick={() => scrollBy(-1)}
          aria-label="Previous products"
          className="hidden lg:flex absolute -left-2 top-[40%] -translate-y-1/2 z-20 w-9 h-9 bg-white/95 border border-[#e5e5e5] items-center justify-center text-[#333333] hover:border-[#111111] transition-colors"
        >
          <ChevronIcon dir="left" />
        </button>

        <div
          ref={trackRef}
          className="flex gap-3 md:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="snap-start shrink-0 w-[64%] sm:w-[42%] md:w-[30%] lg:w-[19.2%]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollBy(1)}
          aria-label="Next products"
          className="hidden lg:flex absolute -right-2 top-[40%] -translate-y-1/2 z-20 w-9 h-9 bg-white/95 border border-[#e5e5e5] items-center justify-center text-[#333333] hover:border-[#111111] transition-colors"
        >
          <ChevronIcon dir="right" />
        </button>
      </div>

      <div className="mt-8 md:mt-10 flex justify-center">
        <a href={ctaHref} className="btn-kith-outline-dark">
          {ctaLabel}
        </a>
      </div>
    </section>
  );
}
