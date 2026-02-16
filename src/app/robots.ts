import { MetadataRoute } from 'next';

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://ronydas.dev';
const isProduction =
  !BASE_URL.includes('localhost') && BASE_URL.startsWith('https');

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
      },
    ],
    ...(isProduction && {
      sitemap: `${BASE_URL}/sitemap.xml`,
      host: BASE_URL,
    }),
  };
}
