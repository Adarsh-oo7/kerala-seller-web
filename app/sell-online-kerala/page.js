'use client';

import React from 'react';
import Link from 'next/link';
import SeoPageLayout from '../../components/seo/SeoPageLayout';
import FaqAccordion from '../../components/seo/FaqAccordion';
import DemoVideoSection from '../../components/seo/DemoVideoSection';
import ProblemSolutionSection from '../../components/seo/ProblemSolutionSection';
import HowItWorksSteps from '../../components/seo/HowItWorksSteps';
import TrustStatsBar from '../../components/seo/TrustStatsBar';
import TestimonialsGrid from '../../components/seo/TestimonialsGrid';
import {
  Store, CheckCircle2, ArrowRight, ShieldCheck, Zap, Globe, Package,
  TrendingUp, Users, Heart, MessageCircle, LayoutDashboard, Receipt, Bell,
  Share2, Lock, MapPin, Leaf, Smartphone, Sparkles, DollarSign
} from 'lucide-react';

const faqs = [
  {
    q: "How do I sell my products online in Kerala?",
    a: "Register free, create your profile and catalogue, choose a paid plan and configure payment and delivery settings. Share the activated store link on Instagram or WhatsApp; store orders appear in your dashboard.",
  },
  {
    q: "Can I sell only in Kerala? I don't want pan-India shipping.",
    a: "Yes! Kerala Sellers is built specifically for Kerala-focused sellers. You control your delivery zones — you can set local district-level delivery or all-Kerala. Set delivery areas according to your own business.",
  },
  {
    q: "I already sell on Instagram and WhatsApp. Why do I need this?",
    a: "Right now you're typing the same price replies hundreds of times. With Kerala Sellers, customers visit your store link, add to cart themselves, and place orders. You get an organised order list instead of scattered DMs. 0% platform commission; payment-provider fees and taxes may apply.",
  },
  {
    q: "Is there any commission on sales?",
    a: "Kerala Sellers charges 0% platform commission. A subscription is needed to activate your online store, and payment-gateway fees and applicable taxes may apply.",
  },
  {
    q: "How much does it cost to start an online store in Kerala?",
    a: "Account registration is free. Starter store activation is ₹99 for 30 days and includes up to 20 products, store and POS tools. Gateway fees, applicable taxes and optional extras are separate.",
  },
  {
    q: "I run a home bakery / sell homemade food. Can I use this?",
    a: "Eligible home businesses can list lawful products with descriptions, prices and quantities. Check applicable food or other business requirements and arrange fulfilment yourself.",
  },
  {
    q: "Do I need technical knowledge to set up my online store?",
    a: "No coding or technical skills needed. Register, complete your shop profile, add products, and activate an eligible store. Payment setup and plan requirements can affect the time needed. We have tutorial videos for every step.",
  },
  {
    q: "What payment methods can my customers use?",
    a: "Customers can pay via UPI, credit/debit cards, net banking, and wallets — all powered by Razorpay. Payments go directly into your Razorpay account and then to your bank.",
  },
  {
    q: "Can I manage orders and stock from my phone?",
    a: "Yes. Your seller dashboard works on mobile. You can view new orders, update stock levels, mark orders as delivered, and manage your product listings — all from your smartphone.",
  },
  {
    q: "Is Kerala Sellers different from Amazon or Flipkart?",
    a: "Kerala Sellers offers a branded store link and a seller dashboard. Marketplaces have their own pricing and discovery models; compare the current fees, fulfilment terms and customer reach.",
  },
];

const problems = [
  {
    problem: "Typing price and availability replies 50+ times a day in DMs",
    solution: "Customers see all products with prices, photos, and stock status. They add to cart themselves.",
  },
  {
    problem: "Orders scattered across WhatsApp, Instagram, and Facebook Messenger",
    solution: "One clean order dashboard. All orders in one place with customer details and payment status.",
  },
  {
    problem: "Paying a percentage fee on sales through marketplace platforms",
    solution: "0% platform commission. Pay only a small fixed monthly fee. Payment-gateway fees and applicable taxes may still apply.",
  },
  {
    problem: "No professional store link to share — just a personal Instagram account",
    solution: "Your own branded store link (keralasellers.in/shop/yourshopname) or custom subdomain — share anywhere.",
  },
  {
    problem: "Building a website costs ₹20,000–₹1,00,000 and takes months",
    solution: "Create a free account and add your shop details. The Starter plan activates an eligible store from ₹99/month.",
  },
  {
    problem: "Losing track of stock — overselling or forgetting to update availability",
    solution: "Stock management built in. Auto-update when products sell out. Keep quantities accurate as stock changes.",
  },
];

