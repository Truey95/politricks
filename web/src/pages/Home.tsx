import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCarousel, { ProductCard } from '../components/ProductCarousel';
import SizeGuideModal from '../components/SizeGuideModal';
import { EDITORIAL_GRID, PRODUCTS, type ProductCategory } from '../data/products';

const CATEGORIES = ['All', 'Outerwear', 'Fleece', 'Shorts', 'Headwear', 'Accessories'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [sizeGuideCategory, setSizeGuideCategory] = useState<ProductCategory | undefined>(undefined);

  const openSizeGuide = (category?: ProductCategory) => {
    setSizeGuideCategory(category);
    setSizeGuideOpen(true);
  };

  const searchQuery = (searchParams.get('q') || '').trim().toLowerCase();

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !searchQuery ||
        item.name.toLowerCase().includes(searchQuery) ||
        item.subtitle.toLowerCase().includes(searchQuery) ||
        item.category.toLowerCase().includes(searchQuery);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const clearSearch = () => {
    searchParams.delete('q');
    setSearchParams(searchParams);
  };

  return (
    <div className="bg-white text-[#333333]">
      {/* 1. Primary Full-Bleed Split Campaign Hero (Video + Product Photo) */}
      <section className="relative w-full h-[84vh] min-h-[540px] max-h-[860px] bg-[#111111] overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-1 lg:grid-cols-2">
          <div className="relative w-full h-full overflow-hidden bg-black">
            <iframe
              src="https://www.youtube.com/embed/nL_dE7IP37s?autoplay=1&mute=1&loop=1&playlist=nL_dE7IP37s&start=20&controls=0&rel=0&modestbranding=1&playsinline=1"
              title="Politrickkks Landing Video"
              allow="autoplay; encrypted-media; picture-in-picture"
              className="w-full h-full scale-[1.25] pointer-events-none border-0"
            />
          </div>
          <div className="relative hidden lg:block w-full h-full overflow-hidden border-l border-white/15">
            <img
              src="/assets/Photoroom_20251208_114324.jpeg"
              alt="The Ancestors Varsity Jacket"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
        <div className="kith-gradient-top absolute inset-0 pointer-events-none" />
        <div className="kith-gradient-bottom absolute inset-0 pointer-events-none" />

        <div className="relative z-10 h-full w-full px-4 md:px-6 lg:px-8 pb-8 md:pb-12 flex flex-col items-center text-center justify-end lg:grid lg:grid-cols-[1.2fr,120px,1fr] lg:items-end lg:text-left gap-5 animate-kith-fade">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/80">
              Harlem, NYC &nbsp;·&nbsp; Built for the Unbroken
            </span>
            <h1 className="kith-heading text-[34px] sm:text-[42px] lg:text-[50px] text-white">
              Unify. Resist. Clothe.
            </h1>
            <p className="text-[13px] md:text-[14px] font-light text-white/85 leading-relaxed">
              Clothing as a manifesto. A platform for the culture, by the culture — the collective
              uniform for the modern movement.
            </p>
          </div>

          <div className="hidden lg:block" />

          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3">
            <a href="#shop" className="btn-kith-outline-light">
              Shop Now
            </a>
            <a href="#manifesto" className="btn-kith-outline-light">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* 2. Featured Collection Carousel (Kith section-collection-carousel) */}
      <ProductCarousel products={PRODUCTS} ctaLabel="Shop All" ctaHref="#shop" />

      {/* 3. Secondary Full-Bleed Campaign Hero (Manifesto) */}
      <section
        id="manifesto"
        className="relative w-full h-[70vh] min-h-[480px] max-h-[760px] bg-[#111111] overflow-hidden"
      >
        <img
          src="/assets/Photoroom_20251208_114324.jpeg"
          alt="The Ancestors Varsity Jacket"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="kith-gradient-bottom absolute inset-0 pointer-events-none" />

        <div className="relative z-10 h-full w-full px-4 md:px-6 lg:px-8 pb-8 md:pb-12 flex flex-col items-center text-center justify-end lg:grid lg:grid-cols-[1.2fr,120px,1fr] lg:items-end lg:text-left gap-5">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/80">
              Manifesto
            </span>
            <h2 className="kith-heading text-[32px] sm:text-[40px] lg:text-[46px] text-white">
              The Power of the Collective
            </h2>
            <p className="text-[13px] md:text-[14px] font-light text-white/85 leading-relaxed">
              &ldquo;We don&apos;t just sell clothes; we equip movements. Every thread is a
              conversation about sovereignty, dignity, and the future of our heritage.&rdquo;
            </p>
          </div>

          <div className="hidden lg:block" />

          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3">
            <Link to="/blog" className="btn-kith-outline-light">
              Read Archive
            </Link>
            <Link to="/events" className="btn-kith-outline-light">
              View Events
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Core Collectives Full Grid with Minimal Filters */}
      <section id="shop" className="bg-white py-14 md:py-20 px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 mb-8 border-b border-[#e5e5e5]">
          <div>
            <span className="kith-micro text-[#666666] block mb-2">Collection</span>
            <h2 className="kith-heading text-[30px] md:text-[38px] text-[#111111]">
              Core Collectives
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`text-[11px] uppercase tracking-[0.16em] pb-1 border-b transition-colors ${
                  activeCategory === category
                    ? 'text-[#111111] border-[#111111] font-medium'
                    : 'text-[#666666] border-transparent hover:text-[#111111]'
                }`}
              >
                {category}
              </button>
            ))}
            <button
              type="button"
              onClick={() => openSizeGuide(activeCategory === 'All' ? 'Outerwear' : activeCategory)}
              className="text-[11px] uppercase tracking-[0.16em] pb-1 border-b border-transparent text-[#666666] hover:text-[#111111] underline underline-offset-4 transition-colors"
            >
              Size Guide
            </button>
          </div>
        </div>

        {searchQuery && (
          <div className="mb-6 flex items-center justify-between bg-[#f2f2f2] px-4 py-3 text-[11px] uppercase tracking-[0.12em]">
            <span>
              Showing {filteredProducts.length} result{filteredProducts.length === 1 ? '' : 's'} for{' '}
              &ldquo;{searchParams.get('q')}&rdquo;
            </span>
            <button
              type="button"
              onClick={clearSearch}
              className="underline underline-offset-4 hover:text-black"
            >
              Clear
            </button>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-[#f2f2f2]">
            <p className="kith-heading text-[24px] text-[#111111] mb-3">No pieces found</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                clearSearch();
              }}
              className="btn-kith-outline-dark"
            >
              View All Pieces
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-3 gap-y-8 md:gap-x-4 md:gap-y-10">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenSizeGuide={openSizeGuide}
              />
            ))}
          </div>
        )}
      </section>

      {/* 5. Exclusive 3D Collection Gallery (Preserves model-viewer) */}
      <section
        id="gallery"
        className="bg-[#f2f2f2] border-y border-[#e5e5e5] py-14 md:py-20 px-4 md:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr,1.4fr] gap-8 lg:gap-12 items-center">
          <div className="flex flex-col gap-4">
            <span className="kith-micro text-[#666666]">Digital Exhibition</span>
            <h2 className="kith-heading text-[32px] md:text-[42px] text-[#111111]">
              Exclusive 3D Collection
            </h2>
            <p className="text-[13px] md:text-[14px] font-light text-[#555555] leading-relaxed max-w-md">
              Inspect our archival centerpiece in full 360° detail. Drag to rotate, scroll to zoom,
              or launch AR on supported devices.
            </p>
            <div className="pt-2">
              <a href="#shop" className="btn-kith-outline-dark">
                Explore Collection
              </a>
            </div>
          </div>

          <div className="w-full h-[420px] md:h-[520px] bg-white border border-[#e5e5e5] relative">
            <model-viewer
              src="https://holoengine1.com/hologram-creation/assets/holo-mt3plmdh.glb"
              auto-rotate
              camera-controls
              ar
              shadow-intensity="1"
              style={{ width: '100%', height: '100%' }}
            />
            <span className="absolute bottom-3 left-3 text-[9px] uppercase tracking-[0.16em] text-[#666666] bg-white/90 px-2 py-1 border border-[#e5e5e5] pointer-events-none">
              Interactive 3D · Drag to Rotate
            </span>
          </div>
        </div>
      </section>

      {/* 6. Editorial Image Grid (Kith section-images-grid — 2-up / 4-up) */}
      <section className="bg-white py-3 px-2 md:px-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
          {EDITORIAL_GRID.map((tile) => {
            const isHash = tile.to.startsWith('/#');
            const content = (
              <div className="relative aspect-[4/3] md:aspect-[5/4] overflow-hidden bg-[#111111] group">
                <img
                  src={tile.image}
                  alt={tile.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="kith-gradient-bottom absolute inset-0 pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="max-w-sm">
                    <h3 className="kith-heading text-[26px] md:text-[32px] text-white">
                      {tile.title}
                    </h3>
                    <p className="text-[12px] font-light text-white/85 mt-1 leading-relaxed">
                      {tile.subtitle}
                    </p>
                  </div>
                  <span className="btn-kith-outline-light shrink-0 w-fit">{tile.cta}</span>
                </div>
              </div>
            );

            return isHash ? (
              <a key={tile.title} href={tile.to} className="block">
                {content}
              </a>
            ) : (
              <Link key={tile.title} to={tile.to} className="block">
                {content}
              </Link>
            );
          })}
        </div>
      </section>
      <SizeGuideModal
        open={sizeGuideOpen}
        initialCategory={sizeGuideCategory}
        onClose={() => setSizeGuideOpen(false)}
      />
    </div>
  );
}