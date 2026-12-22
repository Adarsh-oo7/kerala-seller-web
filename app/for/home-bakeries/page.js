import IndustrySellerGuide, { industryGuideMetadata } from '../../../components/seo/IndustrySellerGuide';

const data = {
  slug: 'home-bakeries',
  title: 'Online Store for Home Bakeries in Kerala | From ₹99',
  description: 'Set up a home bakery menu and order link for WhatsApp or Instagram. Manage product quantities, payments and local delivery. Starter ₹99/30 days.',
  breadcrumb: 'Home Bakeries',
  parentLabel: 'Home Businesses',
  parentHref: '/for/home-businesses',
  badge: 'For Kerala home bakers and homemade-food sellers',
  heading: 'Create an online store for your home bakery in Kerala',
  intro: 'Give customers one place to see your cake menu, pack sizes, prices and available quantities instead of sending a fresh price list with every enquiry. Keep WhatsApp and Instagram for conversations, and send standard orders through your own online shop link.',
  pills: ['✓ Share a menu link', '✓ Set available quantities', '✓ Track store orders', '✓ Local delivery rules'],
  catalogueHeading: 'What to put on your online bakery menu',
  catalogueLead: 'Start with the products you can fulfil reliably. Photographs, pack sizes and lead times are more useful than listing every cake you have ever made.',
  examples: [
    { name: 'Chocolate brownie box', details: 'List pack size, ingredients and allergen information, selling price, shelf-life guidance and whether local delivery is available.', stock: 'Example capacity: 8 boxes available this week.' },
    { name: 'Birthday cake, 1 kg', details: 'List flavour, weight and basic decoration. Describe the minimum notice you need and ask buyers to message for an individually quoted design.', stock: 'Example: 2 standard cakes available; custom designs by enquiry.' },
    { name: 'Homemade pickle, 250 g', details: 'Use a separate product listing for each pack size if pricing or availability differs. State how it is packed and any storage instructions.', stock: 'Example: 10 jars ready for dispatch.' },
  ],
  workflowHeading: 'How to take bakery orders online',
  steps: [
    { name: 'Prepare your menu', details: 'Create a free seller account, add your bakery name, photographs and product details. Put the weight, price, ingredients and lead time in each product description.' },
    { name: 'Set realistic capacity', details: 'Use available product stock to reflect how many orders you can genuinely prepare. Update quantities when orders or offline sales consume the batch.' },
    { name: 'Arrange collection and delivery', details: 'Configure supported delivery rules or explain collection and service areas clearly. Confirm the dispatch date with customers where needed; do not promise delivery outside your capacity.' },
    { name: 'Activate and share', details: 'Choose a paid plan, configure your payment methods, then share the live store link in your Instagram bio and WhatsApp status. Keep custom cake discussions in chat.' },
  ],
  checkHeading: 'Before you start taking paid food orders',
  checks: [
    'Check applicable food registration or licensing requirements with FSSAI and any local authorities. Creating a seller account is not a food-business licence.',
    'Publish accurate ingredients, allergens, pack size, storage and other information that applies to your products.',
    'State lead times, collection/delivery charges and your cancellation or refund arrangements before accepting payment.',
    'For custom cakes and other non-standard work, confirm requirements, date and final price directly rather than accepting an incomplete order.',
  ],
  source: { href: 'https://foscos.fssai.gov.in/', label: 'FSSAI Food Safety Compliance System (FoSCoS)' },
  dailyHeading: 'A practical daily order routine for home bakers',
  daily: [
    { name: 'Before posting your menu', details: 'Check the actual number of items or batches you can prepare. Update the catalogue quantities and prices, then share the same link with buyers.' },
    { name: 'When a store order arrives', details: 'Review the product, quantity, buyer details and payment status in the order dashboard. For time-sensitive products, confirm collection or delivery arrangements.' },
    { name: 'After dispatch', details: 'Update order status and review remaining stock. Use basic sales, expense and profit reports in your plan to understand which products are worth restocking.' },
  ],
  boundary: 'Kerala Sellers provides a store, product and order tools and seller-configured delivery settings. It is not a bakery marketplace, food licence provider, automatic booking calendar or courier service. You handle preparation, compliance, order commitments and fulfilment.',
  malayalam: 'കേക്ക്, അച്ചാർ, വീട്ടിൽ തയ്യാറാക്കുന്ന ഭക്ഷണ ഉൽപ്പന്നങ്ങൾ എന്നിവയ്ക്ക് ഒരൊറ്റ സ്റ്റോർ ലിങ്ക് ഉപയോഗിക്കാം. ഉൽപ്പന്നത്തിന്റെ വിലയും ലഭ്യമായ അളവും ചേർക്കുക; ഓൺലൈൻ കട സജീവമാക്കാൻ 30 ദിവസത്തേക്ക് ₹99 മുതൽ. ഭക്ഷണ വിൽപ്പനയ്ക്ക് ബാധകമായ നിയമങ്ങൾ പരിശോധിക്കുക.',
  mlHref: '/ml/veetu-business',
  faqHeading: 'Frequently asked questions for home bakery sellers',
  faqs: [
    { q: 'Can I use Kerala Sellers for cakes and homemade food?', a: 'Yes, eligible sellers can list their own lawful products with photos, descriptions, prices and available quantities. The seller remains responsible for applicable food and business requirements.' },
    { q: 'Can I manage weekend pre-orders without overbooking?', a: 'You can publish only the product quantities you are prepared to fulfil and update stock as orders come in. Clearly state your lead time and confirm dates and custom specifications directly. This is not an automatic date-slot reservation system.' },
    { q: 'How does a customer place an order from WhatsApp?', a: 'After activation, share the store link on WhatsApp. A customer opens the link, browses the catalogue and submits an order using the checkout options you configure. Orders placed through the store appear in your dashboard; ordinary chats are not imported automatically.' },
    { q: 'Does the platform arrange my delivery?', a: 'You arrange collection or delivery and configure the supported rules for your store. Automated shipping-partner integrations are coming soon, not advertised as currently available.' },
    { q: 'How much does the bakery store cost?', a: 'Registration is free. Starter activation is ₹99 for 30 days and supports up to 20 products, including product, order, basic inventory and POS billing tools. Payment-provider fees, taxes, printer hardware and selected add-ons are separate.' },
  ],
  links: [
    { href: '/for/home-businesses', label: 'Selling products from home in Kerala' },
    { href: '/for/whatsapp-sellers', label: 'Managing orders from WhatsApp' },
    { href: '/features/order-management', label: 'Order management dashboard' },
    { href: '/for/boutiques', label: 'Online catalogue for fashion and boutique sellers' },
  ],
};

export const metadata = industryGuideMetadata(data);
export default function HomeBakeriesPage() { return <IndustrySellerGuide data={data} />; }
