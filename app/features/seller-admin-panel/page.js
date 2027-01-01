'use client';

import React from 'react';
import Link from 'next/link';
import SeoPageLayout from '../../../components/seo/SeoPageLayout';
import FaqAccordion from '../../../components/seo/FaqAccordion';
import DemoVideoSection from '../../../components/seo/DemoVideoSection';
import ProblemSolutionSection from '../../../components/seo/ProblemSolutionSection';
import TrustStatsBar from '../../../components/seo/TrustStatsBar';
import TestimonialsGrid from '../../../components/seo/TestimonialsGrid';
import {
  LayoutDashboard, Store, Package, ShoppingCart, Users, BarChart3,
  Wallet, Bell, History, Truck, BadgeCheck, CreditCard, ScanLine,
  Printer, Settings, Crown, Puzzle, Smartphone, Sparkles, CheckCircle2
} from 'lucide-react';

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

const adminStats = [
  { n: '22+', l: 'Integrated Admin Modules' },
  { n: 'Live', l: 'Store + POS + Stock Sync' },
  { n: 'Web & App', l: 'Phone & PC Ready' },
  { n: '0%', l: 'Platform Commission' },
];

const problems = [
  {
    problem: 'Juggling separate apps for online orders, counter billing, Excel stock sheets, and expense notebooks',
    solution: 'One unified Seller Admin Panel connects your ecommerce website, POS counter billing, stock audit history, suppliers, and expenses.',
  },
  {
    problem: 'Cannot delegate shop tasks to employees without exposing sensitive financial or owner settings',
    solution: 'Role-based Multi-Staff logins let you grant specific permissions for billing, order packing, or stock updates while keeping owner data secure.',
  },
  {
    problem: 'No clear visibility into which products sell best, when stock was changed, or where shop money goes',
    solution: 'Built-in Top Selling Product charts, timestamped Stock Movement History logs, Supplier Purchase records, and Shop Expense tracking.',
  },
];

