import { BRAND } from '../../lib/brand';

const PAGE_URL = `${BRAND.url}/features/seller-admin-panel`;

const faqs = [
  {
    q: 'What is included in the Kerala Sellers Admin Panel?',
    a: 'The Kerala Sellers Admin Panel is a complete 22-module business management dashboard for online and retail sellers. It includes Store Overview & Live Analytics, Product & Variant Catalogue, Unified Order Management, Walk-in POS Billing, Barcode Generator & Scanner, Bluetooth Thermal Printer Setup, Live Stock Control, Stock Movement History, Suppliers Directory, Purchase Orders, Multi-Location Branches, Customer CRM, Loyalty Points Program, Shop Expense Tracker, Financial Reports, Multi-Staff Role Permissions, Custom Delivery Rules, Direct Razorpay Payments, and Modular Add-ons.',
  },
  {
    q: 'Can I access the Seller Admin Panel on both mobile phone and desktop computer?',
    a: 'The Seller Admin Panel is designed for web browsers on phones, tablets and computers. Check the Mobile App page for current app availability.',
  },
  {
    q: 'Does the admin panel connect my ecommerce store, POS billing, and stock automatically?',
    a: 'Store orders and POS bills use the seller dashboard product and inventory records. Orders created through your store link can appear in the dashboard; orders that remain in ordinary WhatsApp or Instagram chats are not automatically imported.',
  },
  {
    q: 'Can I add staff members with restricted permissions to my admin panel?',
    a: 'Eligible plans include staff logins and permissions. Growth supports up to 3 staff and 1 location; Pro supports up to 10 staff and multiple locations. Check current plan terms before activation.',
  },
  {
    q: 'Can I track shop expenses, suppliers, and purchase bills inside the admin dashboard?',
    a: 'Yes. Unlike basic website builders, Kerala Sellers includes full retail ERP modules: record daily shop expenses (rent, electricity, packaging), maintain a supplier directory, log inward purchase bills, and view net profit and sales reports.',
  },
];

function SellerAdminPanelJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'Kerala Sellers Dashboard & Seller Login',
        description:
          'Explore the 22-module Kerala Sellers Admin Panel: manage your online ecommerce store, walk-in POS billing, stock & purchase inventory, suppliers, expenses, staff roles, and analytics from one dashboard.',
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${BRAND.url}/#website` },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: BRAND.url },
            { '@type': 'ListItem', position: 2, name: 'Features', item: `${BRAND.url}/features` },
            { '@type': 'ListItem', position: 3, name: 'Seller Admin Panel', item: PAGE_URL },
          ],
        },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${PAGE_URL}#software`,
        name: 'Kerala Sellers Admin Panel & Retail ERP Dashboard',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        description:
          'All-in-one seller admin panel and business management dashboard combining ecommerce store control, POS thermal billing, stock & supplier management, expense tracking, customer loyalty, and staff permissions.',
        url: PAGE_URL,
        offers: {
          '@type': 'Offer',
          price: '99',
          priceCurrency: 'INR',
          billingDuration: 'P1M',
          description: 'Included with Kerala Sellers plans starting from ₹99/month with 0% commission',
        },
        featureList: [
          'Real-Time Revenue, Orders & Top-Selling Product Analytics',
          'Product Catalogue with Nested Categories, Variants & GST Settings',
          'Walk-In Counter POS Billing, Barcodes & 58mm Bluetooth Printer Manager',
          'Live Stock Control, Stock Movement Audit History, Suppliers & Purchase Orders',
          'Customer CRM, Purchase History & Loyalty Points Program',
          'Shop Expense Tracker & Financial Sales Reports',
          'Multi-Staff Logins with Role-Based Permissions & Multi-Branch Locations',
          'Custom Delivery Zones, Weight Slabs & Direct Razorpay Bank Payouts',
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
  title: 'Kerala Sellers Dashboard & Seller Login | Store, POS and Stock',
  description:
    'Already a Kerala Sellers merchant? Sign in to your seller admin or explore catalogue, orders, POS billing and inventory tools. Starter ₹99 per 30 days.',
  keywords: [
    'ecommerce admin panel',
    'seller admin panel kerala',
    'online store management dashboard',
    'retail shop management software kerala',
    'ecommerce billing stock admin panel',
    'small business ERP dashboard india',
    'shop admin panel with POS and inventory',
    'multi staff shop management software',
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: { 'en-IN': PAGE_URL, 'x-default': PAGE_URL },
  },
  openGraph: {
    title: 'Kerala Sellers Dashboard & Seller Login',
    description:
      '22 integrated tools in one Seller Admin Panel: Ecommerce storefront, POS billing, stock history, suppliers, purchases, expenses, loyalty & staff roles.',
    url: PAGE_URL,
    siteName: BRAND.name,
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kerala Sellers Dashboard & Seller Login',
    description: 'Run your online store, counter billing, inventory, expenses, and staff from one admin panel.',
  },
  robots: { index: true, follow: true },
};

export default function SellerAdminPanelLayout({ children }) {
  return (
    <>
      <SellerAdminPanelJsonLd />
      {children}
    </>
  );
}
