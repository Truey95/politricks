import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav id="main-nav" className="fixed top-0 left-0 right-0 z-50 transition-all duration-700 py-10" data-sd-id="6">
            <div className="container mx-auto px-10 flex items-center justify-between" data-sd-id="7">
                <a href="/" id="nav-home" className="text-3xl font-display uppercase tracking-tighter text-white group flex items-center gap-2" data-sd-id="8">
                    <span className="w-3 h-3 bg-[#b30000] rounded-full group-hover:scale-150 transition-transform" data-sd-id="9"></span>
                    Politrickkks
                </a>
                
                <div className="hidden lg:flex items-center space-x-12" data-sd-id="10">
                    <a href="index.html#manifesto" id="link-manifesto" className="text-xs uppercase tracking-[0.3em] font-bold text-white/60 hover:text-[#b30000] transition-colors" data-sd-id="11">Manifesto</a>
                    <a href="index.html#shop" id="link-resistance" className="text-xs uppercase tracking-[0.3em] font-bold text-white/60 hover:text-[#b30000] transition-colors" data-sd-id="12">Shop</a>
                    <a href="/events" id="link-voices" className="text-xs uppercase tracking-[0.3em] font-bold text-white/60 hover:text-[#b30000] transition-colors" data-sd-id="13">Events</a>
                    <a href="/blog" id="link-archive" className="text-xs uppercase tracking-[0.3em] font-bold text-white/60 hover:text-[#b30000] transition-colors" data-sd-id="14">Archive</a>
                </div>

                <a href="#join" id="link-cta" className="relative group overflow-hidden px-10 py-4 bg-[#b30000] rounded-full" data-sd-id="15">
                    <span className="relative z-10 text-xs font-bold uppercase tracking-widest text-[#580000]" data-sd-id="16">Join The Front</span>
                    <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" data-sd-id="17"></div>
                </a>
            </div>
        </nav>
  );
}