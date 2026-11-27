import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://gamealong.pages.dev',
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://gamealong.pages.dev/download',
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://gamealong.pages.dev/privacy',
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: 'https://gamealong.pages.dev/terms',
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];
}
