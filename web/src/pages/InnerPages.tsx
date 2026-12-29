import { useState } from 'react';
import { Link } from 'react-router-dom';

function PageShell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="bg-white text-[#333333] pt-28 pb-20 px-4 md:px-6 lg:px-8 min-h-[75vh]">
      <div className="max-w-5xl mx-auto">
        <div className="border-b border-[#e5e5e5] pb-8 mb-12">
          <span className="kith-micro text-[#666666] block mb-3">{eyebrow}</span>
          <h1 className="kith-heading text-[36px] md:text-[50px] text-[#111111]">{title}</h1>
          {subtitle && (
            <p className="mt-3 text-[13px] md:text-[14px] font-light text-[#666666] max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </div>
    </main>
  );
}

interface EventItem {
  name: string;
  date: string;
  desc: string;
}

const DEFAULT_EVENTS: EventItem[] = [
  {
    name: 'Harlem Resistance Pop-Up',
    date: '2026-11-15',
    desc: 'Exclusive early access to our seasonal capsule and archival pieces.',
  },
  {
    name: 'Cultural Unity Panel',
    date: '2026-12-01',
    desc: 'A conversation on heritage, design restraint, and streetwear at the Apollo.',
  },
];

export function EventsPage() {
  const [events, setEvents] = useState<EventItem[]>(() => {
    try {
      const saved = localStorage.getItem('politrickkks_events');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_EVENTS;
    } catch {
      return DEFAULT_EVENTS;
    }
  });
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [desc, setDesc] = useState('');
  const [addedIdx, setAddedIdx] = useState<number | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !date || !desc.trim()) return;
    const next = [...events, { name: name.trim(), date, desc: desc.trim() }];
    setEvents(next);
    localStorage.setItem('politrickkks_events', JSON.stringify(next));
    setName('');
    setDate('');
    setDesc('');
  };

  return (
    <PageShell
      eyebrow="Calendar"
      title="Tours & Events"
      subtitle="Gatherings, exhibitions, and pop-up releases across Harlem and beyond."
    >
      <div className="divide-y divide-[#e5e5e5] border-t border-b border-[#e5e5e5]">
        {events.map((ev, idx) => (
          <article
            key={`${ev.name}-${idx}`}
            className="py-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-2xl">
              <span className="kith-micro text-[#666666]">{ev.date}</span>
              <h2 className="kith-heading text-[28px] text-[#111111]">{ev.name}</h2>
              <p className="text-[13px] font-light text-[#555555] leading-relaxed">{ev.desc}</p>
            </div>
            <button
              type="button"
              onClick={() => setAddedIdx(idx)}
              className="btn-kith-outline-dark shrink-0 w-fit"
            >
              {addedIdx === idx ? 'Saved' : 'Add to Calendar'}
            </button>
          </article>
        ))}
      </div>

      <div className="mt-14 bg-[#f2f2f2] border border-[#e5e5e5] p-6 md:p-10">
        <span className="kith-micro text-[#666666] block mb-2">Submit</span>
        <h3 className="kith-heading text-[26px] text-[#111111] mb-6">Add Local Event</h3>
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#555555]">
              Event Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-white border border-[#cccccc] px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#111111]"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#555555]">
              Event Date
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="bg-white border border-[#cccccc] px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#111111]"
            />
          </div>
          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#555555]">
              Description
            </label>
            <textarea
              required
              rows={3}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="bg-white border border-[#cccccc] px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#111111]"
            />
          </div>
          <div className="md:col-span-2 pt-2">
            <button type="submit" className="btn-kith-solid-dark">
              Add Event
            </button>
          </div>
        </form>
      </div>
    </PageShell>
  );
}

const ARCHIVE_STORIES = [
  {
    vol: 'Volume 01',
    tag: 'Editorial',
    title: 'The Origin of Resistance',
    desc: 'Exploring the cultural roots and archival garments that shaped our first collection.',
    image: '/assets/Photoroom_20251208_114324.jpeg',
  },
  {
    vol: 'Volume 02',
    tag: 'Interview',
    title: 'Voices of Harlem',
    desc: 'Conversations with the designers, organizers, and creatives shaping tomorrow.',
    image: '/assets/Photoroom_20251226_203821.jpeg',
  },
];

