import { useState } from 'react';
import { Link } from 'react-router-dom';

function CaretIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className={`transition-transform duration-200 ${open ? 'rotate-90' : ''}`}
      aria-hidden="true"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

interface FooterGroup {
  title: string;
  links: { label: string; to: string; external?: boolean }[];
}

const FOOTER_GROUPS: FooterGroup[] = [
  {
    title: 'Learn',
    links: [
      { label: 'Manifesto', to: '/#manifesto' },
      { label: '3D Gallery', to: '/#gallery' },
      { label: 'Archive', to: '/blog' },
      { label: 'Podcast', to: '/podcast' },
    ],
  },
  {
    title: 'Politrickkks',
    links: [
      { label: 'Shop All', to: '/#shop' },
      { label: 'Tours & Events', to: '/events' },
      { label: 'Harlem, NYC', to: '/events' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { label: 'Shipping & Returns', to: '/shipping' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Ethos & Terms', to: '/terms' },
    ],
  },
  {
    title: 'Follow Us',
    links: [
      { label: 'Instagram', to: '#', external: true },
      { label: 'Twitter', to: '#', external: true },
      { label: 'LinkedIn', to: '#', external: true },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="site-footer bg-[#f2f2f2] text-[#333333] border-t border-[#e5e5e5] px-4 md:px-6 lg:px-8 pt-10 pb-8">
      <div className="w-full">
        {/* Desktop Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.6fr,1fr,1fr,1fr,1fr] gap-8 lg:gap-10">
          {/* Newsletter */}
          <div className="pb-6 lg:pb-0 border-b border-[#d9d9d9] lg:border-b-0">
            <h3 className="kith-micro text-[#111111] mb-4">Join Our List</h3>
            {subscribed ? (
              <p className="text-[11px] text-[#333333] py-2">
                Thank you. You&apos;re on the list for strategic updates and drop access.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="flex w-full max-w-md">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="flex-1 bg-white border border-[#cccccc] border-r-0 px-3 py-2.5 text-[11px] text-[#333333] placeholder:text-[#888888] focus:outline-none focus:border-[#111111]"
                />
                <button
                  type="submit"
                  className="bg-[#222222] text-white text-[10px] font-semibold uppercase tracking-[0.14em] px-5 py-2.5 hover:bg-black transition-colors whitespace-nowrap"
                >
                  Submit
                </button>
              </form>
            )}
            <p className="mt-3 text-[10px] leading-relaxed text-[#666666]">
              By signing up, you agree to receive drop alerts, editorial updates, and our{' '}
              <Link to="/terms" className="underline underline-offset-2 hover:text-[#111111]">
                terms
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="underline underline-offset-2 hover:text-[#111111]">
                privacy policy
              </Link>
              .
            </p>
          </div>

          {/* Link Columns (accordion on mobile, expanded grid on desktop) */}
          {FOOTER_GROUPS.map((group) => {
            const isOpen = openSection === group.title;
            return (
              <div
                key={group.title}
                className="border-b border-[#d9d9d9] lg:border-b-0 pb-3 lg:pb-0"
              >
                <button
                  type="button"
                  onClick={() => setOpenSection(isOpen ? null : group.title)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between lg:hidden py-1"
                >
                  <span className="kith-micro text-[#111111]">{group.title}</span>
                  <CaretIcon open={isOpen} />
                </button>

                <h3 className="hidden lg:block kith-micro text-[#111111] mb-4">{group.title}</h3>

                <ul
                  className={`flex-col gap-2.5 mt-3 lg:mt-0 ${
                    isOpen ? 'flex' : 'hidden lg:flex'
                  }`}
                >
                  {group.links.map((link) => (
                    <li key={link.label}>
                      {link.to.startsWith('/#') || link.external ? (
                        <a
                          href={link.to}
                          className="text-[10px] font-medium uppercase tracking-[0.1em] text-[#555555] hover:text-[#111111] transition-colors"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          to={link.to}
                          className="text-[10px] font-medium uppercase tracking-[0.1em] text-[#555555] hover:text-[#111111] transition-colors"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Bottom Legal Utility Bar */}
        <div className="mt-12 pt-6 border-t border-[#d9d9d9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[10px] uppercase tracking-[0.1em] text-[#666666]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>Select Site: Politrickkks.com</span>
            <span>Currency: US / $</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>© 2026 Politrickkks Studio</span>
            <span>All Power to the People</span>
          </div>
        </div>
      </div>
    </footer>
  );
}