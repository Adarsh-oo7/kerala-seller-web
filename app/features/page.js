    'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import SeoPageLayout from '../../components/seo/SeoPageLayout';
import FaqAccordion from '../../components/seo/FaqAccordion';
import {
  Smartphone, Store, ShoppingBag, Package, CreditCard, Share2,
  TrendingUp, Users, Receipt, Globe, ShieldCheck, Printer, Barcode,
  Sparkles, CheckCircle2, ArrowRight, DollarSign, Zap, Truck, Info
} from 'lucide-react';

const faqs = [
  {
    q: 'Can I use Kerala Sellers completely from my mobile phone?',
    a: 'Yes! The seller dashboard is 100% mobile-friendly. You can upload products, manage stock, view orders, update delivery status, and track payments from any smartphone without needing a computer.',
  },
  {
    q: 'Do you provide a custom subdomain for my store?',
    a: 'Growth and Pro include a branded subdomain such as yourshop.keralasellers.in. Starter provides a path-based store link; a custom subdomain may be added if eligible.',
  },
  {
    q: 'How does shipping and delivery work for sellers?',
    a: 'You can set custom local delivery rules (by district or panchayat). Automated easy shipping partner integrations are Coming Soon! Register today and stay in touch with us to get early access and unlock exclusive premium growth offers for your shop.',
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
];

const coreFeatures = [
  {
    icon: <Smartphone size={28} color="#1a4845" />,
    title: 'Mobile-First App & Dashboard',
    desc: 'Run your shop anytime, anywhere from your smartphone. Designed specifically for Kerala sellers on mobile — responsive, fast, and easy to use.',
    tag: 'Mobile Ready',
  },
  {
    icon: <Globe size={28} color="#1a4845" />,
    title: 'Custom Subdomain (yourshop.keralasellers.in)',
    desc: 'Growth and Pro include a custom branded subdomain. Starter includes a store path; check eligible custom subdomain add-ons in your account.',
    tag: 'Branded Link',
  },
  {
    icon: <Truck size={28} color="#1a4845" />,
    title: 'Easy Shipping & Delivery Partners',
    desc: 'Set custom delivery rules today. Automated shipping partner integrations are Coming Soon — keep in touch for early access & premium growth offers.',
    tag: 'Coming Soon',
  },
  {
    icon: <Store size={28} color="#1a4845" />,
    title: 'Branded Online Store Builder',
    desc: 'Upload your shop logo, custom banner, store bio, and list products at your own pace. Share your store URL anywhere.',
    tag: 'No Coding',
  },
  {
    icon: <ShoppingBag size={28} color="#1a4845" />,
    title: 'Unified Order Management',
    desc: 'All customer orders land in one clean dashboard. Track order stages from Confirmed → Packed → Shipped → Delivered with instant alerts.',
    tag: 'All Channels',
  },
  {
    icon: <Package size={28} color="#1a4845" />,
    title: 'Real-Time Inventory Sync',
    desc: 'Auto-deduct stock on every purchase. Automatic "Out of Stock" badges prevent overselling, plus low-stock alerts and variant options.',
    tag: 'Zero Oversell',
  },
  {
    icon: <CreditCard size={28} color="#1a4845" />,
    title: '0% Commission UPI Payments',
    desc: 'Integrated Razorpay checkout supporting Google Pay, PhonePe, Paytm, cards, and net banking. Money goes straight to your bank account.',
    tag: '0% Cut',
  },
  {
    icon: <Smartphone size={28} color="#1a4845" />,
    title: 'Mobile App Store Management',
    desc: 'Manage your entire shop from your smartphone. Add products, view orders, update stock, and print bills from anywhere with the Kerala Sellers mobile app.',
    tag: 'Store in Hand',
  },
  {
    icon: <Share2 size={28} color="#1a4845" />,
    title: 'Instagram & WhatsApp Sharing',
    desc: 'One-click store links for Instagram Bio, WhatsApp Status, Facebook posts, and broadcast groups. Turn DMs into completed orders.',
    tag: 'Social Commerce',
  },
];

const addonFeatures = [
  {
    icon: <Globe size={28} color="#059669" />,
    title: 'Custom Subdomain (yourshop.keralasellers.in)',
    desc: 'Growth and Pro include this. Eligible Starter users can check the custom subdomain add-on in their account.',
    price: 'Branding Extra',
  },
  {
    icon: <Receipt size={28} color="#059669" />,
    title: 'POS & Billing Included in Paid Plans',
    desc: 'Generate digital and printable invoices for offline walk-in customers. Combine physical shop billing with online store sales in one system.',
    price: 'Included in paid plans',
  },
  {
    icon: <Truck size={28} color="#059669" />,
    title: 'Delivery Partner Integrations (Coming Soon)',
    desc: 'Automated partner integrations are planned, not currently available. Configure delivery rules and arrange dispatch separately.',
    price: 'Coming soon',
  },
  {
    icon: <Users size={28} color="#059669" />,
    title: 'Multi-Staff Logins',
    desc: 'Staff limits depend on the plan: Starter 1, Growth 3, Pro 10. Use role permissions instead of sharing admin credentials.',
    price: 'Team Tool',
  },
  {
    icon: <Barcode size={28} color="#059669" />,
    title: 'Barcode & Thermal Printer Integration',
    desc: 'Use barcode tools and connect compatible thermal printers. Printing depends on device and browser support; hardware is separate.',
    price: 'Retail Ready',
  },
  {
    icon: <Package size={28} color="#059669" />,
    title: 'Extra Product Capacity',
    desc: 'Scale your product catalogue anytime. Buy extra listing capacity as your inventory grows without changing your core plan.',
    price: 'Scalable',
  },
];

export default function FeaturesPage() {
  return (
    <SeoPageLayout
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Features & Add-ons' },
      ]}
    >
      {/* HERO SECTION */}
      <section className="seo-hero" aria-labelledby="features-h1">
        <div className="seo-hero__inner">
          <div className="seo-hero__badge">
            <Sparkles size={16} color="#a3e635" />
            <span>The All-in-One Digital Growth Platform for Kerala Sellers</span>
          </div>

          <h1 className="seo-hero__h1" id="features-h1">
            All Features &amp; Add-ons to <em>Sell, Manage &amp; Scale Anywhere</em>
          </h1>

          <p className="seo-hero__sub">
            Manage your store, orders, inventory and POS billing from your phone. Paid plans start at ₹99 for 30 days; custom subdomains are included in Growth and Pro or eligible add-ons. Automated shipping partner integrations are coming soon.
          </p>

          <div className="seo-hero__pills">
            <span className="seo-hero__pill">✓ Custom Subdomains</span>
            <span className="seo-hero__pill">✓ Custom Delivery Rules</span>
            <span className="seo-hero__pill">✓ 100% Mobile Ready</span>
            <span className="seo-hero__pill">✓ 0% platform commission</span>
            <span className="seo-hero__pill">✓ POS Billing Included</span>
          </div>

          <div className="seo-hero__cta">
            <Link href="/register/seller" className="seo-btn-primary" id="features-hero-start-btn">
              <Store size={20} />
              <span>Create Free Seller Account →</span>
            </Link>
            <Link href="/sell-online-kerala" className="seo-btn-secondary">
              <span>View Business Solutions</span>
            </Link>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <div className="seo-stats" role="region" aria-label="Key features summary">
        {[
          { n: '₹99', l: 'Starting Plan / 30 days' },
          { n: '0%', l: 'Commission Cut' },
          { n: 'yourshop.', l: 'Custom Subdomains' },
          { n: '20', l: 'Starter Product Limit' },
        ].map((s) => (
          <div key={s.l} className="seo-stat">
            <span className="seo-stat__number">{s.n}</span>
            <span className="seo-stat__label">{s.l}</span>
          </div>
        ))}
      </div>

      {/* CUSTOM SUBDOMAIN & SHIPPING HIGHLIGHT */}
      <section className="seo-section seo-section--alt">
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
          {/* CUSTOM SUBDOMAIN CARD */}
          <div style={{
            background: '#fff',
            border: '2px solid #1a4845',
            borderRadius: 20,
            padding: '32px 28px',
            display: 'flex',
            flexDirection: 'column',
            justify: 'space-between',
          }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#f0fdf4', color: '#166534', padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 700, marginBottom: 14 }}>
                <Globe size={16} />
                <span>CUSTOM SUBDOMAIN SUPPORT</span>
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1a2b2a', marginBottom: 10 }}>
                Get Your Own Branded Address:<br />
                <span style={{ color: '#1a4845' }}>yourshop.keralasellers.in</span>
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#4b5563', lineHeight: 1.6, marginBottom: 16 }}>
                Stand out with a clean, official web link for your business. Custom subdomains build instant trust with Instagram buyers, WhatsApp contacts, and local customers.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {['Official yourshop.keralasellers.in link', 'Build brand authority & trust', 'Easy to share on Instagram bio & WhatsApp'].map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem', color: '#374151' }}>
                    <CheckCircle2 size={16} color="#10b981" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/register/seller" className="seo-btn-primary" style={{ justifyContent: 'center' }}>
              Register &amp; Compare Plans →
            </Link>
          </div>

          {/* SHIPPING & DELIVERY PARTNERS CARD */}
          <div style={{
            background: 'linear-gradient(135deg, #1a4845 0%, #2d6b5e 100%)',
            color: '#fff',
            borderRadius: 20,
            padding: '32px 28px',
            display: 'flex',
            flexDirection: 'column',
            justify: 'space-between',
          }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(163, 230, 53, 0.2)', color: '#a3e635', padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 700, marginBottom: 14 }}>
                <Truck size={16} />
                <span>COMING SOON · EARLY ACCESS</span>
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', marginBottom: 10 }}>
                Easy Shipping &amp; Delivery Partners (Coming Soon)
              </h3>
              <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1.6, marginBottom: 16 }}>
                Automated shipping partner integrations are coming soon! Set your custom delivery rules today, and stay in touch with us to get early access and unlock exclusive premium growth offers.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  'Custom district & local panchayat delivery rules',
                  'Integrated delivery partners coming soon for easy shipping',
                  'Stay in touch for early access & premium growth offers',
                ].map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem', color: '#f0fdf4' }}>
                    <CheckCircle2 size={16} color="#a3e635" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/register/seller" className="seo-btn-primary" style={{ background: '#a3e635', color: '#1a4845', justifyContent: 'center' }}>
              Register &amp; Get Early Access Offers →
            </Link>
          </div>
        </div>
      </section>

      {/* MOBILE EASY TO USE ANYWHERE HIGHLIGHT */}
      <section className="seo-section">
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: 20,
            padding: '40px 32px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 28,
            alignItems: 'center',
          }}>
            <div>
              <span style={{
                background: '#f0fdf4',
                color: '#166534',
                padding: '6px 14px',
                borderRadius: 20,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: 0.5,
              }}>
                📱 MOBILE APP &amp; SMARTPHONE ACCESS
              </span>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 800, margin: '16px 0 12px', color: '#1a2b2a' }}>
                Easy to Use Anywhere from Your Phone
              </h2>
              <p style={{ fontSize: '1.02rem', lineHeight: 1.6, color: '#4b5563', marginBottom: 20 }}>
                No computer required! Managing orders, adding products, updating inventory, and sending bill receipts can all be done directly from your mobile smartphone in seconds. Perfect for busy sellers on the move.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  'Fast touch-friendly interface on mobile browser',
                  'Instant order notifications on your phone',
                  'Update stock immediately after restocking',
                  'Share store link straight to WhatsApp Status & Instagram Bio',
                ].map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.95rem', color: '#374151' }}>
                    <CheckCircle2 size={18} color="#10b981" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: 16,
              padding: 28,
              textAlign: 'center',
            }}>
              <Smartphone size={54} color="#1a4845" style={{ margin: '0 auto 16px' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1a2b2a', marginBottom: 8 }}>
                100% Smartphone Optimised
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.5, marginBottom: 20 }}>
                Works smoothly on Android and iPhone with zero app installation needed.
              </p>
              <Link href="/register/seller" className="seo-btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Create Free Seller Account →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES GRID */}
      <section className="seo-section seo-section--alt">
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p className="seo-section__eyebrow">Core Platform Capabilities</p>
          <h2 className="seo-section__h2">Everything Included in Your Online Store</h2>
          <p className="seo-section__lead">
            Built specifically for Instagram resellers, WhatsApp sellers, home businesses, and small shops in Kerala.
          </p>

          <div className="seo-features">
            {coreFeatures.map((f) => (
              <div key={f.title} className="seo-feature-card">
                <div className="seo-feature-card__icon">{f.icon}</div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <div className="seo-feature-card__title">{f.title}</div>
                    <span style={{
                      fontSize: 11,
                      fontWeight: 700,
                      background: '#f0fdf4',
                      color: '#166534',
                      padding: '2px 8px',
                      borderRadius: 10,
                      border: '1px solid #bbf7d0',
                    }}>
                      {f.tag}
                    </span>
                  </div>
                  <p className="seo-feature-card__desc">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADD-ONS SECTION */}
      <section className="seo-section">
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p className="seo-section__eyebrow">Flexible Add-ons</p>
          <h2 className="seo-section__h2">Add-ons Section — Buy Only What Your Shop Needs</h2>
          <p className="seo-section__lead">
            Compare plan features first. Billing and POS are included in paid plans; eligible optional upgrades can add capacity or features not already included.
          </p>

          <div className="seo-features">
            {addonFeatures.map((f) => (
              <div key={f.title} className="seo-feature-card" style={{ borderLeft: '4px solid #059669' }}>
                <div className="seo-feature-card__icon">{f.icon}</div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <div className="seo-feature-card__title">{f.title}</div>
                    <span style={{
                      fontSize: 11,
                      fontWeight: 700,
                      background: '#ecfdf5',
                      color: '#047857',
                      padding: '2px 8px',
                      borderRadius: 10,
                      border: '1px solid #a7f3d0',
                    }}>
                      {f.price}
                    </span>
                  </div>
                  <p className="seo-feature-card__desc">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AFFORDABILITY & PRICING GUARANTEE */}
      <section className="seo-section seo-section--alt" id="pricing" aria-labelledby="pricing-h2">
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <span style={{ background: '#f0fdf4', color: '#166534', padding: '6px 16px', borderRadius: 20, fontSize: 13, fontWeight: 700, letterSpacing: 0.5 }}>
              💰 TRANSPARENT PRICING — NO HIDDEN CHARGES
            </span>
            <h2 id="pricing-h2" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 800, margin: '16px 0 8px', color: '#1a2b2a' }}>
              0% Commission. Flat Monthly Plans.
            </h2>
            <p style={{ fontSize: '1rem', color: '#4b5563', maxWidth: 680, margin: '0 auto 12px' }}>
              Pay only a fixed monthly plan for your store. 0% platform commission; payment-gateway fees, applicable taxes and selected add-ons are separate.
            </p>
            <p style={{ fontSize: '0.88rem', color: '#64748b', maxWidth: 720, margin: '0 auto 32px', lineHeight: 1.6 }}>
              ⚠️ Note: Payment-provider fees and applicable taxes may apply when customers pay online. Review the provider’s current terms. Kerala Sellers charges 0% platform commission; separate delivery or cash-collection costs may apply.
            </p>
          </div>

          {/* PLAN COMPARISON TABLE */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, marginBottom: 32 }}>

            {/* FREE PLAN */}
            <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 20, padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <span style={{ background: '#f8fafc', color: '#475569', padding: '4px 12px', borderRadius: 12, fontSize: 12, fontWeight: 700 }}>FREE</span>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: '#1a4845', margin: '12px 0 2px' }}>₹0</div>
                <div style={{ fontSize: '0.85rem', color: '#64748b' }}>to create an account</div>
                <p style={{ fontSize: '0.9rem', color: '#374151', marginTop: 10, lineHeight: 1.5 }}>
                  Register your shop and explore the dashboard. Activate your store with a monthly plan.
                </p>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.88rem', color: '#374151' }}>
                {['Create seller account', 'Set up shop profile', 'Browse dashboard', 'Upload products (plan needed to go live)'].map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}><CheckCircle2 size={15} color="#10b981" style={{ marginTop: 2, flexShrink: 0 }} />{f}</li>
                ))}
              </ul>
              <Link href="/register/seller" id="pricing-free-cta"
                onClick={() => typeof window !== 'undefined' && typeof window.ksTrack === 'function' && window.ksTrack('seller_registration_cta_click', { source: 'pricing_free_cta' })}
                style={{ display: 'block', textAlign: 'center', background: '#f1f5f9', color: '#1a4845', fontWeight: 700, padding: '12px', borderRadius: 12, textDecoration: 'none', fontSize: '0.95rem' }}>
                Create Free Account
              </Link>
            </div>

            {/* STARTER PLAN */}
            <div style={{ background: '#fff', border: '2px solid #1a4845', borderRadius: 20, padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 16, position: 'relative' }}>
              <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', background: '#1a4845', color: '#a3e635', padding: '4px 16px', borderRadius: 20, fontSize: 12, fontWeight: 800, whiteSpace: 'nowrap' }}>
                Starter plan
              </div>
              <div>
                <span style={{ background: '#f0fdf4', color: '#166534', padding: '4px 12px', borderRadius: 12, fontSize: 12, fontWeight: 700 }}>STARTER</span>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: '#1a4845', margin: '12px 0 2px' }}>₹99<span style={{ fontSize: '1rem', fontWeight: 400, color: '#64748b' }}>/month</span></div>
                <div style={{ fontSize: '0.85rem', color: '#64748b' }}>30-day plan · check renewal terms before purchase</div>
                <p style={{ fontSize: '0.88rem', color: '#374151', marginTop: 10, lineHeight: 1.5 }}>
                  Starter plan: ₹99/month, excluding applicable payment-gateway charges and taxes. Includes up to 20 products. POS hardware and selected add-ons are charged separately.
                </p>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.88rem', color: '#374151' }}>
                {[
                  'Live store link (keralasellers.in/shop/yourname)',
                  'Billing & POS software included; hardware separate',
                  '1 staff limit; 1 location',
                  'Up to 20 products catalogue',
                  'Order management dashboard',
                  'Real-time inventory sync',
                  'Razorpay UPI/card checkout support',
                  '0% platform commission on sales',
                  'WhatsApp & Instagram sharing',
                  'Check plan duration and renewal in your seller dashboard',
                ].map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}><CheckCircle2 size={15} color="#1a4845" style={{ marginTop: 2, flexShrink: 0 }} />{f}</li>
                ))}
              </ul>
              <Link href="/register/seller" id="pricing-starter-cta"
                onClick={() => typeof window !== 'undefined' && typeof window.ksTrack === 'function' && window.ksTrack('start_99_store_click', { source: 'pricing_starter_cta' })}
                style={{ display: 'block', textAlign: 'center', background: '#1a4845', color: '#a3e635', fontWeight: 800, padding: '13px', borderRadius: 12, textDecoration: 'none', fontSize: '1rem' }}>
                Create Free Seller Account →
              </Link>
            </div>

            {/* Current Growth and Pro plans, verified against the public plan catalogue. */}
            {[
              { name: 'Growth', price: '299', features: ['Up to 200 products', '3 staff limit; 1 location', 'Branded custom subdomain', 'Billing and POS, GST invoice and coupons', 'Advanced reports and customer history'] },
              { name: 'Pro', price: '599', features: ['No listed product or location cap', '10 staff limit', 'Branded custom subdomain', 'Growth features plus advanced inventory', 'Loyalty and multi-branch tools'] },
            ].map(plan => (
              <div key={plan.name} style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 20, padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <span style={{ background: '#ecfdf5', color: '#047857', padding: '4px 12px', borderRadius: 12, fontSize: 12, fontWeight: 700 }}>{plan.name.toUpperCase()}</span>
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: '#1a4845', margin: '12px 0 2px' }}>₹{plan.price}<span style={{ fontSize: '1rem', fontWeight: 400, color: '#64748b' }}>/30 days</span></div>
                  <p style={{ fontSize: '0.88rem', color: '#374151' }}>Payment-provider fees, applicable taxes, hardware and selected add-ons are separate.</p>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.88rem', color: '#374151' }}>
                  {plan.features.map(feature => <li key={feature} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}><CheckCircle2 size={15} color="#1a4845" style={{ marginTop: 2, flexShrink: 0 }} />{feature}</li>)}
                </ul>
                <Link href="/register/seller" style={{ display: 'block', textAlign: 'center', background: '#f0fdf4', color: '#166534', fontWeight: 700, padding: '12px', borderRadius: 12, textDecoration: 'none', fontSize: '0.95rem' }}>Register &amp; compare plans</Link>
              </div>
            ))}

            {/* ADD-ONS */}
            <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 20, padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <span style={{ background: '#ecfdf5', color: '#047857', padding: '4px 12px', borderRadius: 12, fontSize: 12, fontWeight: 700 }}>ADD-ONS</span>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1a4845', margin: '12px 0 2px' }}>Flexible extras</div>
                <div style={{ fontSize: '0.85rem', color: '#64748b' }}>add only what you need</div>
                <p style={{ fontSize: '0.9rem', color: '#374151', marginTop: 10, lineHeight: 1.5 }}>
                  Check eligible add-ons after signing in; avoid buying a feature already included in your plan.
                </p>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.88rem', color: '#374151' }}>
                {[
                  'Custom store subdomain (if not included)',
                  'Extra 50 products (where eligible)',
                  'GST invoice (if not included)',
                  'Loyalty points and extra locations (where eligible)',
                  'Delivery partner integrations (coming soon)',
                ].map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}><CheckCircle2 size={15} color="#059669" style={{ marginTop: 2, flexShrink: 0 }} />{f}</li>
                ))}
              </ul>
              <Link href="/register/seller" id="pricing-addons-cta"
                onClick={() => typeof window !== 'undefined' && typeof window.ksTrack === 'function' && window.ksTrack('pricing_view', { source: 'pricing_addons_cta' })}
                style={{ display: 'block', textAlign: 'center', background: '#f0fdf4', color: '#166534', fontWeight: 700, padding: '12px', borderRadius: 12, textDecoration: 'none', fontSize: '0.95rem', border: '1px solid #bbf7d0' }}>
                Register &amp; Choose Add-ons
              </Link>
            </div>
          </div>

          {/* HARDWARE */}
          <div style={{ background: 'linear-gradient(135deg, #1a4845 0%, #2d6b5e 100%)', borderRadius: 16, padding: '24px 28px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
            <div>
              <div style={{ color: '#a3e635', fontWeight: 800, fontSize: 13, letterSpacing: 0.5, marginBottom: 6 }}>🖨️ HARDWARE — ONE-TIME PURCHASE</div>
              <div style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 800 }}>₹3,499 — Bluetooth POS Billing Kit</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.88rem', marginTop: 4 }}>58mm wireless thermal printer · paper rolls · setup guide · one-time purchase, no monthly rental</div>
            </div>
            <Link href="/features/pos-billing-software" id="pricing-pos-kit-cta"
              onClick={() => typeof window !== 'undefined' && typeof window.ksTrack === 'function' && window.ksTrack('pos_registration_cta_click', { source: 'pricing_section' })}
              style={{ display: 'inline-block', background: '#a3e635', color: '#1a4845', fontWeight: 800, padding: '12px 24px', borderRadius: 12, textDecoration: 'none', whiteSpace: 'nowrap' }}>
              View POS Kit Details →
            </Link>
          </div>

          {/* FINE PRINT / TERMS */}
          <div style={{ marginTop: 24, padding: '20px 24px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 12, fontSize: '0.82rem', color: '#64748b', lineHeight: 1.8 }}>
            <p style={{ margin: '0 0 12px' }}>
              <strong>Starter plan terms:</strong> Starter plan: ₹99/month, excluding applicable payment-gateway charges and taxes. Includes up to 20 products. POS hardware and selected add-ons are charged separately. Check the current plan terms and renewal options before subscribing.
            </p>
            <p style={{ margin: '0 0 12px' }}>
              <strong>Payment Gateway:</strong> Payment-gateway charges may apply according to the payment provider’s current pricing and applicable taxes. Please review the provider’s current terms before accepting payments. Kerala Sellers charges 0% marketplace commission on your sales.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', paddingTop: 8, borderTop: '1px solid #e2e8f0' }}>
              <Link href="/terms-and-conditions" style={{ color: '#1a4845', textDecoration: 'underline' }}>Terms &amp; Conditions</Link>
              <Link href="/privacy-policy" style={{ color: '#1a4845', textDecoration: 'underline' }}>Privacy Policy</Link>
              <Link href="/cancellation-refund" style={{ color: '#1a4845', textDecoration: 'underline' }}>Cancellation &amp; Refund Policy</Link>
              <Link href="/shipping-delivery" style={{ color: '#1a4845', textDecoration: 'underline' }}>Shipping &amp; Delivery Policy</Link>
              <Link href="/contact" style={{ color: '#1a4845', textDecoration: 'underline' }}>Contact &amp; Support</Link>
              <Link href="/delete-account" style={{ color: '#1a4845', textDecoration: 'underline' }}>Account Deletion Policy</Link>
            </div>
          </div>
        </div>
      </section>


      {/* BRAND CLOSER */}
      <section className="seo-closer">
        <p className="seo-closer__quote">
          "Whatever a seller is searching for — a store, an order tool, a way to sell on WhatsApp, a custom subdomain, or shipping partners — Kerala Sellers is the solution."
        </p>
        <Link href="/register/seller" className="seo-closer__cta" id="features-bottom-cta">
          Create Free Seller Account →
        </Link>
      </section>

      {/* INTERNAL LINKS BOX */}
      <section className="seo-section" style={{ paddingTop: 32, paddingBottom: 32 }}>
        <div className="seo-links-box">
          <p className="seo-links-box__title">Deep-Dive Feature Pages &amp; Persona Guides</p>
          <ul className="seo-links-box__list">
            <li><Link href="/affordable-ecommerce-kerala" style={{ fontWeight: 700, color: '#1a4845' }}>Affordable Ecommerce Platform</Link></li>
            <li><Link href="/features/seller-admin-panel" style={{ fontWeight: 700, color: '#1a4845' }}>Seller Admin Panel (22 Modules)</Link></li>
            <li><Link href="/mobile-app" style={{ fontWeight: 700, color: '#1a4845' }}>Kerala Sellers Mobile App</Link></li>
            <li><Link href="/features/online-store-builder">Store Builder</Link></li>
            <li><Link href="/features/pos-billing-software">POS Billing System</Link></li>
            <li><Link href="/features/order-management">Order Management</Link></li>
            <li><Link href="/features/inventory-management">Stock &amp; Inventory Sync</Link></li>
            <li><Link href="/for/instagram-sellers">Instagram Sellers</Link></li>
            <li><Link href="/for/whatsapp-sellers">WhatsApp Sellers</Link></li>
            <li><Link href="/for/small-businesses">Small Businesses</Link></li>
            <li><Link href="/for/home-businesses">Home Businesses</Link></li>
            <li><Link href="/solutions">Business Solutions</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/sell-online-kerala">Sell Online in Kerala</Link></li>
          </ul>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="seo-faq">
        <h2 className="seo-faq__h2">Frequently Asked Questions</h2>
        <FaqAccordion faqs={faqs} />
      </section>
    </SeoPageLayout>
  );
}
