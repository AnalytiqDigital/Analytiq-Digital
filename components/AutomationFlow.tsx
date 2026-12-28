'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const FLOWS = [
  { name: 'Customer enquiries', before: 'Messages wait until someone is free to read and answer them.',
    steps: ['A WhatsApp message arrives', 'AI identifies what the customer needs', 'A reply is drafted', 'A person approves sensitive replies', 'The answer is sent and recorded'] },
  { name: 'Lead follow-up', before: 'Leads sit in chats and notes, and some are forgotten.',
    steps: ['A website form is submitted', 'AI sorts the lead by need', 'The lead is added to your CRM or sheet', 'The right person is notified', 'A follow-up reminder is scheduled'] },
  { name: 'Weekly reporting', before: 'Someone copies figures between spreadsheets by hand.',
    steps: ['Sales and stock data are collected', 'Records are checked for gaps', 'AI drafts a short summary', 'A manager reviews it', 'The report is shared'] },
];

export default function AutomationFlow() {
  const [flow, setFlow] = useState(0);
  const [step, setStep] = useState(0);
  const current = FLOWS[flow];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(current.steps.length - 1);
      return;
    }
    const id = setInterval(() => setStep((s) => (s + 1) % current.steps.length), 1800);
    return () => clearInterval(id);
  }, [current]);

  return (
    <section className="bg-brand-darker py-16 text-white sm:py-24">
      <div className="container-page">
        <h2 className="max-w-2xl font-display text-3xl font-bold sm:text-5xl">Watch repetitive work run itself</h2>
        <p className="mt-3 text-white/70">Pick a task to see an example workflow.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {FLOWS.map((f, i) => (
            <button key={f.name} type="button" aria-pressed={i === flow}
              onClick={() => { setFlow(i); setStep(0); }}
              className={`rounded-full border px-5 py-2 font-semibold ${i === flow ? 'border-accent bg-accent text-brand-darker' : 'border-white/30'}`}>
              {f.name}
            </button>
          ))}
        </div>
        <p className="mt-8 text-white/70">Without automation: {current.before}</p>
        <ol className="mt-6 grid gap-3 lg:grid-cols-5">
          {current.steps.map((s, i) => (
            <li key={s} className={`rounded-xl border p-5 transition-all duration-500 ${i <= step ? 'border-accent-teal bg-brand-dark' : 'border-white/10 opacity-40'}`}>
              <span className="font-display text-2xl font-bold text-accent-teal">{i + 1}</span>
              <p className="mt-2">{s}</p>
            </li>
          ))}
        </ol>
        <Link href="/book-a-consultation" className="mt-8 inline-block rounded-lg bg-accent px-6 py-3 font-semibold text-brand-darker">
          Request an AI consultation
        </Link>
      </div>
    </section>
  );
}