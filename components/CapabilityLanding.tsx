import Link from 'next/link';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import Section from '@/components/Section';
import CTA from '@/components/CTA';
import FAQ from '@/components/FAQ';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema';
import { siteConfig } from '@/lib/site-config';

export interface CapabilityLandingProps {
  path: string;
  breadcrumbName: string;
  schemaName: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  answerQuestion: string;
  answerSummary: string;
  startingPriceLabel: string;
  problem: string;
  solution: string;
  included: string[];
  proofIntro: string;
  proofItems: string[];
  faqs: { question: string; answer: string }[];
  related: { label: string; href: string }[];
  resources: { label: string; href: string }[];
  ctaTitle: string;
  ctaSubtitle: string;
  fromPriceNGN?: number;
}

export default function CapabilityLanding(p: CapabilityLandingProps) {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: p.breadcrumbName, path: p.path },
          ]),
          serviceSchema({
            name: p.schemaName,
            description: p.metaDescription,
            path: p.path,
            fromPriceNGN: p.fromPriceNGN,
            faqPairs: p.faqs,
          }),
          faqSchema(p.faqs),
        ]}
      />

      <Section tone="brand" className="pb-14 pt-16 sm:pt-20">
        <p className="eyebrow text-accent-light">{p.eyebrow}</p>
        <h1 className="mt-2 max-w-4xl font-display text-4xl font-bold sm:text-5xl">{p.h1}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">{p.intro}</p>
        <p className="mt-5 max-w-2xl text-sm font-semibold text-accent-light">{p.startingPriceLabel}</p>
        <div className="mt-8">
          <Link href="/contact" className="btn-primary">
            Start a project
          </Link>
        </div>
      </Section>

      <Section className="pb-0">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-ink">{p.answerQuestion}</h2>
          <p className="mt-3 leading-relaxed text-ink/70">{p.answerSummary}</p>
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="card">
            <p className="eyebrow">Customer problem</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink">The problem we solve</h2>
            <p className="mt-4 leading-relaxed text-ink/70">{p.problem}</p>
          </article>
          <article className="card">
            <p className="eyebrow">Solution</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink">A practical system, scoped to the work</h2>
            <p className="mt-4 leading-relaxed text-ink/70">{p.solution}</p>
          </article>
        </div>
      </Section>

      <Section tone="off">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">What is included</h2>
        <ul className="mt-7 grid gap-4 sm:grid-cols-2">
          {p.included.map((item) => (
            <li key={item} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm text-ink/75">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent-teal" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="max-w-3xl">
          <p className="eyebrow">Proof</p>
          <h2 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
            Evidence you can verify
          </h2>
          <p className="mt-4 leading-relaxed text-ink/70">{p.proofIntro}</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {p.proofItems.map((item) => (
              <li key={item} className="card text-sm leading-relaxed text-ink/75">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="off">
        <FAQ items={p.faqs} />
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">Related AnalytIQ pages</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {p.related.map((item) => (
                <Link key={item.href} href={item.href} className="btn-outline">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">Authoritative resources</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {p.resources.map((resource) => (
                <li key={resource.href}>
                  <a
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-brand hover:underline"
                  >
                    {resource.label}
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-brand hover:underline"
                >
                  AnalytIQ Digital on LinkedIn
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-brand hover:underline"
                >
                  AnalytIQ Digital on X
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="off">
        <CTA title={p.ctaTitle} subtitle={p.ctaSubtitle} />
      </Section>
    </>
  );
}
