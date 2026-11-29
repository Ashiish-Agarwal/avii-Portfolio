import { domain } from '@/lib/utils'
import type { MetadataRoute } from 'next'
 
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: 'Googlebot',
        allow: ['/*'],
        disallow: '/private/',
      },
      
    ],
      sitemap: `/${domain}sitemap.xml`,
   
    
    
  }
}