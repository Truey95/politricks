import { useRef, useState } from 'react';
import type { Product, ProductCategory } from '../data/products';

const APPAREL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const;

function getSizesForCategory(category: ProductCategory): readonly string[] {
  if (category === 'Headwear' || category === 'Accessories') {
    return ['OS'];
  }
  return APPAREL_SIZES;
}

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
  onOpenSizeGuide?: (category: ProductCategory) => void;
}

export function ProductCard({ product, onOpenSizeGuide }: ProductCardProps) {
  const sizes = getSizesForCategory(product.category);
  const [selectedSize, setSelectedSize] = useState<string>(sizes[0] === 'OS' ? 'OS' : 'M');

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
          data-item-name={`${product.name} (${selectedSize})`}
          data-item-url={product.url}
          data-item-image={product.image}
          data-item-custom1-name="Size"
          data-item-custom1-options={sizes.join('|')}
          data-item-custom1-value={selectedSize}
          aria-label={`Quick add ${product.name}`}
          title={`Quick Add (${selectedSize})`}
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

      <div className="pt-3 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[12px] font-normal text-[#333333] leading-snug tracking-[0.01em]">
            {product.name}
          </h3>
          <span className="text-[12px] font-normal text-[#666666] whitespace-nowrap">
            ${product.price}
          </span>
        </div>

        {/* Size Selector */}
        <div className="flex flex-wrap items-center gap-1 pt-0.5">
          {sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size)}
              className={`px-1.5 py-0.5 text-[9px] uppercase tracking-[0.08em] border transition-colors ${
                selectedSize === size
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-white text-[#666666] border-[#e5e5e5] hover:border-[#333333]'
              }`}
            >
              {size}
            </button>
          ))}
          {onOpenSizeGuide && (
            <button
              type="button"
              onClick={() => onOpenSizeGuide(product.category)}
              className="ml-auto text-[9px] uppercase tracking-[0.1em] text-[#666666] hover:text-[#111111] underline underline-offset-2"
            >
              Size Chart
            </button>
          )}
        </div>

        <button
          type="button"
          className="snipcart-add-item text-left text-[10px] font-medium uppercase tracking-[0.14em] text-[#666666] hover:text-[#111111] underline underline-offset-4 decoration-transparent hover:decoration-[#111111] transition-all w-fit mt-0.5"
          data-item-id={product.id}
          data-item-price={product.price}
          data-item-name={`${product.name} (${selectedSize})`}
          data-item-url={product.url}
          data-item-image={product.image}
          data-item-custom1-name="Size"
          data-item-custom1-options={sizes.join('|')}
          data-item-custom1-value={selectedSize}
        >
          Add to Bag · {selectedSize}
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
