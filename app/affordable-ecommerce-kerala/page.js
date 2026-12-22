'use client';

import React from 'react';
import Link from 'next/link';
import SeoPageLayout from '../../components/seo/SeoPageLayout';
import FaqAccordion from '../../components/seo/FaqAccordion';
import DemoVideoSection from '../../components/seo/DemoVideoSection';
import ProblemSolutionSection from '../../components/seo/ProblemSolutionSection';
import TrustStatsBar from '../../components/seo/TrustStatsBar';
import TestimonialsGrid from '../../components/seo/TestimonialsGrid';
import {
  Store, ShoppingBag, Receipt, Package, LayoutDashboard, Smartphone,
  CheckCircle2, ArrowRight, Sparkles, Globe, Printer, Barcode,
  Users, TrendingUp, Wallet, Truck, ShieldCheck, Layers, Zap
} from 'lucide-react';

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

const stats = [
  { n: '₹99/mo', l: 'Own Ecommerce Store' },
  { n: '0%', l: 'Sales Commission' },
  { n: '4-in-1', l: 'Store + POS + Stock + Admin' },
  { n: '20', l: 'Starter Products' },
];

const problems = [
  {
    problem: 'Custom website development can involve initial setup and recurring hosting or maintenance costs',
    solution: 'Create an account and prepare your product catalogue. Activate a Starter store from ₹99/month for up to 20 products.',
  },
  {
    problem: 'Store builders may price online selling, POS and staff tools separately',
    solution: 'Built specifically for Indian & Kerala businesses: ₹99/month base plan with modular add-ons so you pay only for what your shop needs.',
  },
  {
    problem: 'Marketplaces may charge variable fees and commission',
    solution: '0% platform commission. Customers pay through your configured gateway; gateway fees and applicable taxes may apply.',
  },
  {
    problem: 'Using separate software for website orders, counter POS billing, and stock inventory leads to double-selling',
    solution: 'One unified database: when you bill an item at your shop counter, your online website stock deducts automatically in real time.',
  },
];

const whoNeedsIt = [
  {
    icon: <Store size={24} color="#1a4845" />,
    title: 'Retail Shops, Supermarkets & Grocery Stores',
    desc: 'Combine walk-in Bluetooth thermal POS billing and barcode scanning with an online store for local home-delivery orders.',
    href: '/for/small-businesses',
  },
  {
    icon: <ShoppingBag size={24} color="#1a4845" />,
    title: 'Clothing Boutiques, Jewellery & Fashion Brands',
    desc: 'Showcase size/colour variants with high-res galleries. Turn Instagram bio clicks and WhatsApp status views into instant UPI orders.',
    href: '/for/instagram-sellers',
  },
  {
    icon: <Sparkles size={24} color="#1a4845" />,
    title: 'Home Bakers, Pickles, Spices & Food Entrepreneurs',
    desc: 'Set daily batch limits so you never over-commit, configure panchayat/district delivery weight slabs, and collect advance online payments.',
    href: '/for/home-businesses',
  },
  {
    icon: <Smartphone size={24} color="#1a4845" />,
    title: 'WhatsApp & Social Media Sellers',
    desc: 'Eliminate "Price please?" DM fatigue. Share one store link where buyers browse your live catalogue and checkout 24/7.',
    href: '/for/whatsapp-sellers',
  },
  {
    icon: <Layers size={24} color="#1a4845" />,
    title: 'Direct Sellers, Resellers & Dropshippers',
    desc: 'Curate supplier products under your own brand name and logo, set your own profit margins, and take prepaid UPI orders before buying stock.',
    href: '/for/resellers',
  },
  {
    icon: <Receipt size={24} color="#1a4845" />,
    title: 'Cafes, Hotels, Hardware & Multi-Branch Stores',
    desc: 'Run counter billing, track shop expenses and manage supplier purchases. Staff limits and advanced tools depend on plan.',
    href: '/features/pos-billing-software',
  },
];

