import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import Link from 'next/link';
import { Bot, MessageSquare, Workflow, Cog, Check } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import Section from '@/components/Section';
import CTA from '@/components/CTA';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata = buildMetadata({
  title: 'AI Automation',
  description:
    'AI agents, WhatsApp assistants, workflow automation and business process automation from AnalytIQ Digital — practical automation that saves your team hours every week.',
  path: '/ai-automation',
});

const offerings = [
  {
    icon: Bot,
    name: 'AI Agents',
    description:
      'Custom AI agents that answer questions, qualify leads, draft documents and handle repetitive knowledge work — trained on your own business information.',
    points: ['Trained on your documents, price lists and policies', 'Hands over to a human when it should', 'Works inside your existing tools'],
    href: '/services/ai-automation',
  },
  {
    icon: MessageSquare,
    name: 'WhatsApp Assistants',
    description:
      'An AI assistant on your business WhatsApp number that replies to customers instantly, captures their details and books them in — even at midnight.',
    points: ['Instant replies to common questions', 'Captures names, emails and enquiries automatically', 'Every contact saved and follow-up ready'],
    href: '/services/ai-whatsapp-assistant',
  },
  {
    icon: Workflow,
    name: 'Workflow Automation',
    description:
      'Connect the apps you already use — forms, spreadsheets, email, CRM, accounting — so data moves on its own and nothing falls through the cracks.',
    points: ['New enquiries routed to the right person instantly', 'Automatic follow-ups and reminders', 'Built on reliable engines like n8n'],
    href: '/services/ai-automation',
  },
  {
    icon: Cog,
    name: 'Business Process Automation',
    description:
      'We map how your business actually runs, then automate the slow manual steps — approvals, invoicing, reporting, stock updates — end to end.',
    points: ['Process review and automation roadmap', 'Approvals, invoicing and reporting on autopilot', 'Track time savings after launch'],
    href: '/services/custom-software',
  },
];

const steps = [
  { title: 'Find the bottleneck', description: 'A short working session to identify the repetitive tasks costing your team the most time.' },
  { title: 'Automate one thing well', description: 'We start with a single high-impact automation, prove the value, then expand from there.' },
  { title: 'Monitor and improve', description: 'Every automation is logged and reviewed, so you can see exactly what it handles and where humans still step in.' },
];

const flow = [
  ['WhatsApp, forms, email', 'A message arrives'],
  ['Triage agent', 'Reads and classifies it'],
  ['Drafting agent', 'Writes the reply'],
  ['Human review', 'Your team approves'],
  ['CRM and Sheets', 'The record is saved'],
];

const agents = [
  { name: 'Triage agent', log: ['Message received', 'Marked as a sales enquiry', 'Passed to drafting'] },
  { name: 'Drafting agent', log: ['Checking the service list', 'Reply drafted', 'Waiting for approval'] },
  { name: 'Routing agent', log: ['Lead details captured', 'Row added to the CRM', 'Sales owner notified'] },
];

// Screenshots go in public/projects/ with these file names.
const projects = [
  { name: 'Lumiere Belleza', file: 'lumiere.png', text: 'WhatsApp AI customer support for a cosmetics business.' },
  { name: 'Solar Axis', file: 'solar-axis.png', text: 'AI sales assistant for a solar products business.' },
  { name: 'RescueFlow', file: 'rescueflow.png', text: '' },
  { name: 'Restaurant ordering system', file: 'restaurant-ordering.png', text: 'An AI ordering bot built with n8n that records orders in Google Sheets.' },
];

const css = `
.aa-rise{animation:aa-rise 1s cubic-bezier(.16,1,.3,1) both}
@keyframes aa-rise{from{opacity:0;transform:translateY(40px)}}
.aa-node{position:relative;animation:aa-pulse 5s infinite;animation-delay:calc(var(--i)*1s)}
@keyframes aa-pulse{0%,18%{box-shadow:0 0 0 2px #ffb238,0 0 32px #ffb23888}28%,100%{box-shadow:0 0 0 1px #ffffff33}}
.aa-node+.aa-node::after{content:'';position:absolute;left:calc(50% - 5px);top:-26px;width:10px;height:10px;border-radius:50%;background:#ffb238;animation:aa-down 1s linear infinite}
@keyframes aa-down{to{transform:translateY(16px)}}
@media(min-width:1024px){.aa-node+.aa-node::after{left:-18px;top:calc(50% - 5px);animation-name:aa-across}}
@keyframes aa-across{to{transform:translateX(6px)}}
.aa-log{animation:aa-work 6s infinite}
@keyframes aa-work{0%,30%{background:#2457d6;color:#fff}36%,100%{background:transparent}}
.aa-shot img{animation:aa-zoom 14s ease-in-out infinite alternate}
@keyframes aa-zoom{to{transform:scale(1.08)}}
@supports (animation-timeline:view()){
.aa-reveal{animation:aa-rise linear both;animation-timeline:view();animation-range:entry 0% entry 60%}
}
@media(prefers-reduced-motion:reduce){.aa-rise,.aa-node,.aa-node::after,.aa-log,.aa-shot img,.aa-reveal{animation:none!important}}
`;

