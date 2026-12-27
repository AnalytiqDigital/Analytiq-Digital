import Link from 'next/link';
import { ArrowRight, Bot, CheckCircle2, Workflow } from 'lucide-react';

export default function CinematicHero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-dark">
      <div className="agent-network" aria-hidden="true">
        <svg viewBox="0 0 900 620" preserveAspectRatio="xMidYMid slice">
          <g className="agent-network__lines">
            <path d="M92 160 L255 92 L432 176 L620 94 L805 188" />
            <path d="M255 92 L242 300 L432 176 L520 336 L620 94 L738 298" />
            <path d="M92 160 L182 420 L242 300 L520 336 L738 298 L818 452" />
            <path d="M182 420 L382 510 L520 336 L682 516" />
          </g>
          <g className="agent-network__nodes">
            {[
              [92, 160],
              [255, 92],
              [432, 176],
              [620, 94],
              [805, 188],
              [242, 300],
              [520, 336],
              [738, 298],
              [182, 420],
              [382, 510],
              [682, 516],
              [818, 452],
            ].map(([cx, cy], index) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={index % 3 === 0 ? 10 : 7} />
            ))}
          </g>
        </svg>
      </div>

      <div className="container-page relative z-10 flex min-h-[760px] items-center py-24 sm:py-28">
        <div className="max-w-4xl">
          <p className="eyebrow flex items-center gap-2">
            <Bot size={16} aria-hidden="true" />
            AI engineering &amp; automation
          </p>
          <h1 className="mt-6 font-display text-5xl font-black leading-[0.96] sm:text-7xl lg:text-8xl">
            We build AI agents and automation that help your business grow.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">
            AnalytIQ Digital is an Abuja-based AI engineering and automation company. We design
            agents, workflows and custom software around the way your team actually works.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn-primary">
              Start a project
              <ArrowRight size={18} className="ml-2" aria-hidden="true" />
            </Link>
            <Link href="#ask-analytiq" className="btn-secondary">
              Ask AnalytIQ
            </Link>
          </div>

          <ul className="mt-10 grid max-w-3xl gap-3 text-sm text-white/70 sm:grid-cols-3">
            {[
              'Approved site knowledge',
              'Human handoff when needed',
              'Scoped before we build',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 size={17} className="shrink-0 text-accent-teal" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="agent-network__status absolute bottom-8 right-8 hidden items-center gap-3 lg:flex">
        <Workflow size={18} aria-hidden="true" />
        <span>Agents connected</span>
      </div>
    </section>
  );
}