export function BlogPage() {
  return (
    <PageShell
      eyebrow="Editorial"
      title="The Archive"
      subtitle="Field notes, lookbooks, and conversations documenting the Politrickkks collective."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {ARCHIVE_STORIES.map((story) => (
          <article key={story.vol} className="group flex flex-col">
            <div className="aspect-[16/10] w-full bg-[#f2f2f2] overflow-hidden mb-5">
              <img
                src={story.image}
                alt={story.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <span className="kith-micro text-[#666666] mb-2">
              {story.vol} &nbsp;·&nbsp; {story.tag}
            </span>
            <h2 className="kith-heading text-[28px] text-[#111111] mb-2">{story.title}</h2>
            <p className="text-[13px] font-light text-[#555555] leading-relaxed mb-5">
              {story.desc}
            </p>
            <Link
              to="/#shop"
              className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111] underline underline-offset-4 hover:opacity-60 transition-opacity w-fit"
            >
              Read More
            </Link>
          </article>
        ))}
      </div>
    </PageShell>
  );
}

export function ShippingPage() {
  return (
    <PageShell eyebrow="Client Services" title="Shipping & Returns">
      <div className="space-y-10 max-w-2xl text-[14px] font-light text-[#444444] leading-relaxed">
        <section>
          <h2 className="kith-heading text-[24px] text-[#111111] mb-3">Shipping Policy</h2>
          <p>
            All orders are processed within 1 to 3 business days (excluding weekends and holidays)
            after receiving your order confirmation email. You will receive another notification
            when your order has shipped.
          </p>
        </section>
        <section>
          <h2 className="kith-heading text-[24px] text-[#111111] mb-3">Domestic Shipping Rates</h2>
          <p>
            We offer simple flat-rate shipping options. Standard shipping is $5.00. Express
            shipping is $15.00.
          </p>
        </section>
        <section>
          <h2 className="kith-heading text-[24px] text-[#111111] mb-3">International Shipping</h2>
          <p>
            We offer international shipping to most countries. Shipping charges for your order will
            be calculated and displayed at checkout. Your order may be subject to import duties and
            taxes (including VAT), which are incurred once a shipment reaches your destination
            country.
          </p>
        </section>
      </div>
    </PageShell>
  );
}

export function PrivacyPage() {
  return (
    <PageShell eyebrow="Legal" title="Privacy Policy">
      <div className="space-y-10 max-w-2xl text-[14px] font-light text-[#444444] leading-relaxed">
        <section>
          <h2 className="kith-heading text-[24px] text-[#111111] mb-3">1. Information We Collect</h2>
          <p>
            We collect information you provide directly to us, such as when you create or modify
            your account, place an order, contact customer support, or otherwise communicate with
            us. This may include name, email, phone number, postal address, and payment details.
          </p>
        </section>
        <section>
          <h2 className="kith-heading text-[24px] text-[#111111] mb-3">2. Use of Information</h2>
          <p>
            We use the information we collect to provide, maintain, and improve our services,
            facilitate payments, send order receipts, develop new features, authenticate users, and
            share product updates.
          </p>
        </section>
        <section>
          <h2 className="kith-heading text-[24px] text-[#111111] mb-3">3. Sharing of Information</h2>
          <p>
            We share information only as described in this policy or at the time of collection,
            including with fulfillment and payment partners operating on our behalf.
          </p>
        </section>
      </div>
    </PageShell>
  );
}