const features = [
  { icon: <Store size={24} color="#1a4845" />, title: "Your Own Branded Online Store", desc: "Get a personal store URL: keralasellers.in/shop/yourname. Professional, shareable, and 100% yours." },
  { icon: <MessageCircle size={24} color="#1a4845" />, title: "Perfect for Instagram & WhatsApp Sellers", desc: "Put your store link in Instagram bio or WhatsApp status. Customers browse and order without DMs." },
  { icon: <DollarSign size={24} color="#1a4845" />, title: "0% Platform Commission", desc: "Activate a paid store plan; Kerala Sellers does not charge platform commission. Payment-provider fees and applicable taxes may apply." },
  { icon: <Zap size={24} color="#1a4845" />, title: "Guided store setup", desc: "Register, prepare shop details and products, and activate an eligible paid plan." },
  { icon: <Package size={24} color="#1a4845" />, title: "Product Catalogue & Stock Sync", desc: "Upload product images, set prices, manage variants, track stock — all from your phone." },
  { icon: <LayoutDashboard size={24} color="#1a4845" />, title: "Order Management Dashboard", desc: "All orders in one clean dashboard. See customer details, payment status, and delivery info at a glance." },
  { icon: <Receipt size={24} color="#1a4845" />, title: "Billing for Offline Shops", desc: "Current paid plans include counter billing and POS tools. Compatible printer hardware is separate; advanced invoicing depends on entitlement." },
  { icon: <Smartphone size={24} color="#1a4845" />, title: "Mobile-First Dashboard", desc: "Manage your entire business from your phone. Designed for Kerala sellers who work on mobile." },
  { icon: <Globe size={24} color="#1a4845" />, title: "Built for Kerala & Local Delivery", desc: "Set your delivery zones — district-level or all-Kerala. Built for local businesses, not pan-India logistics." },
  { icon: <Share2 size={24} color="#1a4845" />, title: "Share Anywhere — Social Media", desc: "Your store link works everywhere. Share on bio, status, stories, groups — customers click and order." },
];

