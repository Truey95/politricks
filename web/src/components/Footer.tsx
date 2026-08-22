import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="pt-40 pb-20 bg-[#050505] relative overflow-hidden border-t border-[#b30000]/10" data-sd-id="98">
            <div className="container mx-auto px-10 relative z-10" data-sd-id="99">
                <div className="flex flex-col lg:flex-row justify-between items-start gap-20" data-sd-id="100">
                    <div className="max-w-2xl" data-sd-id="101">
                        <h2 className="text-5xl md:text-7xl font-display text-white mb-10 leading-tight uppercase" data-sd-id="102">
                            Join the <br /><span className="text-[#b30000]" data-sd-id="103">Resistance</span> Movement.
                        </h2>
                        <div className="flex flex-col sm:flex-row gap-6 items-stretch sm:items-center" data-sd-id="104">
                            <input type="email" placeholder="Enter your transmission..." className="bg-[#111] border border-white/10 rounded-full px-8 py-5 text-white focus:outline-none focus:border-[#b30000] transition-colors w-full sm:w-80" data-sd-id="105" />
                            <button className="px-10 py-5 bg-[#580000] text-white font-bold uppercase text-xs tracking-widest rounded-full hover:bg-[#b30000] hover:text-[#580000] transition-all" data-sd-id="106">
                                Subscribe
                            </button>
                        </div>
                        <p className="mt-6 text-white/30 text-[10px] uppercase tracking-widest" data-sd-id="107">Receive strategic updates and exclusive drop access.</p>
                    </div>
                    
                    <div className="flex flex-col lg:items-end gap-16" data-sd-id="108">
                        <div className="flex gap-10" data-sd-id="109">
                            <a href="#" id="social-ig" className="text-2xl text-white/40 hover:text-[#b30000] transition-colors" data-sd-id="110"><iconify-icon icon="mdi:instagram"></iconify-icon></a>
                            <a href="#" id="social-tw" className="text-2xl text-white/40 hover:text-[#b30000] transition-colors" data-sd-id="111"><iconify-icon icon="mdi:twitter"></iconify-icon></a>
                            <a href="#" id="social-li" className="text-2xl text-white/40 hover:text-[#b30000] transition-colors" data-sd-id="112"><iconify-icon icon="mdi:linkedin"></iconify-icon></a>
                        </div>
                        <div className="text-right" data-sd-id="113">
                            <p className="text-[10vw] font-display text-[#b30000]/5 leading-none select-none" data-sd-id="114">POLITRICKKKS</p>
                        </div>
                    </div>
                </div>
                
                <div className="mt-40 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6" data-sd-id="115">
                    <p className="text-[10px] uppercase tracking-widest text-white/20" data-sd-id="116">© 2024 Politrickkks Studio. All Power to the People.</p>
                    <div className="flex gap-8 text-[10px] uppercase tracking-widest text-white/20" data-sd-id="117">
                        <a href="shipping.html" id="legal-ship" className="hover:text-white transition-colors" data-sd-id="118">Shipping</a>
                        <a href="privacy.html" id="legal-privacy" className="hover:text-white transition-colors" data-sd-id="119">Privacy</a>
                        <a href="terms.html" id="legal-ethos" className="hover:text-white transition-colors" data-sd-id="120">Ethos</a>
                    </div>
                </div>
            </div>
        </footer>
  );
}