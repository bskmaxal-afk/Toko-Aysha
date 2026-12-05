import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight, Package, Tag } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useCatalogData } from '../hooks/useCatalogData';
import { extractBrandsFromProducts } from '../utils/brandUtils';

export default function Brands() {
  const { products, loading } = useCatalogData();
  const [searchQuery, setSearchQuery] = useState('');
  const [originFilter, setOriginFilter] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState(null);

  const allBrands = useMemo(() => extractBrandsFromProducts(products), [products]);

  const filteredBrands = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allBrands.filter((b) => {
      const matchOrigin =
        originFilter === 'all' ||
        (originFilter === 'imported'
          ? !b.origin.toLowerCase().includes('indonesia')
          : b.origin.toLowerCase().includes(originFilter.toLowerCase()));
      const matchQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.tagline.toLowerCase().includes(q) ||
        b.origin.toLowerCase().includes(q);
      return matchOrigin && matchQuery;
    });
  }, [allBrands, searchQuery, originFilter]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSelectedBrand(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div className="brands-page" style={{ backgroundColor: 'var(--color-editorial-gray)', minHeight: '85vh' }}>
      {/* 1. Dark Textured Editorial Page Header matching /our-brands/ */}
      <PageHeader
        eyebrow="Trusted Asian Culinary Brands"
        title="Our Brands"
        subtitle="Key to authentic Asian cooking is using genuine regional ingredients. Discover the iconic Indonesian, Korean, Thai, and Pan-Asian food brands carried at Toko Aysha."
        breadcrumbs={[{ label: 'Our Brands' }]}
      />

      {/* 2. Signature Notched Filter Bar */}
      <div className="editorial-notch-bar" style={{ padding: '1.5rem 0' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '0.85rem',
              maxWidth: '900px',
              margin: '0 auto',
            }}
          >
            {/* Brand Search */}
            <div
              style={{
                flex: '1 1 280px',
                display: 'flex',
                alignItems: 'center',
                border: '1px solid rgba(255, 255, 255, 0.45)',
                borderRadius: '2px',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                paddingRight: '0.5rem',
              }}
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brands (e.g. Indomie, ABC, Samyang, Aroy-D)..."
                aria-label="Search brands"
                style={{
                  flex: 1,
                  padding: '0.72rem 1rem',
                  border: 'none',
                  background: 'transparent',
                  color: '#FFFFFF',
                  fontSize: '0.9rem',
                  outline: 'none',
                }}
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  style={{ background: 'none', border: 'none', color: '#FFFFFF', cursor: 'pointer' }}
                >
                  <X size={16} />
                </button>
              ) : (
                <Search size={17} style={{ color: 'rgba(255, 255, 255, 0.75)', marginRight: '0.35rem' }} />
              )}
            </div>

            {/* Region Filter Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {[
                { id: 'all', label: 'All Brands' },
                { id: 'Indonesia', label: '🇮🇩 Indonesia' },
                { id: 'South Korea', label: '🇰🇷 Korea' },
                { id: 'Thailand', label: '🇹🇭 Thailand' },
                { id: 'imported', label: '🥢 All Imports' },
              ].map((tab) => {
                const active = originFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setOriginFilter(tab.id)}
                    style={{
                      padding: '0.55rem 0.95rem',
                      borderRadius: '2px',
                      border: '1px solid rgba(255, 255, 255, 0.4)',
                      backgroundColor: active ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.08)',
                      color: '#FFFFFF',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Cool Gray Canvas with 4-Column Square White Brand Cards (Exact Reference Grid) */}
      <div className="container" style={{ paddingTop: '3.5rem', paddingBottom: '4.5rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.5rem',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}
        >
          <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
            Showing <strong>{filteredBrands.length}</strong> authentic brands • Click any brand to inspect items &amp; shop
          </p>
        </div>

        {loading && allBrands.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--color-text-secondary)' }}>
            Loading brand directory...
          </div>
        ) : filteredBrands.length === 0 ? (
          <div
            className="editorial-tile"
            style={{
              padding: '3rem',
              textAlign: 'center',
              maxWidth: '480px',
              margin: '2rem auto',
            }}
          >
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
              No Matching Brands
            </h3>
            <p style={{ fontSize: '0.9rem', marginBottom: '1.25rem' }}>
              Try clearing your search or switching the origin filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setOriginFilter('all');
              }}
              className="btn btn-primary btn-sm"
            >
              Reset Brand Filters
            </button>
          </div>
        ) : (
          <div
            className="brands-four-col-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1.75rem',
            }}
          >
            {filteredBrands.map((brand) => (
              <button
                key={brand.name}
                type="button"
                onClick={() => setSelectedBrand(brand)}
                className="editorial-tile"
                style={{
                  aspectRatio: '1/1',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  textAlign: 'center',
                  cursor: 'pointer',
                  width: '100%',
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
                  <span style={{ color: 'var(--color-primary)' }}>
                    {brand.productCount} {brand.productCount === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <div
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.6rem',
                  }}
                >
                  {brand.sampleImages[0] && (
                    <img
                      src={brand.sampleImages[0]}
                      alt={brand.name}
                      style={{ width: '88px', height: '88px', objectFit: 'contain' }}
                      loading="lazy"
                    />
                  )}
                  <div
                    style={{
                      fontSize: '1.2rem',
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
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {brand.tagline}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ====================================================================
          UPGRADED ORIENTAL MERCHANT BRAND MODAL (With Direct "View Products" CTA)
         ==================================================================== */}
      {selectedBrand && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedBrand.name}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(18, 15, 16, 0.7)',
            backdropFilter: 'blur(3px)',
            zIndex: 1100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--space-4)',
            animation: 'fadeIn 0.2s ease',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedBrand(null);
          }}
        >
          <div
            style={{
              backgroundColor: '#FFFFFF',
              maxWidth: '760px',
              width: '100%',
              borderRadius: '3px',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
              position: 'relative',
              padding: '2.5rem',
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedBrand(null)}
              aria-label="Close brand details"
              style={{
                position: 'absolute',
                top: '1.15rem',
                right: '1.15rem',
                background: 'none',
                border: 'none',
                color: 'var(--color-text-secondary)',
                cursor: 'pointer',
                padding: '0.25rem',
              }}
            >
              <X size={22} />
            </button>

            <div
              className="brand-modal-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: '0.9fr 1.35fr',
                gap: '2rem',
                alignItems: 'center',
              }}
            >
              {/* Left: Square Brand Showcase + Product Thumbs */}
              <div
                style={{
                  backgroundColor: 'var(--color-bg)',
                  border: '1px solid var(--color-border)',
                  padding: '1.5rem',
                  textAlign: 'center',
                  borderRadius: '3px',
                }}
              >
                {selectedBrand.sampleImages[0] && (
                  <img
                    src={selectedBrand.sampleImages[0]}
                    alt={selectedBrand.name}
                    style={{
                      width: '130px',
                      height: '130px',
                      objectFit: 'contain',
                      margin: '0 auto 1rem',
                    }}
                  />
                )}
                <div
                  style={{
                    fontSize: '1.35rem',
                    fontWeight: 800,
                    color: selectedBrand.accent || 'var(--color-primary)',
                  }}
                >
                  {selectedBrand.name}
                </div>
                <div
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: 'var(--color-text-secondary)',
                    marginTop: '0.25rem',
                  }}
                >
                  {selectedBrand.flag} {selectedBrand.origin}
                </div>
              </div>

              {/* Right: Story, Categories & Direct Filter Button */}
              <div>
                <h2
                  style={{
                    fontSize: '1.65rem',
                    fontWeight: 800,
                    color: 'var(--color-text-main)',
                    marginBottom: '0.35rem',
                  }}
                >
                  {selectedBrand.name}
                </h2>
                <div
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: 'var(--color-primary)',
                    marginBottom: '0.9rem',
                  }}
                >
                  {selectedBrand.tagline}
                </div>
                <p
                  style={{
                    fontSize: '0.92rem',
                    color: 'var(--color-text-secondary)',
                    lineHeight: 1.65,
                    marginBottom: '1.25rem',
                  }}
                >
                  &ldquo;{selectedBrand.description}&rdquo;
                </p>

                {/* Categories carried */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                  {selectedBrand.categories.map((cat) => (
                    <span
                      key={cat}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        backgroundColor: 'var(--color-bg)',
                        color: 'var(--color-text-main)',
                        border: '1px solid var(--color-border)',
                        padding: '0.25rem 0.65rem',
                        borderRadius: '2px',
                      }}
                    >
                      <Tag size={11} />
                      {cat}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/products?brand=${encodeURIComponent(selectedBrand.name)}`}
                  className="btn btn-primary"
                  style={{ borderRadius: '4px', width: '100%' }}
                >
                  <Package size={16} />
                  <span>
                    View {selectedBrand.productCount}{' '}
                    {selectedBrand.productCount === 1 ? 'Product' : 'Products'} from{' '}
                    {selectedBrand.name}
                  </span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) {
          .brands-four-col-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (max-width: 720px) {
          .brands-four-col-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1rem !important;
          }
          .brand-modal-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
