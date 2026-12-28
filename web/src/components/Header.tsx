import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

function MenuIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function SearchIcon({ size = 17, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <line x1="20" y1="20" x2="16.2" y2="16.2" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M6 7h12l1 13H5L6 7z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
    </svg>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const solid = !isHome || scrolled || searchOpen || mobileOpen;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    if (trimmed) {
      navigate(`/?q=${encodeURIComponent(trimmed)}#shop`);
    } else {
      navigate('/#shop');
    }
  };

  return (
    <>
      <header
        id="siteHeader"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          solid
            ? 'bg-white text-[#333333] border-b border-[#e5e5e5]'
            : 'bg-transparent text-white border-b border-transparent'
        }`}
      >
        <div className="w-full px-4 md:px-6 lg:px-8 h-14 grid grid-cols-[1fr,auto,1fr] items-center gap-4">
          {/* Left Navigation */}
          <div className="flex items-center justify-start gap-6 lg:gap-8">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden p-1 -ml-1 hover:opacity-70 transition-opacity"
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>

            <nav className="hidden lg:flex items-center gap-7">
              <a
                href="/#shop"
                className="text-[11px] font-medium uppercase tracking-[0.2em] hover:opacity-60 transition-opacity"
              >
                Shop
              </a>
              <a
                href="/#manifesto"
                className="text-[11px] font-medium uppercase tracking-[0.2em] hover:opacity-60 transition-opacity"
              >
                Manifesto
              </a>
              <Link
                to="/events"
                className="text-[11px] font-medium uppercase tracking-[0.2em] hover:opacity-60 transition-opacity"
              >
                Events
              </Link>
              <Link
                to="/blog"
                className="text-[11px] font-medium uppercase tracking-[0.2em] hover:opacity-60 transition-opacity"
              >
                Archive
              </Link>
              <Link
                to="/podcast"
                className="text-[11px] font-medium uppercase tracking-[0.2em] hover:opacity-60 transition-opacity"
              >
                Podcast
              </Link>
            </nav>
          </div>

          {/* Center Boxed Wordmark (Kith signature) */}
          <Link
            to="/"
            id="nav-home"
            className={`px-3 py-1 text-[13px] md:text-[14px] font-bold uppercase tracking-[0.18em] transition-colors ${
              solid ? 'bg-[#111111] text-white' : 'bg-white text-[#111111]'
            }`}
          >
            Politrickkks
          </Link>

          {/* Right Utility Actions */}
          <div className="flex items-center justify-end gap-5">
            <Link
              to="/terms"
              className="hidden md:inline-block text-[11px] font-medium uppercase tracking-[0.2em] hover:opacity-60 transition-opacity"
            >
              Ethos
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
              className="p-1 hover:opacity-60 transition-opacity"
            >
              {searchOpen ? <CloseIcon size={17} /> : <SearchIcon />}
            </button>

            <button
              type="button"
              className="snipcart-checkout relative flex items-center gap-1.5 p-1 -mr-1 hover:opacity-60 transition-opacity"
              aria-label="Shopping Bag"
            >
              <BagIcon />
              <span className="snipcart-items-count text-[10px] font-semibold tracking-[0.05em]">
                0
              </span>
            </button>
          </div>
        </div>

        {/* Slide-down Search Bar */}
        {searchOpen && (
          <div className="w-full bg-white border-t border-[#e5e5e5] px-4 md:px-6 lg:px-8 py-4 text-[#333333]">
            <form onSubmit={handleSearch} className="max-w-3xl mx-auto flex items-center gap-3">
              <SearchIcon size={16} className="text-[#666666] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search collections, graphic editions, tees..."
                className="w-full bg-transparent text-[13px] tracking-[0.02em] py-1.5 border-b border-[#e5e5e5] focus:border-[#111111] focus:outline-none placeholder:text-[#999999]"
              />
              <button type="submit" className="btn-kith-solid-dark min-w-[96px] py-2 px-4">
                Search
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-[82%] max-w-sm h-full bg-white text-[#333333] pt-20 px-6 pb-8 flex flex-col justify-between overflow-y-auto">
            <nav className="flex flex-col divide-y divide-[#e5e5e5]">
              <a
                href="/#shop"
                onClick={() => setMobileOpen(false)}
                className="py-4 text-[12px] font-medium uppercase tracking-[0.2em]"
              >
                Shop All
              </a>
              <a
                href="/#manifesto"
                onClick={() => setMobileOpen(false)}
                className="py-4 text-[12px] font-medium uppercase tracking-[0.2em]"
              >
                Manifesto
              </a>
              <Link
                to="/events"
                className="py-4 text-[12px] font-medium uppercase tracking-[0.2em]"
              >
                Events
              </Link>
              <Link
                to="/blog"
                className="py-4 text-[12px] font-medium uppercase tracking-[0.2em]"
              >
                Archive
              </Link>
              <Link
                to="/podcast"
                className="py-4 text-[12px] font-medium uppercase tracking-[0.2em]"
              >
                Podcast
              </Link>
              <Link
                to="/shipping"
                className="py-4 text-[12px] font-medium uppercase tracking-[0.2em]"
              >
                Shipping
              </Link>
              <Link
                to="/terms"
                className="py-4 text-[12px] font-medium uppercase tracking-[0.2em]"
              >
                Ethos &amp; Terms
              </Link>
            </nav>

            <div className="pt-6 border-t border-[#e5e5e5] text-[10px] uppercase tracking-[0.15em] text-[#666666]">
              Harlem, NYC — Est. 2024
            </div>
          </aside>
        </div>
      )}
    </>
  );
}