const moduleGroups = [
  {
    category: '1. Sales, Ecommerce & Financial Analytics',
    subtitle: 'Manage your live online store catalogue, multi-channel orders, customers, and daily shop finances.',
    modules: [
      { icon: <LayoutDashboard size={22} color="#1a4845" />, title: 'Store Overview & Live KPIs', desc: 'Instant view of Total Revenue, Total Orders, Total Products, Total Customers, top-selling product rankings, and one-tap store link copy.' },
      { icon: <Package size={22} color="#1a4845" />, title: 'Products, Variants & Nested Categories', desc: 'Upload multiple product photos, create nested categories, set size/color/weight variants, configure GST rates, and pick products for the Kerala Sellers homepage.' },
      { icon: <ShoppingCart size={22} color="#1a4845" />, title: 'Unified Order Management', desc: 'Process orders submitted through your store link in one pipeline, whether buyers discovered the link on your website, Instagram or WhatsApp. Ordinary chat orders are not imported automatically.' },
      { icon: <Users size={22} color="#1a4845" />, title: 'Customer Directory (CRM)', desc: 'Automatic customer database recording buyer contact details, delivery addresses, total orders, and lifetime purchase value across online and walk-in sales.' },
      { icon: <BarChart3 size={22} color="#1a4845" />, title: 'Sales Reports & Revenue Analytics', desc: 'Detailed daily, weekly, and monthly financial reports breaking down online vs counter sales, tax summaries, and growth trends.' },
      { icon: <Wallet size={22} color="#1a4845" />, title: 'Shop Expense Tracker', desc: 'Record and categorize operational shop expenses (inventory restocks, rent, packaging, utilities, wages) to monitor true business profitability.' },
    ],
  },
  {
    category: '2. Walk-In POS Billing, Barcodes & Thermal Printing',
    subtitle: 'Run physical shop counter checkout from your phone or PC with instant stock deduction.',
    modules: [
      { icon: <CreditCard size={22} color="#1a4845" />, title: 'Local POS Counter Billing', desc: 'Create walk-in customer bills in seconds. Switch between GST tax invoices and Non-GST retail receipts, edit saved bills, and share PDF bills via WhatsApp.' },
      { icon: <ScanLine size={22} color="#1a4845" />, title: 'Barcode Generator & Camera Scanner', desc: 'Generate custom barcodes for your products, print barcode labels, and scan items using your smartphone camera or external USB/Bluetooth scanner.' },
      { icon: <Printer size={22} color="#1a4845" />, title: 'Thermal Printer Manager', desc: 'Pair 58mm or 80mm wireless Bluetooth thermal printers for 2-second paper receipts with your shop logo, QR code link, and itemized tax breakdown.' },
    ],
  },
  {
    category: '3. Inventory, Stock Audit History, Suppliers & Purchases',
    subtitle: 'Complete supply-chain and stock control so you never oversell or run out of bestsellers.',
    modules: [
      { icon: <BarChart3 size={22} color="#1a4845" />, title: 'Real-Time Stock Dashboard', desc: 'View live quantities across all products and variants. Counter bills and online checkouts deduct from the same master stock automatically.' },
      { icon: <History size={22} color="#1a4845" />, title: 'Stock Movement History & Audit Log', desc: 'Every stock addition, counter sale, online order, or manual adjustment is logged with timestamp, user, quantity change, and notes.' },
      { icon: <Truck size={22} color="#1a4845" />, title: 'Suppliers Directory', desc: 'Maintain a complete record of your wholesalers, manufacturers, and raw-material vendors with contact details and supply history.' },
      { icon: <Package size={22} color="#1a4845" />, title: 'Purchase Orders & Inward Stock', desc: 'Log supplier purchase bills and inward inventory restocks to keep purchase costs and stock additions accurately reconciled.' },
      { icon: <Store size={22} color="#1a4845" />, title: 'Multi-Location & Branch Management', desc: 'Operate more than one shop branch, godown, or outlet? Track locations and branch-level operations from the same admin account.' },
      { icon: <BadgeCheck size={22} color="#1a4845" />, title: 'Customer Loyalty Points Program', desc: 'Reward repeat buyers automatically with loyalty points on purchases and boost customer retention without spending on ads.' },
    ],
  },
  {
    category: '4. Store Settings, Team Permissions, Delivery & Payments',
    subtitle: 'Customize your brand identity, delivery rules, staff access, and modular plan add-ons.',
    modules: [
      { icon: <Settings size={22} color="#1a4845" />, title: 'Store Branding, Subdomain & Policies', desc: 'Configure your shop logo, banner, bio, contact links, return/shipping policies, and official custom subdomain (yourshop.keralasellers.in).' },
      { icon: <Users size={22} color="#1a4845" />, title: 'Multi-Staff Accounts & Role Permissions', desc: 'Add staff logins with granular permissions (e.g., cashier access for POS billing only, or manager access for products and stock).' },
      { icon: <Truck size={22} color="#1a4845" />, title: 'Custom Delivery Zones & Weight Slabs', desc: 'Set local panchayat, district, or state delivery fees and weight-slab shipping rates tailored to your products.' },
      { icon: <CreditCard size={22} color="#1a4845" />, title: 'Direct Razorpay Payouts & Bank Setup', desc: 'Connect your Razorpay account to accept UPI (GPay, PhonePe, Paytm), cards, and net banking with 0% platform commission.' },
      { icon: <Crown size={22} color="#1a4845" />, title: 'Subscriptions & Modular Add-ons', desc: 'Starter ₹99 per 30 days includes up to 20 products, basic billing and inventory. Higher product/staff limits and additional tools depend on your plan; optional hardware and fees are separate.' },
      { icon: <Bell size={22} color="#1a4845" />, title: 'Real-Time Alerts & Push Notifications', desc: 'Instant dashboard and mobile app notifications for new customer orders, payment confirmations, and low-stock warnings.' },
    ],
  },
];

