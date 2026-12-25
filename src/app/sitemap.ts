import { MetadataRoute } from 'next'
import { SITE_URL } from '@/sanity/metadata'
import { caseStudies } from '@/data/caseStudies'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...caseStudies.map((c) => ({
      url: `${SITE_URL}/work/${c.slug}`,
      lastModified: new Date(c.updated),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