export function TermsPage() {
  return (
    <PageShell eyebrow="Legal" title="Ethos & Terms">
      <div className="space-y-10 max-w-2xl text-[14px] font-light text-[#444444] leading-relaxed">
        <section>
          <h2 className="kith-heading text-[24px] text-[#111111] mb-3">Ethos &amp; Terms of Service</h2>
          <p>
            By accessing our website, you agree to these Terms of Service. Politrickkks is a
            platform for the culture, by the culture. We reserve the right to refuse service to
            anyone for any reason at any time.
          </p>
        </section>
        <section>
          <h2 className="kith-heading text-[24px] text-[#111111] mb-3">Content &amp; Security</h2>
          <p>
            You understand that non-payment content may be transferred across networks and adapted
            to conform to technical requirements of connecting devices. Payment information is
            always encrypted during transfer.
          </p>
        </section>
        <section>
          <h2 className="kith-heading text-[24px] text-[#111111] mb-3">Service Modifications</h2>
          <p>
            We reserve the right at any time to modify or discontinue the Service (or any part or
            content thereof) without notice. We shall not be liable for any modification, price
            change, suspension, or discontinuance of the Service.
          </p>
        </section>
      </div>
    </PageShell>
  );
}

const PODCAST_VIDEOS = [
  { id: 'PelSMftsKyM', label: 'Episode 01' },
  { id: 'J8gViwtyIVM', label: 'Episode 02' },
  { id: 'UWGG8fpd2Tk', label: 'Episode 03' },
  { id: 'lZxLy9CPJXs', label: 'Episode 04' },
  { id: 'QQFW3xW5tBk', label: 'Episode 05' },
  { id: 'lMcSD1wtcOY', label: 'Episode 06' },
  { id: 'xunF20B0nCE', label: 'Episode 07' },
  { id: 'KpOGvriYL_Y', label: 'Episode 08' },
  { id: 'C5TGJxmS6wQ', label: 'Episode 09' },
  { id: 'kE61sTI_KzU', label: 'Episode 10' },
  { id: '8Jk5EEAj3Ig', label: 'Episode 11' },
  { id: '0R0vfVmGqGU', label: 'Episode 12' },
  { id: '4pLGopSPQuY', label: 'Episode 13' },
  { id: 'kIt2d_1VGeU', label: 'Episode 14' },
  { id: 'alt5wY3fTK8', label: 'Episode 15' },
  { id: 'S5lpk6JFFXM', label: 'Episode 16' },
  { id: 'n-oQqL0YE7o', label: 'Episode 17' },
  { id: 'omMZnIJVxWM', label: 'Episode 18' },
  { id: 'c6JEH77aZP8', label: 'Episode 19' },
  { id: 'hoCmzcDa6Oc', label: 'Episode 20' },
  { id: '0u1hJJJ_dhg', label: 'Episode 21' },
];

