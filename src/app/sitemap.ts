import { MetadataRoute } from 'next'
import { APP_URL } from '@/config/constants'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: APP_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    // Add other routes here as they are built
  ]
}
