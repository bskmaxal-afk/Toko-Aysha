import { useState, useEffect } from 'react';
import {
  getPublishedProducts,
  fetchPublishedProducts,
  fetchPublicCategories,
  fetchPublicCountries,
} from '../services/productService';
import { categories as defaultCategories } from '../data/categories';

// Simple in-memory cache so navigating between pages feels instantaneous
let cachedProducts = null;
let cachedCategories = null;
let cachedCountries = null;

/**
 * Shared hook to hydrate live published products, categories, and countries
 * from Supabase (or verified local fallback when offline/unconfigured).
 */
export function useCatalogData() {
  const [products, setProducts] = useState(() => cachedProducts || getPublishedProducts());
  const [categories, setCategories] = useState(() => cachedCategories || defaultCategories);
  const [countries, setCountries] = useState(() => cachedCountries || null);
  const [loading, setLoading] = useState(!cachedProducts);

  useEffect(() => {
    let active = true;

    Promise.all([
      fetchPublishedProducts(),
      fetchPublicCategories(),
      fetchPublicCountries(),
    ])
      .then(([prods, cats, ctrs]) => {
        if (!active) return;
        const safeProds = prods && prods.length > 0 ? prods : getPublishedProducts();
        cachedProducts = safeProds;
        setProducts(safeProds);

        if (cats && cats.length > 0) {
          cachedCategories = cats;
          setCategories(cats);
        }
        if (ctrs && ctrs.length > 0) {
          cachedCountries = ctrs;
          setCountries(ctrs);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { products, categories, countries, loading };
}
