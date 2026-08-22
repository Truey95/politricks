export default function Home() {
  return (
    <div className="home-container">
      

        {/* Hero */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-40 pb-24" data-sd-id="18">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 z-0" data-sd-id="19">
                <div className="absolute inset-0 bg-[#580000]/30 mix-blend-multiply" data-sd-id="20"></div>
                <img src="https://images.unsplash.com/photo-1577744486770-020ab432da67?q=80&amp;w=2070&amp;auto=format&amp;fit=crop" alt="Resistance" className="w-full h-full object-cover grayscale brightness-[0.3]" data-sd-id="21"  />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/50" data-sd-id="22"></div>
            </div>

            {/* Floating Artistic Layers */}
            <div className="absolute -left-[5%] top-[10%] w-[45vw] max-w-[700px] z-10 opacity-60 animate-float mix-blend-screen overflow-hidden" data-sd-id="23">
                 <img src="https://framerusercontent.com/images/KNhiA5A2ykNYqNkj04Hk6BVg5A.png?width=1540&amp;height=1320" alt="Hand Up" className="w-full h-auto drop-shadow-[0_0_50px_rgba(197,160,89,0.3)] filter sepia-[0.5] hue-rotate-[320deg]" data-sd-id="24"  />
            </div>
            
            <div className="absolute -right-[5%] bottom-[5%] w-[40vw] max-w-[650px] z-10 opacity-60 animate-float mix-blend-screen"  data-sd-id="25">
                 <img src="https://framerusercontent.com/images/X89VFCABCEjjZ4oLGa3PjbOmsA.png?width=1542&amp;height=1002" alt="Embrace" className="w-full h-auto drop-shadow-[0_0_50px_rgba(88,0,0,0.5)] filter sepia-[0.8] hue-rotate-[300deg]" data-sd-id="26"  />
            </div>

            {/* Hero Text */}
            <div className="container mx-auto px-10 relative z-20 text-center" data-sd-id="27">
                <div className="max-w-6xl mx-auto" data-sd-id="28">
                    <div className="reveal mb-8 inline-block px-4 py-2 border border-[#b30000]/30 rounded-full" data-sd-id="29">
                        <span className="text-[10px] uppercase tracking-[0.5em] text-[#b30000] font-bold" data-sd-id="30">Built for the Unbroken</span>
                    </div>
                    
                    <div className="reveal"  data-sd-id="31">
                        <h1 className="text-[8vw] md:text-[7vw] leading-[0.85] font-display text-white mb-10" data-sd-id="32">
                            UNIFY. <br />
                            <span className="text-[#b30000] italic" data-sd-id="33">RESIST.</span> <br />
                            CLOTHE.
                        </h1>
                    </div>

                    <div className="reveal max-w-2xl mx-auto"  data-sd-id="34">
                        <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed mb-12" data-sd-id="35">
                            Clothing as a manifesto. A platform for the culture, by the culture. Politrickkks is the collective uniform for the modern revolution.
                        </p>
                    </div>

                    <div className="reveal flex flex-col md:flex-row items-center justify-center gap-8"  data-sd-id="36">
                        <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] font-bold text-[#b30000]" data-sd-id="37">
                            <iconify-icon icon="lucide:map-pin" className="text-lg"></iconify-icon>
                            <span data-sd-id="38">Harlem, NYC</span>
                        </div>
                        <div className="w-12 h-[1px] bg-white/10 hidden md:block" data-sd-id="39"></div>
                        <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] font-bold text-white" data-sd-id="40">
                            <iconify-icon icon="lucide:clock" className="text-lg"></iconify-icon>
                            <span id="current-time" data-sd-id="41">10:45 AM</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Manifesto Section */}
        <section id="manifesto" className="py-40 relative bg-[#080808]" data-sd-id="42">
            <div className="container mx-auto px-10" data-sd-id="43">
                <div className="flex flex-col lg:flex-row items-center gap-20" data-sd-id="44">
                    <div className="w-full lg:w-1/2 reveal" data-sd-id="45">
                        <div className="relative" data-sd-id="46">
                            <div className="absolute -top-10 -left-10 text-[200px] leading-none font-display opacity-[0.03] pointer-events-none text-[#b30000]" data-sd-id="47">P</div>
                            <h2 className="text-6xl md:text-8xl font-display text-white mb-10 leading-none" data-sd-id="48">
                                The Power <br />
                                of the <span className="text-[#580000] italic underline decoration-[#b30000]" data-sd-id="49">Collective</span>
                            </h2>
                        </div>
                        <p className="text-xl md:text-2xl text-white/50 leading-relaxed font-light mb-12 italic" data-sd-id="50">
                            "We don't just sell clothes; we equip movements. Every thread is a conversation about sovereignty, dignity, and the future of our heritage."
                        </p>
                        <div className="h-[2px] w-40 bg-[#b30000]" data-sd-id="51"></div>
                    </div>
                    
                    <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4 reveal"  data-sd-id="52">
                        <div className="aspect-square bg-[#580000] p-10 flex flex-col justify-end group hover:bg-[#b30000] transition-colors duration-500" data-sd-id="53">
                            <iconify-icon icon="lucide:flame" className="text-4xl mb-4 text-[#b30000] group-hover:text-[#580000]"></iconify-icon>
                            <h3 className="text-2xl font-display uppercase leading-tight group-hover:text-[#580000]" data-sd-id="54">Radical <br />Truth</h3>
                        </div>
                        <div className="aspect-square border border-white/10 p-10 flex flex-col justify-end group hover:border-[#b30000] transition-colors" data-sd-id="55">
                            <iconify-icon icon="lucide:users" className="text-4xl mb-4 text-[#b30000]"></iconify-icon>
                            <h3 className="text-2xl font-display uppercase leading-tight" data-sd-id="56">Community <br />First</h3>
                        </div>
                        <div className="aspect-square border border-white/10 p-10 flex flex-col justify-end group hover:border-[#b30000] transition-colors" data-sd-id="57">
                            <iconify-icon icon="lucide:scroll-text" className="text-4xl mb-4 text-[#b30000]"></iconify-icon>
                            <h3 className="text-2xl font-display uppercase leading-tight" data-sd-id="58">Cultural <br />Heritage</h3>
                        </div>
                        <div className="aspect-square bg-[#b30000] p-10 flex flex-col justify-end group hover:bg-[#580000] transition-colors duration-500" data-sd-id="59">
                            <iconify-icon icon="lucide:shield-check" className="text-4xl mb-4 text-[#580000] group-hover:text-[#b30000]"></iconify-icon>
                            <h3 className="text-2xl font-display uppercase leading-tight text-[#580000] group-hover:text-[#b30000]" data-sd-id="60">Absolute <br />Quality</h3>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        
        {/* Shop Grid Section */}
        <section id="shop" className="py-48 relative overflow-hidden" data-sd-id="shop-section">
            <div className="container mx-auto px-10 relative z-10" data-sd-id="shop-container">
                <div className="reveal text-center mb-32" data-sd-id="shop-header">
                    <h2 className="text-7xl md:text-9xl font-display text-white" data-sd-id="shop-title">
                        Core <br />
                        <span className="italic text-[#b30000]" data-sd-id="shop-title-span">Collectives</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10" data-sd-id="shop-grid">
                    {/* Item 1: Shirt */}
                    <div className="parallax-down" data-sd-id="shop-item-1">
                        <div className="reveal bg-[#111] border border-white/5 rounded-[2.5rem] p-8 flex flex-col group cursor-pointer hover:border-[#b30000]/40 transition-all duration-500 h-full">
                            <div className="aspect-square rounded-2xl overflow-hidden mb-8 relative">
                                <img src="assets/shirt.jpg" alt="Shirt" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute top-4 right-4 bg-[#580000] text-[#b30000] text-[10px] font-bold uppercase tracking-widest py-1 px-3 rounded-full">New</div>
                            </div>
                            <h3 className="text-3xl font-display text-white mb-2 leading-tight">Politrickkks <br /> Signature Shirt</h3>
                            <p className="text-white/40 text-sm leading-relaxed mb-6 flex-grow">Every thread is a conversation.</p>
                            <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                <span className="text-xl font-bold text-[#b30000]">$65.00</span>
                                <button className="snipcart-add-item text-xs font-bold uppercase tracking-widest text-white group-hover:text-[#b30000] transition-colors flex items-center gap-2"
    data-item-id="product-1"
    data-item-price="65.00"
    data-item-name="Item 1"
    data-item-url="/"
    >Add To Cart <iconify-icon icon="lucide:arrow-right"></iconify-icon></button></div>
                        </div>
                    </div>

                    {/* Item 2: Crimson 1s */}
                    <div className="parallax-up"  data-sd-id="shop-item-2">
                        <div className="reveal bg-[#111] border border-white/5 rounded-[2.5rem] p-8 flex flex-col group cursor-pointer hover:border-[#b30000]/40 transition-all duration-500 h-full">
                            <div className="aspect-square rounded-2xl overflow-hidden mb-8 bg-white/5 p-4 flex items-center justify-center">
                                <img src="assets/crimson 1s.png" alt="Crimson 1s" className="w-full h-auto object-contain group-hover:scale-110 transition-transform duration-700 filter drop-shadow-[0_10px_20px_rgba(88,0,0,0.3)]" />
                            </div>
                            <h3 className="text-3xl font-display text-white mb-2 leading-tight">Crimson <br /> Ones</h3>
                            <p className="text-white/40 text-sm leading-relaxed mb-6 flex-grow">Walk the talk.</p>
                            <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                <span className="text-xl font-bold text-[#b30000]">$180.00</span>
                                <button className="snipcart-add-item text-xs font-bold uppercase tracking-widest text-white group-hover:text-[#b30000] transition-colors flex items-center gap-2"
    data-item-id="product-2"
    data-item-price="180.00"
    data-item-name="Item 2"
    data-item-url="/"
    >Add To Cart <iconify-icon icon="lucide:arrow-right"></iconify-icon></button></div>
                        </div>
                    </div>

                    {/* Item 3: Jordan Multi Colored */}
                    <div className="parallax-down"  data-sd-id="shop-item-3">
                        <div className="reveal bg-[#111] border border-white/5 rounded-[2.5rem] p-8 flex flex-col group cursor-pointer hover:border-[#b30000]/40 transition-all duration-500 h-full">
                            <div className="aspect-square rounded-2xl overflow-hidden mb-8 bg-white/5 p-4 flex items-center justify-center">
                                <img src="assets/jordan multi colored.png" alt="Jordan Multi Colored" className="w-full h-auto object-contain group-hover:scale-110 transition-transform duration-700 drop-shadow-2xl" />
                            </div>
                            <h3 className="text-3xl font-display text-white mb-2 leading-tight">Multi-Color <br /> Retros</h3>
                            <p className="text-white/40 text-sm leading-relaxed mb-6 flex-grow">Vibrant heritage.</p>
                            <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                <span className="text-xl font-bold text-[#b30000]">$220.00</span>
                                <button className="snipcart-add-item text-xs font-bold uppercase tracking-widest text-white group-hover:text-[#b30000] transition-colors flex items-center gap-2"
    data-item-id="product-3"
    data-item-price="220.00"
    data-item-name="Item 3"
    data-item-url="/"
    >Add To Cart <iconify-icon icon="lucide:arrow-right"></iconify-icon></button></div>
                        </div>
                    </div>

                    {/* Item 4: RWB Black Stroke */}
                    <div className="parallax-up"  data-sd-id="shop-item-4">
                        <div className="reveal bg-[#111] border border-white/5 rounded-[2.5rem] p-8 flex flex-col group cursor-pointer hover:border-[#b30000]/40 transition-all duration-500 h-full">
                            <div className="aspect-square rounded-2xl overflow-hidden mb-8 bg-white/5 p-4 flex items-center justify-center">
                                <img src="assets/rwb blacks troke.png" alt="RWB Black Stroke" className="w-full h-auto object-contain group-hover:scale-110 transition-transform duration-700 filter invert opacity-80" />
                            </div>
                            <h3 className="text-3xl font-display text-white mb-2 leading-tight">RWB <br /> Edition</h3>
                            <p className="text-white/40 text-sm leading-relaxed mb-6 flex-grow">Structural silhouette.</p>
                            <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                <span className="text-xl font-bold text-[#b30000]">$190.00</span>
                                <button className="snipcart-add-item text-xs font-bold uppercase tracking-widest text-white group-hover:text-[#b30000] transition-colors flex items-center gap-2"
    data-item-id="product-4"
    data-item-price="190.00"
    data-item-name="Item 4"
    data-item-url="/"
    >Add To Cart <iconify-icon icon="lucide:arrow-right"></iconify-icon></button></div>
                        </div>
                    </div>

                    {/* Item 5: Blue Heart Black Stroke */}
                    <div className="parallax-down"  data-sd-id="shop-item-5">
                        <div className="reveal bg-[#111] border border-white/5 rounded-[2.5rem] p-8 flex flex-col group cursor-pointer hover:border-[#b30000]/40 transition-all duration-500 h-full">
                            <div className="aspect-square rounded-2xl overflow-hidden mb-8 bg-white/5 p-4 flex items-center justify-center">
                                <img src="assets/blue heart black stroke.png" alt="Blue Heart Black Stroke" className="w-full h-auto object-contain group-hover:scale-110 transition-transform duration-700" />
                            </div>
                            <h3 className="text-3xl font-display text-white mb-2 leading-tight">Blue Heart <br /> Collection</h3>
                            <p className="text-white/40 text-sm leading-relaxed mb-6 flex-grow">Stand firm.</p>
                            <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                <span className="text-xl font-bold text-[#b30000]">$190.00</span>
                                <button className="snipcart-add-item text-xs font-bold uppercase tracking-widest text-white group-hover:text-[#b30000] transition-colors flex items-center gap-2"
    data-item-id="product-5"
    data-item-price="190.00"
    data-item-name="Item 5"
    data-item-url="/"
    >Add To Cart <iconify-icon icon="lucide:arrow-right"></iconify-icon></button></div>
                        </div>
                    </div>

                    {/* Item 6: Concord 1s Black Stroke */}
                    <div className="parallax-up"  data-sd-id="shop-item-6">
                        <div className="reveal bg-[#111] border border-white/5 rounded-[2.5rem] p-8 flex flex-col group cursor-pointer hover:border-[#b30000]/40 transition-all duration-500 h-full">
                            <div className="aspect-square rounded-2xl overflow-hidden mb-8 bg-white/5 p-4 flex items-center justify-center">
                                <img src="assets/concord 1s blacks stroke.png" alt="Concord 1s Black Stroke" className="w-full h-auto object-contain group-hover:scale-110 transition-transform duration-700" />
                            </div>
                            <h3 className="text-3xl font-display text-white mb-2 leading-tight">Concord <br /> Series</h3>
                            <p className="text-white/40 text-sm leading-relaxed mb-6 flex-grow">Iconic heritage.</p>
                            <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                <span className="text-xl font-bold text-[#b30000]">$210.00</span>
                                <button className="snipcart-add-item text-xs font-bold uppercase tracking-widest text-white group-hover:text-[#b30000] transition-colors flex items-center gap-2"
    data-item-id="product-6"
    data-item-price="210.00"
    data-item-name="Item 6"
    data-item-url="/"
    >Add To Cart <iconify-icon icon="lucide:arrow-right"></iconify-icon></button></div>
                        </div>
                    </div>

                    {/* Item 7: Crimson 1s Heart */}
                    <div className="parallax-down"  data-sd-id="shop-item-7">
                        <div className="reveal bg-[#111] border border-white/5 rounded-[2.5rem] p-8 flex flex-col group cursor-pointer hover:border-[#b30000]/40 transition-all duration-500 h-full">
                            <div className="aspect-square rounded-2xl overflow-hidden mb-8 bg-white/5 p-4 flex items-center justify-center">
                                <img src="assets/crimson 1s heart.png" alt="Crimson 1s Heart" className="w-full h-auto object-contain group-hover:scale-110 transition-transform duration-700" />
                            </div>
                            <h3 className="text-3xl font-display text-white mb-2 leading-tight">Crimson <br /> Heart Edition</h3>
                            <p className="text-white/40 text-sm leading-relaxed mb-6 flex-grow">Wear it on your sleeve.</p>
                            <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                <span className="text-xl font-bold text-[#b30000]">$220.00</span>
                                <button className="snipcart-add-item text-xs font-bold uppercase tracking-widest text-white group-hover:text-[#b30000] transition-colors flex items-center gap-2"
    data-item-id="product-7"
    data-item-price="220.00"
    data-item-name="Item 7"
    data-item-url="/"
    >Add To Cart <iconify-icon icon="lucide:arrow-right"></iconify-icon></button></div>
                        </div>
                    </div>

                    {/* Item 8: Pink Snake Skin 11s Heart */}
                    <div className="parallax-up"  data-sd-id="shop-item-8">
                        <div className="reveal bg-[#111] border border-white/5 rounded-[2.5rem] p-8 flex flex-col group cursor-pointer hover:border-[#b30000]/40 transition-all duration-500 h-full">
                            <div className="aspect-square rounded-2xl overflow-hidden mb-8 bg-white/5 p-4 flex items-center justify-center">
                                <img src="assets/pink snake skin 11s heart.png" alt="Pink Snake Skin 11s Heart" className="w-full h-auto object-contain group-hover:scale-110 transition-transform duration-700" />
                            </div>
                            <h3 className="text-3xl font-display text-white mb-2 leading-tight">Pink Venom <br /> Elevens</h3>
                            <p className="text-white/40 text-sm leading-relaxed mb-6 flex-grow">Exotic movement.</p>
                            <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                <span className="text-xl font-bold text-[#b30000]">$250.00</span>
                                <button className="snipcart-add-item text-xs font-bold uppercase tracking-widest text-white group-hover:text-[#b30000] transition-colors flex items-center gap-2"
    data-item-id="product-8"
    data-item-price="250.00"
    data-item-name="Item 8"
    data-item-url="/"
    >Add To Cart <iconify-icon icon="lucide:arrow-right"></iconify-icon></button></div>
                        </div>
                    </div>

                    {/* Item 9: Snake Skin 11 Heart */}
                    <div className="parallax-down"  data-sd-id="shop-item-9">
                        <div className="reveal bg-[#111] border border-white/5 rounded-[2.5rem] p-8 flex flex-col group cursor-pointer hover:border-[#b30000]/40 transition-all duration-500 h-full">
                            <div className="aspect-square rounded-2xl overflow-hidden mb-8 bg-white/5 p-4 flex items-center justify-center">
                                <img src="assets/snake skin 11 heart.png" alt="Snake Skin 11 Heart" className="w-full h-auto object-contain group-hover:scale-110 transition-transform duration-700" />
                            </div>
                            <h3 className="text-3xl font-display text-white mb-2 leading-tight">Onyx Snake <br /> Elevens</h3>
                            <p className="text-white/40 text-sm leading-relaxed mb-6 flex-grow">Classic luxury.</p>
                            <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                <span className="text-xl font-bold text-[#b30000]">$240.00</span>
                                <button className="snipcart-add-item text-xs font-bold uppercase tracking-widest text-white group-hover:text-[#b30000] transition-colors flex items-center gap-2"
    data-item-id="product-9"
    data-item-price="240.00"
    data-item-name="Item 9"
    data-item-url="/"
    >Add To Cart <iconify-icon icon="lucide:arrow-right"></iconify-icon></button></div>
                        </div>
                    </div>

                    {/* Item 10: RWB White Stroke */}
                    <div className="parallax-up"  data-sd-id="shop-item-10">
                        <div className="reveal bg-[#111] border border-white/5 rounded-[2.5rem] p-8 flex flex-col group cursor-pointer hover:border-[#b30000]/40 transition-all duration-500 h-full">
                            <div className="aspect-square rounded-2xl overflow-hidden mb-8 bg-white/5 p-4 flex items-center justify-center">
                                <img src="assets/rwb white stroke.png" alt="RWB White Stroke" className="w-full h-auto object-contain group-hover:scale-110 transition-transform duration-700" />
                            </div>
                            <h3 className="text-3xl font-display text-white mb-2 leading-tight">RWB White <br /> Edition</h3>
                            <p className="text-white/40 text-sm leading-relaxed mb-6 flex-grow">Crisp and clean.</p>
                            <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                <span className="text-xl font-bold text-[#b30000]">$190.00</span>
                                <button className="snipcart-add-item text-xs font-bold uppercase tracking-widest text-white group-hover:text-[#b30000] transition-colors flex items-center gap-2"
    data-item-id="product-10"
    data-item-price="190.00"
    data-item-name="Item 10"
    data-item-url="/"
    >Add To Cart <iconify-icon icon="lucide:arrow-right"></iconify-icon></button></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Background Pattern Decorative */}
            <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-[#580000]/10 to-transparent pointer-events-none" data-sd-id="shop-pattern"></div>
        </section>


        {/* CTA Footer */}
        
    </div>
  );
}