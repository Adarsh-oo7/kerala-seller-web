import { BRAND } from '../../lib/brand';

const PAGE_URL = `${BRAND.url}/features/seller-admin-panel`;

const faqs = [
  {
    q: 'What is included in the Kerala Sellers Admin Panel?',
    a: 'The Kerala Sellers Admin Panel is a complete 22-module business management dashboard for online and retail sellers. It includes Store Overview & Live Analytics, Product & Variant Catalogue, Unified Order Management, Walk-in POS Billing, Barcode Generator & Scanner, Bluetooth Thermal Printer Setup, Live Stock Control, Stock Movement History, Suppliers Directory, Purchase Orders, Multi-Location Branches, Customer CRM, Loyalty Points Program, Shop Expense Tracker, Financial Reports, Multi-Staff Role Permissions, Custom Delivery Rules, Direct Razorpay Payments, and Modular Add-ons.',
  },
  {
    q: 'Can I access the Seller Admin Panel on both mobile phone and desktop computer?',
    a: 'Yes. The Seller Admin Panel is 100% responsive on any mobile browser, desktop computer, or tablet, and also syncs live with the dedicated Kerala Sellers Android & iOS mobile application.',
  },
  {
    q: 'Does the admin panel connect my ecommerce store, POS billing, and stock automatically?',
    a: 'Yes. All modules run on a single real-time database. When you create a walk-in bill in the POS module or receive an online order from WhatsApp/Instagram, stock quantities, revenue analytics, customer purchase history, and stock audit logs update automatically.',
  },
  {
    q: 'Can I add staff members with restricted permissions to my admin panel?',
    a: 'Yes. With the Multi-Staff module, store owners can create individual logins for cashiers, packing staff, or store managers and control exactly which dashboard tools (such as POS billing, stock updates, or order viewing) each staff member can access.',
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
        name: 'Seller Admin Panel & Complete Store Management Dashboard | Kerala Sellers',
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
        operatingSystem: 'Web, Android, iOS',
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
  title: 'Seller Admin Panel: Ecommerce, POS Billing & Stock Dashboard | Kerala Sellers',
  description:
    'Manage your entire business from one 22-module Seller Admin Panel: ecommerce store, walk-in POS billing, stock & supplier ERP, expenses, loyalty & staff roles from ₹99/mo.',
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
    title: 'Seller Admin Panel & Complete Store Management Dashboard | Kerala Sellers',
    description:
      '22 integrated tools in one Seller Admin Panel: Ecommerce storefront, POS billing, stock history, suppliers, purchases, expenses, loyalty & staff roles.',
    url: PAGE_URL,
    siteName: BRAND.name,
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Seller Admin Panel — Ecommerce, Billing & Stock Dashboard | Kerala Sellers',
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
