import { BRAND } from '../../lib/brand';

const PAGE_URL = `${BRAND.url}/features/inventory-management`;

const faqs = [
  { q: 'Stock engane manage cheyyam without overselling?', a: 'Kerala Sellers-il products add cheyyumbol quantity set cheyyam. Oru product sell aakumbol stock auto-reduce aakum. Zero aakumbol automatically "Out of Stock" kaanikkum.' },
  { q: 'Will customers see when a product is out of stock?', a: 'Yes. Products automatically display as out-of-stock on your store when quantity hits zero. Customers cannot add them to cart, preventing overselling.' },
  { q: 'Can I get alerts when stock is running low?', a: 'Yes. You can set low-stock thresholds and receive notifications when a product approaches that limit, giving you time to restock before selling out.' },
  { q: 'Can I manage different variants (size, colour) of the same product?', a: 'Yes. Create product variants with individual stock quantities for each option. Customers select their variant and you track each one separately.' },
  { q: 'Can I bulk update stock quantities?', a: 'Yes. You can update stock quantities for multiple products at once from your dashboard — useful after a restocking run.' },
  { q: 'Does Kerala Sellers track stock history, suppliers, and purchase bills?', a: 'Yes. The Seller Admin Panel includes a timestamped Stock Movement History log, a Suppliers Directory, Purchase Order & inward stock logging, barcode generation, and multi-location branch inventory tracking.' },
];

export const metadata = {
  title: 'Stock & Inventory Management Software for Ecommerce & Shops | Kerala Sellers',
  description:
    'Real-time stock and inventory management software in Kerala: unified online + POS stock sync, stock movement history, supplier & purchase orders, barcodes & low-stock alerts.',
  keywords: [
    'stock management software kerala',
    'inventory management software for small business',
    'ecommerce and pos stock sync',
    'supplier and purchase management software',
    'retail shop stock software kerala',
    'barcode inventory system',
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: { 'en-IN': PAGE_URL, 'x-default': PAGE_URL },
  },
  openGraph: {
    title: 'Stock & Inventory Management Software for Ecommerce & Shops | Kerala Sellers',
    description: 'Live online + counter stock sync, stock history audit logs, suppliers, purchase bills, barcodes, and variant tracking.',
    url: PAGE_URL, siteName: BRAND.name, locale: 'en_IN', type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Stock & Inventory Management Software | Kerala Sellers', description: 'Unified stock, supplier & purchase management for Kerala sellers.' },
  robots: { index: true, follow: true },
};

function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${PAGE_URL}#webpage`, url: PAGE_URL,
        name: 'Stock & Inventory Management Software for Ecommerce & Shops | Kerala Sellers', description: metadata.description,
        inLanguage: 'en-IN', isPartOf: { '@id': `${BRAND.url}/#website` },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: BRAND.url },
            { '@type': 'ListItem', position: 2, name: 'Features', item: `${BRAND.url}/features` },
            { '@type': 'ListItem', position: 3, name: 'Inventory Management', item: PAGE_URL },
          ],
        },
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Kerala Sellers Stock & Inventory Management System',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, Android, iOS',
        offers: { '@type': 'Offer', price: '99', priceCurrency: 'INR', billingDuration: 'P1M', description: 'Included from ₹99/month' },
        featureList: [
          'Real-time Online + Walk-in POS Stock Synchronization',
          'Timestamped Stock Movement History & Audit Logs',
          'Suppliers Directory & Inward Purchase Order Management',
          'Product Variant Stock & Auto Out-of-Stock Badges',
          'Multi-Location Branch Stock & Barcode Scanning',
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function InventoryManagementLayout({ children }) {
  return <><JsonLd />{children}</>;
}
