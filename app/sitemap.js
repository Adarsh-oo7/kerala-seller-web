import { BRAND } from './lib/brand';

const CONTENT_UPDATED = new Date('2026-11-22');
const PRICING_UPDATED = new Date('2026-12-22');
const GUIDE_UPDATED = new Date('2027-01-01');
const LEGAL_UPDATED = new Date('2026-09-01');

export default function sitemap() {
  const now = new Date();

  return [
    // ── Core seller-facing & pillar pages ──
    { url: `${BRAND.url}/`,                              lastModified: PRICING_UPDATED, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${BRAND.url}/affordable-ecommerce-kerala`,   lastModified: PRICING_UPDATED, changeFrequency: 'weekly',  priority: 0.95 },
    { url: `${BRAND.url}/sell-online-kerala`,            lastModified: GUIDE_UPDATED, changeFrequency: 'weekly',  priority: 0.95 },
    { url: `${BRAND.url}/register/seller`,               lastModified: CONTENT_UPDATED, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BRAND.url}/list-your-business-kerala`,     lastModified: CONTENT_UPDATED, changeFrequency: 'monthly', priority: 0.85 },

    // ── Features hub & core system pages ──
    { url: `${BRAND.url}/features`,                      lastModified: PRICING_UPDATED, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${BRAND.url}/features/seller-admin-panel`,   lastModified: GUIDE_UPDATED, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${BRAND.url}/features/online-store-builder`, lastModified: CONTENT_UPDATED, changeFrequency: 'weekly',  priority: 0.85 },
    { url: `${BRAND.url}/features/pos-billing-software`, lastModified: CONTENT_UPDATED, changeFrequency: 'weekly',  priority: 0.85 },
    { url: `${BRAND.url}/features/inventory-management`, lastModified: CONTENT_UPDATED, changeFrequency: 'weekly',  priority: 0.85 },
    { url: `${BRAND.url}/features/order-management`,     lastModified: CONTENT_UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BRAND.url}/mobile-app`,                    lastModified: CONTENT_UPDATED, changeFrequency: 'weekly',  priority: 0.9 },

    // ── Seller persona pages ──
    { url: `${BRAND.url}/for/instagram-sellers`,         lastModified: PRICING_UPDATED, changeFrequency: 'weekly',  priority: 0.85 },
    { url: `${BRAND.url}/for/whatsapp-sellers`,          lastModified: PRICING_UPDATED, changeFrequency: 'weekly',  priority: 0.85 },
    { url: `${BRAND.url}/for/social-media-sellers`,      lastModified: PRICING_UPDATED, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BRAND.url}/for/small-businesses`,          lastModified: PRICING_UPDATED, changeFrequency: 'weekly',  priority: 0.85 },
    { url: `${BRAND.url}/for/home-businesses`,           lastModified: GUIDE_UPDATED, changeFrequency: 'weekly',  priority: 0.85 },
    { url: `${BRAND.url}/for/resellers`,                 lastModified: PRICING_UPDATED, changeFrequency: 'weekly',  priority: 0.8 },

    { url: `${BRAND.url}/for/home-bakeries`,             lastModified: PRICING_UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BRAND.url}/for/boutiques`,                 lastModified: PRICING_UPDATED, changeFrequency: 'monthly', priority: 0.8 },

    { url: `${BRAND.url}/guides/price-products-online-kerala`, lastModified: GUIDE_UPDATED, changeFrequency: 'monthly', priority: 0.8 },

    // ── FAQ ──
    { url: `${BRAND.url}/faq`,                           lastModified: CONTENT_UPDATED, changeFrequency: 'monthly', priority: 0.75 },

    // ── Buyer-facing pages (live catalogue data) ──
    { url: `${BRAND.url}/products`,                      lastModified: now, changeFrequency: 'daily',   priority: 0.7 },
    { url: `${BRAND.url}/shop`,                          lastModified: now, changeFrequency: 'daily',   priority: 0.8 },

    // ── Brand / info pages ──
    { url: `${BRAND.url}/about`,                         lastModified: CONTENT_UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BRAND.url}/about/project-development`,     lastModified: CONTENT_UPDATED, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BRAND.url}/contact`,                       lastModified: CONTENT_UPDATED, changeFrequency: 'monthly', priority: 0.65 },

    // ── Legal pages ──
    { url: `${BRAND.url}/privacy-policy`,                lastModified: LEGAL_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BRAND.url}/terms-and-conditions`,          lastModified: LEGAL_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BRAND.url}/cancellation-refund`,           lastModified: LEGAL_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BRAND.url}/shipping-delivery`,             lastModified: LEGAL_UPDATED, changeFrequency: 'yearly', priority: 0.3 },

    // ── Malayalam pages (മലയാളം SEO) ──
    { url: `${BRAND.url}/ml`,                            lastModified: PRICING_UPDATED, changeFrequency: 'weekly',  priority: 0.85 },
    { url: `${BRAND.url}/ml/online-vilpana`,             lastModified: PRICING_UPDATED, changeFrequency: 'weekly',  priority: 0.85 },
    { url: `${BRAND.url}/ml/instagram-vilpanakkar`,      lastModified: PRICING_UPDATED, changeFrequency: 'weekly',  priority: 0.85 },
    { url: `${BRAND.url}/ml/whatsapp-vilpanakkar`,       lastModified: PRICING_UPDATED, changeFrequency: 'weekly',  priority: 0.85 },
    { url: `${BRAND.url}/ml/veetu-business`,             lastModified: PRICING_UPDATED, changeFrequency: 'weekly',  priority: 0.85 },
  ];
}