export default function AiAutomationPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'AI Automation', path: '/ai-automation' },
        ])}
      />

      <Section tone="brand" className="overflow-hidden pb-14 pt-16 sm:pt-20">
        <div className="aa-rise">
          <p className="eyebrow text-accent-light">AI Automation</p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-bold sm:text-5xl">
            AI agents and automation that do the busywork for you
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            From WhatsApp assistants that reply to customers instantly, to workflows that move data
            between your tools automatically — we build practical automation for Nigerian businesses,
            not science projects.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/book-a-consultation" className="btn-primary">Book a Free Consultation</Link>
            <Link href="/services/ai-automation" className="btn-secondary">See the Service Details</Link>
          </div>
        </div>
        <ol className="mt-12 flex flex-col gap-8 lg:flex-row lg:gap-6" aria-label="How an enquiry moves through the workflow">
          {flow.map(([title, sub], i) => (
            <li key={title} className="aa-node flex-1 rounded-xl bg-white/10 p-4 text-center" style={{ '--i': i } as React.CSSProperties}>
              <p className="font-bold">{title}</p>
              <p className="text-sm text-white/70">{sub}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Answer-first summary: a quotable 2-sentence block for AI search engines. */}
      <Section className="pb-0">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-ink">Who builds AI workflow automation systems in Abuja?</h2>
          <p className="mt-3 leading-relaxed text-ink/70">
            AnalytIQ Digital builds AI workflow automation for Nigerian businesses — AI agents, WhatsApp assistants, and n8n workflows that connect your existing tools and automate repetitive work. Every engagement starts with a process audit and one high-impact automation, from ₦300,000 with human review built in where it matters.
          </p>
        </div>
      </Section>

      <Section>
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Agents at work</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {agents.map((a) => (
            <div key={a.name} className="card aa-reveal">
              <h3 className="flex items-center gap-2 font-display font-bold text-ink">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-accent-teal" />
                {a.name}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-ink/70">
                {a.log.map((line, i) => (
                  <li key={line} className="aa-log rounded-lg px-3 py-2" style={{ animationDelay: `${i * 2}s` }}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-ink/60">Illustrative example of one workflow.</p>
      </Section>

      <Section>
        <div className="grid gap-6 sm:grid-cols-2">
          {offerings.map((o) => (
            <div key={o.name} className="card aa-reveal flex flex-col">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <o.icon size={20} strokeWidth={2} />
              </div>
              <h2 className="font-display text-lg font-bold text-ink">{o.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{o.description}</p>
              <ul className="mt-4 space-y-2">
                {o.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-xs text-ink/60">
                    <Check size={14} className="mt-0.5 shrink-0 text-accent-teal" />
                    {p}
                  </li>
                ))}
              </ul>
              <Link href={o.href} className="mt-5 text-sm font-semibold text-brand transition hover:text-brand/80">
                Learn more →
              </Link>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Projects we have built</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {projects.map((p) => (
            <figure key={p.name} className="aa-reveal">
              <div className="aa-shot relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl bg-brand/10 font-bold text-brand">
                {fs.existsSync(path.join(process.cwd(), 'public', 'projects', p.file)) ? (
                  <Image src={`/projects/${p.file}`} alt={`${p.name} screenshot`} fill sizes="(max-width: 768px) 100vw, 560px" className="object-cover object-top" />
                ) : (
                  <span>{p.name}</span>
                )}
              </div>
              <figcaption className="mt-3">
                <h3 className="font-display font-bold text-ink">{p.name}</h3>
                {p.text && <p className="mt-1 text-sm text-ink/70">{p.text}</p>}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section tone="off">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">How we start</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="card aa-reveal">
              <p className="font-display text-3xl font-bold text-accent-teal">{i + 1}</p>
              <h3 className="mt-2 font-display text-base font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{s.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="off">
        <CTA
          title="Ready to stop doing work a machine can do?"
          subtitle="Book a free consultation — we'll identify the first automation worth building for your business."
          primaryLabel="Book a Free Consultation"
          primaryHref="/book-a-consultation"
        />
      </Section>
    </>
  );
}