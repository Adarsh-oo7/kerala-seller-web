import { BRAND } from './lib/brand';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/dashboard', '/login', '/register/buyer', '/profile',
        '/cart', '/checkout', '/order-confirmation', '/api/',
      ],
    },
    sitemap: `${BRAND.url}/sitemap.xml`,
    host: BRAND.url,
  };
}
