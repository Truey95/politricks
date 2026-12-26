import os

base_dir = "/Users/trueytru/Documents/politrickkks_site"
index_path = os.path.join(base_dir, "index.html")

with open(index_path, "r", encoding="utf-8") as f:
    content = f.read()

header_end = content.find("</header>") + len("</header>")
footer_start = content.find('<footer class="bg-[#f2f2f2]')

header = content[:header_end].replace(
    'id="main-nav" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent text-white border-b border-transparent"',
    'id="main-nav" data-solid="true" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white text-[#333333] border-b border-[#e5e5e5]"',
).replace(
    'id="nav-home" class="bg-white text-[#111111]',
    'id="nav-home" class="bg-[#111111] text-white',
)
footer = content[footer_start:]


def generate_page(filename, eyebrow, title, subtitle, body_content):
    html = f"""{header}
    <main class="bg-white text-[#333333] pt-28 pb-20 px-4 md:px-6 lg:px-8 min-h-[75vh]">
        <div class="max-w-5xl mx-auto">
            <div class="border-b border-[#e5e5e5] pb-8 mb-12">
                <span class="kith-micro text-[#666666] block mb-3">{eyebrow}</span>
                <h1 class="kith-heading text-[36px] md:text-[50px] text-[#111111]">{title}</h1>
                <p class="mt-3 text-[13px] md:text-[14px] font-light text-[#666666] max-w-2xl leading-relaxed">{subtitle}</p>
            </div>
            {body_content}
        </div>
    </main>
    {footer}"""
    with open(os.path.join(base_dir, filename), "w", encoding="utf-8") as f:
        f.write(html)


privacy_content = """
<div class="space-y-10 max-w-2xl text-[14px] font-light text-[#444444] leading-relaxed">
    <section>
        <h2 class="kith-heading text-[24px] text-[#111111] mb-3">1. Information We Collect</h2>
        <p>We collect information you provide directly to us, such as when you create or modify your account, place an order, contact customer support, or otherwise communicate with us.</p>
    </section>
    <section>
        <h2 class="kith-heading text-[24px] text-[#111111] mb-3">2. Use of Information</h2>
        <p>We use the information we collect to provide, maintain, and improve our services, facilitate payments, send receipts, develop new features, authenticate users, and share product updates.</p>
    </section>
    <section>
        <h2 class="kith-heading text-[24px] text-[#111111] mb-3">3. Sharing of Information</h2>
        <p>We share information only as described in this policy or at the time of collection, including with fulfillment and payment partners operating on our behalf.</p>
    </section>
</div>
"""

shipping_content = """
<div class="space-y-10 max-w-2xl text-[14px] font-light text-[#444444] leading-relaxed">
    <section>
        <h2 class="kith-heading text-[24px] text-[#111111] mb-3">Shipping Policy</h2>
        <p>All orders are processed within 1 to 3 business days (excluding weekends and holidays) after receiving your order confirmation email. You will receive another notification when your order has shipped.</p>
    </section>
    <section>
        <h2 class="kith-heading text-[24px] text-[#111111] mb-3">Domestic Shipping Rates</h2>
        <p>We offer simple flat-rate shipping options. Standard shipping is $5.00. Express shipping is $15.00.</p>
    </section>
    <section>
        <h2 class="kith-heading text-[24px] text-[#111111] mb-3">International Shipping</h2>
        <p>We offer international shipping to most countries. Shipping charges for your order will be calculated and displayed at checkout. Import duties and taxes may apply upon arrival.</p>
    </section>
</div>
"""

terms_content = """
<div class="space-y-10 max-w-2xl text-[14px] font-light text-[#444444] leading-relaxed">
    <section>
        <h2 class="kith-heading text-[24px] text-[#111111] mb-3">Ethos &amp; Terms of Service</h2>
        <p>By accessing our website, you agree to these Terms of Service. Politrickkks is a platform for the culture, by the culture. We reserve the right to refuse service to anyone for any reason at any time.</p>
    </section>
    <section>
        <h2 class="kith-heading text-[24px] text-[#111111] mb-3">Content &amp; Security</h2>
        <p>Non-payment content may be transferred across networks and adapted to conform to connecting devices. Payment information is always encrypted during transfer.</p>
    </section>
    <section>
        <h2 class="kith-heading text-[24px] text-[#111111] mb-3">Service Modifications</h2>
        <p>We reserve the right at any time to modify or discontinue the Service without notice.</p>
    </section>
</div>
"""

