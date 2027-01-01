import Link from 'next/link';
import SeoPageLayout from '../../../components/seo/SeoPageLayout';
import { BRAND } from '../../lib/brand';

const path = '/guides/price-products-online-kerala';
const canonical = `${BRAND.url}${path}`;
const title = 'How to Price Products for Online Selling in Kerala';
const description = 'Calculate product cost, packaging, delivery, payment fees and selling margin with a simple worked example for Kerala home businesses and online sellers.';
export const metadata = {
  title, description,
  alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: canonical, siteName: BRAND.name, locale: 'en_IN', type: 'article' },
  twitter: { title, description, card: 'summary' },
};

const costs = [
  ['Product materials or wholesale purchase', 120],
  ['Packaging and label', 15],
  ['Seller-paid delivery', 40],
  ['Estimated payment fee for the example', 5],
  ['Estimated waste/return allowance', 10],
  ['Fixed cost allocated per order (₹99 / 20 orders, rounded)', 5],
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': `${canonical}#webpage`, url: canonical, name: title, description, inLanguage: 'en-IN', isPartOf: { '@id': `${BRAND.url}/#website` } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BRAND.url },
      { '@type': 'ListItem', position: 2, name: 'Sell Online in Kerala', item: `${BRAND.url}/sell-online-kerala` },
      { '@type': 'ListItem', position: 3, name: title, item: canonical },
    ] },
  ],
};

