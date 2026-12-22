import { BRAND } from '../lib/brand';

const PAGE_URL = `${BRAND.url}/affordable-ecommerce-kerala`;

const faqs = [
  {
    q: 'How much does an affordable ecommerce platform in Kerala cost?',
    a: 'Registration is free. Starter activation is ₹99 per 30 days for up to 20 products, a store link, billing and POS, inventory and order tools. Growth and Pro add custom subdomains. Platform commission is 0%; taxes, payment-provider fees and eligible add-ons may apply.',
  },
  {
    q: 'Who needs their own affordable ecommerce store instead of selling only on marketplaces or DMs?',
    a: 'Retailers, boutiques, home bakers, craft businesses, resellers, and Instagram or WhatsApp sellers who need a branded store link and a way to manage orders without custom website development. Sellers remain responsible for applicable product and business requirements.',
  },
  {
    q: 'How does the Kerala Sellers platform work from start to finish?',
    a: 'Register with mobile OTP, create a shop profile, and upload products, prices and stock. Choose a paid plan to activate your store, configure payment and delivery settings, then share your live link. Use the included POS billing tools to record counter sales.',
  },
  {
    q: 'Does Kerala Sellers include a billing system, stock management, and admin panel in the same platform?',
    a: 'All current paid plans include an online store, basic inventory, orders, billing and POS, barcode/SKU, supplier and purchase tools, expense and profit reports. Custom subdomain, GST invoice layout, loyalty, advanced inventory and staff limits depend on plan or eligible add-on. Printer hardware is separate.',
  },
  {
    q: 'How much does Kerala Sellers cost compared to Shopify or hiring a web agency?',
    a: 'The Starter plan is ₹99 per 30 days for up to 20 products. Register free; payment gateway charges, taxes and hardware or add-ons may apply separately. Compare plans based on the features you need.',
  },
  {
    q: 'Can I manage my ecommerce store, billing, and stock from my smartphone?',
    a: 'Use the mobile-friendly seller dashboard to add products, process orders and manage stock. Barcode and receipt printing workflows depend on compatible device and hardware.',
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
        name: 'Affordable Ecommerce Platform in Kerala — Own Store, POS Billing, Stock & Admin Panel',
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
          description: 'Starter Plan: ₹99/month for up to 20 products, 0% marketplace commission, free setup',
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
  title: 'Affordable E-commerce Kerala | Online Store from ₹99',
  description:
    'Sell products online in Kerala. Free registration; Starter ₹99 per 30 days includes 20 products, store, POS and inventory. 0% platform commission.',
  keywords: [
    'affordable ecommerce platform kerala',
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
  },
  openGraph: {
    title: 'Affordable Ecommerce Platform for Your Own Store | Kerala Sellers',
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
        alt: 'Kerala Sellers — Affordable Ecommerce, Billing & Stock Management Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Affordable Ecommerce Platform in Kerala | From ₹99/mo',
    description:
      'Own ecommerce store + POS billing + stock management + admin panel. 0% platform commission; free registration.',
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