const platformPillars = [
  {
    badge: 'SYSTEM 1 · OWN ECOMMERCE',
    icon: <Globe size={28} color="#1a4845" />,
    title: 'Your Own Branded Ecommerce Storefront',
    desc: 'Get your store URL (keralasellers.in/shop/yourname); custom subdomains are included in Growth and Pro or available as an eligible add-on. Includes mobile-first product catalog, nested categories, size/color variants, shopping cart, wishlists, custom delivery zones & weight slabs, and automatic Google SEO schema.',
    link: '/features/online-store-builder',
    linkText: 'Explore Online Store Builder →',
  },
  {
    badge: 'SYSTEM 2 · POS BILLING',
    icon: <Printer size={28} color="#1a4845" />,
    title: 'Integrated POS & Walk-In Counter Billing System',
    desc: 'Turn any smartphone or computer into a billing counter. Generate receipts (GST layout where entitled and correctly configured), print using compatible thermal printers, scan barcodes with your phone camera, edit saved bills, and share digital PDF invoices on WhatsApp in one tap.',
    link: '/features/pos-billing-software',
    linkText: 'Explore POS Billing System →',
  },
  {
    badge: 'SYSTEM 3 · STOCK & SUPPLY CHAIN',
    icon: <Package size={28} color="#1a4845" />,
    title: 'Real-Time Stock, Supplier & Purchase Management',
    desc: 'Unified stock engine that auto-deducts inventory across counter sales and online orders simultaneously. Includes stock movement history & audit logs, low-stock alerts, automatic Out-of-Stock badges, supplier directory, purchase order entry, and multi-location branch tracking.',
    link: '/features/inventory-management',
    linkText: 'Explore Stock Management →',
  },
  {
    badge: 'SYSTEM 4 · SELLER ADMIN PANEL',
    icon: <LayoutDashboard size={28} color="#1a4845" />,
    title: '22-Module Seller Admin Panel & Mobile ERP App',
    desc: 'Control your entire business from one clean dashboard on web or mobile app: sales reporting, order management, customer records and expense tracking. Loyalty, staff limits and advanced reports depend on subscription entitlements.',
    link: '/features/seller-admin-panel',
    linkText: 'Explore Seller Admin Panel →',
  },
];

const workingSteps = [
  {
    step: 'Step 1',
    title: 'Instant Seller Registration & Store Profile Setup',
    desc: 'Sign up free with mobile OTP verification. Enter your business name, upload your logo and banner, set your store policies, and activate the store link by choosing an eligible paid plan.',
  },
  {
    step: 'Step 2',
    title: 'Catalogue Upload, Variants, Barcodes & Delivery Rules',
    desc: 'Add products with multiple photos, nested categories, MRP vs selling price, GST percentages, and stock counts. Generate printable barcodes for physical shelves and configure district or weight-based delivery charges.',
  },
  {
    step: 'Step 3',
    title: 'Multi-Channel Selling: Web Store + WhatsApp + Walk-In POS',
    desc: 'Online buyers order 24/7 via your store link in Instagram bio, WhatsApp status, or Google search. Walk-in buyers are billed at the counter using the POS billing module and Bluetooth thermal printer.',
  },
  {
    step: 'Step 4',
    title: 'Automated Stock Sync, Order Fulfilment & Direct Bank Payouts',
    desc: 'Manage stock and orders with your configured dashboard. Payments are subject to gateway terms, fees and taxes.',
  },
];

