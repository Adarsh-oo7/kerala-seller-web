import { BRAND } from '../lib/brand';

const PAGE_URL = `${BRAND.url}/features`;

const faqs = [
  {
    q: 'Can I use Kerala Sellers completely from my mobile phone?',
    a: 'Yes! The seller dashboard is 100% mobile-friendly. You can upload products, manage stock, view orders, update delivery status, and track payments from any smartphone without needing a computer.',
  },
  {
    q: 'What add-ons are available for my shop?',
    a: 'Billing and POS are included in all current paid plans. Growth and Pro include a custom subdomain and GST invoicing. Eligible optional add-ons include extra products, GST invoicing, loyalty points, custom subdomain and extra locations. Review your account before purchasing an add-on.',
  },
  {
    q: 'Is there really 0% commission on sales?',
    a: 'Kerala Sellers charges 0% platform commission. A paid plan is required; gateway fees and applicable taxes may apply.',
  },
  {
    q: 'How affordable is Kerala Sellers compared to building a website?',
    a: 'Kerala Sellers offers free registration and a Starter store from ₹99/month for up to 20 products. Gateway fees, taxes and optional extras may apply.',
  },
  {
    q: 'How does WhatsApp and Instagram selling work with Kerala Sellers?',
    a: 'You get a branded store link (keralasellers.in/shop/yourname). Place this link in your Instagram Bio or WhatsApp Status. Customers browse your products, add to cart, and checkout online. All orders land directly in your mobile dashboard automatically.',
  },
];

function FeaturesJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'All Features & Add-ons | Kerala Sellers',
        description:
          'Explore all features of Kerala Sellers — mobile store builder, order tracking, inventory sync, 0% commission payment, POS billing included in paid plans, custom subdomain, and barcode support. Affordable plans for Kerala sellers.',
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${BRAND.url}/#website` },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: BRAND.url },
            { '@type': 'ListItem', position: 2, name: 'Features', item: PAGE_URL },
          ],
        },
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Kerala Sellers Digital Store Platform',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, iOS, Android',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
          description: 'Free registration; paid activation from ₹99/month',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const metadata = {
  title: 'Kerala Sellers Features & Pricing: Store, POS, Inventory',
  description:
    'Every Kerala Sellers feature and add-on with transparent pricing from ₹99/month: online store, mobile POS billing, inventory and orders. 0% commission.',
  alternates: {
    canonical: PAGE_URL,
    languages: { 'en-IN': PAGE_URL, 'x-default': PAGE_URL },
  },
  openGraph: {
    title: 'All Features & Add-ons | Kerala Sellers',
    description:
      'Mobile-first online store, order tracking, stock management, 0% commission payments, POS billing included in paid plans & custom subdomains. Designed for Kerala small businesses.',
    url: PAGE_URL,
    siteName: BRAND.name,
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'All Features & Add-ons | Kerala Sellers',
    description:
      'Mobile store builder, order tracking, POS billing included in paid plans & 0% commission. Easy to use anywhere.',
  },
  robots: { index: true, follow: true },
};

export default function FeaturesLayout({ children }) {
  return (
    <>
      <FeaturesJsonLd />
      {children}
    </>
  );
}
