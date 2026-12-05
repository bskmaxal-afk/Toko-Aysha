import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Handshake,
  Store,
  ShieldCheck,
  Truck,
  ArrowRight,
  Phone,
  Mail,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { storeConfig } from '../data/storeConfig';

export default function Wholesale() {
  const pillars = [
    {
      title: 'Consistent Stock & Direct Asian Imports',
      desc: 'Reliable shelf and carton inventory covering high-demand Indonesian, Korean, Thai, and Chinese pantry staples in Athens.',
    },
    {
      title: 'Competitive Wholesale & Carton Pricing',
      desc: 'Structured wholesale rates for full-case purchases of Indomie, ABC sauces, Bango Kecap Manis, Aroy-D Coconut Milk, and bulk rice sacks.',
    },
    {
      title: 'Halal Indonesia Certified Assortment',
      desc: 'Dedicated selection of verified Halal-certified sauces, seasonings, instant noodles, and ready-to-cook pastes trusted by communities across Greece.',
    },
    {
      title: 'Convenient Athens Hub Pickup & Support',
      desc: `Located centrally at ${storeConfig.location.addressLine1}, ${storeConfig.location.city} (${storeConfig.location.addressLine2}) with personal service for store and restaurant buyers.`,
    },
    {
      title: 'Responsive Direct Communication',
      desc: `Place bulk inquiries or request custom product sourcing directly via phone (${storeConfig.contact.phone}), WhatsApp (${storeConfig.contact.whatsapp}), or ${storeConfig.contact.email}.`,
    },
  ];

  const partnerTypes = [
    {
      icon: Store,
      title: 'Restaurants & Asian Kitchens',
      desc: 'Consistent supply of coconut milk, curry pastes, sweet soy sauces, sriracha, rice noodles, and bulk seasonings.',
    },
    {
      icon: Handshake,
      title: 'Grocery Retailers & Mini-Markets',
      desc: 'Expand your Asian food aisle with fast-moving authentic noodles, snacks, biscuits, teas, and halal condiments.',
    },
    {
      icon: Truck,
      title: 'Catering & Community Events',
      desc: 'Full cartons and bulk pantry packs for Indonesian and Asian cultural gatherings, hotels, and catering kitchens.',
    },
  ];

  return (
    <div className="wholesale-page" style={{ backgroundColor: '#FFFFFF', minHeight: '85vh' }}>
      {/* Dark Textured Page Header matching /about-us/partnering-with-us/ */}
      <PageHeader
        eyebrow="Χονδρική & Λιανική Πώληση • Business Supply"
        title="Wholesale & Partnering"
        subtitle="Reasons why restaurants, grocers, and community partners across Athens and Greece choose Toko Aysha Asian Market for authentic Asian food supply."
        breadcrumbs={[
          { label: 'About Us', path: '/about' },
          { label: 'Wholesale & Partnering' },
        ]}
      />

      {/* Main Split Editorial Section matching Oriental Merchant Partnering Layout */}
      <section className="section">
        <div className="container">
          <div
            className="wholesale-split-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.05fr 0.95fr',
              gap: 'var(--space-10)',
              alignItems: 'start',
            }}
          >
            {/* Left Column: Narrative + Official Banner + Business Types */}
            <div>
              <h2
                style={{
                  fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)',
                  fontWeight: 800,
                  marginBottom: '1rem',
                  color: 'var(--color-text-main)',
                }}
              >
                Your Reliable Asian Food Supply Partner in Greece
              </h2>
              <p
                style={{
                  fontSize: '0.98rem',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.7,
                  marginBottom: '1.25rem',
                }}
              >
                At <strong>{storeConfig.storeName}</strong>, we serve both everyday walk-in retail shoppers and commercial wholesale buyers. From single-bottle specialties to full wholesale cartons, our focus is authentic taste, verified brand origin, and dependable availability.
              </p>

              {/* Banner Visual */}
              <div
                style={{
                  backgroundColor: 'var(--color-bg)',
                  padding: '0.5rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: '3px',
                  boxShadow: 'var(--shadow-sm)',
                  marginBottom: '2rem',
                }}
              >
                <img
                  src="/images/brand/banner.jpg"
                  alt="Toko Aysha Wholesale and Retail Banner"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>

              {/* 3 Partner Profile Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {partnerTypes.map((pt) => {
                  const Icon = pt.icon;
                  return (
                    <div
                      key={pt.title}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '1rem',
                        padding: '1.15rem 1.25rem',
                        border: '1px solid var(--color-border)',
                        borderRadius: '3px',
                        backgroundColor: 'var(--color-surface-soft)',
                      }}
                    >
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '3px',
                          backgroundColor: 'var(--color-primary-light)',
                          color: 'var(--color-primary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '0.2rem' }}>
                          {pt.title}
                        </h3>
                        <p style={{ fontSize: '0.86rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                          {pt.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Signature Shaded Editorial Box matching Oriental Merchant */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              <div
                style={{
                  backgroundColor: 'var(--color-editorial-box)',
                  padding: '2.5rem 2.25rem',
                  borderRadius: '3px',
                  borderTop: '4px solid var(--color-primary)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.5rem',
                }}
              >
                {pillars.map((item) => (
                  <div key={item.title} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                    <CheckCircle2
                      size={20}
                      style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '2px' }}
                    />
                    <div>
                      <h3
                        style={{
                          fontSize: '1.05rem',
                          fontWeight: 800,
                          color: 'var(--color-text-main)',
                          marginBottom: '0.3rem',
                        }}
                      >
                        {item.title}
                      </h3>
                      <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Direct Wholesale Action Box */}
              <div
                style={{
                  backgroundColor: 'var(--color-primary)',
                  color: '#FFFFFF',
                  padding: '2rem',
                  borderRadius: '3px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FDE68A', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  <ShieldCheck size={15} />
                  <span>Direct Wholesale Desk</span>
                </div>
                <h3 style={{ color: '#FFFFFF', fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.5rem' }}>
                  Request a Wholesale Quote or Carton List
                </h3>
                <p style={{ color: 'rgba(255, 255, 255, 0.88)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  Reach our team directly by phone, WhatsApp, or use our inquiry form on the Visit &amp; Contact page.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <Link
                    to="/visit-us#inquiry"
                    className="btn"
                    style={{
                      backgroundColor: '#FFFFFF',
                      color: 'var(--color-primary)',
                      fontWeight: 800,
                      borderRadius: '4px',
                    }}
                  >
                    <span>Send Wholesale Inquiry</span>
                    <ArrowRight size={16} />
                  </Link>
                  <a
                    href={`tel:${storeConfig.contact.phone.replace(/[^+\d]/g, '')}`}
                    className="btn"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.14)',
                      color: '#FFFFFF',
                      border: '1px solid rgba(255, 255, 255, 0.35)',
                      borderRadius: '4px',
                    }}
                  >
                    <Phone size={15} />
                    <span>{storeConfig.contact.phone}</span>
                  </a>
                  <a
                    href={`mailto:${storeConfig.contact.email}`}
                    className="btn"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.14)',
                      color: '#FFFFFF',
                      border: '1px solid rgba(255, 255, 255, 0.35)',
                      borderRadius: '4px',
                    }}
                  >
                    <Mail size={15} />
                    <span>{storeConfig.contact.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .wholesale-split-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