events_content = """
<div id="events-container" class="divide-y divide-[#e5e5e5] border-t border-b border-[#e5e5e5]"></div>

<div class="mt-14 bg-[#f2f2f2] border border-[#e5e5e5] p-6 md:p-10">
    <span class="kith-micro text-[#666666] block mb-2">Submit</span>
    <h3 class="kith-heading text-[26px] text-[#111111] mb-6">Add Local Event</h3>
    <form id="add-event-form" class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
            <label class="block text-[10px] font-medium uppercase tracking-[0.14em] text-[#555555] mb-1.5">Event Name</label>
            <input type="text" id="event-name" required class="w-full bg-white border border-[#cccccc] px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#111111]">
        </div>
        <div>
            <label class="block text-[10px] font-medium uppercase tracking-[0.14em] text-[#555555] mb-1.5">Event Date</label>
            <input type="date" id="event-date" required class="w-full bg-white border border-[#cccccc] px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#111111]">
        </div>
        <div class="md:col-span-2">
            <label class="block text-[10px] font-medium uppercase tracking-[0.14em] text-[#555555] mb-1.5">Description</label>
            <textarea id="event-desc" required rows="3" class="w-full bg-white border border-[#cccccc] px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#111111]"></textarea>
        </div>
        <div class="md:col-span-2 pt-2">
            <button type="submit" class="btn-kith btn-kith-solid-dark">Add Event</button>
        </div>
    </form>
</div>

<script>
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('add-event-form');
    const container = document.getElementById('events-container');
    let events = JSON.parse(localStorage.getItem('politrickkks_events') || '[]');
    if (events.length === 0) {
        events = [
            { name: 'Harlem Resistance Pop-Up', date: '2026-11-15', desc: 'Exclusive early access to our seasonal capsule and archival pieces.' },
            { name: 'Cultural Unity Panel', date: '2026-12-01', desc: 'A discussion on heritage, design restraint, and streetwear at the Apollo.' }
        ];
        localStorage.setItem('politrickkks_events', JSON.stringify(events));
    }
    const renderEvents = () => {
        container.innerHTML = events.map(e => `
            <article class="py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div class="space-y-2 max-w-2xl">
                    <span class="kith-micro text-[#666666]">${e.date}</span>
                    <h4 class="kith-heading text-[28px] text-[#111111]">${e.name}</h4>
                    <p class="text-[13px] font-light text-[#555555]">${e.desc}</p>
                </div>
                <button class="btn-kith btn-kith-outline-dark shrink-0 w-fit" onclick="this.textContent='Saved'">Add to Calendar</button>
            </article>
        `).join('');
    };
    renderEvents();
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        events.push({
            name: document.getElementById('event-name').value,
            date: document.getElementById('event-date').value,
            desc: document.getElementById('event-desc').value
        });
        localStorage.setItem('politrickkks_events', JSON.stringify(events));
        renderEvents();
        form.reset();
    });
});
</script>
"""

blog_content = """
<div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
    <article class="group flex flex-col">
        <div class="aspect-[16/10] w-full bg-[#f2f2f2] overflow-hidden mb-5">
            <img src="assets/Photoroom_20251208_114324.jpeg" alt="The Origin of Resistance" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" />
        </div>
        <span class="kith-micro text-[#666666] mb-2">Volume 01 &nbsp;·&nbsp; Editorial</span>
        <h3 class="kith-heading text-[28px] text-[#111111] mb-2">The Origin of Resistance</h3>
        <p class="text-[13px] font-light text-[#555555] leading-relaxed mb-5">Exploring the cultural roots and archival garments that built our first collection.</p>
        <a href="index.html#shop" class="text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111] underline underline-offset-4 hover:opacity-60 w-fit">Read More</a>
    </article>
    <article class="group flex flex-col">
        <div class="aspect-[16/10] w-full bg-[#f2f2f2] overflow-hidden mb-5">
            <img src="assets/Photoroom_20251226_203821.jpeg" alt="Voices of Harlem" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" />
        </div>
        <span class="kith-micro text-[#666666] mb-2">Volume 02 &nbsp;·&nbsp; Interview</span>
        <h3 class="kith-heading text-[28px] text-[#111111] mb-2">Voices of Harlem</h3>
        <p class="text-[13px] font-light text-[#555555] leading-relaxed mb-5">Conversations with the designers, organizers, and creatives shaping tomorrow.</p>
        <a href="index.html#shop" class="text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111] underline underline-offset-4 hover:opacity-60 w-fit">Read More</a>
    </article>
</div>
"""

generate_page("privacy.html", "Legal", "Privacy Policy", "How Politrickkks collects, uses, and protects your information.", privacy_content)
generate_page("shipping.html", "Client Services", "Shipping & Returns", "Domestic and international fulfillment details.", shipping_content)
generate_page("terms.html", "Legal", "Ethos & Terms", "Terms governing use of the Politrickkks platform.", terms_content)
generate_page("events.html", "Calendar", "Tours & Events", "Gatherings, exhibitions, and pop-up releases across Harlem and beyond.", events_content)
generate_page("blog.html", "Editorial", "The Archive", "Field notes, lookbooks, and conversations documenting the collective.", blog_content)

print("All static pages regenerated with Kith styling.")
