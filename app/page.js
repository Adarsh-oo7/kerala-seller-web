import HomeClient from './HomeClient';
import { BRAND } from './lib/brand';

const HOME_URL = `${BRAND.url}/`;

export const metadata = {
  title: 'Kerala Sellers | Sell Products Online in Kerala',
  description:
    'Sell products online in Kerala with your own store, POS billing and inventory. Create a free account; activate from ₹99/month for up to 20 products.',
  keywords: [
    'Kerala Sellers',
    'affordable ecommerce platform kerala',
    'best ecommerce platform in kerala',
    'own online store kerala',
    'online business in kerala',
    'sellers in kerala',
    'sell online in kerala',
    'kerala marketplace',
    'direct selling kerala',
    'online store builder kerala',
    'billing software kerala',
    'pos billing system kerala',
    'stock management software kerala',
    'seller admin panel',
  ],
  alternates: {
    canonical: HOME_URL,
    languages: {
      'en-IN': HOME_URL,
      'ml-IN': `${BRAND.url}/ml`,
      'x-default': HOME_URL,
    },
  },
  openGraph: {
    title: 'Kerala Sellers — Sell Online in Kerala, Zero Commission',
    description:
      'Start your online business in Kerala: own store link, take orders on WhatsApp & Instagram, inventory sync and POS billing with 0% commission.',
    url: HOME_URL,
    siteName: BRAND.name,
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: `${BRAND.url}/assets/images/Banner/5.png`,
        width: 1200,
        height: 630,
        alt: 'Kerala Sellers — local products and seller stores',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kerala Sellers — Online Store & Business in Kerala',
    description: 'Own store for Instagram & WhatsApp sellers. 0% commission from ₹99/month.',
  },
  robots: { index: true, follow: true },
};

function HomeJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${BRAND.url}/#website`,
        name: BRAND.name,
        url: BRAND.url,
        inLanguage: 'en-IN',
        publisher: { '@id': `${BRAND.url}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${BRAND.url}/products?search={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${HOME_URL}#webpage`,
        url: HOME_URL,
        name: 'Kerala Sellers — Sell Online in Kerala',
        description: metadata.description,
        isPartOf: { '@id': `${BRAND.url}/#website` },
        about: { '@id': `${BRAND.url}/#organization` },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: BRAND.url },
          ],
        },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${BRAND.url}/#software`,
        name: 'Kerala Sellers',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        description:
          'All-in-one business software, ecommerce store builder, and mobile POS billing platform for small businesses in Kerala. Plans start from ₹99/month with 0% marketplace commission.',
        url: BRAND.url,
        offers: {
          '@type': 'Offer',
          price: '99',
          priceCurrency: 'INR',
          billingDuration: 'P1M',
          description: 'Starter plan: ₹99/month, up to 20 products, 0% platform commission',
        },
        featureList: [
          'Own Branded Online Storefront (keralasellers.in/shop/yourname & custom subdomain on eligible plans)',
          'Mobile POS Bluetooth 58mm/80mm Thermal Billing System (GST & Non-GST)',
          'Live Unified Multi-Channel Stock, Supplier & Purchase Management',
          'Complete 22-Module Seller Admin Panel (Orders, Expenses, Loyalty, Staff Roles)',
          'WhatsApp and Instagram Order Management Link',
          'Mobile Store Management and Barcode Scanner with compatible devices',
          'Direct Razorpay UPI, Card & Net Banking Settlements',
          '0% Marketplace Commission on Orders',
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${BRAND.url}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is Kerala Sellers?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Kerala Sellers (keralasellers.in) is an all-in-one business platform for small businesses, retailers, and social media sellers in Kerala. It combines online store creation, mobile POS billing, inventory management, and WhatsApp order management starting at ₹99/month with 0% commission.',
            },
          },
          {
            '@type': 'Question',
            name: 'How much does an online store cost on Kerala Sellers?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Registration is free. The Starter Plan is ₹99/month for up to 20 products with 0% marketplace commission. No coding is required to set up a store.',
            },
          },
          {
            '@type': 'Question',
            name: 'Does Kerala Sellers charge a commission on sales?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Kerala Sellers charges 0% marketplace commission on all sales. Payment gateway fees and applicable taxes may still apply.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I use Kerala Sellers for shop billing and POS?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Kerala Sellers includes a built-in mobile POS billing system that connects via Bluetooth to 58mm/80mm thermal receipt printers, generating paper receipts with compatible hardware and automatically syncing offline stock with your online store.',
            },
          },
          {
            '@type': 'Question',
            name: 'How do WhatsApp and Instagram sellers use Kerala Sellers?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Sellers place their store link (keralasellers.in/shop/yourbrand) in their Instagram bio and WhatsApp status. Customers self-browse the catalogue and pay online, eliminating the chaos of repetitive DM price inquiries and manual payment chasing.',
            },
          },
        ],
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

export default function Home() {
  return (
    <>
      <HomeJsonLd />
      <HomeClient />
    </>
  );
}

