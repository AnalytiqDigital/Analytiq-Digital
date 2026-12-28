'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const STATEMENT = 'We build intelligent systems that move businesses forward.'.split(' ');

const PROBLEMS = [
  { ask: 'Customers wait too long for replies', fix: 'AI agents', how: 'Customer service and sales agents on WhatsApp and your website.', href: '/services/ai-whatsapp-assistant' },
  { ask: 'My team repeats the same tasks daily', fix: 'AI automation', how: 'Workflows and integrations that take repetitive work off your team.', href: '/ai-automation' },
  { ask: 'Off-the-shelf software does not fit', fix: 'AI software', how: 'Custom applications, SaaS and ERP engineering around how you operate.', href: '/services/custom-software' },
  { ask: 'I cannot see what is really happening', fix: 'Business intelligence', how: 'Dashboards and analytics that support your decisions.', href: '/data-analytics' },
  { ask: 'People cannot find or trust us online', fix: 'AI-ready websites', how: 'Responsive websites, with AI features where they help.', href: '/services/website-development' },
];

/** Scroll-lit positioning line, reading progress and an interactive problem finder. */
export default function RepositionStory() {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);
  const [page, setPage] = useState(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPage(max > 0 ? window.scrollY / max : 0);
      const el = ref.current;
      if (!el) return;
      const p = (window.innerHeight * 0.85 - el.getBoundingClientRect().top) / (window.innerHeight * 0.55);
      setLit(Math.round(Math.min(Math.max(p, 0), 1) * STATEMENT.length));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const current = PROBLEMS[active];

  return (
    <>
      <div aria-hidden="true" className="fixed left-0 top-0 z-[60] h-1 w-full origin-left bg-accent" style={{ transform: `scaleX(${page})` }} />
      <section className="bg-brand-darker py-20 text-white sm:py-28">
        <div className="container-page">
          <div ref={ref}>
            <h2 className="max-w-4xl font-display text-4xl font-bold leading-tight sm:text-6xl">
              {STATEMENT.map((word, i) => (
                <span key={i} className={`transition-opacity duration-500 motion-reduce:opacity-100 ${i < lit ? 'opacity-100' : 'opacity-20'}`}>
                  {word}{' '}
                </span>
              ))}
            </h2>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <div>
              <p className="mb-3 font-semibold text-accent-teal">What is slowing you down?</p>
              {PROBLEMS.map((p, i) => (
                <button key={p.fix} type="button" aria-pressed={i === active} onClick={() => setActive(i)}
                  className={`block w-full border-b py-4 text-left text-lg transition-colors ${i === active ? 'border-accent text-white' : 'border-white/15 text-white/60 hover:text-white'}`}>
                  {p.ask}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="self-start rounded-2xl border border-white/15 bg-brand-dark p-8 lg:sticky lg:top-28">
              <h3 className="font-display text-3xl font-bold">{current.fix}</h3>
              <p className="mt-3 text-white/75">{current.how}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={current.href} className="rounded-lg bg-accent px-5 py-3 font-semibold text-brand-darker">See how it works</Link>
                <Link href="/book-a-consultation" className="rounded-lg border border-white/40 px-5 py-3 font-semibold">Request an AI consultation</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
