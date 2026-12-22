import IndustrySellerGuide, { industryGuideMetadata } from '../../../components/seo/IndustrySellerGuide';

const data = {
  slug: 'boutiques',
  title: 'Online Store for Boutiques & Clothing Sellers in Kerala',
  description: 'Sell sarees, kurtis and clothing online with one Instagram or WhatsApp store link, product stock and POS billing. Starter ₹99 per 30 days.',
  breadcrumb: 'Boutiques & Clothing',
  parentLabel: 'Instagram Sellers',
  parentHref: '/for/instagram-sellers',
  badge: 'For Kerala boutiques, saree and clothing sellers',
  heading: 'Build an online clothing store for your boutique in Kerala',
  intro: 'A new saree collection should not mean sending the same photos, sizes and prices to every customer. Put your designs in one branded online catalogue, share the link in Instagram and WhatsApp, and keep online orders and counter sales organised from your seller dashboard.',
  pills: ['✓ Product catalogue', '✓ Stock and size choices', '✓ Order dashboard', '✓ POS billing in paid plans'],
  catalogueHeading: 'Build a fashion catalogue customers can actually shop',
  catalogueLead: 'Use clear photographs, fabric and measurements, price, stock and exchange conditions. When sizes or colours have different stock or prices, use distinct options or listings instead of promising what you cannot deliver.',
  examples: [
    { name: 'Kerala set saree', details: 'Show full view, border close-up, material, length, included blouse piece and colour. Clearly describe any slight colour variation from photos.', stock: 'Example: 4 cream-and-gold and 2 maroon-border pieces.' },
    { name: 'Everyday cotton kurti', details: 'Add garment measurements and fit notes. Set sizes separately with their available quantities; explain exchange conditions in advance.', stock: 'Example: M — 3, L — 1, XL — 0.' },
    { name: 'Handmade accessory or gift set', details: 'Show what is included, dimensions, finish, price and availability. Use a separate listing when a bundle contains different items.', stock: 'Example: 6 sets available for online orders.' },
  ],
  workflowHeading: 'How to sell clothing through your own shop link',
  steps: [
    { name: 'Collect product details', details: 'Photograph your designs, write descriptions and measurements, and decide the selling price. Create your seller account and organise items into your catalogue.' },
    { name: 'Record size and stock', details: 'Set stock carefully for each product or variant. Use different listings where needed for separate prices or choices. Keep quantities accurate when selling in your physical shop.' },
    { name: 'Prepare payments and policies', details: 'Activate a paid plan, configure checkout and delivery settings, and publish your exchange or return conditions. Test the live shop link yourself before advertising it.' },
    { name: 'Share the link, not another price list', details: 'Add your live catalogue link to your Instagram bio, stories or WhatsApp status. Buyers can browse the available options and place store orders while you keep conversations for styling or tailoring enquiries.' },
  ],
  checkHeading: 'Checklist before launching a new clothing collection',
  checks: [
    'Show accurate sizes, measurements and fabric details, not just a generic size label.',
    'Make each product price, availability and any delivery charges clear before checkout.',
    'Confirm return, exchange and alteration arrangements; a custom-stitching enquiry may need a separate quote.',
    'If the same piece is for sale at the counter and online, check stock after offline sales and ensure it is recorded accurately.',
  ],
  dailyHeading: 'Manage Instagram enquiries and physical shop sales together',
  daily: [
    { name: 'New-arrival posts', details: 'Add products and photos to your catalogue first, then post the shop link. Update unavailable colours and sizes rather than continuing to advertise sold-out items.' },
    { name: 'Order preparation', details: 'Review the order items, choices and payment status before packing. Use your dashboard to track orders through the available statuses; arrange shipping separately.' },
    { name: 'Walk-in billing', details: 'Paid plans include POS billing and basic inventory tools. Record counter sales and keep online quantities accurate; compatible printer hardware is separate. GST invoice capability depends on plan or eligible add-on.' },
  ],
  boundary: 'The store link complements your existing Instagram and WhatsApp accounts. Kerala Sellers does not automatically import your social-media messages, create a marketplace audience, arrange your courier shipments, or guarantee sales. You control product information, stock, pricing and order fulfilment.',
  malayalam: 'ബൂട്ടീക്കിലെ സാരികൾ, കുർത്തികൾ, വസ്ത്രങ്ങൾ എന്നിവയുടെ ചിത്രങ്ങൾ, വില, സൈസ്, സ്റ്റോക്ക് എന്നിവ ചേർത്ത് സ്റ്റോർ ലിങ്ക് ഇൻസ്റ്റാഗ്രാമിലും വാട്സ്ആപ്പിലും പങ്കുവയ്ക്കാം. കൗണ്ടർ ബില്ലിംഗും ഓൺലൈൻ ഓർഡറുകളും ഒരേ സംവിധാനത്തിൽ കൈകാര്യം ചെയ്യാം.',
  mlHref: '/ml/instagram-vilpanakkar',
  faqHeading: 'Frequently asked questions for clothing sellers',
  faqs: [
    { q: 'Can I create a store for my Instagram boutique?', a: 'Yes. After configuring your shop and activating a paid plan, share your store link in your Instagram bio or WhatsApp status. Customers can browse your catalogue and order through the store.' },
    { q: 'Can I show clothing sizes and colours?', a: 'Product and variant tools let you record options and available quantities. If a particular design or size needs a different listing or price, create it separately and make that choice clear.' },
    { q: 'Can I sell both in my physical shop and online?', a: 'Current paid plans include billing, POS and basic inventory tools, so you can record counter sales as well as manage online orders. Keep your stock accurately configured and updated. Compatible printing hardware is separate.' },
    { q: 'Can I accept custom stitching orders automatically?', a: 'For custom alterations or made-to-measure clothing, confirm measurements, requirements and price directly with the customer before agreeing to the work. The platform does not promise a tailoring booking or measurement workflow.' },
    { q: 'What does a boutique online store cost?', a: 'Create a seller account for free. Starter activation costs ₹99 per 30 days and includes up to 20 products. Growth and Pro have higher catalogue limits and additional tools. Payment-provider fees, taxes and selected extras are separate.' },
  ],
  links: [
    { href: '/for/instagram-sellers', label: 'Online store for Instagram sellers' },
    { href: '/for/whatsapp-sellers', label: 'WhatsApp order management' },
    { href: '/features/inventory-management', label: 'Stock and inventory tools' },
    { href: '/features/pos-billing-software', label: 'Billing and POS for physical shops' },
    { href: '/for/home-businesses', label: 'Selling from home in Kerala' },
  ],
};

export const metadata = industryGuideMetadata(data);
export default function BoutiquesPage() { return <IndustrySellerGuide data={data} />; }
