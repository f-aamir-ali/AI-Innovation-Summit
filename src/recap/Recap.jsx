import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail, X } from 'lucide-react';
import './recap.css';
import {
  CLUBS,
  CONTACT_EMAIL,
  INSTAGRAM_POST_URL,
  INSTAGRAM_PROFILE_URL,
  ORGANIZERS,
  PARTNERS,
  PHOTOS,
} from './data';

const img = (id, small) => `/recap/${id}${small ? '-sm' : ''}.webp`;

function useReveal() {
  const root = useRef(null);
  useEffect(() => {
    const els = root.current?.querySelectorAll('.reveal') ?? [];
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return root;
}

const InstagramGlyph = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
        <stop offset="0%" stopColor="#fdf497" />
        <stop offset="10%" stopColor="#fdf497" />
        <stop offset="50%" stopColor="#fd5949" />
        <stop offset="68%" stopColor="#d6249f" />
        <stop offset="100%" stopColor="#285AEB" />
      </radialGradient>
    </defs>
    <rect x="1" y="1" width="22" height="22" rx="6.5" fill="url(#ig-grad)" />
    <rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="#fff" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" strokeWidth="1.8" />
    <circle cx="16.4" cy="7.6" r="1" fill="#fff" />
  </svg>
);

const Stat = ({ tone, value, label, sub, d = 0, className = '' }) => (
  <div className={`tile reveal t-${tone} p-6 md:p-7 flex flex-col justify-between ${className}`} style={{ '--d': `${d}ms` }}>
    <div className="display font-extrabold text-[clamp(2.75rem,6vw,4.5rem)] leading-none">{value}</div>
    <div>
      <div className="font-semibold text-base md:text-lg leading-snug">{label}</div>
      {sub && <div className="text-sm opacity-75 mt-1">{sub}</div>}
    </div>
  </div>
);

const SectionTitle = ({ children }) => (
  <h2 className="display font-bold text-3xl md:text-4xl mt-20 md:mt-28 mb-6 md:mb-8">{children}</h2>
);

function Lightbox({ index, onClose, onStep }) {
  const photo = PHOTOS[index];
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onStep]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10"
      style={{ background: 'rgba(20,19,17,0.86)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
    >
      <img
        src={img(photo.id)}
        alt={photo.alt}
        className="max-h-full max-w-full rounded-2xl shadow-2xl object-contain"
        onClick={(e) => e.stopPropagation()}
      />
      <button onClick={onClose} aria-label="Close" className="pill absolute top-4 right-4 w-11 h-11 rounded-full bg-white/90 text-[#1c1b19] flex items-center justify-center">
        <X className="w-5 h-5" />
      </button>
      <button onClick={(e) => { e.stopPropagation(); onStep(-1); }} aria-label="Previous photo" className="pill absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-[#1c1b19] flex items-center justify-center">
        <ArrowLeft className="w-5 h-5" />
      </button>
      <button onClick={(e) => { e.stopPropagation(); onStep(1); }} aria-label="Next photo" className="pill absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-[#1c1b19] flex items-center justify-center">
        <ArrowRight className="w-5 h-5" />
      </button>
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/80 text-sm">
        {index + 1} / {PHOTOS.length}
      </div>
    </div>
  );
}

export default function Recap() {
  const root = useReveal();
  const [open, setOpen] = useState(null);
  const step = useCallback((n) => setOpen((i) => (i + n + PHOTOS.length) % PHOTOS.length), []);
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    document.title = '2026 Recap · Surrey Youth AI Summit';
    const prev = document.body.style.background;
    document.body.style.background = '#f6f4ee';
    return () => { document.body.style.background = prev; };
  }, []);

  const prizes = [
    { place: '2nd', amount: 140, h: 62 },
    { place: '1st', amount: 200, h: 100 },
    { place: '3rd', amount: 100, h: 44 },
  ];

  return (
    <div className="recap" ref={root}>
      <header className="max-w-6xl mx-auto px-4 md:px-8 pt-6 flex items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-3 font-semibold">
          <img src="/logos/fleetwood.png" alt="" className="w-9 h-9 rounded-full" />
          <span className="display text-base sm:text-lg tracking-tight leading-tight">Surrey Youth AI Summit</span>
        </a>
        <a href="/" className="pill inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#1c1b19] text-white px-4 sm:px-5 py-2.5 text-sm font-medium">
          <ArrowLeft className="w-4 h-4" /> <span className="sm:hidden">Back</span><span className="hidden sm:inline">Back to main site</span>
        </a>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-8 pb-16">
        <section className="pt-14 md:pt-20 pb-8 md:pb-10">
          <h1 className="display reveal font-extrabold text-[clamp(3.25rem,10vw,7.5rem)] leading-[0.92]">2026 Recap</h1>
          <p className="reveal mt-5 text-lg md:text-xl text-[var(--muted)] max-w-2xl" style={{ '--d': '80ms' }}>
            A one-day, no-code AI build competition for high school students. Held June 23, 2026 at Fleetwood Park Secondary in Surrey, BC.
          </p>
        </section>

        {/* Headline numbers */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 auto-rows-[minmax(170px,auto)] md:auto-rows-[minmax(200px,auto)]">
          <button
            type="button"
            onClick={() => setOpen(-1)}
            className="tile reveal photo col-span-2 row-span-2 min-h-[300px] text-left"
            aria-label="Group photo of everyone at the summit"
          >
            <img src={img('summit-group')} alt="Group photo of the students, organizers, mentors and judges at the summit" />
            <span className="absolute left-4 bottom-4 inner px-4 py-2 text-sm font-semibold text-[#1c1b19]">Everyone, June 23, 2026</span>
          </button>
          <Stat tone="lilac" value="~70" label="students attended" d={60} />
          <Stat tone="sage" value="14" label="schools" sub="13 in Surrey, 1 in Abbotsford" d={120} />
          <Stat tone="butter" value="81" label="registrations" d={180} />
          <Stat tone="peach" value="$650" label="sponsorship" sub="from Generation AI" d={240} />

          <div className="tile reveal t-sky col-span-2 p-6 md:p-7 flex flex-col sm:flex-row gap-6 sm:items-end justify-between" style={{ '--d': '60ms' }}>
            <div>
              <div className="display font-extrabold text-[clamp(2.75rem,6vw,4.5rem)] leading-none">$440</div>
              <div className="font-semibold text-lg mt-3">in cash prizes</div>
              <div className="text-sm opacity-75 mt-1">Top 3 teams, scored by judges</div>
            </div>
            <div className="flex items-end gap-3 h-36">
              {prizes.map((p, i) => (
                <div key={p.place} className="flex flex-col items-center gap-2 w-16">
                  <span className="text-sm font-semibold">${p.amount}</span>
                  <div
                    className={`bar w-full rounded-2xl ${p.place === '1st' ? 'bg-[#173a5c]' : 'bg-white/85'}`}
                    style={{ height: `${p.h}px`, '--d': `${200 + i * 120}ms` }}
                  />
                  <span className="text-xs font-semibold opacity-80">{p.place}</span>
                </div>
              ))}
            </div>
          </div>
          <Stat tone="pink" value="2" label="scholarships" sub="Worth $1,880, from Generation AI" d={120} />
          <Stat tone="white" value="6" label="volunteer hours" sub="for every participant" d={180} />
        </div>

        {/* The day */}
        <SectionTitle>The day</SectionTitle>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 auto-rows-[minmax(170px,auto)] md:auto-rows-[minmax(200px,auto)]">
          <button
            type="button"
            onClick={() => setOpen(PHOTOS.findIndex((p) => p.id === '11'))}
            className="tile reveal photo col-span-2 lg:row-span-2 min-h-[280px] text-left"
            aria-label="Keynote photo"
          >
            <img src={img('11')} alt="Dr. Peter Ostafichuk giving the keynote" />
            <div className="absolute left-4 right-4 bottom-4 inner p-4 text-[#1c1b19]">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">Keynote</div>
              <div className="display font-bold text-xl mt-1">Dr. Peter Ostafichuk</div>
              <div className="text-sm text-[var(--muted)]">Professor of Teaching, UBC · Co-founder, Generation AI</div>
            </div>
          </button>
          <Stat tone="peach" value="3" label="hands-on workshops" sub="ChatGPT, Bolt and Chatbase" d={60} />
          <Stat tone="lilac" value="5" label="business cases" sub="One brief per team" d={120} />
          <Stat tone="sage" value="5" label="judges" sub="4 from Generation AI and 1 teacher, on a 100-point rubric" d={180} />
          <Stat tone="butter" value="$0" label="to attend" sub="Free for every student" d={240} />
        </div>

        {/* Feedback + reach */}
        <SectionTitle>Results</SectionTitle>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          <div className="tile reveal t-sage col-span-2 p-6 md:p-7">
            <div className="font-semibold text-lg">Confidence using AI tools</div>
            <div className="text-sm opacity-75">Post-event survey, 45 responses, out of 5</div>
            <div className="mt-6 space-y-4">
              {[
                { label: 'Before', v: 3.56, d: 150 },
                { label: 'After', v: 4.31, d: 350 },
              ].map((r) => (
                <div key={r.label} className="flex items-center gap-4">
                  <span className="w-14 text-sm font-semibold">{r.label}</span>
                  <div className="flex-1 h-11 rounded-2xl bg-white/60 overflow-hidden">
                    <div
                      className={`hbar h-full rounded-2xl flex items-center justify-end pr-3 font-bold ${r.label === 'After' ? 'bg-[#2f4a16] text-white' : 'bg-white text-[#2f4a16]'}`}
                      style={{ width: `${(r.v / 5) * 100}%`, '--d': `${r.d}ms` }}
                    >
                      {r.v.toFixed(2)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 text-sm opacity-80">28 of 45 students rated themselves higher after the summit.</div>
          </div>

          <div className="tile reveal t-pink col-span-2 p-6 md:p-7" style={{ '--d': '80ms' }}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="font-semibold text-lg">Instagram</div>
                <div className="text-sm opacity-75">@fpss_ai.club, 90 days to June 28</div>
              </div>
              <InstagramGlyph className="w-9 h-9" />
            </div>
            <div className="display font-extrabold text-[clamp(2.75rem,6vw,4.5rem)] leading-none mt-5">22,062</div>
            <div className="font-semibold mt-2">views</div>
            <div className="grid grid-cols-3 gap-2 mt-5">
              {[
                ['4,227', 'accounts reached'],
                ['1,271', 'interactions'],
                ['64', 'link taps'],
              ].map(([v, l]) => (
                <div key={l} className="inner p-3 text-[#1c1b19]">
                  <div className="display font-bold text-xl md:text-2xl">{v}</div>
                  <div className="text-xs text-[var(--muted)] leading-tight mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="tile reveal t-white col-span-2 p-6 md:p-7">
            <div className="font-semibold text-lg">Event website</div>
            <div className="text-sm text-[var(--muted)]">Vercel Analytics, 30 days before the event</div>
            <div className="flex items-end gap-8 mt-5">
              <div>
                <div className="display font-extrabold text-[clamp(2.75rem,6vw,4.5rem)] leading-none">313</div>
                <div className="font-semibold mt-2">visitors</div>
              </div>
              <div>
                <div className="display font-extrabold text-[clamp(2rem,4vw,3rem)] leading-none">407</div>
                <div className="font-semibold mt-2">page views</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-5">
              <div className="rounded-2xl bg-[#f3f1ea] p-3"><span className="display font-bold text-xl">61%</span> <span className="text-sm text-[var(--muted)]">on mobile</span></div>
              <div className="rounded-2xl bg-[#f3f1ea] p-3"><span className="display font-bold text-xl">94%</span> <span className="text-sm text-[var(--muted)]">from Canada</span></div>
            </div>
          </div>

          <div className="tile reveal t-butter col-span-2 p-6 md:p-7 flex flex-col justify-between" style={{ '--d': '80ms' }}>
            <div>
              <div className="font-semibold text-lg">From first view to the room</div>
              <div className="text-sm opacity-75">Instagram to sign-ups to attendance</div>
            </div>
            <div className="mt-5 space-y-2">
              {[
                ['22,062', 'views', 100],
                ['4,227', 'accounts reached', 78],
                ['81', 'registrations', 46],
                ['~70', 'attended', 38],
              ].map(([v, l, w]) => (
                <div key={l} className="inner px-4 py-2.5 flex items-baseline gap-2 text-[#1c1b19]" style={{ width: `${w}%`, minWidth: '11rem' }}>
                  <span className="display font-bold text-lg">{v}</span>
                  <span className="text-sm text-[var(--muted)]">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Photos */}
        <SectionTitle>Photos</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[150px] md:auto-rows-[190px] [grid-auto-flow:dense]">
          <a
            href={INSTAGRAM_POST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="tile reveal t-white p-6 flex flex-col justify-between group"
          >
            <InstagramGlyph className="w-11 h-11" />
            <div>
              <div className="font-semibold text-lg leading-snug">See the full post on Instagram</div>
              <ArrowUpRight className="w-5 h-5 mt-2 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </a>
          {PHOTOS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setOpen(i)}
              className={`tile reveal photo ${p.wide ? 'col-span-2 row-span-2' : ''} ${p.tall ? 'row-span-2' : ''}`}
              style={{ '--d': `${(i % 4) * 60}ms` }}
              aria-label={`Open photo: ${p.alt}`}
            >
              <img src={img(p.id, !p.wide)} alt={p.alt} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>

        {/* Team */}
        <SectionTitle>Organizing team</SectionTitle>
        <div className="tile reveal t-white p-6 md:p-10">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-5">
            {ORGANIZERS.map((o) => (
              <li key={o.name} className="border-b border-[var(--line)] pb-4">
                <div className="display font-bold text-xl">{o.name}</div>
                <div className="text-[var(--muted)] mt-0.5">{o.role}</div>
              </li>
            ))}
          </ul>
        </div>

        {/* Partners */}
        <SectionTitle>Supported by</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          {PARTNERS.map((p, i) => (
            <div key={p.name} className={`tile reveal p-6 flex items-center gap-4 ${['t-lilac', 't-sage', 't-sky'][i]}`} style={{ '--d': `${i * 60}ms` }}>
              {p.logo && <img src={p.logo} alt="" className="w-12 h-12 rounded-full bg-white object-contain" />}
              <div>
                <div className="display font-bold text-xl">{p.name}</div>
                <div className="text-sm opacity-75">{p.note}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="tile reveal t-white p-6 md:p-8 mt-3 md:mt-4">
          <div className="font-semibold text-lg mb-5">Partner clubs</div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CLUBS.map((c) => (
              <li key={c.school} className="flex items-center gap-3">
                <img src={c.logo} alt="" className="w-11 h-11 rounded-full object-cover bg-[#1c1b19]" />
                <div>
                  <div className="font-semibold leading-tight">{c.name}</div>
                  <div className="text-sm text-[var(--muted)]">{c.school}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto px-4 md:px-8 pb-10">
        <div className="tile t-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="display font-bold text-xl">Surrey Youth AI Summit © 2026</div>
            <div className="text-sm text-[var(--muted)] mt-1">Run by students, with Generation AI.</div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href={`mailto:${CONTACT_EMAIL}`} className="pill w-11 h-11 rounded-full bg-[#f3f1ea] flex items-center justify-center" aria-label="Email us">
              <Mail className="w-5 h-5" />
            </a>
            <a href={INSTAGRAM_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="pill w-11 h-11 rounded-full bg-[#f3f1ea] flex items-center justify-center" aria-label="Instagram">
              <InstagramGlyph className="w-5 h-5" />
            </a>
            <a href="/" className="pill inline-flex items-center gap-2 rounded-full bg-[#1c1b19] text-white px-5 py-2.5 text-sm font-medium">
              <ArrowLeft className="w-4 h-4" /> Main site
            </a>
          </div>
        </div>
      </footer>

      {open !== null && (
        open === -1 ? (
          <GroupLightbox onClose={close} />
        ) : (
          <Lightbox index={open} onClose={close} onStep={step} />
        )
      )}
    </div>
  );
}

function GroupLightbox({ onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10"
      style={{ background: 'rgba(20,19,17,0.86)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Group photo"
    >
      <img src={img('summit-group')} alt="Group photo of everyone at the summit" className="max-h-full max-w-full rounded-2xl shadow-2xl object-contain" />
      <button onClick={onClose} aria-label="Close" className="pill absolute top-4 right-4 w-11 h-11 rounded-full bg-white/90 text-[#1c1b19] flex items-center justify-center">
        <X className="w-5 h-5" />
      </button>
    </div>
  );
}
