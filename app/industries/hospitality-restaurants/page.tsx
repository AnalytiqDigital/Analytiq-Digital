import CapabilityLanding from '@/components/CapabilityLanding';
import { buildMetadata } from '@/lib/seo';

const description =
  'AI automation for hospitality and restaurants — WhatsApp order capture, booking enquiries, routine questions and operational handoff.';

export const metadata = buildMetadata({
  title: 'AI Automation for Hospitality & Restaurants',
  description,
  path: '/industries/hospitality-restaurants',
  image: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.analytiq.ng'}/og-hospitality-restaurants.svg`,
});

export default function HospitalityRestaurantsPage() {
  return (
    <CapabilityLanding
      path="/industries/hospitality-restaurants"
      breadcrumbName="Hospitality & Restaurants"
      schemaName="AI Automation for Hospitality and Restaurants"
      metaDescription={description}
      eyebrow="Hospitality & Restaurants"
      h1="AI automation for hospitality and restaurants"
      intro="AnalytIQ Digital builds WhatsApp and workflow automation for routine restaurant and hospitality enquiries. We scope the menu, booking, order or support flow before automation is connected."
      answerQuestion="How can AI automation help a restaurant or hospitality business?"
      answerSummary="It can answer approved FAQs, capture an order or booking enquiry and hand off unusual requests to staff. AnalytIQ Digital uses clear validation and human review instead of allowing an assistant to guess."
      startingPriceLabel="Published starting price for a relevant service: AI automation from ₦300,000."
      fromPriceNGN={300000}
      problem="Routine questions and order details arrive across WhatsApp, calls and in-person conversations. Staff retype information, miss modifications and lose context during busy periods."
      solution="We map the actual menu, booking or order flow and build an assistant that captures agreed details, confirms them with the customer and routes the structured result to staff or a connected workflow."
      included={[
        'Approved menu, booking or service knowledge',
        'Routine FAQ and enquiry handling',
        'Order or booking detail capture',
        'Human handoff for unusual requests',
        'Kitchen, front desk or operations routing',
        'Testing and team handover',
      ]}
      proofIntro="No invented restaurant or hospitality outcomes are used. Evidence is limited to the agreed scope, test scenarios and handover record for the engagement."
      proofItems={[
        'Approved menu, booking or order rules',
        'Test evidence for standard and exception cases',
        'Handover and escalation instructions for staff',
      ]}
      faqs={[
        {
          question: 'Can the assistant take orders?',
          answer:
            'It can capture and confirm agreed order details, but the menu, payment, delivery and kitchen rules must be defined and tested before launch.',
        },
        {
          question: 'Can it handle bookings?',
          answer:
            'A booking flow can collect details and connect to an available calendar or booking system. Availability and payment rules are confirmed during scoping.',
        },
        {
          question: 'What happens when the assistant is unsure?',
          answer:
            'It hands over to a person rather than guessing. The handoff route and escalation details are agreed before launch.',
        },
        {
          question: 'Do you replace the current POS or booking system?',
          answer:
            'Not necessarily. We first confirm whether the existing system can be connected, then recommend the least disruptive approach.',
        },
      ]}
      related={[
        { label: 'WhatsApp AI Assistant', href: '/whatsapp-ai-assistant-nigeria' },
        { label: 'AI Automation', href: '/ai-automation' },
        { label: 'AI Agents', href: '/ai-agents' },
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
      ctaTitle="Want a safer WhatsApp or booking workflow?"
      ctaSubtitle="Describe the enquiries, orders or bookings you want to automate and where staff must approve."
    />
  );
}
