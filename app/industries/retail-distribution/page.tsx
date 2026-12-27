import CapabilityLanding from '@/components/CapabilityLanding';
import { buildMetadata } from '@/lib/seo';

const description =
  'AI automation and custom software for retail and distribution businesses — inventory, sales, enquiries and reporting built around your branches.';

export const metadata = buildMetadata({
  title: 'AI Automation for Retail & Distribution',
  description,
  path: '/industries/retail-distribution',
  image: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.analytiq.ng'}/og-retail-distribution.svg`,
});

export default function RetailDistributionPage() {
  return (
    <CapabilityLanding
      path="/industries/retail-distribution"
      breadcrumbName="Retail & Distribution"
      schemaName="AI Automation for Retail and Distribution"
      metaDescription={description}
      eyebrow="Retail & Distribution"
      h1="AI automation for retail and distribution businesses"
      intro="AnalytIQ Digital helps Nigerian retail and distribution teams connect inventory, sales, customer enquiries and reporting. We scope the smallest useful system around your branches and actual workflow."
      answerQuestion="How can AI automation help a retail or distribution business?"
      answerSummary="It can route enquiries, update records, alert teams to stock exceptions and produce consistent reports. AnalytIQ Digital scopes the workflow first, uses AI only where judgment is useful and keeps a person in control of sensitive actions."
      startingPriceLabel="Published starting price for a relevant service: AI automation from ₦300,000."
      fromPriceNGN={300000}
      problem="Retail and distribution teams often maintain parallel spreadsheets for stock, sales and branch updates. Enquiries arrive through WhatsApp, while reports are rebuilt manually and exceptions are discovered too late."
      solution="We map the actual branch, stock and enquiry workflow, then connect the tools you already use. The result may combine an inventory system, automated alerts, WhatsApp assistance and a reporting dashboard."
      included={[
        'Branch and inventory workflow review',
        'Stock exception alerts and approvals',
        'WhatsApp enquiry capture and handoff',
        'Sales or stock reporting automation',
        'Role-based access for your team',
        'Training and documented handover',
      ]}
      proofIntro="No unverified sales or time-saving claims are published here. Project evidence is supplied from the agreed scope, test records and handover documentation."
      proofItems={[
        'Workflow and acceptance criteria agreed before build',
        'Realistic stock, sales and enquiry test scenarios',
        'Documented operator and administrator handover',
      ]}
      faqs={[
        {
          question: 'Can you work with multiple branches?',
          answer:
            'Yes. Multi-branch access, stock visibility and reporting can be scoped around how your branches operate.',
        },
        {
          question: 'Do we need to replace our current POS?',
          answer:
            'Not necessarily. We first confirm what your POS or accounting tool can export or connect to, then recommend the least disruptive route.',
        },
        {
          question: 'Can WhatsApp enquiries feed the system?',
          answer:
            'A WhatsApp assistant can capture routine enquiries and hand them to staff. Any order or stock action is scoped with clear validation and review points.',
        },
        {
          question: 'How do we get a quote?',
          answer:
            'Start with a consultation and share the branch, stock, sales and reporting workflow you want to improve.',
        },
      ]}
      related={[
        { label: 'Custom Software', href: '/services/custom-software' },
        { label: 'AI Automation', href: '/ai-automation' },
        { label: 'Data Analytics', href: '/data-analytics' },
        { label: 'Case Studies', href: '/case-studies' },
        { label: 'Contact', href: '/contact' },
      ]}
      resources={[
        {
          label: 'Microsoft Power BI documentation',
          href: 'https://learn.microsoft.com/power-bi/',
        },
        {
          label: 'NDPC data protection guidance',
          href: 'https://ndpc.gov.ng/',
        },
      ]}
      ctaTitle="Need a clearer retail or distribution workflow?"
      ctaSubtitle="Tell us which branch, stock, sales or enquiry task is costing the team the most attention."
    />
  );
}