const sectionStyle = {maxWidth: 880, margin: '0 auto'};
const cell = {padding:'10px 12px', borderBottom:'1px solid #e2e8f0', textAlign:'left'};
export default function ProductPricingGuide() {
  return <SeoPageLayout breadcrumbs={[{label:'Home',href:'/'},{label:'Sell Online in Kerala',href:'/sell-online-kerala'},{label:'Product pricing guide'}]}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} />
    <section className="seo-hero" aria-labelledby="pricing-guide-title">
      <div className="seo-hero__inner">
        <p className="seo-hero__badge">Practical worksheet for online sellers</p>
        <h1 id="pricing-guide-title" className="seo-hero__h1">How to price products for online selling in Kerala</h1>
        <p className="seo-hero__sub">A small markup on a cake, kurti or handmade gift can disappear after packaging and delivery. Work out the money that remains per order before you publish a price on Instagram, WhatsApp or your own store.</p>
        <div className="seo-hero__cta"><a href="#pricing-example" className="seo-btn-primary">See a worked example ↓</a><Link href="/for/home-businesses" className="seo-btn-secondary">Explore home business ideas</Link></div>
      </div>
    </section>
    <section className="seo-section" aria-labelledby="pricing-example">
      <div style={sectionStyle}>
        <h2 className="seo-section__h2" id="pricing-example">Calculate your selling price: example</h2>
        <p>Imagine you sell a handmade item for ₹250 and include local delivery. These figures are illustrative, not typical Kerala market rates or a promise of profit. Replace them with your own prices, courier quote and actual provider fees.</p>
        <div style={{overflowX:'auto',margin:'20px 0'}}>
          <table style={{width:'100%',borderCollapse:'collapse',background:'#fff'}} aria-label="Example online selling cost per order">
            <thead><tr><th scope="col" style={cell}>Cost per order</th><th scope="col" style={cell}>Example</th></tr></thead>
            <tbody>{costs.map(([label,amount])=><tr key={label}><td style={cell}>{label}</td><td style={cell}>₹{amount}</td></tr>)}
              <tr><th scope="row" style={cell}>Total cost</th><td style={cell}><strong>₹195</strong></td></tr>
              <tr><th scope="row" style={cell}>Example selling price</th><td style={cell}>₹250</td></tr>
              <tr><th scope="row" style={cell}>Amount remaining after listed costs</th><td style={cell}><strong>₹55 (22% of selling price)</strong></td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Formula:</strong> price minus all costs = contribution remaining per order. Divide that remainder by the selling price and multiply by 100 for the percentage. ₹55 is not net profit if taxes, labour, advertising or other costs were omitted. If the buyer pays the courier separately, don't count that pass-through amount as profit.</p>
        <p>At a target 25% margin on a fixed cost of ₹195, an illustrative price would be ₹195 ÷ 0.75 = ₹260. Recalculate if a payment fee is a percentage of the price rather than a fixed charge.</p>
      </div>
    </section>
    <section className="seo-section seo-section--alt">
      <div style={sectionStyle}>
        <h2 className="seo-section__h2">Five checks before listing your first product</h2>
        <ol style={{lineHeight:1.8,paddingLeft:24}}>
          <li>For homemade products, price the materials, your time, lost batches and packaging. For resale products, confirm supplier prices and stock.</li>
          <li>Get the delivery quote for the area and packet weight. Offer collection where appropriate and state the delivery charge before payment.</li>
          <li>Record payment-provider fees, taxes that apply, expected returns and replacement costs. Check business and product requirements with appropriate local authorities.</li>
          <li>Allocate fixed expenses over a cautious order-count estimate. A ₹99 store plan spread over 5 orders costs ₹19.80 per order, not ₹5. There is no guarantee you will receive orders.</li>
          <li>Review prices against actual sales and costs before scaling. Do not use a competitor's selling price as your only basis for pricing.</li>
        </ol>
        <p>Keep a simple sheet with columns for product, selling price, unit cost, packing, actual delivery, fee, returns and amount remaining. Update it when your supplier or courier changes a charge.</p>
      </div>
    </section>
    <section className="seo-section">
      <div style={sectionStyle}>
        <h2 className="seo-section__h2">Where Kerala Sellers fits into the cost calculation</h2>
        <p>Create a seller account for free. Starter store activation costs ₹99 for 30 days for up to 20 products; larger plans cost more. The plan includes basic catalogue, orders, inventory and billing tools. There is 0% platform commission, but payment provider charges, applicable taxes, delivery, hardware and optional add-ons are separate. You control your prices and fulfilment; the service does not provide customers or guarantee sales.</p>
        <p lang="ml-IN" style={{lineHeight:1.8}}>ഉൽപ്പന്നത്തിന്റെ വാങ്ങൽ അല്ലെങ്കിൽ നിർമ്മാണ ചെലവ്, പാക്കിങ്, ഡെലിവറി, പണമിടപാട് ഫീസ് എന്നിവ കണക്കാക്കിയ ശേഷം മാത്രം വില നിശ്ചയിക്കുക. വിൽപ്പനവിലയിൽ നിന്ന് മുഴുവൻ ചെലവും കുറച്ചാൽ ബാക്കി തുക ലഭിക്കും. <Link href="/ml/veetu-business">വീട്ടിൽ നിന്ന് ബിസിനസ് തുടങ്ങുന്നതിനുള്ള മാർഗ്ഗനിർദ്ദേശം.</Link></p>
        <div className="seo-hero__cta" style={{justifyContent:'flex-start',marginTop:24}}><Link href="/features#pricing-h2" className="seo-btn-primary">Compare Seller Plans</Link><Link href="/register/seller" className="seo-btn-secondary">Create Free Seller Account</Link></div>
        <h3 style={{marginTop:30}}>Continue planning your store</h3>
        <ul style={{paddingLeft:20,lineHeight:1.9}}>
          <li><Link href="/for/home-businesses">Home business ideas in Kerala</Link></li>
          <li><Link href="/for/home-bakeries">Home bakery menu and order setup</Link></li>
          <li><Link href="/for/boutiques">Boutique product catalogue setup</Link></li>
          <li><Link href="/features/order-management">Manage store orders</Link></li>
          <li><Link href="/features/pos-billing-software">POS and billing tools</Link></li>
        </ul>
      </div>
    </section>
  </SeoPageLayout>;
}
