import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * Oriental Merchant-inspired Dark Slate Editorial Page Header
 * Used across inner pages (/products, /brands, /about, /wholesale, /visit-us)
 * with consistent breadcrumb, centered title, and concise editorial subtitle.
 */
export default function PageHeader({ title, subtitle, breadcrumbs = [], eyebrow }) {
  return (
    <section
      className="editorial-dark-bg"
      style={{
        paddingTop: '1.5rem',
        paddingBottom: '3.75rem',
        borderBottom: '3px solid var(--color-primary)',
        position: 'relative',
      }}
    >
      <div className="container">
        {/* Top-left subtle white breadcrumb matching reference */}
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.4rem',
              fontSize: '0.78rem',
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.72)',
              marginBottom: '2.25rem',
            }}
          >
            <Link
              to="/"
              style={{ color: 'rgba(255, 255, 255, 0.78)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.78)')}
            >
              Home
            </Link>
            {breadcrumbs.map((item, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={idx}>
                  <ChevronRight size={12} style={{ opacity: 0.6 }} />
                  {isLast || !item.path ? (
                    <span style={{ color: '#FFFFFF', fontWeight: 700 }}>{item.label}</span>
                  ) : (
                    <Link
                      to={item.path}
                      style={{ color: 'rgba(255, 255, 255, 0.78)' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.78)')}
                    >
                      {item.label}
                    </Link>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        )}

        {/* Centered Editorial Heading */}
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto' }}>
          {eyebrow && (
            <div
              style={{
                display: 'inline-block',
                fontSize: '0.72rem',
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#FDE68A',
                marginBottom: '0.65rem',
              }}
            >
              {eyebrow}
            </div>
          )}

          <h1
            style={{
              fontSize: 'clamp(2rem, 4vw, 2.85rem)',
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.15,
              marginBottom: subtitle ? '1rem' : 0,
              letterSpacing: '-0.02em',
            }}
          >
            {title}
          </h1>

          {subtitle && (
            <p
              style={{
                fontSize: 'clamp(0.95rem, 1.4vw, 1.05rem)',
                color: 'rgba(255, 255, 255, 0.85)',
                lineHeight: 1.65,
                maxWidth: '680px',
                margin: '0 auto',
              }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
