import { MetadataRoute } from 'next';
import { locationsData } from '@/lib/locationsData';
import { PAGES_UPDATED } from '@/lib/site';
import { PRICES_PATH, PRICES_UPDATED } from '@/lib/pricesPage';
import { GUIDE_PAGES, GUIDES_UPDATED } from '@/lib/guidePages';
import { DEEP_UPDATED } from '@/lib/deepLocal';
import { SERVICE_CITY_PAGES } from '@/lib/serviceCity';

// Bump this only when you actually edit a page's content — it is used as the
// lastModified date sent to search engines. Using `new Date()` here would
// tell crawlers every single page changed on every single build/request,
// which trains them to stop trusting the freshness signal.
const CONTENT_LAST_MODIFIED = new Date('2026-11-21');
// Service, area, deep-cleaning and about pages were rewritten on this date.
const PAGES_REWORKED = new Date(PAGES_UPDATED);

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.starcleaningsc.com';

  // Base routes
  const routes = [
    {
      url: baseUrl,
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/book`,
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.95,
    },
    {
      url: `${baseUrl}/quote`,
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified: PAGES_REWORKED,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/our-team`,
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/locations`,
      lastModified: PAGES_REWORKED,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: PAGES_REWORKED,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      // Price page: not in the nav (ad visitors fill the form first), but indexed for search and AI answers
      url: `${baseUrl}${PRICES_PATH}`,
      lastModified: new Date(PRICES_UPDATED),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/reviews`,
      lastModified: new Date('2026-12-16'),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
  ];

  // Services routes
  const services = [
    'commercial-office-cleaning',
    'deep-cleaning',
    'move-in-move-out-cleaning',
    'post-construction-cleaning',
    'residential-cleaning',
    'vacation-rental-airbnb-cleaning'
  ];

  const serviceRoutes = services.map((service) => ({
    url: `${baseUrl}/services/${service}`,
    lastModified: PAGES_REWORKED,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  // Locations routes
  const locationRoutes = Object.keys(locationsData).map((slug) => ({
    url: `${baseUrl}/locations/${slug}`,
    lastModified: locationsData[slug].senior ? new Date(locationsData[slug].senior!.updated) : PAGES_REWORKED,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  // Specialist City Pages (SEO GOLD)
  const cityPages = [
    'deep-cleaning-charleston-sc',
    'deep-cleaning-summerville-sc',
    'deep-cleaning-ladson-sc',
    'deep-cleaning-north-charleston-sc',
    'deep-cleaning-james-island-sc',
    'deep-cleaning-daniel-island-sc',
    'deep-cleaning-johns-island-sc',
    'deep-cleaning-mount-pleasant-sc'
  ];

  const cityRoutes = cityPages.map((city) => ({
    url: `${baseUrl}/${city}`,
    lastModified: new Date(DEEP_UPDATED),
    changeFrequency: 'weekly' as const,
    priority: 0.95,
  }));

  // Service + city pages (move-out, post-construction)
  const serviceCityRoutes = SERVICE_CITY_PAGES.map((p) => ({
    url: `${baseUrl}${p.path}`,
    lastModified: new Date(p.updated),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  // "Best house cleaning in <city>" and "local or franchise" pages
  const guideRoutes = GUIDE_PAGES.map((g) => ({
    url: `${baseUrl}${g.path}`,
    lastModified: new Date(g.updated ?? GUIDES_UPDATED),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  // Blog posts
  const blogPosts = [
    'house-cleaner-hourly-rate-charleston-sc',
    'what-happens-behind-the-scenes-house-cleaning-charleston-sc',
    'deep-cleaning-cost-charleston-sc',
    'what-does-house-cleaning-include-charleston-sc',
    'pollen-season-cleaning-charleston-sc',
    'how-to-choose-house-cleaning-company-charleston-sc',
    'how-to-clean-house-before-selling-checklist-charleston-sc',
    'how-to-clean-plantation-shutters-baseboards-charleston-sc',
    'how-to-clean-granite-quartz-marble-countertops-charleston-sc',
    'how-to-clean-oven-range-hood-before-thanksgiving-charleston-sc',
    'move-out-cleaning-checklist-security-deposit-charleston-sc',
    'how-to-clean-hardwood-floors-charleston-sc-heart-pine',
    'mount-pleasant-sc-thanksgiving-house-cleaning-checklist',
    'how-to-get-rid-of-musty-smell-house-charleston-sc',
    'pet-friendly-house-cleaning-guide-charleston-sc',
    'independent-cleaner-vs-cleaning-company-charleston-sc',
    'what-house-cleaners-will-not-clean-charleston-sc',
    'how-long-does-house-cleaning-take-charleston-sc',
    'should-you-stay-home-during-house-cleaning-charleston-sc',
    'do-house-cleaners-bring-their-own-supplies-charleston-sc',
    'do-you-tip-house-cleaners-charleston-sc',
    'how-much-does-house-cleaning-cost-in-charleston-sc',
    'how-often-should-you-have-your-house-cleaned-charleston-sc',
    'how-to-prepare-for-house-cleaners-checklist-charleston-sc',
    'how-to-remove-hard-water-stains-shower-glass-grout-charleston-sc',
    'how-to-clean-house-after-construction-checklist-charleston-sc',
    'how-to-clean-before-moving-in-checklist-charleston-sc',
    'how-to-deep-clean-house-step-by-step-charleston-sc',
    'first-recurring-clean-charleston-summerville-sc',
    'charleston-airbnb-cleaning-guide',
    'move-out-cleaning-cost-summerville-sc',
    'deep-cleaning-vs-standard-cleaning-north-charleston',
  ];

  // Posts edited after that review
  const blogUpdated: Record<string, string> = {
    'house-cleaner-hourly-rate-charleston-sc': '2026-12-27',
    'how-much-does-house-cleaning-cost-in-charleston-sc': '2026-12-27',
    'move-out-cleaning-cost-summerville-sc': '2026-12-27',
    'how-often-should-you-have-your-house-cleaned-charleston-sc': '2026-12-27',
    'move-out-cleaning-checklist-security-deposit-charleston-sc': '2026-12-27',
    'how-to-clean-before-moving-in-checklist-charleston-sc': '2026-12-27',
  };

  const blogRoutes = blogPosts.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    // Every post was reviewed on this date (short answer, visible updated date, facts and price links)
    lastModified: new Date(blogUpdated[slug] ?? '2026-12-14'),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...routes, ...serviceRoutes, ...locationRoutes, ...cityRoutes, ...serviceCityRoutes, ...guideRoutes, ...blogRoutes];
}
