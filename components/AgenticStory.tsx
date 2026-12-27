import { Bot, BrainCircuit, CheckCircle2, MessageSquare, Workflow } from 'lucide-react';
import Section from '@/components/Section';

const steps = [
  {
    title: 'Enquiry arrives',
    description: 'A customer sends a WhatsApp message, fills a form or asks a question.',
    icon: MessageSquare,
  },
  {
    title: 'Agent understands',
    description: 'The agent reads the request against approved business information.',
    icon: BrainCircuit,
  },
  {
    title: 'Workflow runs',
    description: 'The right workflow captures details, routes a task or prepares a response.',
    icon: Workflow,
  },
  {
    title: 'Human approves',
    description: 'A person reviews anything that is sensitive, unusual or outside the agreed scope.',
    icon: CheckCircle2,
  },
  {
    title: 'Result delivered',
    description: 'The customer or team receives the result, and the system records what happened.',
    icon: Bot,
  },
];

export default function AgenticStory() {
  return (
    <Section tone="off" className="overflow-hidden">
      <div className="agent-story">
        <div className="max-w-2xl">
          <p className="eyebrow">Agentic workflow</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
            From enquiry to result, with the right human checkpoint
          </h2>
          <p className="mt-4 text-ink/70">
            AI handles the repetitive first steps. People stay in control of decisions that need judgment.
          </p>
        </div>

        <ol className="agent-story__steps mt-12">
          {steps.map((step, index) => (
            <li key={step.title} className="agent-story__step">
              <div className="agent-story__node">
                <step.icon size={22} aria-hidden="true" />
              </div>
              <span className="agent-story__number">0{index + 1}</span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
