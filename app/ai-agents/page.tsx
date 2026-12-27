import CapabilityLanding from '@/components/CapabilityLanding';
import { buildMetadata } from '@/lib/seo';

const description =
  'AI agents for Nigerian businesses — approved knowledge, workflow automation, service recommendations and human handoff from AnalytIQ Digital in Abuja.';

export const metadata = buildMetadata({
  title: 'AI Agents for Nigerian Businesses',
  description,
  path: '/ai-agents',
  image: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.analytiq.ng'}/og-ai-agents.svg`,
});

export default function AiAgentsPage() {
  return (
    <CapabilityLanding
      path="/ai-agents"
      breadcrumbName="AI Agents"
      schemaName="AI Agents"
      metaDescription={description}
      eyebrow="AI Agents"
      h1="AI agents for Nigerian businesses"
      intro="AnalytIQ Digital is an Abuja-based AI automation company that builds agents for routine questions, lead qualification, document drafting and workflow routing. Every agent is scoped around approved information and a clear human handoff."
      answerQuestion="What can an AI agent do for a Nigerian business?"
      answerSummary="An AI agent can answer routine questions, qualify enquiries, draft content and route work using approved business information. AnalytIQ Digital builds agents with human review for sensitive decisions and hands them over to your team when the request is outside scope."
      startingPriceLabel="Published starting price: AI automation engagements start from ₦300,000."
      fromPriceNGN={300000}
      problem="Growing teams repeat the same answers, classify the same enquiries and copy the same details between tools. The work is not difficult, but it consumes attention and often delays the customer."
      solution="We define the agent's approved knowledge, the actions it may take, the conditions for human review and the handoff route. The agent is then tested against realistic requests before it is connected to your tools."
      included={[
        'Approved knowledge and response boundaries',
        'A service or workflow recommendation based on the request',
        'Human handoff for sensitive or unusual cases',
        'WhatsApp, form or website conversation integration',
        'Error handling, logging and operational review',
        'Team training and written handover',
      ]}
      proofIntro="We do not publish invented client results. For each engagement, the evidence is the agreed scope, tested scenarios, documented handoff and the final handover record."
      proofItems={[
        'Written scope and acceptance criteria before build',
        'Test evidence for normal, uncertain and handoff cases',
        'Handover documentation for the team operating the agent',
      ]}
      faqs={[
        {
          question: 'Can an AI agent answer from our own information?',
          answer:
            'Yes. We define the approved information the agent may use and the cases where it must hand over instead of guessing.',
        },
        {
          question: 'Will the agent replace our team?',
          answer:
            'No. It handles routine first steps and passes sensitive, unusual or outside-scope requests to a person.',
        },
        {
          question: 'Can it recommend a service?',
          answer:
            'Yes. The agent can recommend the closest AnalytIQ service from approved site content and direct the user to a consultation or WhatsApp handoff.',
        },
        {
          question: 'How do we get started?',
          answer:
            'Start with a consultation. We map the requests, approved knowledge, tools and human checkpoints before quoting the build.',
        },
      ]}
      related={[
        { label: 'AI Automation', href: '/ai-automation' },
        { label: 'WhatsApp AI Assistant', href: '/whatsapp-ai-assistant-nigeria' },
        { label: 'AI Software Development', href: '/ai-software-development' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Contact', href: '/contact' },
      ]}
      resources={[
        {
          label: 'WhatsApp Business Platform documentation',
          href: 'https://developers.facebook.com/docs/whatsapp',
        },
        {
          label: 'NDPC data protection guidance',
          href: 'https://ndpc.gov.ng/',
        },
      ]}
      ctaTitle="Need an AI agent for a real business workflow?"
      ctaSubtitle="Tell us the request you want the agent to handle and the human checkpoint it must respect."
    />
  );
}
