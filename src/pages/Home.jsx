import React, { useState, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Store,
  Globe2,
  Handshake,
} from 'lucide-react';
import Hero from '../components/Hero';
import CategoryGrid from '../components/CategoryGrid';
import ProductDetailModal from '../components/ProductDetailModal';
import StoreInfo from '../components/StoreInfo';
import ProductImage from '../components/ProductImage';
import { useCatalogData } from '../hooks/useCatalogData';
import { extractBrandsFromProducts } from '../utils/brandUtils';
import { getCountryFlag } from '../utils/countryFlags';
import { storeConfig } from '../data/storeConfig';

export default function Home() {
  const { products, categories, loading } = useCatalogData();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [featuredPage, setFeaturedPage] = useState(0);
  const brandTrackRef = useRef(null);

  // Extract real dynamic brands from Toko Aysha's active product catalog
  const brands = useMemo(() => extractBrandsFromProducts(products), [products]);

  // Pick featured items (fallback gracefully to first items if none marked featured)
  const featuredProducts = useMemo(() => {
    const flagged = products.filter((p) => p.featured);
    const pool = flagged.length >= 6 ? flagged : products;
    return pool.slice(0, 12);
  }, [products]);

  // 3-column pagination for Featured Products carousel (matching Oriental Merchant's 3-col showcase)
  const itemsPerView = 3;
  const maxFeaturedPage = Math.max(0, Math.ceil(featuredProducts.length / itemsPerView) - 1);
  const currentFeaturedSlice = featuredProducts.slice(
    featuredPage * itemsPerView,
    featuredPage * itemsPerView + itemsPerView
  );

  // Origin breakdown from live catalog
  const regionStats = useMemo(() => {
    const map = {
      Indonesia: { count: 0, tagline: 'Indomie, Bango, ABC Sambal & Kerupuk' },
      'South Korea': { count: 0, tagline: 'Samyang Buldak, Shin Ramyun & Chapagetti' },
      Thailand: { count: 0, tagline: 'Aroy-D Coconut Milk, Sriracha & Wai Wai' },
      China: { count: 0, tagline: 'Longkou Vermicelli & Culinary Staples' },
    };

    products.forEach((p) => {
      const orig = (p.origin || '').toLowerCase();
      if (orig.includes('indonesia')) map.Indonesia.count += 1;
      else if (orig.includes('korea')) map['South Korea'].count += 1;
      else if (orig.includes('thai')) map.Thailand.count += 1;
      else if (orig.includes('china')) map.China.count += 1;
    });

    return [
      { id: 'Indonesia', name: 'Indonesian Favorites', flag: '🇮🇩', ...map.Indonesia },
      { id: 'South Korea', name: 'Korean Ramyun & Noodles', flag: '🇰🇷', ...map['South Korea'] },
      { id: 'Thailand', name: 'Thai Essentials & Sauces', flag: '🇹🇭', ...map.Thailand },
      { id: 'China', name: 'Chinese Pantry & Vermicelli', flag: '🇨🇳', ...map.China },
    ];
  }, [products]);

  const scrollBrandsTrack = (dir) => {
    if (!brandTrackRef.current) return;
    brandTrackRef.current.scrollBy({
      left: dir * 560,
      behavior: 'smooth',
    });
  };

  return (
    <div className="home-page">
      {/* 1. Dark Editorial Hero Slider with Synchronized Official Banner & Wood Ledge */}
      <Hero products={products} />

      {/* 2. "Our Brands" Section (Cool Light Gray Canvas + Square White Brand Tiles + < > Arrows) */}
      <section className="editorial-brands-bg" style={{ padding: '4.5rem 0' }}>
        <div className="container">
          <h2
            style={{
              textAlign: 'center',
              fontSize: 'clamp(1.75rem, 3vw, 2.3rem)',
              fontWeight: 800,
              color: 'var(--color-text-main)',
              marginBottom: '2.5rem',
            }}
          >
            Our Brands
          </h2>

          {/* Horizontal Carousel Strip */}
          <div
            ref={brandTrackRef}
            className="brands-carousel-track"
            style={{
              display: 'flex',
              gap: '1.35rem',
              overflowX: 'auto',
              scrollBehavior: 'smooth',
              paddingBottom: '0.75rem',
              scrollbarWidth: 'none',
            }}
          >
            {brands.slice(0, 18).map((brand) => (
              <Link
                key={brand.name}
                to={`/products?brand=${encodeURIComponent(brand.name)}`}
                className="editorial-tile"
                style={{
                  minWidth: '215px',
                  width: '215px',
                  height: '215px',
                  flexShrink: 0,
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  textDecoration: 'none',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  <span>{brand.flag} {brand.origin}</span>
                  <span style={{ color: 'var(--color-primary)' }}>{brand.productCount} items</span>
                </div>

                {/* Brand Typographic Emblem + Sample Thumb */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.45rem',
                    flex: 1,
                  }}
                >
                  {brand.sampleImages[0] && (
                    <img
                      src={brand.sampleImages[0]}
                      alt={brand.name}
                      style={{
                        width: '68px',
                        height: '68px',
                        objectFit: 'contain',
                      }}
                      loading="lazy"
                    />
                  )}
                  <div
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 800,
                      color: brand.accent || 'var(--color-primary)',
                      letterSpacing: '-0.02em',
                      lineHeight: 1.15,
                    }}
                  >
                    {brand.name}
                  </div>
                </div>

                <div
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: 'var(--color-text-secondary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                  }}
                >
                  <span>Shop Brand</span>
                  <ArrowRight size={12} style={{ color: 'var(--color-primary)' }} />
                </div>
              </Link>
            ))}
          </div>

          {/* Bottom Row: View All Link + Circular < > Buttons matching Reference */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: '1.5rem',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <Link
              to="/brands"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.9rem',
                fontWeight: 700,
                color: 'var(--color-primary)',
              }}
            >
              <span>View All {brands.length} Brands</span>
              <ArrowRight size={16} />
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <button
                type="button"
                onClick={() => scrollBrandsTrack(-1)}
                aria-label="Scroll brands left"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(0, 0, 0, 0.08)',
                  color: 'var(--color-text-main)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
                }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollBrandsTrack(1)}
                aria-label="Scroll brands right"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(0, 0, 0, 0.08)',
                  color: 'var(--color-text-main)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. "Featured Products" Section (Marble Textured Background + 3-Col Showcase Cards + Side Chevrons) */}
      <section className="editorial-marble-bg" style={{ padding: '4.75rem 0', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <h2
            style={{
              textAlign: 'center',
              fontSize: 'clamp(1.75rem, 3vw, 2.3rem)',
              fontWeight: 800,
              color: 'var(--color-text-main)',
              marginBottom: '2.5rem',
            }}
          >
            Featured Products
          </h2>

          {loading && featuredProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--color-text-secondary)' }}>
              Loading featured Asian products...
            </div>
          ) : (
            <div
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
              }}
            >
              {/* Left Chevron */}
              <button
                type="button"
                onClick={() => setFeaturedPage((p) => (p <= 0 ? maxFeaturedPage : p - 1))}
                aria-label="Previous featured products"
                className="featured-side-arrow"
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-text-secondary)',
                  cursor: 'pointer',
                  padding: '0.5rem',
                  flexShrink: 0,
                }}
              >
                <ChevronLeft size={26} />
              </button>

              {/* 3-Column Sharp/Minimal White Showcase Cards matching Reference */}
              <div
                className="featured-three-col"
                style={{
                  flex: 1,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '1.75rem',
                }}
              >
                {currentFeaturedSlice.map((product) => (
                  <div
                    key={product.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedProduct(product)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProduct(product);
                      }
                    }}
                    className="editorial-tile"
                    style={{
                      padding: '1.75rem 1.5rem 2rem',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        maxWidth: '240px',
                        marginBottom: '1.25rem',
                      }}
                    >
                      <ProductImage product={product} aspectRatio="1/1" />
                    </div>

                    <div
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: 'var(--color-primary)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        marginBottom: '0.35rem',
                      }}
                    >
                      {getCountryFlag(product.origin)} {product.brand}
                    </div>

                    <h3
                      style={{
                        fontSize: '1.08rem',
                        fontWeight: 800,
                        color: 'var(--color-text-main)',
                        lineHeight: 1.3,
                        marginBottom: '0.3rem',
                      }}
                    >
                      {product.name}
                    </h3>

                    {product.packageSize && (
                      <div
                        style={{
                          fontSize: '0.95rem',
                          fontWeight: 700,
                          color: 'var(--color-text-secondary)',
                        }}
                      >
                        {product.packageSize}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Right Chevron */}
              <button
                type="button"
                onClick={() => setFeaturedPage((p) => (p >= maxFeaturedPage ? 0 : p + 1))}
                aria-label="Next featured products"
                className="featured-side-arrow"
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-text-secondary)',
                  cursor: 'pointer',
                  padding: '0.5rem',
                  flexShrink: 0,
                }}
              >
                <ChevronRight size={26} />
              </button>
            </div>
          )}

          {/* Centered Explore Full Catalog CTA */}
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link
              to="/products"
              className="btn btn-primary"
              style={{
                borderRadius: '4px',
                padding: '0.85rem 2rem',
                fontSize: '0.92rem',
              }}
            >
              <span>Browse Full Catalog ({products.length} Products)</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Browse by Grocery Aisle & Pan-Asian Origin */}
      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '2rem',
            }}
          >
            <div>
              <span className="eyebrow">Supermarket Categories</span>
              <h2 style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.2rem)', fontWeight: 800 }}>
                Explore Our Aisles
              </h2>
            </div>
            <Link
              to="/products"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.9rem',
                fontWeight: 700,
                color: 'var(--color-primary)',
              }}
            >
              <span>All Categories</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <CategoryGrid products={products} />

          {/* Pan-Asian Regional Origins Bar */}
          <div style={{ marginTop: '3.5rem', paddingTop: '2.5rem', borderTop: '1px solid var(--color-border)' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1.5rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Globe2 size={20} style={{ color: 'var(--color-primary)' }} />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Shop by Regional Origin</h3>
              </div>
              <Link
                to="/products?origin=imported"
                style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--color-primary)' }}
              >
                Explore All Asian Imports →
              </Link>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                gap: '1rem',
              }}
            >
              {regionStats.map((reg) => (
                <Link
                  key={reg.id}
                  to={`/products?origin=${encodeURIComponent(reg.id)}`}
                  className="editorial-tile"
                  style={{
                    padding: '1.25rem',
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.6rem',
                    borderTop: '3px solid var(--color-primary)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '1.75rem' }}>{reg.flag}</span>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: 'var(--color-primary)',
                        backgroundColor: 'var(--color-primary-light)',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '2px',
                      }}
                    >
                      {reg.count} items
                    </span>
                  </div>
                  <div>
                    <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-text-main)' }}>
                      {reg.name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)', marginTop: '0.2rem' }}>
                      {reg.tagline}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Wholesale & Retail / Partnering Editorial Split (Inspired by Oriental Merchant Partnering Page) */}
      <section
        className="section"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderTop: '1px solid var(--color-border)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div className="container">
          <div
            className="editorial-split-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 'var(--space-10)',
              alignItems: 'center',
            }}
          >
            {/* Left Editorial Narrative */}
            <div>
              <span className="eyebrow">Wholesale & Retail Sales • Χονδρική & Λιανική Πώληση</span>
              <h2
                style={{
                  fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
                  fontWeight: 800,
                  marginBottom: '1rem',
                  lineHeight: 1.2,
                }}
              >
                Trusted Asian Supply in the Heart of Athens
              </h2>
              <p
                style={{
                  fontSize: '0.98rem',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.7,
                  marginBottom: '1.25rem',
                }}
              >
                Whether you are shopping for authentic family meals at home or sourcing carton quantities for restaurants, catering kitchens, and neighborhood shops across Greece, Toko Aysha delivers verified quality directly from Indonesia, South Korea, Thailand, and China.
              </p>

              {/* Framed Banner Miniature */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: '0.45rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: '3px',
                  boxShadow: 'var(--shadow-sm)',
                  marginBottom: '1.5rem',
                }}
              >
                <img
                  src="/images/brand/banner.jpg"
                  alt="Toko Aysha Official Store Banner"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <Link
                  to="/wholesale"
                  className="btn btn-primary"
                  style={{ borderRadius: '4px' }}
                >
                  <Handshake size={17} />
                  <span>Wholesale & Partnering</span>
                </Link>
                <Link
                  to="/about"
                  className="btn btn-secondary"
                  style={{ borderRadius: '4px' }}
                >
                  <span>Our Company Story</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Right Shaded Editorial Feature Box (Exact Oriental Merchant Callout Style) */}
            <div
              style={{
                backgroundColor: 'var(--color-editorial-box)',
                padding: '2.5rem 2.25rem',
                borderRadius: '3px',
                borderLeft: '4px solid var(--color-primary)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
              }}
            >
              {[
                {
                  title: 'Halal Indonesia Certified Selection',
                  desc: 'Dedicated sourcing of trusted Halal-certified sauces, noodles, seasonings, and packaged meals for peace of mind.',
                },
                {
                  title: 'Wholesale & Retail Readiness',
                  desc: 'Flexible purchasing from single pantry bottles to full carton boxes for restaurants, hotels, and Asian grocery partners.',
                },
                {
                  title: 'Authentic Regional Brands',
                  desc: `Over ${brands.length} respected Asian brands stocked consistently at our Amerikis Square store in Athens.`,
                },
                {
                  title: 'Responsive Local Support',
                  desc: `Direct phone (${storeConfig.contact.phone}), WhatsApp (${storeConfig.contact.whatsapp}), and email (${storeConfig.contact.email}) assistance.`,
                },
              ].map((pillar) => (
                <div key={pillar.title} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                  <CheckCircle2
                    size={20}
                    style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '2px' }}
                  />
                  <div>
                    <h3
                      style={{
                        fontSize: '1.02rem',
                        fontWeight: 800,
                        color: 'var(--color-text-main)',
                        marginBottom: '0.25rem',
                      }}
                    >
                      {pillar.title}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.55 }}>
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Store Location, Google Maps & Contact */}
      <section className="section" id="visit" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '2rem',
            }}
          >
            <div>
              <span className="eyebrow">Plan Your Visit</span>
              <h2 style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.2rem)', fontWeight: 800 }}>
                Visit Our Athens Store
              </h2>
            </div>
            <Link
              to="/visit-us"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.9rem',
                fontWeight: 700,
                color: 'var(--color-primary)',
              }}
            >
              <Store size={16} />
              <span>Store Guide & Inquiry Form</span>
            </Link>
          </div>

          <StoreInfo />
        </div>
      </section>

      {/* Product Detail Quick Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      <style>{`
        .brands-carousel-track::-webkit-scrollbar {
          display: none;
        }
        @media (max-width: 900px) {
          .featured-three-col {
            grid-template-columns: 1fr !important;
          }
          .editorial-split-grid {
            grid-template-columns: 1fr !important;
          }
          .featured-side-arrow {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
