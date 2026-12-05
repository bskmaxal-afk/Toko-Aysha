import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  Menu,
  X,
  ChevronDown,
  Phone,
  Mail,
  Clock,
  Navigation,
  Store,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { storeConfig } from '../data/storeConfig';
import { useCatalogData } from '../hooks/useCatalogData';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [searchOverlayOpen, setSearchOverlayOpen] = useState(false);
  const [storeModalOpen, setStoreModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  const searchInputRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { products } = useCatalogData();

  // Close overlays on navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    setAboutDropdownOpen(false);
    setSearchOverlayOpen(false);
    setStoreModalOpen(false);
  }, [location.pathname, location.search]);

  // Sticky elevation on scroll
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Focus search input when overlay opens & handle Escape
  useEffect(() => {
    if (searchOverlayOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setSearchOverlayOpen(false);
        setStoreModalOpen(false);
        setAboutDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [searchOverlayOpen]);

  // Instant suggestions inside search overlay
  const quickMatches = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          (p.origin && p.origin.toLowerCase().includes(q))
      )
      .slice(0, 5);
  }, [products, searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOverlayOpen(false);
    if (trimmed) {
      navigate(`/products?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
  };

  const isAboutActive =
    location.pathname.startsWith('/about') || location.pathname.startsWith('/wholesale');

  return (
    <>
      <header
        className="main-header editorial-dark-bg"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 90,
          borderBottom: isScrolled
            ? '1px solid rgba(154, 111, 36, 0.35)'
            : '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: isScrolled ? '0 8px 26px rgba(0, 0, 0, 0.38)' : 'none',
          transition: 'all var(--transition-normal)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: '82px',
              gap: 'var(--space-4)',
            }}
          >
            {/* Left: Rectangular Toko Aysha Seal Logo (Echoing Oriental Merchant Seal Stamp) */}
            <Link
              to="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                textDecoration: 'none',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: '3px',
                  borderRadius: '4px',
                  border: '1.5px solid var(--color-accent)',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '52px',
                  height: '52px',
                  flexShrink: 0,
                }}
              >
                <img
                  src="/images/brand/logo.jpg"
                  alt="Toko Aysha Asian Market Logo"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    display: 'block',
                  }}
                />
              </div>

              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-family-heading)',
                    fontSize: '1.3rem',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    letterSpacing: '-0.02em',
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
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: '#FDE68A',
                    display: 'block',
                    marginTop: '2px',
                  }}
                >
                  Asian Market
                </span>
              </div>
            </Link>

            {/* Right: Desktop Single-Row Navigation + Athens Store Pin + Search Icon */}
            <nav
              className="navbar-desktop-nav"
              aria-label="Main Navigation"
              style={{
                display: 'none',
                alignItems: 'center',
                gap: '1.75rem',
              }}
            >
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `editorial-nav-link ${isActive ? 'active' : ''}`
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `editorial-nav-link ${isActive ? 'active' : ''}`
                }
              >
                Products
              </NavLink>

              <NavLink
                to="/brands"
                className={({ isActive }) =>
                  `editorial-nav-link ${isActive ? 'active' : ''}`
                }
              >
                Our Brands
              </NavLink>

              {/* About Us / Wholesale Hover Dropdown (Matching Oriental Merchant Dropdown) */}
              <div
                style={{ position: 'relative' }}
                onMouseEnter={() => setAboutDropdownOpen(true)}
                onMouseLeave={() => setAboutDropdownOpen(false)}
              >
                <Link
                  to="/about"
                  className={`editorial-nav-link ${isAboutActive ? 'active' : ''}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                >
                  <span>About Us</span>
                  <ChevronDown size={14} style={{ opacity: 0.8 }} />
                </Link>

                {aboutDropdownOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '100%',
                      left: 0,
                      paddingTop: '0.45rem',
                      zIndex: 110,
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: '#FFFFFF',
                        minWidth: '235px',
                        borderRadius: '2px',
                        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.22)',
                        borderTop: '3px solid var(--color-primary)',
                        padding: '0.5rem 0',
                        animation: 'slideDownFade 0.16s ease',
                      }}
                    >
                      <Link
                        to="/about"
                        style={{
                          display: 'block',
                          padding: '0.7rem 1.25rem',
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          color: 'var(--color-text-main)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'var(--color-primary-light)';
                          e.currentTarget.style.color = 'var(--color-primary)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                          e.currentTarget.style.color = 'var(--color-text-main)';
                        }}
                      >
                        Our Company & Story
                      </Link>
                      <Link
                        to="/wholesale"
                        style={{
                          display: 'block',
                          padding: '0.7rem 1.25rem',
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          color: 'var(--color-text-main)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'var(--color-primary-light)';
                          e.currentTarget.style.color = 'var(--color-primary)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                          e.currentTarget.style.color = 'var(--color-text-main)';
                        }}
                      >
                        Wholesale & Partnering
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <NavLink
                to="/visit-us"
                className={({ isActive }) =>
                  `editorial-nav-link ${isActive ? 'active' : ''}`
                }
              >
                Visit & Contact Us
              </NavLink>

              {/* Store Location Quick Pin Button (Toko Aysha equivalent of OM Global) */}
              <button
                type="button"
                onClick={() => setStoreModalOpen(true)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.38rem',
                  background: 'rgba(255, 255, 255, 0.09)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  borderRadius: '4px',
                  padding: '0.4rem 0.8rem',
                  color: '#FFFFFF',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.18s ease',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-primary)';
                  e.currentTarget.style.borderColor = 'var(--color-primary)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.09)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.18)';
                }}
              >
                <MapPin size={15} style={{ color: '#FDE68A' }} />
                <span>Athens Store</span>
              </button>

              {/* Magnifying Glass Icon -> Opens Slide-Down Search Overlay */}
              <button
                type="button"
                onClick={() => setSearchOverlayOpen(true)}
                aria-label="Open product search"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  padding: '0.4rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%',
                  transition: 'background-color 0.18s ease',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = 'transparent')
                }
              >
                <Search size={19} strokeWidth={2.2} />
              </button>
            </nav>

            {/* Mobile Controls (Search Icon + Hamburger) */}
            <div className="navbar-mobile-controls" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={() => setSearchOverlayOpen(true)}
                aria-label="Search products"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '4px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <Search size={19} />
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '4px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div
            style={{
              backgroundColor: '#19171A',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              padding: 'var(--space-4)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.35rem',
            }}
          >
            {[
              { name: 'Home', path: '/' },
              { name: 'Products', path: '/products' },
              { name: 'Our Brands', path: '/brands' },
              { name: 'About Us', path: '/about' },
              { name: 'Wholesale & Partnering', path: '/wholesale' },
              { name: 'Visit & Contact Us', path: '/visit-us' },
            ].map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                style={({ isActive }) => ({
                  padding: '0.75rem 1rem',
                  borderRadius: '4px',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  color: '#FFFFFF',
                  backgroundColor: isActive ? 'var(--color-primary)' : 'transparent',
                  borderLeft: isActive ? '3px solid #FDE68A' : '3px solid transparent',
                })}
              >
                {item.name}
              </NavLink>
            ))}

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setStoreModalOpen(true);
              }}
              style={{
                marginTop: '0.5rem',
                padding: '0.75rem 1rem',
                borderRadius: '4px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                backgroundColor: 'rgba(255, 255, 255, 0.07)',
                color: '#FDE68A',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: 'pointer',
              }}
            >
              <MapPin size={16} />
              <span>Athens Store Quick Info</span>
            </button>
          </div>
        )}
      </header>

      {/* ====================================================================
          SLIDE-DOWN SEARCH OVERLAY (Inspired by Oriental Merchant Taupe Panel)
         ==================================================================== */}
      {searchOverlayOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search Toko Aysha catalog"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(18, 15, 16, 0.65)',
            backdropFilter: 'blur(3px)',
            zIndex: 1100,
            animation: 'fadeIn 0.18s ease',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOverlayOpen(false);
          }}
        >
          <div
            style={{
              backgroundColor: 'var(--color-editorial-taupe)',
              minHeight: '360px',
              padding: '3.5rem var(--space-4) 3rem',
              position: 'relative',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
              animation: 'slideDownFade 0.22s ease',
              borderBottom: '3px solid var(--color-primary)',
            }}
          >
            {/* Top-right white circular X close button */}
            <button
              type="button"
              onClick={() => setSearchOverlayOpen(false)}
              aria-label="Close search"
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '2rem',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                border: 'none',
                color: 'var(--color-text-main)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
              }}
            >
              <X size={20} />
            </button>

            <div className="container" style={{ maxWidth: '720px' }}>
              <h2
                style={{
                  textAlign: 'center',
                  color: '#FFFFFF',
                  fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
                  fontWeight: 800,
                  marginBottom: '1.75rem',
                }}
              >
                Search
              </h2>

              <form
                onSubmit={handleSearchSubmit}
                style={{
                  display: 'flex',
                  alignItems: 'stretch',
                  border: '1.5px solid rgba(255, 255, 255, 0.45)',
                  borderRadius: '2px',
                  overflow: 'hidden',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                }}
              >
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, brands, or flavors (e.g. Indomie, ABC, Samyang)..."
                  style={{
                    flex: 1,
                    padding: '0.95rem 1.25rem',
                    border: 'none',
                    backgroundColor: 'transparent',
                    color: '#FFFFFF',
                    fontSize: '1rem',
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  aria-label="Run search"
                  style={{
                    width: '62px',
                    border: 'none',
                    backgroundColor: 'var(--color-primary)',
                    color: '#FFFFFF',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Search size={20} />
                </button>
              </form>

              {/* Quick Suggestions or Popular Searches */}
              {quickMatches.length > 0 ? (
                <div
                  style={{
                    marginTop: '1rem',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '3px',
                    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.2)',
                    overflow: 'hidden',
                  }}
                >
                  {quickMatches.map((item) => (
                    <Link
                      key={item.id}
                      to={`/products/${item.id}`}
                      onClick={() => setSearchOverlayOpen(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.7rem 1rem',
                        borderBottom: '1px solid var(--color-border)',
                        color: 'var(--color-text-main)',
                        fontSize: '0.88rem',
                      }}
                    >
                      <div>
                        <strong style={{ color: 'var(--color-primary)' }}>{item.brand}</strong>{' '}
                        <span>— {item.name}</span>
                      </div>
                      <ArrowRight size={14} style={{ color: 'var(--color-text-secondary)' }} />
                    </Link>
                  ))}
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    style={{
                      width: '100%',
                      padding: '0.65rem',
                      backgroundColor: 'var(--color-bg)',
                      border: 'none',
                      color: 'var(--color-primary)',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                    }}
                  >
                    View all catalog results for &ldquo;{searchQuery.trim()}&rdquo;
                  </button>
                </div>
              ) : (
                <div
                  style={{
                    marginTop: '1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    color: 'rgba(255, 255, 255, 0.85)',
                    fontSize: '0.8rem',
                  }}
                >
                  <span>Popular:</span>
                  {['Indomie', 'ABC', 'Samyang', 'Bango', 'Aroy-D', 'Nongshim'].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setSearchOverlayOpen(false);
                        navigate(`/products?search=${encodeURIComponent(term)}`);
                      }}
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.14)',
                        border: '1px solid rgba(255, 255, 255, 0.28)',
                        color: '#FFFFFF',
                        padding: '0.25rem 0.7rem',
                        borderRadius: '2px',
                        fontSize: '0.76rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {term}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          ATHENS STORE QUICK-INFO MODAL (Localized equivalent of Location Popup)
         ==================================================================== */}
      {storeModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Toko Aysha Athens Store Information"
          className="editorial-dark-bg"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--space-6)',
            animation: 'fadeIn 0.2s ease',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setStoreModalOpen(false);
          }}
        >
          <button
            type="button"
            onClick={() => setStoreModalOpen(false)}
            aria-label="Close store dialog"
            style={{
              position: 'absolute',
              top: '1.75rem',
              right: '2rem',
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              border: 'none',
              color: 'var(--color-text-main)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.35)',
            }}
          >
            <X size={20} />
          </button>

          <div className="container" style={{ maxWidth: '920px' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#FDE68A',
                }}
              >
                Store Location & Services
              </span>
              <h2
                style={{
                  color: '#FFFFFF',
                  fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
                  fontWeight: 800,
                  marginTop: '0.4rem',
                  marginBottom: '0.5rem',
                }}
              >
                {storeConfig.storeName} — Athens, Greece
              </h2>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.95rem' }}>
                {storeConfig.businessType} • {storeConfig.certification}
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: 'var(--space-5)',
              }}
            >
              {/* Card 1: Physical Address */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '4px',
                  padding: '2rem 1.5rem',
                  textAlign: 'center',
                  color: 'var(--color-text-main)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-primary)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MapPin size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.4rem' }}>
                    Athens Flagship Store
                  </h3>
                  <p style={{ fontSize: '0.85rem', lineHeight: 1.5 }}>
                    {storeConfig.location.addressLine1}, {storeConfig.location.postalCode}{' '}
                    {storeConfig.location.city}
                    <br />
                    ({storeConfig.location.addressLine2})
                  </p>
                </div>
                <a
                  href={storeConfig.location.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                  style={{ borderRadius: '3px', width: '100%' }}
                >
                  <Navigation size={14} />
                  <span>Open Directions</span>
                </a>
              </div>

              {/* Card 2: Contact & Hours */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '4px',
                  padding: '2rem 1.5rem',
                  textAlign: 'center',
                  color: 'var(--color-text-main)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-primary)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Phone size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.4rem' }}>
                    Direct Contact
                  </h3>
                  <p style={{ fontSize: '0.85rem', lineHeight: 1.6 }}>
                    Tel: <strong>{storeConfig.contact.phone}</strong>
                    <br />
                    Mobile / WA: <strong>{storeConfig.contact.whatsapp}</strong>
                    <br />
                    Email: <strong>{storeConfig.contact.email}</strong>
                  </p>
                </div>
                <Link
                  to="/visit-us"
                  onClick={() => setStoreModalOpen(false)}
                  className="btn btn-outline btn-sm"
                  style={{ borderRadius: '3px', width: '100%' }}
                >
                  <Clock size={14} />
                  <span>Hours & Inquiry Form</span>
                </Link>
              </div>

              {/* Card 3: Wholesale & Retail */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '4px',
                  padding: '2rem 1.5rem',
                  textAlign: 'center',
                  color: 'var(--color-text-main)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-primary)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Store size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.4rem' }}>
                    Wholesale & Retail
                  </h3>
                  <p style={{ fontSize: '0.85rem', lineHeight: 1.5 }}>
                    Serving walk-in families, restaurants, and groceries across Greece with{' '}
                    <span style={{ color: 'var(--color-in-stock)', fontWeight: 700 }}>
                      <ShieldCheck size={13} style={{ display: 'inline', verticalAlign: 'middle' }} />{' '}
                      Halal Indonesia Certified
                    </span>{' '}
                    imports.
                  </p>
                </div>
                <Link
                  to="/wholesale"
                  onClick={() => setStoreModalOpen(false)}
                  className="btn btn-primary btn-sm"
                  style={{ borderRadius: '3px', width: '100%' }}
                >
                  <span>Wholesale & Partnering</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Responsive Rules */}
      <style>{`
        @media (min-width: 960px) {
          .navbar-desktop-nav {
            display: flex !important;
          }
          .navbar-mobile-controls {
            display: none !important;
          }
        }
        ::placeholder {
          color: rgba(255, 255, 255, 0.72);
        }
      `}</style>
    </>
  );
}
