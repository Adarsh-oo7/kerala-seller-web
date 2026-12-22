import Link from 'next/link';
import SeoPageLayout from './SeoPageLayout';
import { BRAND } from '../../app/lib/brand';

export function industryGuideMetadata(data) {
  const canonical = `${BRAND.url}/for/${data.slug}`;
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: { title: data.title, description: data.description, url: canonical, siteName: BRAND.name, locale: 'en_IN', type: 'website' },
    twitter: { card: 'summary_large_image', title: data.title, description: data.description },
  };
}

export default function IndustrySellerGuide({ data }) {
  const canonical = `${BRAND.url}/for/${data.slug}`;
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: data.parentLabel, href: data.parentHref },
    { label: data.breadcrumb },
  ];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${canonical}#webpage`, url: canonical, name: data.title, description: data.description, inLanguage: 'en-IN', isPartOf: { '@id': `${BRAND.url}/#website` }, about: { '@id': `${BRAND.url}/#organization` } },
      { '@type': 'BreadcrumbList', itemListElement: breadcrumbs.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.label, item: item.href ? `${BRAND.url}${item.href === '/' ? '' : item.href}` : canonical })) },
      { '@type': 'FAQPage', mainEntity: data.faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };
  return (
    <SeoPageLayout breadcrumbs={breadcrumbs}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\u003c') }} />
      <section className="seo-hero" aria-labelledby="industry-title">
        <div className="seo-hero__inner">
          <p className="seo-hero__badge">{data.badge}</p>
          <h1 id="industry-title" className="seo-hero__h1">{data.heading}</h1>
          <p className="seo-hero__sub">{data.intro}</p>
          <div className="seo-hero__pills">
            {data.pills.map(pill => <span className="seo-hero__pill" key={pill}>{pill}</span>)}
          </div>
          <div className="seo-hero__cta">
            <Link href="/register/seller" className="seo-btn-primary">Create Free Seller Account</Link>
            <Link href="/features#pricing-h2" className="seo-btn-secondary">Compare Plans</Link>
          </div>
          <p style={{ marginTop: 14, fontSize: '0.9rem' }}>Registration is free. Activate a Starter store for ₹99 per 30 days, up to 20 products. 0% platform commission; payment-provider fees, applicable taxes, hardware and optional add-ons are separate.</p>
        </div>
      </section>

      <section className="seo-section" aria-labelledby="catalogue-title">
        <div style={{ maxWidth: 1060, margin: '0 auto' }}>
          <div className="seo-section__header">
            <h2 className="seo-section__h2" id="catalogue-title">{data.catalogueHeading}</h2>
            <p className="seo-section__lead">{data.catalogueLead}</p>
          </div>
          <div className="seo-features-grid">
            {data.examples.map(item => (
              <article className="seo-feature-card" key={item.name}>
                <div>
                  <h3 className="seo-feature-card__title">{item.name}</h3>
                  <p className="seo-feature-card__desc">{item.details}</p>
                  <p style={{ marginTop: 10, color: '#1a4845', fontWeight: 600 }}>{item.stock}</p>
                </div>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 18, fontSize: '0.9rem', color: '#475569' }}>Illustrative catalogue examples only. These are not live products, prices or actual seller results.</p>
        </div>
      </section>

      <section className="seo-section seo-section--alt" aria-labelledby="workflow-title">
        <div style={{ maxWidth: 1060, margin: '0 auto' }}>
          <div className="seo-section__header"><h2 className="seo-section__h2" id="workflow-title">{data.workflowHeading}</h2></div>
          <ol style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: 16, padding: 0, margin: 0, listStyle: 'none' }}>
            {data.steps.map((step, index) => (
              <li className="seo-feature-card" key={step.name}>
                <div>
                  <p style={{ fontSize: '0.85rem', color: '#1a4845', fontWeight: 700 }}>STEP {index + 1}</p>
                  <h3 className="seo-feature-card__title">{step.name}</h3>
                  <p className="seo-feature-card__desc">{step.details}</p>
                </div>
              </li>
            ))}
          </ol>
          <div style={{ marginTop: 24, border: '1px solid #bbf7d0', borderRadius: 16, background: '#f0fdf4', padding: 22, color: '#1a4845' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: 10 }}>{data.checkHeading}</h3>
            <ul style={{ paddingLeft: 20, margin: 0, lineHeight: 1.7 }}>
              {data.checks.map(check => <li key={check}>{check}</li>)}
            </ul>
            {data.source && <p style={{ marginTop: 12 }}>Official reference: <a href={data.source.href} target="_blank" rel="noopener noreferrer">{data.source.label}</a>. Confirm the requirements applicable to your own business.</p>}
          </div>
        </div>
      </section>

      <section className="seo-section" aria-labelledby="daily-title">
        <div style={{ maxWidth: 1060, margin: '0 auto' }}>
          <div className="seo-section__header"><h2 className="seo-section__h2" id="daily-title">{data.dailyHeading}</h2></div>
          <div className="seo-features-grid">
            {data.daily.map(item => <article className="seo-feature-card" key={item.name}><div><h3 className="seo-feature-card__title">{item.name}</h3><p className="seo-feature-card__desc">{item.details}</p></div></article>)}
          </div>
          <p style={{ marginTop: 20 }}>{data.boundary}</p>
          <p lang="ml-IN" style={{ marginTop: 18, lineHeight: 1.8 }}>{data.malayalam} <Link href={data.mlHref}>മലയാളത്തിൽ കൂടുതൽ വായിക്കാം.</Link></p>
        </div>
      </section>

      <section className="seo-section seo-section--alt" aria-labelledby="faq-title">
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div className="seo-section__header"><h2 className="seo-section__h2" id="faq-title">{data.faqHeading}</h2></div>
          {data.faqs.map(({ q, a }) => <details key={q} style={{ marginBottom: 14, background: '#fff', padding: '14px 18px', borderRadius: 12, border: '1px solid #e2e8f0' }}><summary style={{ fontWeight: 700, cursor: 'pointer' }}>{q}</summary><p style={{ marginTop: 12, lineHeight: 1.65 }}>{a}</p></details>)}
          <h3 style={{ marginTop: 26 }}>More useful guides</h3>
          <ul style={{ paddingLeft: 20, lineHeight: 1.9 }}>{data.links.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
          <div className="seo-hero__cta" style={{ justifyContent: 'flex-start', marginTop: 28 }}><Link href="/register/seller" className="seo-btn-primary">Register Free</Link><Link href="/contact" className="seo-btn-secondary">Ask About Your Shop</Link></div>
        </div>
      </section>
    </SeoPageLayout>
  );
}
