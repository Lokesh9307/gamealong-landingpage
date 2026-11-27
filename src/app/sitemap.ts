import type { MetadataRoute } from 'next';
import { getWebsiteBaseUrl } from '../lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getWebsiteBaseUrl();
  return [
    {
      url: base,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${base}/download`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${base}/privacy`,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${base}/terms`,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];
}