export default function SellOnlineKeralaPage() {
  return (
    <SeoPageLayout breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Sell Online in Kerala' }]}>
      
      {/* HERO */}
      <section className="seo-hero" aria-labelledby="sok-h1">
        <div className="seo-hero__inner">
          <div className="seo-hero__badge">
            <Sparkles size={14} color="#a3e635" />
            <span>Built for Sellers &amp; Small Businesses in Kerala</span>
          </div>

          <h1 className="seo-hero__h1" id="sok-h1">
            I Want to Sell My Products Online <em>in Kerala</em>
          </h1>

          <p className="seo-hero__sub">
            Start an online business in Kerala with products you already sell. Create a free seller account, prepare your catalogue and activate your own store from ₹99 per 30 days for up to 20 products. Share the link on Instagram and WhatsApp; manage store orders and inventory. Payment-provider fees, taxes and selected extras are separate.
            <br /><em style={{ fontStyle: 'normal', opacity: 0.85, fontSize: '0.9em' }}>കേരളത്തിൽ സ്വന്തം ഉൽപ്പന്നങ്ങൾ ഓൺലൈനായി വിൽക്കാം.</em>
          </p>

          <div className="seo-hero__pills">
            <span className="seo-hero__pill">✓ 0% Commission</span>
            <span className="seo-hero__pill">✓ Free account registration</span>
            <span className="seo-hero__pill">✓ Mobile-First App</span>
            <span className="seo-hero__pill">✓ WhatsApp &amp; Instagram Ready</span>
          </div>

          <div className="seo-hero__cta">
            <Link href="/register/seller" className="seo-btn-primary" id="sok-hero-cta">
              <Store size={18} />
              <span>Create Free Seller Account →</span>
            </Link>
            <Link href="#how-it-works" className="seo-btn-secondary">
              See How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* TRUST STATS BAR */}
      <TrustStatsBar
        stats={[
          { n: '₹99', l: 'Starter per 30 days' },
          { n: '0%', l: 'Commission Cut' },
          { n: '20', l: 'Starter Products' },
          { n: '0₹', l: 'Registration Fee' },
        ]}
      />

      {/* DEMO VIDEO SECTION */}
      <DemoVideoSection
        title="See How to Start Selling Online in Kerala"
        subtitle="Watch how easily a Kerala seller can launch a store, share links on WhatsApp/Instagram, and manage orders."
        videoTitle="How to Start Selling Online in Kerala"
        youtubeId="ggkqC6ALK_c"
      />

      {/* PROBLEMS → SOLUTIONS */}
      <ProblemSolutionSection
        title="Why Kerala Sellers Are Moving Away From DM Chaos"
        subtitle="Typing replies 50 times a day? Losing orders in WhatsApp chats? Here is how KeralaSellers solves it."
        items={problems}
      />

      {/* HOW IT WORKS */}
      <div id="how-it-works">
        <HowItWorksSteps
          title="How to create and activate your online store"
          subtitle="Everything is designed for non-technical sellers in Kerala."
        />
      </div>

      {/* FEATURES GRID */}
      <section className="seo-section">
        <div className="seo-section__header">
          <p className="seo-section__eyebrow">COMPLETE PLATFORM</p>
          <h2 className="seo-section__h2">Everything Included in Your KeralaSellers Store</h2>
          <p className="seo-section__lead">
            Start small, sell anywhere, and add features as your business grows.
          </p>
        </div>

        <div className="seo-features-grid">
          {features.map((f, i) => (
            <div key={i} className="seo-feature-card">
              <div className="seo-feature-card__icon-box">
                {f.icon}
              </div>
              <div>
                <h3 className="seo-feature-card__title">{f.title}</h3>
                <p className="seo-feature-card__desc">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <TestimonialsGrid />

      {/* BRAND CLOSER / CTA */}
      <section className="seo-closer">
        <p className="seo-closer__quote">
          "Whatever a seller is searching for — a store, an order tool, a way to sell on WhatsApp, or a way to grow — KeralaSellers is the solution."
        </p>
        <Link href="/register/seller" className="seo-btn-primary" id="sok-bottom-cta" style={{ background: '#a3e635', color: '#1a4845' }}>
          <Store size={18} />
          <span>Create Free Seller Account →</span>
        </Link>
      </section>

      {/* INTERNAL LINKS BOX */}
      <section className="seo-section" style={{ paddingTop: 32, paddingBottom: 32 }}>
        <div className="seo-links-box">
          <p className="seo-links-box__title">Solutions &amp; Business Guides</p>
          <ul className="seo-links-box__list">
            <li><Link href="/for/instagram-sellers">Instagram Sellers</Link></li>
            <li><Link href="/for/whatsapp-sellers">WhatsApp Sellers</Link></li>
            <li><Link href="/for/home-businesses">Online home business ideas in Kerala</Link></li>
            <li><Link href="/guides/price-products-online-kerala">Product pricing and cost worksheet for online sellers</Link></li>
            <li><Link href="/for/home-bakeries">Home bakery online store and order setup</Link></li>
            <li><Link href="/for/boutiques">Boutique and clothing online stores</Link></li>
            <li><Link href="/for/small-businesses">Small Businesses</Link></li>
            <li><Link href="/features">All Features &amp; Add-ons</Link></li>
            <li><Link href="/features/online-store-builder">Store Builder</Link></li>
            <li><Link href="/features/pos-billing-software">POS Billing Software</Link></li>
            <li><Link href="/features/order-management">Order Management</Link></li>
            <li><Link href="/features/inventory-management">Inventory Management</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="seo-faq">
        <h2 className="seo-faq__h2">Frequently Asked Questions</h2>
        <FaqAccordion faqs={faqs} />
      </section>

    </SeoPageLayout>
  );
}