export default function SellerAdminPanelPage() {
  return (
    <SeoPageLayout
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Features', href: '/features' },
        { label: 'Seller Admin Panel' },
      ]}
    >
      {/* HERO */}
      <section className="seo-hero" aria-labelledby="admin-h1">
        <div className="seo-hero__inner">
          <div className="seo-hero__badge">
            <LayoutDashboard size={15} color="#a3e635" />
            <span>Complete 22-Module Business Control Center</span>
          </div>

          <h1 className="seo-hero__h1" id="admin-h1">
            Kerala Sellers <em>Seller Admin Dashboard</em> for Store, POS Billing &amp; Inventory
          </h1>

          <p className="seo-hero__sub">
            Run your entire online store and physical retail shop from one unified admin dashboard. Manage products, orders, walk-in POS thermal billing, stock history, suppliers, purchases, expenses, loyalty points, and staff permissions — on computer or smartphone.
          </p>

          <div className="seo-hero__pills">
            <span className="seo-hero__pill">✓ 22 Integrated ERP Modules</span>
            <span className="seo-hero__pill">✓ Ecommerce + POS + Stock</span>
            <span className="seo-hero__pill">✓ Suppliers, Purchases &amp; Expenses</span>
            <span className="seo-hero__pill">✓ Multi-Staff Role Permissions</span>
            <span className="seo-hero__pill">✓ Mobile App &amp; Web Dashboard</span>
          </div>

          <div className="seo-hero__cta">
            <Link href="/register/seller" className="seo-btn-primary" id="admin-panel-hero-cta">
              <Store size={19} />
              <span>Create Free Seller Account →</span>
            </Link>
            <Link href="/login/seller" className="seo-btn-secondary">
              <span>Existing seller? Sign in →</span>
            </Link>
          </div>
          <p style={{marginTop: 14, fontSize: "0.9rem"}}>Registration is free. Starter activation is ₹99 per 30 days for up to 20 products; plan-specific staff and advanced tools, payment fees, taxes and optional hardware are separate.</p>
        </div>
      </section>

      {/* STATS BAR */}
      <TrustStatsBar stats={adminStats} />

      {/* ALL 22 ADMIN MODULES GROUPED BY DEPARTMENT */}
      {moduleGroups.map((group, idx) => (
        <section
          key={group.category}
          className={`seo-section ${idx % 2 === 1 ? 'seo-section--alt' : ''}`}
        >
          <div style={{ maxWidth: 1140, margin: '0 auto' }}>
            <div className="seo-section__header">
              <p className="seo-section__eyebrow">SELLER ADMIN DASHBOARD</p>
              <h2 className="seo-section__h2">{group.category}</h2>
              <p className="seo-section__lead">{group.subtitle}</p>
            </div>

            <div className="seo-features-grid">
              {group.modules.map((m) => (
                <div key={m.title} className="seo-feature-card">
                  <div className="seo-feature-card__icon-box">{m.icon}</div>
                  <div>
                    <h3 className="seo-feature-card__title">{m.title}</h3>
                    <p className="seo-feature-card__desc">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* DEMO VIDEO */}
      <DemoVideoSection
        title="Inside the Kerala Sellers Admin Panel"
        subtitle="See how easily a business owner manages products, tracks orders, checks stock history, and prints POS bills."
        videoTitle="Seller Admin Dashboard Walkthrough"
        youtubeId="ggkqC6ALK_c"
      />

      {/* PROBLEMS -> SOLUTIONS */}
      <ProblemSolutionSection
        title="Replace 5 Disconnected Tools With One Unified Admin Panel"
        subtitle="Designed for real shopkeepers, home businesses, and growing brands in Kerala."
        items={problems}
      />

      {/* TESTIMONIALS */}
      <TestimonialsGrid />

      {/* CLOSER */}
      <section className="seo-closer">
        <p className="seo-closer__quote">
          &ldquo;From your online storefront and WhatsApp orders to counter thermal billing, supplier purchases, and expense reports — everything lives in one clean Seller Admin Panel.&rdquo;
        </p>
        <Link href="/register/seller" className="seo-btn-primary" id="admin-panel-bottom-cta" style={{ background: '#a3e635', color: '#1a4845' }}>
          <Store size={18} />
          <span>Explore the Seller Admin Panel Free →</span>
        </Link>
      </section>

      {/* INTERNAL LINKS */}
      <section className="seo-section" style={{ paddingTop: 32, paddingBottom: 32 }}>
        <div className="seo-links-box">
          <p className="seo-links-box__title">Related Platform Modules &amp; Guides</p>
          <ul className="seo-links-box__list">
            <li><Link href="/affordable-ecommerce-kerala" style={{ fontWeight: 700, color: '#1a4845' }}>Affordable Ecommerce Platform</Link></li>
            <li><Link href="/features/online-store-builder">Online Store Builder</Link></li>
            <li><Link href="/features/pos-billing-software">POS Billing System</Link></li>
            <li><Link href="/features/inventory-management">Stock &amp; Inventory Management</Link></li>
            <li><Link href="/features/order-management">Order Management</Link></li>
            <li><Link href="/mobile-app">Mobile Seller App</Link></li>
            <li><Link href="/features">All Features &amp; Pricing</Link></li>
            <li><Link href="/sell-online-kerala">Sell Online in Kerala</Link></li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="seo-faq">
        <h2 className="seo-faq__h2">Frequently Asked Questions About the Seller Admin Panel</h2>
        <FaqAccordion faqs={faqs} />
      </section>
    </SeoPageLayout>
  );
}
