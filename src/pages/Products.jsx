import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ProductFilters from '../components/ProductFilters';
import ProductGrid from '../components/ProductGrid';
import ProductDetailModal from '../components/ProductDetailModal';
import { useCatalogData } from '../hooks/useCatalogData';

const ITEMS_PER_PAGE = 12;

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, categories, countries, loading } = useCatalogData();

  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [origin, setOrigin] = useState(searchParams.get('origin') || 'all');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') || 'all');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'featured');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Sync state with URL params
  useEffect(() => {
    setCategory(searchParams.get('category') || 'all');
    setOrigin(searchParams.get('origin') || 'all');
    setSearchQuery(searchParams.get('search') || '');
    setBrand(searchParams.get('brand') || 'all');
    setSortBy(searchParams.get('sort') || 'featured');
  }, [searchParams]);

  const updateUrlParams = (newParams) => {
    const updated = new URLSearchParams(searchParams);
    Object.entries(newParams).forEach(([key, value]) => {
      if (value && value !== 'all') {
        updated.set(key, value);
      } else {
        updated.delete(key);
      }
    });
    setSearchParams(updated, { replace: true });
  };

  const handleSelectCategory = (catId) => {
    setCategory(catId);
    setVisibleCount(ITEMS_PER_PAGE);
    updateUrlParams({ category: catId });
  };

  const handleSelectOrigin = (origId) => {
    setOrigin(origId);
    setVisibleCount(ITEMS_PER_PAGE);
    updateUrlParams({ origin: origId });
  };

  const handleSelectBrand = (brandName) => {
    setBrand(brandName);
    setVisibleCount(ITEMS_PER_PAGE);
    updateUrlParams({ brand: brandName });
  };

  const handleSelectSort = (sortOption) => {
    setSortBy(sortOption);
    updateUrlParams({ sort: sortOption });
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setVisibleCount(ITEMS_PER_PAGE);
    updateUrlParams({ search: query });
  };

  const handleResetFilters = () => {
    setCategory('all');
    setOrigin('all');
    setSearchQuery('');
    setBrand('all');
    setSortBy('featured');
    setVisibleCount(ITEMS_PER_PAGE);
    setSearchParams({}, { replace: true });
  };

  const availableBrands = useMemo(() => {
    let pool = products;
    if (category !== 'all') {
      pool = pool.filter((p) => p.category === category);
    }
    if (origin !== 'all') {
      if (origin.toLowerCase() === 'imported' || origin.toLowerCase() === 'non-indonesia') {
        pool = pool.filter((p) => p.origin && !p.origin.toLowerCase().includes('indonesia'));
      } else if (origin.toLowerCase() === 'indonesia') {
        pool = pool.filter((p) => p.origin && p.origin.toLowerCase().includes('indonesia'));
      } else {
        pool = pool.filter((p) => p.origin && p.origin.toLowerCase().includes(origin.toLowerCase()));
      }
    }
    return [...new Set(pool.map((p) => p.brand).filter(Boolean))].sort();
  }, [products, category, origin]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((item) => {
        let matchOrigin = true;
        if (origin !== 'all') {
          if (origin.toLowerCase() === 'imported' || origin.toLowerCase() === 'non-indonesia') {
            matchOrigin = Boolean(item.origin && !item.origin.toLowerCase().includes('indonesia'));
          } else if (origin.toLowerCase() === 'indonesia') {
            matchOrigin = Boolean(item.origin && item.origin.toLowerCase().includes('indonesia'));
          } else {
            matchOrigin = Boolean(item.origin && item.origin.toLowerCase().includes(origin.toLowerCase()));
          }
        }

        const matchCategory = category === 'all' || item.category === category;
        const matchBrand = brand === 'all' || item.brand.toLowerCase() === brand.toLowerCase();

        const q = searchQuery.toLowerCase().trim();
        const matchSearch =
          !q ||
          (item.name && item.name.toLowerCase().includes(q)) ||
          (item.brand && item.brand.toLowerCase().includes(q)) ||
          (item.variant && item.variant.toLowerCase().includes(q)) ||
          (item.description && item.description.toLowerCase().includes(q)) ||
          (item.origin && item.origin.toLowerCase().includes(q)) ||
          (item.packageSize && item.packageSize.toLowerCase().includes(q));

        return matchOrigin && matchCategory && matchBrand && matchSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'featured') {
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        }
        if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
        if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
        if (sortBy === 'brand') return a.brand.localeCompare(b.brand);
        return 0;
      });
  }, [products, category, origin, brand, searchQuery, sortBy]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;
  const currentCategoryObj = categories.find((c) => c.id === category);
  const hasActiveFilters =
    category !== 'all' || origin !== 'all' || brand !== 'all' || Boolean(searchQuery.trim());

  const getPageTitle = () => {
    if (brand !== 'all') return `${brand} Products`;
    if (currentCategoryObj && origin !== 'all') {
      const origLabel = origin === 'imported' ? 'Asian Imports' : origin;
      return `${currentCategoryObj.name} — ${origLabel}`;
    }
    if (currentCategoryObj) return currentCategoryObj.name;
    if (origin === 'imported') return 'Asian Market Imports';
    if (origin === 'Indonesia') return 'Indonesian Groceries';
    if (origin !== 'all') return `${origin} Specialties`;
    return 'Asian Grocery Catalog';
  };

  const getPageDescription = () => {
    if (brand !== 'all') {
      return `Showing authentic ${brand} items available at Toko Aysha Asian Market in Athens.`;
    }
    if (currentCategoryObj && origin === 'imported') {
      return `Explore ${currentCategoryObj.name.toLowerCase()} imported from South Korea, Thailand, China, and across Asia.`;
    }
    if (currentCategoryObj) return currentCategoryObj.description;
    if (origin === 'imported') {
      return 'Explore our curated collection of authentic grocery favorites imported from South Korea, Thailand, China, and across Asia.';
    }
    if (origin === 'Indonesia') {
      return 'Discover authentic Indonesian favorites — from Indomie Mi Goreng and Sambal ABC to Bango sweet soy sauce and snacks.';
    }
    if (origin !== 'all') {
      return `Browse authentic grocery essentials and specialties from ${origin}.`;
    }
    return `Browse ${products.length} authentic Asian groceries, instant noodles, sauces, snacks, and cooking ingredients available for Wholesale & Retail in Athens.`;
  };

  const breadcrumbs = [
    { label: 'Products', path: '/products' },
    ...(origin !== 'all'
      ? [{ label: origin === 'imported' ? 'Asian Imports' : origin, path: `/products?origin=${origin}` }]
      : []),
    ...(currentCategoryObj ? [{ label: currentCategoryObj.name }] : []),
    ...(brand !== 'all' ? [{ label: brand }] : []),
  ];

  return (
    <div className="products-page" style={{ backgroundColor: '#FFFFFF', minHeight: '80vh' }}>
      {/* 1. Dark Editorial Page Header matching Oriental Merchant */}
      <PageHeader
        eyebrow="Wholesale & Retail • Χονδρική & Λιανική"
        title={getPageTitle()}
        subtitle={getPageDescription()}
        breadcrumbs={breadcrumbs}
      />

      {/* 2. Signature Downward-Notched Search & Sort Bar (Inspired by Oriental Merchant Search Results) */}
      <div className="editorial-notch-bar" style={{ padding: '1.85rem 0' }}>
        <div className="container">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch(searchQuery);
            }}
            className="notched-search-row"
            style={{
              display: 'flex',
              alignItems: 'stretch',
              justifyContent: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
              maxWidth: '880px',
              margin: '0 auto',
            }}
          >
            {/* Search Input Box */}
            <div
              style={{
                flex: '1 1 360px',
                display: 'flex',
                alignItems: 'stretch',
                border: '1px solid rgba(255, 255, 255, 0.45)',
                borderRadius: '2px',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                overflow: 'hidden',
              }}
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search product name, brand, origin, or flavor..."
                aria-label="Filter products by keyword"
                style={{
                  flex: 1,
                  padding: '0.78rem 1rem',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#FFFFFF',
                  fontSize: '0.92rem',
                  outline: 'none',
                }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearch('')}
                  aria-label="Clear search"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(255, 255, 255, 0.8)',
                    padding: '0 0.65rem',
                    cursor: 'pointer',
                  }}
                >
                  <X size={16} />
                </button>
              )}
              <button
                type="submit"
                aria-label="Search"
                style={{
                  width: '50px',
                  border: 'none',
                  backgroundColor: 'var(--color-primary)',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Search size={18} />
              </button>
            </div>

            {/* Sort Selector Box matching Reference */}
            <select
              value={sortBy}
              onChange={(e) => handleSelectSort(e.target.value)}
              aria-label="Sort products"
              style={{
                minWidth: '185px',
                padding: '0.78rem 1rem',
                border: '1px solid rgba(255, 255, 255, 0.45)',
                borderRadius: '2px',
                backgroundColor: 'rgba(0, 0, 0, 0.14)',
                color: '#FFFFFF',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
                outline: 'none',
              }}
            >
              <option value="featured" style={{ color: '#221819', backgroundColor: '#FFFFFF' }}>
                Sort: Featured Picks
              </option>
              <option value="name-asc" style={{ color: '#221819', backgroundColor: '#FFFFFF' }}>
                A - Z
              </option>
              <option value="name-desc" style={{ color: '#221819', backgroundColor: '#FFFFFF' }}>
                Z - A
              </option>
              <option value="brand" style={{ color: '#221819', backgroundColor: '#FFFFFF' }}>
                By Brand Name
              </option>
            </select>
          </form>
        </div>
      </div>

      {/* 3. Main Catalog Area */}
      <div className="container" style={{ paddingTop: '3.25rem', paddingBottom: '4.5rem' }}>
        <ProductFilters
          selectedCategory={category}
          onSelectCategory={handleSelectCategory}
          selectedOrigin={origin}
          onSelectOrigin={handleSelectOrigin}
          selectedBrand={brand}
          onSelectBrand={handleSelectBrand}
          sortBy={sortBy}
          onSelectSort={handleSelectSort}
          availableBrands={availableBrands}
          categoriesList={categories}
          originOptionsList={countries}
          totalCount={filteredProducts.length}
          onResetFilters={handleResetFilters}
          hasActiveFilters={hasActiveFilters}
        />

        <ProductGrid
          products={displayedProducts}
          onViewDetails={(product) => setSelectedProduct(product)}
          onResetFilters={handleResetFilters}
          loading={loading && products.length === 0}
        />

        {hasMore && (
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
              className="btn btn-primary"
              style={{
                borderRadius: '4px',
                padding: '0.85rem 2.25rem',
              }}
            >
              Load More Products ({filteredProducts.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
