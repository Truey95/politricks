import os

base_dir = "/Users/trueytru/Documents/politrickkks_site"
index_path = os.path.join(base_dir, "index.html")

with open(index_path, "r", encoding="utf-8") as f:
    content = f.read()

# Fix the links in the entire content
content = content.replace('href="#manifesto"', 'href="index.html#manifesto"')
content = content.replace('href="#shop"', 'href="index.html#shop"')
content = content.replace('href="#voices"', 'href="events.html"')
content = content.replace('>Voices<', '>Events<')
content = content.replace('href="#archive"', 'href="blog.html"')

content = content.replace('href="#" id="nav-home"', 'href="index.html" id="nav-home"')
content = content.replace('href="#" id="legal-ship"', 'href="shipping.html" id="legal-ship"')
content = content.replace('href="#" id="legal-privacy"', 'href="privacy.html" id="legal-privacy"')
content = content.replace('href="#" id="legal-ethos"', 'href="terms.html" id="legal-ethos"')

# Save back to index.html
with open(index_path, "w", encoding="utf-8") as f:
    f.write(content)

# Now generate pages with the updated header and footer
nav_end = content.find("</nav>") + len("</nav>")
footer_start = content.find("<footer class=\"pt-40")

header = content[:nav_end]
footer = content[footer_start:]

def generate_page(filename, title, body_content):
    html = f"""{header}
    <!-- Page Content -->
    <section class="pt-48 pb-24 relative overflow-hidden" style="min-height: 80vh;">
        <div class="container mx-auto px-10 relative z-10 text-white max-w-4xl">
            <h1 class="text-5xl md:text-7xl font-display mb-12 text-[#ff0000]">{title}</h1>
            <div class="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed font-light">
                {body_content}
            </div>
        </div>
    </section>
    {footer}"""
    
    with open(os.path.join(base_dir, filename), "w", encoding="utf-8") as f:
        f.write(html)

privacy_content = """
<h2 class="text-3xl font-bold mt-8 mb-4 text-white">1. Information We Collect</h2>
<p class="mb-4">We collect information you provide directly to us, such as when you create or modify your account, request on-demand services, contact customer support, or otherwise communicate with us. This information may include: name, email, phone number, postal address, profile picture, payment method, items requested (for delivery services), delivery notes, and other information you choose to provide.</p>
<h2 class="text-3xl font-bold mt-8 mb-4 text-white">2. Use of Information</h2>
<p class="mb-4">We may use the information we collect about you to Provide, maintain, and improve our Services, including, for example, to facilitate payments, send receipts, provide products and services you request (and send related information), develop new features, provide customer support to Users and Drivers, develop safety features, authenticate users, and send product updates and administrative messages.</p>
<h2 class="text-3xl font-bold mt-8 mb-4 text-white">3. Sharing of Information</h2>
<p class="mb-4">We may share the information we collect about you as described in this Statement or as described at the time of collection or sharing, including as follows: With our subsidiaries and affiliated entities that provide services or conduct data processing on our behalf, or for data centralization and / or logistics purposes.</p>
"""

shipping_content = """
<h2 class="text-3xl font-bold mt-8 mb-4 text-white">Shipping Policy</h2>
<p class="mb-4">All orders are processed within 1 to 3 business days (excluding weekends and holidays) after receiving your order confirmation email. You will receive another notification when your order has shipped.</p>
<h2 class="text-3xl font-bold mt-8 mb-4 text-white">Domestic Shipping Rates</h2>
<p class="mb-4">We offer simple flat-rate shipping options. Standard shipping is $5.00. Express shipping is $15.00.</p>
<h2 class="text-3xl font-bold mt-8 mb-4 text-white">International Shipping</h2>
<p class="mb-4">We offer international shipping to most countries. Shipping charges for your order will be calculated and displayed at checkout. Your order may be subject to import duties and taxes (including VAT), which are incurred once a shipment reaches your destination country. Politrickkks is not responsible for these charges if they are applied and are your responsibility as the customer.</p>
"""

terms_content = """
<h2 class="text-3xl font-bold mt-8 mb-4 text-white">Ethos & Terms of Service</h2>
<p class="mb-4">By accessing our website, you agree to these Terms of Service. Politrickkks is a platform for the culture, by the culture. We reserve the right to refuse service to anyone for any reason at any time.</p>
<p class="mb-4">You understand that your content (not including credit card information), may be transferred unencrypted and involve (a) transmissions over various networks; and (b) changes to conform and adapt to technical requirements of connecting networks or devices.</p>
<p class="mb-4">We reserve the right at any time to modify or discontinue the Service (or any part or content thereof) without notice at any time. We shall not be liable to you or to any third-party for any modification, price change, suspension or discontinuance of the Service.</p>
"""

