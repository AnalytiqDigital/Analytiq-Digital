import CapabilityLanding from '@/components/CapabilityLanding';
import { buildMetadata } from '@/lib/seo';

const description =
  'AI software development in Abuja — custom web applications, intelligent workflows and internal tools built around your operation by AnalytIQ Digital.';

export const metadata = buildMetadata({
  title: 'AI Software Development in Abuja',
  description,
  path: '/ai-software-development',
  image: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.analytiq.ng'}/og-ai-software-development.svg`,
});

export default function AiSoftwareDevelopmentPage() {
  return (
    <CapabilityLanding
      path="/ai-software-development"
      breadcrumbName="AI Software Development"
      schemaName="AI Software Development"
      metaDescription={description}
      eyebrow="AI Software Development"
      h1="AI software development in Abuja"
      intro="AnalytIQ Digital designs and builds custom web applications, internal tools and AI-assisted workflows for Nigerian businesses. We start with the actual operation, not a generic template."
      answerQuestion="What does AI software development from AnalytIQ Digital include?"
      answerSummary="It includes requirements discovery, custom application design, AI-assisted workflow logic where it is useful, integrations, testing and handover. AnalytIQ Digital builds around the operation and keeps human review in sensitive decisions."
      startingPriceLabel="Published starting price: custom software projects start from ₦900,000."
      fromPriceNGN={900000}
      problem="Off-the-shelf software often assumes a generic workflow. Teams compensate with spreadsheets, manual approvals and repeated data entry, while the one feature they need remains unavailable."
      solution="We define the workflow, scope the smallest useful system, and build a custom web application or AI-assisted workflow that connects with the tools you already use."
      included={[
        'Requirements and workflow discovery',
        'Custom web application or internal tool',
        'AI-assisted steps only where they add real judgment',
        'Role-based access and audit trails where required',
        'Testing against realistic data and edge cases',
        'Documentation, training and handover',
      ]}
      proofIntro="No fabricated client outcomes are used. Each project can show the written scope, test evidence and handover record agreed for that engagement."
      proofItems={[
        'Acceptance criteria agreed before development',
        'Test evidence for the agreed workflows',
        'Owner-controlled source, access and handover documentation',
      ]}
      faqs={[
        {
          question: 'Do I need AI in every custom software project?',
          answer:
            'No. AI is used only when it adds useful judgment or reduces repetitive work. Some workflows are better solved with deterministic software rules.',
        },
        {
          question: 'Can you integrate with our existing tools?',
          answer:
            'We confirm the available APIs and data formats during discovery, then scope integrations that are feasible and maintainable.',
        },
        {
          question: 'How do you keep custom software from becoming too large?',
          answer:
            'We scope the smallest useful release first, agree acceptance criteria and build in reviewable stages.',
        },
        {
          question: 'Do you provide handover?',
          answer:
            'Yes. Handover includes documentation and a team walkthrough, with access and support scope agreed before launch.',
        },
      ]}
      related={[
        { label: 'Custom Software', href: '/services/custom-software' },
        { label: 'AI Agents', href: '/ai-agents' },
        { label: 'AI Automation', href: '/ai-automation' },
        { label: 'Portfolio', href: '/portfolio' },
        { label: 'Contact', href: '/contact' },
      ]}
      resources={[
        {
          label: 'Microsoft Power BI documentation',
          href: 'https://learn.microsoft.com/power-bi/',
        },
        {
          label: 'W3C WCAG accessibility guidance',
          href: 'https://www.w3.org/WAI/standards-guidelines/wcag/',
        },
      ]}
      ctaTitle="Have a software workflow that generic tools cannot handle?"
      ctaSubtitle="Start with a scoped conversation. We will tell you whether a custom build is justified."
    />
  );
}
