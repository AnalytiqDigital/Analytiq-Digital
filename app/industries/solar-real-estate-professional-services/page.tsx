import CapabilityLanding from '@/components/CapabilityLanding';
import { buildMetadata } from '@/lib/seo';

const description =
  'AI automation for solar, real estate and professional services businesses — lead capture, follow-up, scheduling and document workflows.';

export const metadata = buildMetadata({
  title: 'AI Automation for Solar, Real Estate & Professional Services',
  description,
  path: '/industries/solar-real-estate-professional-services',
  image: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.analytiq.ng'}/og-solar-real-estate-professional.svg`,
});

export default function SolarRealEstateProfessionalServicesPage() {
  return (
    <CapabilityLanding
      path="/industries/solar-real-estate-professional-services"
      breadcrumbName="Solar, Real Estate & Professional Services"
      schemaName="AI Automation for Solar, Real Estate and Professional Services"
      metaDescription={description}
      eyebrow="Solar, Real Estate & Professional Services"
      h1="AI automation for solar, real estate and professional services"
      intro="AnalytIQ Digital builds practical AI-assisted workflows for lead capture, follow-up, scheduling and document handling. We start with the customer journey and keep a human in control of quotes, contracts and other sensitive decisions."
      answerQuestion="How can AI automation help solar, real estate and professional services businesses?"
      answerSummary="It can capture leads, answer routine questions, schedule next steps and route documents or enquiries to the right person. AnalytIQ Digital defines the approved knowledge and review checkpoints before automation is built."
      startingPriceLabel="Published starting price for a relevant service: AI automation from ₦300,000."
      fromPriceNGN={300000}
      problem="Enquiries arrive across WhatsApp, email and website forms, but follow-up, qualification and document routing are often handled manually. The team can miss context or delay the next step."
      solution="We map the customer journey and automate only the agreed first steps. The system can capture details, answer approved FAQs, schedule a consultation or hand over to a named person."
      included={[
        'Lead and enquiry capture',
        'Approved FAQ and service explanation',
        'Follow-up routing and reminders',
        'Booking or consultation handoff',
        'Document or quote request routing',
        'Human review and escalation rules',
      ]}
      proofIntro="No invented lead, revenue or conversion claims are used. Each engagement documents the agreed workflow, test cases and handover evidence."
      proofItems={[
        'Approved conversation and routing boundaries',
        'Test evidence for normal and escalation scenarios',
        'Written handover for the team managing the workflow',
      ]}
      faqs={[
        {
          question: 'Can the agent qualify a solar or property enquiry?',
          answer:
            'It can collect agreed details and route the enquiry. Technical sizing, property advice or a quote should be reviewed by the appropriate human.',
        },
        {
          question: 'Can it schedule consultations?',
          answer:
            'Yes, when a booking integration is available and the scheduling rules are agreed during discovery.',
        },
        {
          question: 'Can it prepare proposals or legal documents?',
          answer:
            'It can assist with approved templates and information gathering, but professional review remains required before anything is sent.',
        },
        {
          question: 'How do we begin?',
          answer:
            'Book a consultation and describe the enquiry, follow-up or document workflow you want to improve.',
        },
      ]}
      related={[
        { label: 'AI Agents', href: '/ai-agents' },
        { label: 'AI Automation', href: '/ai-automation' },
        { label: 'WhatsApp AI Assistant', href: '/whatsapp-ai-assistant-nigeria' },
        { label: 'Case Studies', href: '/case-studies' },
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
      ctaTitle="Want to automate the first step of your customer journey?"
      ctaSubtitle="Tell us how enquiries arrive and what a person should review before the next action."
    />
  );
}
