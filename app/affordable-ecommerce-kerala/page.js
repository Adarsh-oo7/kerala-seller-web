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

const stats = [
  { n: '₹99/mo', l: 'Own Ecommerce Store' },
  { n: '0%', l: 'Sales Commission' },
  { n: '4-in-1', l: 'Store + POS + Stock + Admin' },
  { n: '10 min', l: 'Live Setup Time' },
];

const problems = [
  {
    problem: 'Web agencies charge ₹35,000–₹1,00,000 upfront + annual hosting and developer maintenance fees',
    solution: 'Launch your own branded ecommerce store in 10 minutes starting at ₹99/month with ₹0 setup cost and zero coding.',
  },
  {
    problem: 'Global builders like Shopify cost ₹1,999+/month and charge extra for POS billing, WhatsApp, and staff tools',
    solution: 'Built specifically for Indian & Kerala businesses: ₹99/month base plan with modular add-ons so you pay only for what your shop needs.',
  },
  {
    problem: 'Marketplaces (Amazon, Flipkart, Swiggy, Meesho) take 15%–40% commission and own your customers',
    solution: '0% platform commission forever. Your brand, your direct customer data, and 100% of money settled directly to your bank account via Razorpay.',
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
    desc: 'Run fast 2-second thermal counter billing, track daily shop expenses, manage suppliers & purchase bills, and control multi-staff access.',
    href: '/features/pos-billing-software',
  },
];

const platformPillars = [
  {
    badge: 'SYSTEM 1 · OWN ECOMMERCE',
    icon: <Globe size={28} color="#1a4845" />,
    title: 'Your Own Branded Ecommerce Storefront',
    desc: 'Get your dedicated store URL (keralasellers.in/shop/yourname) or official custom subdomain (yourshop.keralasellers.in). Includes mobile-first product catalog, nested categories, size/color variants, shopping cart, wishlists, custom delivery zones & weight slabs, and automatic Google SEO schema.',
    link: '/features/online-store-builder',
    linkText: 'Explore Online Store Builder →',
  },
  {
    badge: 'SYSTEM 2 · POS BILLING',
    icon: <Printer size={28} color="#1a4845" />,
    title: 'Integrated POS & Walk-In Counter Billing System',
    desc: 'Turn any smartphone or computer into a billing counter. Generate GST (CGST/SGST/HSN) or Non-GST receipts, print in 2 seconds via 58mm/80mm Bluetooth thermal printers, scan barcodes with your phone camera, edit saved bills, and share digital PDF invoices on WhatsApp in one tap.',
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
    desc: 'Control your entire business from one clean dashboard on web or mobile app: live revenue analytics, unified order pipeline, customer CRM, loyalty points program, daily shop expense tracker, staff logins with role permissions, Razorpay payouts, and modular add-ons.',
    link: '/features/seller-admin-panel',
    linkText: 'Explore Seller Admin Panel →',
  },
];

const workingSteps = [
  {
    step: 'Step 1',
    title: 'Instant Seller Registration & Store Profile Setup',
    desc: 'Sign up free with mobile OTP verification. Enter your business name, upload your logo and banner, set your store policies, and claim your store link (keralasellers.in/shop/yourbrand or custom subdomain).',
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
    desc: 'Every online order or counter bill updates your master stock count in real time. Track orders from Confirmed → Packed → Shipped → Delivered while Razorpay settles 100% of online payments directly to your bank account with 0% commission.',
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
            <span>#1 Leading Affordable Ecommerce &amp; Retail Platform in Kerala</span>
          </div>

          <h1 className="seo-hero__h1" id="aff-ecom-h1">
            Best Affordable <em>Ecommerce for Your Own Brand</em> — With POS Billing, Stock &amp; Admin Panel
          </h1>

          <p className="seo-hero__sub">
            Own your online store from just <strong>₹99/month</strong> with <strong>0% commission</strong>. Kerala Sellers combines your branded ecommerce website, walk-in POS billing system, real-time stock management, and a 22-module seller admin panel in one simple platform.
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
              <span>Start Your ₹99 Store Free →</span>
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

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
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
              Why Kerala Sellers Is the Best &amp; Most Affordable Ecommerce Platform
            </h2>
            <p className="seo-section__lead">
              Compare the true cost of owning and running an online + offline store across platforms.
            </p>
          </div>

          <div style={{ overflowX: 'auto', background: '#ffffff', borderRadius: 20, border: '1px solid #e2e8f0', boxShadow: '0 6px 24px rgba(0,0,0,0.05)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
              <thead>
                <tr style={{ background: '#1a4845', color: '#ffffff' }}>
                  <th style={{ padding: '16px 20px', fontWeight: 700 }}>Feature / Cost Metric</th>
                  <th style={{ padding: '16px 20px', fontWeight: 800, background: '#123432', color: '#a3e635' }}>Kerala Sellers (Recommended)</th>
                  <th style={{ padding: '16px 20px', fontWeight: 700 }}>Shopify / Global SaaS</th>
                  <th style={{ padding: '16px 20px', fontWeight: 700 }}>Custom Web Agency</th>
                  <th style={{ padding: '16px 20px', fontWeight: 700 }}>Amazon / Swiggy / Meesho</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Upfront Setup Cost', '₹0 (Free Registration)', '₹0 (Requires tech setup)', '₹35,000 – ₹1,00,000+', '₹0 (Strict onboarding)'],
                  ['Monthly Plan', 'From ₹99 / month', '₹1,999+ / month', '₹1,500 – ₹3,500 hosting/AMC', 'Variable listing fees'],
                  ['Sales Commission', '0% Commission Forever', '0% – 2% extra transaction fee', '0%', '15% to 40% cut per order'],
                  ['Own Branded Store Link', 'Yes (shop link & custom subdomain)', 'Yes', 'Yes', 'No (Competitors shown next to you)'],
                  ['Walk-in POS Billing System', 'Built-in Mobile & Web POS + Thermal Print', 'Paid POS Pro add-on (₹7,000/mo)', 'Costs ₹15,000+ extra software', 'Not available'],
                  ['Stock, Supplier & Purchase ERP', 'Built-in Live Sync, History & Purchases', 'Requires paid third-party apps', 'Custom quote required', 'Marketplace warehouse only'],
                  ['Seller Admin Panel & Mobile App', '22-Module Web Admin + Android/iOS App', 'Complex English-only dashboard', 'Basic CMS, rarely mobile-friendly', 'Complex seller central'],
                  ['Local Support & Language', 'English + Malayalam Support (Kochi)', 'Global ticket support', 'Slow developer dependency', 'Automated bot tickets'],
                ].map((row, i) => (
                  <tr key={row[0]} style={{ borderBottom: '1px solid #e2e8f0', background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                    <td style={{ padding: '14px 20px', fontWeight: 700, color: '#0f172a' }}>{row[0]}</td>
                    <td style={{ padding: '14px 20px', fontWeight: 800, color: '#166534', background: '#f0fdf4' }}>✓ {row[1]}</td>
                    <td style={{ padding: '14px 20px', color: '#475569' }}>{row[2]}</td>
                    <td style={{ padding: '14px 20px', color: '#475569' }}>{row[3]}</td>
                    <td style={{ padding: '14px 20px', color: '#475569' }}>{row[4]}</td>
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
