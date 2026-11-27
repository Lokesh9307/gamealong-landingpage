import type { MetadataRoute } from 'next';
import { getWebsiteBaseUrl } from '../lib/site-url';

export default function robots(): MetadataRoute.Robots {
  const base = getWebsiteBaseUrl();
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
