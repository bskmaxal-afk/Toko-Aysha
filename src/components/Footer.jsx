import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';
import { storeConfig } from '../data/storeConfig';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        backgroundColor: 'var(--color-editorial-footer)',
        color: '#FFFFFF',
        position: 'relative',
        marginTop: 'auto',
      }}
    >
      {/* Back-to-top square maroon anchor button (Matching Oriental Merchant bottom-right square ↑) */}
      <div className="container" style={{ position: 'relative' }}>
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          style={{
            position: 'absolute',
            right: 'var(--space-6)',
            top: '-42px',
            width: '42px',
            height: '42px',
            backgroundColor: 'var(--color-primary)',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '2px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
            transition: 'background-color 0.18s ease',
            zIndex: 5,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-primary-hover)')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-primary)')}
        >
          <ArrowUp size={18} strokeWidth={2.5} />
        </button>
      </div>

      {/* Main Charcoal Editorial Footer Content */}
      <div
        className="container"
        style={{
          paddingTop: '3.5rem',
          paddingBottom: '2.75rem',
        }}
      >
        <div
          className="editorial-footer-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 2fr',
            gap: 'var(--space-10)',
            alignItems: 'start',
          }}
        >
          {/* Left: Official Toko Aysha Seal Badge + Copyright */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.85rem',
                textDecoration: 'none',
                width: 'fit-content',
              }}
            >
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: '4px',
                  borderRadius: '4px',
                  border: '1.5px solid var(--color-accent)',
                  width: '58px',
                  height: '58px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.35)',
                }}
              >
                <img
                  src="/images/brand/logo.jpg"
                  alt="Toko Aysha Asian Market Logo"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-family-heading)',
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    display: 'block',
                    lineHeight: 1.1,
                  }}
                >
                  Toko Aysha
                </span>
                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#FDE68A',
                  }}
                >
                  Asian Market • Athens
                </span>
              </div>
            </Link>

            <p
              style={{
                fontSize: '0.82rem',
                color: 'rgba(255, 255, 255, 0.68)',
                lineHeight: 1.6,
                maxWidth: '320px',
              }}
            >
              {storeConfig.businessType} • {storeConfig.certification}. Authentic Asian & Indonesian pantry staples in the heart of Athens.
            </p>

            <div style={{ fontSize: '0.76rem', color: 'rgba(255, 255, 255, 0.55)' }}>
              © {new Date().getFullYear()} {storeConfig.storeName}. All rights reserved.
            </div>
          </div>

          {/* Right: Clean 3-Column x 2-Row Editorial Link Matrix + Store Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div
              className="editorial-footer-links"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(130px, 1fr))',
                gap: '1.25rem 2rem',
              }}
            >
              <Link
                to="/visit-us"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#FFFFFF',
                }}
              >
                <MapPin size={15} style={{ color: '#FDE68A' }} />
                <span>Athens Flagship</span>
              </Link>

              <Link to="/products" style={{ fontSize: '0.9rem', fontWeight: 600, color: '#FFFFFF' }}>
                Our Products
              </Link>

              <Link to="/about" style={{ fontSize: '0.9rem', fontWeight: 600, color: '#FFFFFF' }}>
                About Us
              </Link>

              <Link to="/visit-us#inquiry" style={{ fontSize: '0.9rem', fontWeight: 600, color: '#FFFFFF' }}>
                Contact Us
              </Link>

              <Link to="/brands" style={{ fontSize: '0.9rem', fontWeight: 600, color: '#FFFFFF' }}>
                Our Brands
              </Link>

              <Link to="/wholesale" style={{ fontSize: '0.9rem', fontWeight: 600, color: '#FFFFFF' }}>
                Wholesale & Partnering
              </Link>
            </div>

            {/* Verified Physical Store Bar */}
            <div
              style={{
                paddingTop: '1.25rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '1.25rem 2rem',
                fontSize: '0.8rem',
                color: 'rgba(255, 255, 255, 0.78)',
              }}
            >
              <a
                href={storeConfig.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'rgba(255, 255, 255, 0.85)' }}
              >
                <MapPin size={14} style={{ color: '#FDE68A' }} />
                <span>
                  {storeConfig.location.addressLine1}, {storeConfig.location.postalCode} {storeConfig.location.city},{' '}
                  {storeConfig.location.country}
                </span>
              </a>

              <a
                href={`tel:${storeConfig.contact.phone.replace(/[^+\d]/g, '')}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'rgba(255, 255, 255, 0.85)' }}
              >
                <Phone size={14} style={{ color: '#FDE68A' }} />
                <span>{storeConfig.contact.phone}</span>
              </a>

              <a
                href={`mailto:${storeConfig.contact.email}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'rgba(255, 255, 255, 0.85)' }}
              >
                <Mail size={14} style={{ color: '#FDE68A' }} />
                <span>{storeConfig.contact.email}</span>
              </a>

              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#86EFAC', fontWeight: 600 }}>
                <ShieldCheck size={14} />
                <span>{storeConfig.certification}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .editorial-footer-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .editorial-footer-links {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </footer>
  );
}
