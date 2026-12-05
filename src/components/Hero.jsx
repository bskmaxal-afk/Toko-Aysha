import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowDown, ArrowRight, ShieldCheck, Store, MapPin } from 'lucide-react';
import { storeConfig } from '../data/storeConfig';

export default function Hero({ products = [] }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  // Pick real sample products from active catalog for slides 2 & 3
  const slideShowcase = useMemo(() => {
    const findImg = (kw, fallback) => {
      const match = products.find(
        (p) =>
          p.image &&
          (p.name.toLowerCase().includes(kw) || p.brand.toLowerCase().includes(kw))
      );
      return match ? match.image : fallback;
    };

    return {
      indomie: findImg('indomie', '/images/products/indomie-mi-goreng-original.jpg'),
      abc: findImg('abc', '/images/products/abc-kecap-manis-botol-600ml.jpg'),
      bango: findImg('bango', '/images/products/bango-kecap-manis-refill-550ml.jpg'),
      buldak: findImg('buldak', '/images/products/samyang-buldak-original.jpg'),
      shin: findImg('shin', '/images/products/nongshim-shin-ramyun-pack.jpg'),
      aroy: findImg('aroy', '/images/products/aroy-d-coconut-milk-400ml.jpg'),
    };
  }, [products]);

  const slides = [
    {
      id: 'specialist',
      eyebrow: `${storeConfig.location.city}, ${storeConfig.location.country} • ${storeConfig.certification}`,
      headline: 'Toko Aysha, Your Asian Food Specialist',
      description:
        'From authentic Indonesian pantry staples to Korean ramyun, Thai curry pastes, and daily Asian essentials — serving households, communities, and wholesale partners across Athens.',
      ctaText: 'Explore Catalog',
      ctaLink: '/products',
      secondaryText: 'Wholesale & Retail',
      secondaryLink: '/wholesale',
      type: 'banner',
    },
    {
      id: 'indonesian',
      eyebrow: 'Direct Indonesian Favorites',
      headline: 'The Authentic Flavors of Indonesia',
      description:
        'Discover beloved national staples including Indomie Mi Goreng, ABC Sweet Soy & Sambal sauces, Bango Kecap Manis, and crispy traditional snacks.',
      ctaText: 'Shop Indonesia',
      ctaLink: '/products?origin=Indonesia',
      secondaryText: 'Our Brands',
      secondaryLink: '/brands',
      type: 'trio',
      items: [
        { img: slideShowcase.indomie, label: 'Indomie Noodles' },
        { img: slideShowcase.abc, label: 'ABC Sauces' },
        { img: slideShowcase.bango, label: 'Bango Kecap Manis' },
      ],
    },
    {
      id: 'pan-asian',
      eyebrow: 'Pan-Asian Imports • Korea, Thailand & China',
      headline: 'Pan-Asian Kitchen Essentials',
      description:
        'Stock your kitchen or restaurant with fiery Samyang Buldak noodles, Nongshim Shin Ramyun, pure Aroy-D Thai coconut milk, and authentic stir-fry condiments.',
      ctaText: 'Asian Imports',
      ctaLink: '/products?origin=imported',
      secondaryText: 'Visit Store',
      secondaryLink: '/visit-us',
      type: 'trio',
      items: [
        { img: slideShowcase.buldak, label: 'Samyang Buldak' },
        { img: slideShowcase.shin, label: 'Nongshim Shin Ramyun' },
        { img: slideShowcase.aroy, label: 'Aroy-D Thai Essentials' },
      ],
    },
  ];

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const current = slides[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };
  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      className="editorial-dark-bg"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '3.25rem',
        paddingBottom: 0,
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          className="hero-editorial-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.1fr',
            alignItems: 'center',
            gap: 'var(--space-10)',
            paddingBottom: '3.25rem',
            minHeight: '440px',
          }}
        >
          {/* Left Column: Editorial Headline, Copy, Primary Rounded Maroon CTA */}
          <div style={{ animation: 'fadeIn 0.35s ease' }} key={current.id}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.73rem',
                fontWeight: 800,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#FDE68A',
                marginBottom: '0.9rem',
              }}
            >
              <ShieldCheck size={14} />
              <span>{current.eyebrow}</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.15rem, 4vw, 3.25rem)',
                fontWeight: 800,
                color: '#FFFFFF',
                lineHeight: 1.12,
                marginBottom: '1.25rem',
                letterSpacing: '-0.025em',
              }}
            >
              {current.headline}
            </h1>

            <p
              style={{
                fontSize: 'clamp(0.98rem, 1.35vw, 1.08rem)',
                color: 'rgba(255, 255, 255, 0.86)',
                lineHeight: 1.65,
                maxWidth: '490px',
                marginBottom: '2rem',
              }}
            >
              {current.description}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.9rem' }}>
              <Link
                to={current.ctaLink}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  backgroundColor: 'var(--color-primary)',
                  color: '#FFFFFF',
                  padding: '0.85rem 1.85rem',
                  borderRadius: '6px',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  boxShadow: '0 6px 20px rgba(123, 17, 26, 0.45)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-primary-hover)';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-primary)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span>{current.ctaText}</span>
                <ArrowRight size={17} />
              </Link>

              <Link
                to={current.secondaryLink}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  color: '#FFFFFF',
                  padding: '0.82rem 1.45rem',
                  borderRadius: '6px',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.16)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                }}
              >
                <Store size={16} style={{ color: '#FDE68A' }} />
                <span>{current.secondaryText}</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Synchronized Toko Aysha Banner or Editorial Product Showcase */}
          <div style={{ position: 'relative' }}>
            {current.type === 'banner' ? (
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: '0.65rem',
                  borderRadius: '3px',
                  border: '2px solid rgba(154, 111, 36, 0.65)',
                  boxShadow: '0 22px 48px rgba(0, 0, 0, 0.45)',
                  position: 'relative',
                }}
              >
                <img
                  src="/images/brand/banner.jpg"
                  alt="Toko Aysha Asian Market Official Store Banner — Knosou 11, Athens"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    borderRadius: '2px',
                  }}
                />
                <div
                  style={{
                    marginTop: '0.55rem',
                    paddingTop: '0.5rem',
                    borderTop: '1px solid var(--color-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    color: 'var(--color-primary)',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <MapPin size={14} />
                    {storeConfig.location.addressLine1}, {storeConfig.location.postalCode}{' '}
                    {storeConfig.location.city}
                  </span>
                  <span style={{ color: 'var(--color-accent)' }}>
                    Χονδρική & Λιανική • Wholesale & Retail
                  </span>
                </div>
              </div>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '0.85rem',
                  alignItems: 'end',
                }}
              >
                {current.items.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '3px',
                      padding: '0.75rem',
                      boxShadow: '0 18px 36px rgba(0, 0, 0, 0.35)',
                      borderBottom: '3px solid var(--color-primary)',
                      textAlign: 'center',
                      transform: idx === 1 ? 'translateY(-12px)' : 'none',
                    }}
                  >
                    <div
                      style={{
                        aspectRatio: '1/1',
                        overflow: 'hidden',
                        marginBottom: '0.55rem',
                        backgroundColor: '#FAF8F5',
                      }}
                    >
                      <img
                        src={item.img}
                        alt={item.label}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain',
                        }}
                      />
                    </div>
                    <div
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        color: 'var(--color-text-main)',
                        lineHeight: 1.25,
                      }}
                    >
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right-Edge Vertical Slide Arrows (Matching Oriental Merchant Hero Controls) */}
      <div
        className="hero-vertical-arrows"
        style={{
          position: 'absolute',
          right: '1.5rem',
          top: '48%',
          transform: 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          zIndex: 5,
        }}
      >
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous hero slide"
          style={{
            background: 'none',
            border: 'none',
            color: 'rgba(255, 255, 255, 0.72)',
            cursor: 'pointer',
            padding: '0.25rem',
            transition: 'color 0.15s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)')}
        >
          <ArrowUp size={20} />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next hero slide"
          style={{
            background: 'none',
            border: 'none',
            color: 'rgba(255, 255, 255, 0.72)',
            cursor: 'pointer',
            padding: '0.25rem',
            transition: 'color 0.15s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)')}
        >
          <ArrowDown size={20} />
        </button>
      </div>

      {/* Warm Wooden Foreground Ledge + Centered Carousel Dots */}
      <div
        className="editorial-wood-ledge"
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', zIndex: 3 }}>
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                backgroundColor: activeSlide === idx ? 'var(--color-primary)' : '#FFFFFF',
                boxShadow: '0 1px 4px rgba(0, 0, 0, 0.35)',
                transform: activeSlide === idx ? 'scale(1.15)' : 'scale(1)',
                transition: 'all 0.2s ease',
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-editorial-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            padding-bottom: 2.5rem !important;
          }
          .hero-vertical-arrows {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
