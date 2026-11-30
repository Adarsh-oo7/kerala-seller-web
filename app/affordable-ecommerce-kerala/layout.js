import { BRAND } from '../lib/brand';

const PAGE_URL = `${BRAND.url}/affordable-ecommerce-kerala`;

const faqs = [
  {
    q: 'Which is the best and most affordable ecommerce platform in Kerala to start my own online store?',
    a: 'Kerala Sellers (keralasellers.in) is the leading affordable ecommerce platform in Kerala. You get your own branded online store (keralasellers.in/shop/yourname or custom subdomain yourshop.keralasellers.in), integrated POS billing system, real-time stock management, and a full seller admin panel starting at just ₹99/month with 0% commission on sales.',
  },
  {
    q: 'Who needs their own affordable ecommerce store instead of selling only on marketplaces or DMs?',
    a: 'Retail shops, supermarkets, clothing boutiques, home bakers, homemade food sellers, electronics stores, pharmacies, spice merchants, resellers, and Instagram or WhatsApp sellers who want to own their customer relationship, avoid paying 15%–40% commission to aggregators, and avoid spending ₹35,000–₹1,00,000 on custom web developers.',
  },
  {
    q: 'How does the Kerala Sellers platform work from start to finish?',
    a: '1) Register with mobile OTP in 60 seconds and set up your store profile. 2) Upload products with photos, variants, prices, and stock quantities from your phone or PC admin panel. 3) Share your store link on WhatsApp, Instagram, and Google. 4) Customers self-browse, add to cart, and pay via Razorpay UPI/cards or COD. 5) Use the built-in POS billing system for walk-in counter sales — online and offline stock sync automatically in real time.',
  },
  {
    q: 'Does Kerala Sellers include a billing system, stock management, and admin panel in the same platform?',
    a: 'Yes. Every seller gets a complete 22-module Seller Admin Panel covering ecommerce storefront management, GST/non-GST counter POS billing with 58mm Bluetooth thermal receipt printing, barcode generation, live stock tracking, stock audit history, supplier & purchase order management, shop expense tracking, customer loyalty points, and staff role permissions.',
  },
  {
    q: 'How much does Kerala Sellers cost compared to Shopify or hiring a web agency?',
    a: 'Hiring an agency costs ₹35,000–₹1,00,000 upfront plus hosting fees. Shopify starts at ₹1,999/month plus transaction fees and paid plugins. Kerala Sellers starts at ₹99/month (Starter Plan, up to 50 products) with ₹0 setup cost, 0% platform commission, and modular add-ons so you only pay for extras your shop actually uses.',
  },
  {
    q: 'Can I manage my ecommerce store, billing, and stock from my smartphone?',
    a: 'Yes. Both the web Seller Admin Panel and the Kerala Sellers mobile app (Android & iOS) let you add products, process online orders, print Bluetooth thermal bills in 2 seconds, scan barcodes with your phone camera, and update stock from anywhere.',
  },
];

function AffordableEcommerceJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'Best & Leading Affordable Ecommerce Platform in Kerala — Own Store, POS Billing, Stock & Admin Panel',
        description:
          'Launch your own affordable ecommerce store in Kerala from ₹99/month with 0% commission. Complete platform with online store builder, POS billing system, stock management, and seller admin panel.',
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${BRAND.url}/#website` },
        about: { '@id': `${BRAND.url}/#organization` },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: BRAND.url },
            { '@type': 'ListItem', position: 2, name: 'Affordable Ecommerce Platform', item: PAGE_URL },
          ],
        },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${PAGE_URL}#software`,
        name: 'Kerala Sellers — Affordable Ecommerce, POS Billing, Stock Management & Admin Panel',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, Android, iOS',
        description:
          'Leading affordable ecommerce platform and retail ERP for small businesses in Kerala and India. Includes own branded online store, mobile POS thermal billing system, unified stock and supplier management, and a 22-module seller admin panel from ₹99/month with 0% commission.',
        url: PAGE_URL,
        offers: {
          '@type': 'Offer',
          price: '99',
          priceCurrency: 'INR',
          billingDuration: 'P1M',
          description: 'Starter Plan: ₹99/month for up to 50 products, 0% marketplace commission, free setup',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '142',
          bestRating: '5',
          worstRating: '1',
        },
        featureList: [
          'Own Branded Ecommerce Storefront & Custom Subdomain (yourshop.keralasellers.in)',
          'Walk-in Counter POS Billing System with 58mm/80mm Bluetooth Thermal Printing',
          'Real-Time Stock Management, Audit History, Supplier Directory & Purchase Orders',
          'Complete 22-Module Seller Admin Panel (Web & Mobile App)',
          'Barcode Generator & Smartphone Camera Barcode Scanner',
          'Customer CRM, Loyalty Points & Shop Expense Tracker',
          'Multi-Staff Logins with Role-Based Access & Multi-Location Branch Support',
          'Direct Razorpay UPI, Card & Net Banking Payouts with 0% Commission',
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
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
  title: 'Best Affordable Ecommerce Platform in Kerala: Own Store, POS Billing & Stock from ₹99/mo',
  description:
    'Looking for affordable ecommerce for your own business? Launch your own online store, POS billing system, stock management & seller admin panel from ₹99/mo with 0% commission.',
  keywords: [
    'affordable ecommerce platform kerala',
    'best ecommerce platform in kerala',
    'leading ecommerce platform kerala',
    'own ecommerce store kerala',
    'low cost ecommerce website builder india',
    'ecommerce with billing and stock management',
    'ecommerce admin panel for small business',
    'cheap online store builder kerala',
    'shopify alternative india affordable',
    'zero commission ecommerce platform kerala',
    'pos billing and ecommerce software',
    'stock management and ecommerce system',
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      'en-IN': PAGE_URL,
      'ml-IN': `${BRAND.url}/ml/online-vilpana`,
      'x-default': PAGE_URL,
    },
  },
  openGraph: {
    title: 'Best & Leading Affordable Ecommerce Platform for Your Own Store | Kerala Sellers',
    description:
      'Your own online store, counter POS billing, stock & purchase management, and full seller admin panel starting at ₹99/month. 0% commission.',
    url: PAGE_URL,
    siteName: BRAND.name,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: `${BRAND.url}/assets/images/Banner/5.png`,
        width: 1200,
        height: 630,
        alt: 'Kerala Sellers — Best Affordable Ecommerce, Billing & Stock Management Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Affordable Ecommerce Platform in Kerala | From ₹99/mo',
    description:
      'Own ecommerce store + POS billing + stock management + admin panel. 0% commission, 10-minute setup.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export default function AffordableEcommerceLayout({ children }) {
  return (
    <>
      <AffordableEcommerceJsonLd />
      {children}
    </>
  );
}
