'use client';

import { Star, MapPin } from 'lucide-react';

/**
 * Seller Social Proof / Testimonials grid component.
 */
export default function TestimonialsGrid({
  title = 'Trusted by Sellers Across Kerala',
  subtitle = 'See how home bakers, Instagram boutiques, and local shop owners run their business with KeralaSellers.',
  testimonials = [],
}) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section className="seo-section">
      <div className="seo-section__header">
        <p className="seo-section__eyebrow">SELLER STORIES &amp; REVIEWS</p>
        <h2 className="seo-section__h2">{title}</h2>
        {subtitle && <p className="seo-section__lead">{subtitle}</p>}
      </div>

      <div className="seo-testimonials-grid">
        {testimonials.map((t, idx) => (
          <div key={idx} className="seo-testimonial-card">
            <div className="seo-testimonial-card__stars">
              {[...Array(t.rating || 5)].map((_, i) => (
                <Star key={i} size={16} color="#f59e0b" fill="#f59e0b" />
              ))}
            </div>
            <p className="seo-testimonial-card__text">&ldquo;{t.text}&rdquo;</p>
            <div className="seo-testimonial-card__author">
              <div className="seo-testimonial-card__avatar">{t.name.charAt(0)}</div>
              <div>
                <h4 className="seo-testimonial-card__name">{t.name}</h4>
                <p className="seo-testimonial-card__business">{t.business}</p>
                <span className="seo-testimonial-card__location">
                  <MapPin size={12} /> {t.location}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