export default function AffordableEcommerceKeralaPage() {
  return (
    <SeoPageLayout
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Affordable Ecommerce Platform' },
      ]}
    >
      {/* HERO */}
      <section className="seo-hero" aria-labelledby="aff-ecom-h1">
        <div className="seo-hero__inner">
          <div className="seo-hero__badge">
            <Sparkles size={15} color="#a3e635" />
            <span>Affordable Ecommerce &amp; Retail Platform in Kerala</span>
          </div>

          <h1 className="seo-hero__h1" id="aff-ecom-h1">
            Affordable <em>Ecommerce for Your Own Brand</em> — with POS Billing and Inventory
          </h1>

          <p className="seo-hero__sub">
            Own your online store from just <strong>₹99/month</strong> with <strong>0% commission</strong>. Kerala Sellers combines your branded ecommerce website, walk-in POS billing system, real-time stock management, and a seller admin panel in one simple platform.
          </p>

          <div className="seo-hero__pills">
            <span className="seo-hero__pill">✓ Own Ecommerce Store from ₹99/mo</span>
            <span className="seo-hero__pill">✓ 0% Sales Commission</span>
            <span className="seo-hero__pill">✓ Built-In POS Billing System</span>
            <span className="seo-hero__pill">✓ Live Stock &amp; Supplier Management</span>
            <span className="seo-hero__pill">✓ Full Web &amp; Mobile Admin Panel</span>
          </div>

          <div className="seo-hero__cta">
            <Link href="/register/seller" className="seo-btn-primary" id="aff-ecom-hero-cta">
              <Store size={19} />
              <span>Create Free Seller Account →</span>
            </Link>
            <Link href="#how-platform-works" className="seo-btn-secondary">
              <span>See How the Platform Works</span>
            </Link>
          </div>
        </div>
      </section>

      {/* TRUST STATS BAR */}
      <TrustStatsBar stats={stats} />

      {/* 4-IN-1 COMPLETE ARCHITECTURE: ECOMMERCE + BILLING + STOCK + ADMIN PANEL */}
      <section className="seo-section" aria-labelledby="pillars-h2">
        <div className="seo-section__header">
          <p className="seo-section__eyebrow">4-IN-1 UNIFIED BUSINESS ARCHITECTURE</p>
          <h2 className="seo-section__h2" id="pillars-h2">
            More Than a Website: Ecommerce, Billing System, Stock Management &amp; Admin Panel
          </h2>
          <p className="seo-section__lead">
            Most platforms force you to buy separate tools for your website, shop counter billing, inventory tracking, and accounting. Kerala Sellers gives you all four systems working together seamlessly.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 24 }}>
          {platformPillars.map((p) => (
            <div
              key={p.title}
              style={{
                background: '#ffffff',
                border: '1.5px solid #e2e8f0',
                borderRadius: 20,
                padding: '28px 24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
              }}
            >
              <div>
                <div style={{ display: 'inline-block', background: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0', padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 800, letterSpacing: 0.6, marginBottom: 14 }}>
                  {p.badge}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div className="seo-feature-card__icon-box">{p.icon}</div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: '#1a4845', lineHeight: 1.3 }}>
                    {p.title}
                  </h3>
                </div>
                <p style={{ fontSize: '0.94rem', color: '#475569', lineHeight: 1.65, margin: '0 0 20px' }}>
                  {p.desc}
                </p>
              </div>
              <Link href={p.link} style={{ fontSize: '0.92rem', fontWeight: 700, color: '#1a4845', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <span>{p.linkText}</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* WHO NEEDS AFFORDABLE ECOMMERCE OF THEIR OWN */}
      <section className="seo-section seo-section--alt" aria-labelledby="who-needs-h2">
        <div style={{ maxWidth: 1140, margin: '0 auto' }}>
          <div className="seo-section__header">
            <p className="seo-section__eyebrow">BUILT FOR INDEPENDENT MERCHANTS</p>
            <h2 className="seo-section__h2" id="who-needs-h2">
              Who Needs Their Own Affordable Ecommerce Store?
            </h2>
            <p className="seo-section__lead">
              Every local business deserves its own digital storefront and management system — without giving away 30% of revenue to middlemen or paying lakhs to software agencies.
            </p>
          </div>

          <div className="seo-features-grid">
            {whoNeedsIt.map((item) => (
              <Link key={item.title} href={item.href} className="seo-feature-card" style={{ textDecoration: 'none' }}>
                <div className="seo-feature-card__icon-box">{item.icon}</div>
                <div>
                  <h3 className="seo-feature-card__title">{item.title}</h3>
                  <p className="seo-feature-card__desc">{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW THE PLATFORM WORKS END-TO-END */}
      <section className="seo-section" id="how-platform-works" aria-labelledby="how-works-h2">
        <div className="seo-section__header">
          <p className="seo-section__eyebrow">COMPLETE PLATFORM WORKFLOW</p>
          <h2 className="seo-section__h2" id="how-works-h2">
            How the Kerala Sellers Platform Works End-to-End
          </h2>
          <p className="seo-section__lead">
            From your first product upload to counter thermal printing, real-time stock deduction, and direct bank payouts — here is how the system operates.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 22 }}>
          {workingSteps.map((ws, idx) => (
            <div
              key={ws.step}
              style={{
                background: '#ffffff',
                border: '1.5px solid #cbd5e1',
                borderTop: '5px solid #1a4845',
                borderRadius: 18,
                padding: '24px 22px',
              }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#1a4845', color: '#a3e635', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 800, marginBottom: 12 }}>
                <span>{ws.step}</span>
              </div>
              <h3 style={{ fontSize: '1.12rem', fontWeight: 800, color: '#0f172a', margin: '0 0 10px' }}>
                {ws.title}
              </h3>
              <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                {ws.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* COMPARISON MATRIX: WHY KERALA SELLERS IS THE LEADING AFFORDABLE CHOICE */}
      <section className="seo-section seo-section--alt" aria-labelledby="compare-h2">
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div className="seo-section__header">
            <p className="seo-section__eyebrow">TRANSPARENT COST &amp; FEATURE COMPARISON</p>
            <h2 className="seo-section__h2" id="compare-h2">
              Compare Kerala Sellers Subscription Plans
            </h2>
            <p className="seo-section__lead">
              Compare the current Kerala Sellers plans. Payment-provider fees, taxes and optional extras are separate.
            </p>
          </div>

          <div style={{ overflowX: 'auto', background: '#ffffff', borderRadius: 20, border: '1px solid #e2e8f0', boxShadow: '0 6px 24px rgba(0,0,0,0.05)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
              <thead>
                <tr style={{ background: '#1a4845', color: '#ffffff' }}>
                  <th style={{ padding: '16px 20px', fontWeight: 700 }}>Feature / Cost Metric</th>
                  <th style={{ padding: '16px 20px', fontWeight: 800, background: '#123432', color: '#a3e635' }}>Starter</th>
                  <th style={{ padding: '16px 20px', fontWeight: 700 }}>Growth</th>
                  <th style={{ padding: '16px 20px', fontWeight: 700 }}>Pro</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Price per 30 days', '₹99', '₹299', '₹599'],
                  ['Product limit', '20', '200', 'No plan cap'],
                  ['Store link', 'Path URL', 'Custom subdomain eligible', 'Custom subdomain eligible'],
                  ['POS, stock, supplier & purchase tools', 'Included', 'Included', 'Included'],
                  ['GST invoice and advanced reports', 'Not included', 'Included', 'Included'],
                  ['Advanced inventory, loyalty, multi-branch', 'Not included', 'Not included', 'Included'],
                  ['Optional hardware, taxes and gateway fees', 'Separate', 'Separate', 'Separate'],
                ].map((row, i) => (
                  <tr key={row[0]} style={{ borderBottom: '1px solid #e2e8f0', background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                    <td style={{ padding: '14px 20px', fontWeight: 700, color: '#0f172a' }}>{row[0]}</td>
                    <td style={{ padding: '14px 20px', fontWeight: 800, color: '#166534', background: '#f0fdf4' }}>✓ {row[1]}</td>
                    <td style={{ padding: '14px 20px', color: '#475569' }}>{row[2]}</td>
                    <td style={{ padding: '14px 20px', color: '#475569' }}>{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* DEMO VIDEO */}
      <DemoVideoSection
        title="Watch How Kerala Sellers Powers Your Store, Billing & Stock"
        subtitle="See how a merchant launches an affordable ecommerce storefront, takes WhatsApp orders, and prints counter bills from one dashboard."
        videoTitle="Kerala Sellers Complete Platform Walkthrough"
        youtubeId="ggkqC6ALK_c"
      />

      {/* PROBLEMS VS SOLUTIONS */}
      <ProblemSolutionSection
        title="Why Thousands of Small Sellers Choose Their Own Affordable Ecommerce Store"
        subtitle="Stop overpaying for websites or losing margins to marketplace commissions."
        items={problems}
      />

      {/* TESTIMONIALS */}
      <TestimonialsGrid />

      {/* CLOSER CTA */}
      <section className="seo-closer">
        <p className="seo-closer__quote">
          &ldquo;Your own online store, POS billing machine, real-time stock manager, and business admin panel — all starting at ₹99/month with 0% commission.&rdquo;
        </p>
        <Link href="/register/seller" className="seo-btn-primary" id="aff-ecom-bottom-cta" style={{ background: '#a3e635', color: '#1a4845' }}>
          <Store size={18} />
          <span>Launch Your ₹99 Ecommerce Store Now →</span>
        </Link>
      </section>

      {/* INTERNAL LINKS */}
      <section className="seo-section" style={{ paddingTop: 32, paddingBottom: 32 }}>
        <div className="seo-links-box">
          <p className="seo-links-box__title">Explore All Platform Modules &amp; Solutions</p>
          <ul className="seo-links-box__list">
            <li><Link href="/features/seller-admin-panel" style={{ fontWeight: 700, color: '#1a4845' }}>Seller Admin Panel (22 Modules)</Link></li>
            <li><Link href="/features/online-store-builder">Online Store Builder</Link></li>
            <li><Link href="/features/pos-billing-software">POS Billing System</Link></li>
            <li><Link href="/features/inventory-management">Stock &amp; Inventory Management</Link></li>
            <li><Link href="/features/order-management">Order Management</Link></li>
            <li><Link href="/mobile-app">Mobile Seller App</Link></li>
            <li><Link href="/features">All Features &amp; Pricing</Link></li>
            <li><Link href="/solutions">Business Solutions Hub</Link></li>
            <li><Link href="/sell-online-kerala">Sell Online in Kerala</Link></li>
            <li><Link href="/for/small-businesses">For Small Businesses</Link></li>
            <li><Link href="/for/home-businesses">For Home Businesses</Link></li>
            <li><Link href="/for/instagram-sellers">For Instagram Sellers</Link></li>
            <li><Link href="/for/whatsapp-sellers">For WhatsApp Sellers</Link></li>
            <li><Link href="/for/resellers">For Resellers</Link></li>
            <li><Link href="/ml">മലയാളം (Malayalam)</Link></li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="seo-faq">
        <h2 className="seo-faq__h2">Frequently Asked Questions About Affordable Ecommerce</h2>
        <FaqAccordion faqs={faqs} />
      </section>
    </SeoPageLayout>
  );
}
