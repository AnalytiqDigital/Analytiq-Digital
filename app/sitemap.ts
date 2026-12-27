import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site-config';
import { services } from '@/lib/services-data';
import { caseStudies } from '@/lib/case-studies-data';
import { portfolioItems } from '@/lib/portfolio-data';
import { getPublishedBlogPosts, getPublishedCaseStudies, getPublishedPortfolio } from '@/lib/queries';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/services`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/solutions`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/ai-automation`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/ai-agents`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/ai-software-development`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/industries/retail-distribution`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    {
      url: `${base}/industries/solar-real-estate-professional-services`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/industries/hospitality-restaurants`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    { url: `${base}/website-development-abuja`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/whatsapp-ai-assistant-nigeria`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/data-analytics`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/book-a-consultation`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/portfolio`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/case-studies`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/pricing`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/academy`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  let portfolioRoutes: MetadataRoute.Sitemap = portfolioItems.map((p) => ({
    url: `${base}/portfolio/${p.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));
  try {
    const publishedPortfolio = await getPublishedPortfolio();
    portfolioRoutes = publishedPortfolio.map((p) => ({
      url: `${base}/portfolio/${p.slug}`,
      lastModified: p.updatedAt ?? now,
      changeFrequency: 'monthly',
      priority: 0.6,
    }));
  } catch (error) {
    console.error('Sitemap portfolio query failed; using static fallback.', error);
  }

  let caseStudyRoutes: MetadataRoute.Sitemap = caseStudies.map((c) => ({
    url: `${base}/case-studies/${c.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));
  try {
    const publishedCaseStudies = await getPublishedCaseStudies();
    caseStudyRoutes = publishedCaseStudies.map((c) => ({
      url: `${base}/case-studies/${c.slug}`,
      lastModified: c.updatedAt ?? now,
      changeFrequency: 'monthly',
      priority: 0.6,
    }));
  } catch (error) {
    console.error('Sitemap case-study query failed; using static fallback.', error);
  }

  // DB-backed so newly published posts appear without a redeploy of static data.
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const posts = await getPublishedBlogPosts();
    blogRoutes = posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: p.publishedAt ?? p.updatedAt ?? now,
      changeFrequency: 'yearly',
      priority: 0.5,
    }));
  } catch (error) {
    console.error('Sitemap blog query failed.', error);
    blogRoutes = [];
  }

  return [...staticRoutes, ...serviceRoutes, ...portfolioRoutes, ...caseStudyRoutes, ...blogRoutes];
}