export function PodcastPage() {
  const [activeVideoId, setActiveVideoId] = useState(PODCAST_VIDEOS[0].id);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [handle, setHandle] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Podcast Guest Submission — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nSocial / Handle: ${handle}\nTopic / Pitch: ${topic}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:podcast@politrickkks.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const selectVideo = (id: string) => {
    setActiveVideoId(id);
    document.getElementById('podcast-player')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <main className="bg-white text-[#333333] pt-14 min-h-[80vh]">
      {/* Top Banner */}
      <a
        href="#podcast-form"
        className="block w-full bg-[#111111] text-white py-3.5 px-4 text-center border-b border-[#222222] hover:bg-[#222222] transition-colors"
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.18em]">
          Want to be on the podcast?{' '}
          <span className="underline underline-offset-4">Click here to submit a form.</span>
        </span>
      </a>

      <div className="max-w-6xl mx-auto py-14 md:py-20 px-4 md:px-6 lg:px-8">
        <div className="border-b border-[#e5e5e5] pb-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="kith-micro text-[#666666] block mb-3">Media &amp; Conversations</span>
            <h1 className="kith-heading text-[36px] md:text-[50px] text-[#111111]">Podcast</h1>
            <p className="mt-3 text-[13px] md:text-[14px] font-light text-[#666666] max-w-2xl leading-relaxed">
              Unfiltered conversations on culture, activism, streetwear, and community — watch all{' '}
              {PODCAST_VIDEOS.length} episodes below or on YouTube.
            </p>
          </div>
          <a
            href="https://www.youtube.com/@Politrickkks"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-kith-outline-dark shrink-0 w-fit"
          >
            Watch on YouTube
          </a>
        </div>

        {/* Featured YouTube Player */}
        <section id="podcast-player" className="mb-14">
          <div className="aspect-video w-full bg-[#111111] border border-[#e5e5e5] overflow-hidden">
            <iframe
              key={activeVideoId}
              src={`https://www.youtube.com/embed/${activeVideoId}?rel=0&modestbranding=1`}
              title="Politrickkks Podcast"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#666666]">
            <span>Channel: youtube.com/@Politrickkks</span>
            <a
              href="https://www.youtube.com/@Politrickkks"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#111111] underline underline-offset-4 hover:opacity-60"
            >
              Subscribe on YouTube →
            </a>
          </div>
        </section>

        {/* All 21 Channel Videos Grid */}
        <section className="mb-16">
          <div className="flex items-end justify-between pb-4 mb-6 border-b border-[#e5e5e5]">
            <h2 className="kith-heading text-[26px] md:text-[32px] text-[#111111]">All Episodes</h2>
            <span className="kith-micro text-[#666666]">{PODCAST_VIDEOS.length} Videos</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {PODCAST_VIDEOS.map((video) => {
              const isActive = activeVideoId === video.id;
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => selectVideo(video.id)}
                  className="group text-left flex flex-col"
                >
                  <div
                    className={`relative aspect-video w-full bg-[#111111] overflow-hidden border transition-colors ${
                      isActive ? 'border-[#111111]' : 'border-[#e5e5e5]'
                    }`}
                  >
                    <img
                      src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                      alt={video.label}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <span className="w-11 h-11 bg-white/95 text-[#111111] flex items-center justify-center border border-[#e5e5e5] group-hover:bg-[#111111] group-hover:text-white transition-colors">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <polygon points="6,4 20,12 6,20" />
                        </svg>
                      </span>
                    </div>
                  </div>
                  <div className="pt-2.5 flex items-center justify-between text-[11px] uppercase tracking-[0.14em]">
                    <span className={isActive ? 'font-semibold text-[#111111]' : 'text-[#333333]'}>
                      {video.label}
                    </span>
                    <span className="text-[#666666]">{isActive ? 'Playing' : 'Watch'}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Guest Submission Form */}
        <section
          id="podcast-form"
          className="bg-[#f2f2f2] border border-[#e5e5e5] p-6 md:p-10 scroll-mt-20"
        >
          <span className="kith-micro text-[#666666] block mb-2">Guest Inquiry</span>
          <h2 className="kith-heading text-[28px] md:text-[34px] text-[#111111] mb-2">
            Be on the Podcast
          </h2>
          <p className="text-[12px] text-[#666666] mb-8">
            Submit your details below to open a pre-filled email directly to our team.
          </p>

          {submitted && (
            <div className="mb-6 bg-white border border-[#111111] p-4 text-[12px] text-[#111111]">
              Your email client should open with your submission details. If it didn&apos;t, email{' '}
              <a href="mailto:podcast@politrickkks.com" className="underline">
                podcast@politrickkks.com
              </a>
              .
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#555555]">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-white border border-[#cccccc] px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#555555]">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white border border-[#cccccc] px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#555555]">
                Instagram / Social Handle
              </label>
              <input
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@handle"
                className="bg-white border border-[#cccccc] px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#555555]">
                Topic / Pitch
              </label>
              <input
                type="text"
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="bg-white border border-[#cccccc] px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div className="md:col-span-2 flex flex-col gap-1.5">
              <label className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#555555]">
                Tell Us About Yourself
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="bg-white border border-[#cccccc] px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div className="md:col-span-2 pt-2">
              <button type="submit" className="btn-kith-solid-dark">
                Submit via Email
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