events_content = """
<div id="events-container" class="space-y-8">
    <!-- Events will be rendered here -->
</div>

<div class="mt-16 p-8 bg-[#111] border border-white/10 rounded-2xl">
    <h3 class="text-2xl font-bold mb-6 text-[#ff0000]">Add Local Event</h3>
    <form id="add-event-form" class="space-y-4">
        <div>
            <label class="block text-sm mb-2 text-white/50">Event Name</label>
            <input type="text" id="event-name" required class="w-full bg-black/50 border border-white/20 p-3 rounded text-white focus:outline-none focus:border-[#ff0000]">
        </div>
        <div>
            <label class="block text-sm mb-2 text-white/50">Event Date</label>
            <input type="date" id="event-date" required class="w-full bg-black/50 border border-white/20 p-3 rounded text-white focus:outline-none focus:border-[#ff0000]" style="color-scheme: dark;">
        </div>
        <div>
            <label class="block text-sm mb-2 text-white/50">Description</label>
            <textarea id="event-desc" required class="w-full bg-black/50 border border-white/20 p-3 rounded text-white focus:outline-none focus:border-[#ff0000] h-32"></textarea>
        </div>
        <button type="submit" class="bg-[#ff0000] text-black font-bold uppercase tracking-widest px-8 py-4 rounded-full hover:bg-white transition-colors">Add Event</button>
    </form>
</div>

<script>
    document.addEventListener('DOMContentLoaded', () => {
        const form = document.getElementById('add-event-form');
        const container = document.getElementById('events-container');
        
        let events = JSON.parse(localStorage.getItem('politrickkks_events') || '[]');
        
        if (events.length === 0) {
            events = [
                { name: "Harlem Resistance Pop-Up", date: "2024-11-15", desc: "Exclusive early access to our winter collection." },
                { name: "Cultural Unity Panel", date: "2024-12-01", desc: "A discussion on heritage and streetwear at the Apollo." }
            ];
            localStorage.setItem('politrickkks_events', JSON.stringify(events));
        }

        const renderEvents = () => {
            container.innerHTML = events.map(e => `
                <div class="bg-[#111] border border-[#ff0000]/20 p-8 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group hover:border-[#ff0000] transition-colors mb-6">
                    <div>
                        <h4 class="text-3xl font-display text-white mb-2">${e.name}</h4>
                        <p class="text-white/50 mb-4">${e.desc}</p>
                        <span class="inline-block bg-[#580000] text-[#ff0000] px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">${e.date}</span>
                    </div>
                    <button class="shrink-0 bg-transparent border border-white/20 text-white px-6 py-3 rounded-full hover:bg-[#ff0000] hover:text-black hover:border-[#ff0000] transition-colors font-bold uppercase text-xs tracking-widest" onclick="alert('Added to Calendar!')">Add to Calendar</button>
                </div>
            `).join('');
        };

        renderEvents();

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('event-name').value;
            const date = document.getElementById('event-date').value;
            const desc = document.getElementById('event-desc').value;
            
            events.push({ name, date, desc });
            localStorage.setItem('politrickkks_events', JSON.stringify(events));
            renderEvents();
            form.reset();
        });
    });
</script>
"""

blog_content = """
<div class="grid grid-cols-1 md:grid-cols-2 gap-10">
    <div class="bg-[#111] rounded-3xl overflow-hidden group border border-white/5 hover:border-[#ff0000]/30 transition-colors">
        <div class="aspect-[16/9] bg-[#580000]/30 flex items-center justify-center p-8">
            <span class="font-display text-4xl text-[#ff0000]">Volume 01</span>
        </div>
        <div class="p-8">
            <span class="text-[#ff0000] text-[10px] uppercase tracking-widest font-bold mb-4 block">Editorial</span>
            <h3 class="text-2xl font-display text-white mb-4 leading-tight">The Origin of Resistance</h3>
            <p class="text-white/50 mb-6 text-sm">Exploring the cultural roots that built our first collection.</p>
            <a href="#" class="text-white uppercase tracking-widest text-xs font-bold border-b border-[#ff0000] pb-1 hover:text-[#ff0000] transition-colors">Read More</a>
        </div>
    </div>
    
    <div class="bg-[#111] rounded-3xl overflow-hidden group border border-white/5 hover:border-[#ff0000]/30 transition-colors">
        <div class="aspect-[16/9] bg-[#580000]/30 flex items-center justify-center p-8">
            <span class="font-display text-4xl text-[#ff0000]">Volume 02</span>
        </div>
        <div class="p-8">
            <span class="text-[#ff0000] text-[10px] uppercase tracking-widest font-bold mb-4 block">Interview</span>
            <h3 class="text-2xl font-display text-white mb-4 leading-tight">Voices of Harlem</h3>
            <p class="text-white/50 mb-6 text-sm">Conversations with the creatives shaping tomorrow.</p>
            <a href="#" class="text-white uppercase tracking-widest text-xs font-bold border-b border-[#ff0000] pb-1 hover:text-[#ff0000] transition-colors">Read More</a>
        </div>
    </div>
</div>
"""

generate_page("privacy.html", "Privacy Policy", privacy_content)
generate_page("shipping.html", "Shipping & Returns", shipping_content)
generate_page("terms.html", "Ethos & Terms", terms_content)
generate_page("events.html", "Tours & Events", events_content)
generate_page("blog.html", "The Archive (Blog)", blog_content)

print("Pages and links updated successfully.")
