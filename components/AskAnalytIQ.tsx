'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, Bot, CalendarDays, MessageCircle } from 'lucide-react';
import Section from '@/components/Section';
import { siteConfig, whatsappLink } from '@/lib/site-config';

interface AskResponse {
  reply?: string;
  error?: string;
}

export default function AskAnalytIQ() {
  const [message, setMessage] = useState('');
  const [reply, setReply] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setReply('');
    setLoading(true);

    try {
      const response = await fetch('/api/ask-analytiq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      const data = (await response.json()) as AskResponse;

      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'The assistant is unavailable right now.');
      }

      setReply(data.reply);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'The assistant is unavailable right now.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Section id="ask-analytiq" tone="brand" className="scroll-mt-24">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <p className="eyebrow text-accent-light">Ask AnalytIQ</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Tell us the problem. We will recommend a practical next step.
          </h2>
          <p className="mt-4 max-w-xl text-white/70">
            This AI assistant answers from approved AnalytIQ site content. It can recommend a
            service, but it cannot confirm a custom quote or make promises about results.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={whatsappLink("Hi AnalytIQ Digital, I'd like to talk about a project.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageCircle size={17} className="mr-2" aria-hidden="true" />
              Continue on WhatsApp
            </a>
            <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <CalendarDays size={17} className="mr-2" aria-hidden="true" />
              Book a consultation
            </a>
          </div>
        </div>

        <div className="ai-panel">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-teal/15 text-accent-teal">
              <Bot size={20} aria-hidden="true" />
            </span>
            <div>
              <p className="font-display font-bold text-white">Ask AnalytIQ</p>
              <p className="text-xs text-white/55">AI assistant · approved site content</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <label htmlFor="ask-analytiq-message" className="text-sm font-semibold text-white/85">
              What are you trying to fix or build?
            </label>
            <textarea
              id="ask-analytiq-message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={500}
              rows={4}
              required
              className="mt-3 w-full rounded-xl border border-white/15 bg-white/8 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-accent-teal focus:outline-none"
              placeholder="Example: We receive many WhatsApp enquiries and want to automate the first response."
            />
            <div className="mt-3 flex items-center justify-between gap-4">
              <p className="text-xs text-white/45">AI can make mistakes. Confirm details with our team.</p>
              <button type="submit" disabled={loading || message.trim().length === 0} className="btn-primary">
                {loading ? 'Thinking…' : 'Ask'}
                {!loading && <ArrowRight size={16} className="ml-2" aria-hidden="true" />}
              </button>
            </div>
          </form>

          <div aria-live="polite" className="mt-6">
            {error && <p className="rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-100">{error}</p>}
            {reply && (
              <div className="rounded-xl border border-cyan-300/20 bg-black/20 p-4 text-sm leading-relaxed text-white/80">
                {reply}
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
