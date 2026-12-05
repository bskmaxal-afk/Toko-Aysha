import { getCountryFlag } from './countryFlags';

/**
 * Curated brand highlights & authentic culinary stories for major Asian brands
 * carried at Toko Aysha Asian Market. Any additional brands from live inventory
 * automatically get crisp generated metadata.
 */
const BRAND_METADATA = {
  Indomie: {
    tagline: "Indonesia's Iconic Instant Noodles",
    description:
      "Beloved worldwide for Mi Goreng and regional Indonesian soup flavors, crafted with rich seasoning oils, sweet soy sauce, and crispy fried shallots.",
    accent: '#C71C22',
  },
  ABC: {
    tagline: 'Authentic Kecap Manis & Chili Sauces',
    description:
      'Founded in 1975, ABC leads Southeast Asian cooking sauces, sweet soy sauces (Kecap Manis), chili sambals, and refreshing tropical syrups.',
    accent: '#D62828',
  },
  Samyang: {
    tagline: 'Original Korean Buldak Ramen',
    description:
      'Famous globally for spicy stir-fried Korean Buldak chicken noodles in signature heat levels including Original, Carbonara, Cheese, and 2x Spicy.',
    accent: '#B91C1C',
  },
  Nongshim: {
    tagline: 'No.1 Korean Ramyun & Udon',
    description:
      "Maker of Shin Ramyun, Neoguri, and Chapagetti—crafted with chewy wheat noodles and deep slow-simmered broths.",
    accent: '#DC2626',
  },
  Bango: {
    tagline: 'Pure Black Soybean Kecap Manis',
    description:
      'Crafted since 1928 using select Mallika black soybeans and coconut palm sugar for thick, caramelized Indonesian sweet soy sauce.',
    accent: '#155E34',
  },
  'Aroy-D': {
    tagline: '100% Pure Thai Coconut Milk & Curries',
    description:
      'Trusted by chefs and home cooks for rich UHT Thai coconut milk, green/red/panang curry pastes, and tropical canned fruits.',
    accent: '#15803D',
  },
  'Mie Sedaap': {
    tagline: 'Rich Flavors & Crispy Garnish Noodles',
    description:
      'A favorite Indonesian instant noodle brand known for bold garlic-crispy fried noodles, Korean Spicy Chicken, and savory Soto broth.',
    accent: '#B45309',
  },
  Bamboe: {
    tagline: 'Traditional Indonesian Spice Pastes',
    description:
      'Convenient, authentic spice blends for Rendang, Soto Ayam, Rawon, Nasi Goreng, and classic Indonesian home cooking.',
    accent: '#9A6F24',
  },
  SariWangi: {
    tagline: "Indonesia's Classic Black Tea",
    description:
      'Aromatic pure black tea bags harvested from Indonesian tea estates, ideal for daily hot tea or sweet iced Es Teh Manis.',
    accent: '#1E40AF',
  },
  Marjan: {
    tagline: 'Iconic Indonesian Tropical Fruit Syrups',
    description:
      'Thick cane-sugar syrups in Coco Pandan, Lychee, Melon, and Passion Fruit flavors for desserts, es buah, and festive drinks.',
    accent: '#7B111A',
  },
  'Flying Goose': {
    tagline: 'Authentic Thai Sriracha Chili Sauces',
    description:
      'Made from sun-ripened Thai chilies and aromatic garlic, offering signature Sriracha squeeze bottles from mild mayo to extra garlic.',
    accent: '#B91C1C',
  },
  Kusuka: {
    tagline: 'Crispy Indonesian Cassava Chips',
    description:
      'Thinly sliced crunchy cassava root crisps seasoned with Original sea salt, Balado chili, Barbeque, and Grilled Cheese.',
    accent: '#166534',
  },
  Finna: {
    tagline: 'Prawn Crackers & Traditional Sambal',
    description:
      'Renowned for crispy ready-to-eat and cook-at-home Kerupuk Udang prawn crackers and authentic jar sambals.',
    accent: '#991B1B',
  },
  Indofood: {
    tagline: 'Everyday Indonesian Pantry Staples',
    description:
      'Produces sambals, Kecap Manis, instant noodles, and seasoning mixes trusted in Indonesian kitchens across generations.',
    accent: '#B91C1C',
  },
  'Indofood Racik': {
    tagline: 'Instant Indonesian Spice Mixes',
    description:
      'Pre-blended natural spices for Ayam Goreng, Rendang, Nasi Goreng, Sayur Asem, and Tempe—making authentic meals effortless.',
    accent: '#C2410C',
  },
  Kobe: {
    tagline: 'Crispy Batter Flours & Chili Powders',
    description:
      'Specializes in seasoned crispy frying flours (Tepung Bumbu), panko breadcrumbs, and fiery BonCabe chili sprinkles.',
    accent: '#D97706',
  },
  Kara: {
    tagline: 'Fresh Pressed Indonesian Coconut Cream',
    description:
      'Ultra-creamy UHT coconut cream and milk pressed from fresh Indonesian coconuts for curries, rendang, and desserts.',
    accent: '#1B6839',
  },
  'Kapal Api': {
    tagline: 'Bold Indonesian Roasted Ground Coffee',
    description:
      "Indonesia's classic Kopi Tubruk coffee blends roasted for deep aroma and rich dark crema.",
    accent: '#451A03',
  },
  'Luwak White Koffie': {
    tagline: 'Smooth Aromatic White Coffee',
    description:
      'Freeze-dried low-acid white coffee sachets available in Original, Less Sugar, and 3-Flavor caramel blends.',
    accent: '#78350F',
  },
  Sasa: {
    tagline: 'Tepung Bumbu & Umami Seasonings',
    description:
      'Kitchen essential for crispy seasoned fried chicken flours, coconut milk packs, and savory Indonesian seasonings.',
    accent: '#B91C1C',
  },
  Sosro: {
    tagline: 'Authentic Javanese Jasmine Tea',
    description:
      'Traditional Indonesian jasmine tea bags and ready-to-drink Teh Botol Sosro crafted from fragrant jasmine buds.',
    accent: '#7B111A',
  },
  'Tong Tji': {
    tagline: 'Heritage Tegal Jasmine Tea',
    description:
      'Premium Indonesian loose-leaf and bagged jasmine green/black teas crafted since 1938.',
    accent: '#15803D',
  },
  'Dua Kelinci': {
    tagline: 'Crunchy Coated Peanuts & Snacks',
    description:
      'Iconic Indonesian garlic-seasoned oven peanuts (Sukro Oven) and classic roasted skin peanuts.',
    accent: '#B91C1C',
  },
  'Wai Wai': {
    tagline: 'Thai Rice Noodles & Instant Classics',
    description:
      'Authentic Thai rice vermicelli (Bihoon) and instant Oriental-style noodles trusted for stir-fries and soups.',
    accent: '#991B1B',
  },
  'Longkou Dragon Brand': {
    tagline: 'Traditional Mung Bean Vermicelli',
    description:
      'Crystal-clear glass noodles ideal for Asian soups, spring rolls, stir-fries, and hotpots.',
    accent: '#1D4ED8',
  },
};

/**
 * Group published products into rich Brand records sorted by product count and popularity.
 */
export function extractBrandsFromProducts(products = []) {
  const brandMap = new Map();

  for (const product of products) {
    const brandName = (product.brand || '').trim();
    if (!brandName) continue;

    if (!brandMap.has(brandName)) {
      const meta = BRAND_METADATA[brandName] || {};
      brandMap.set(brandName, {
        name: brandName,
        slug: brandName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        origin: product.origin || 'Asian Market',
        flag: product.countryFlag || getCountryFlag(product.origin),
        categories: new Set(),
        products: [],
        sampleImages: [],
        tagline: meta.tagline || `${product.origin || 'Asian'} Authentic Pantry Brand`,
        description:
          meta.description ||
          `Explore authentic ${brandName} products available on the shelves at Toko Aysha Asian Market in Athens — carefully selected for home cooks and wholesale buyers.`,
        accent: meta.accent || '#7B111A',
      });
    }

    const entry = brandMap.get(brandName);
    entry.products.push(product);
    if (product.categoryName) entry.categories.add(product.categoryName);
    if (product.image && entry.sampleImages.length < 3 && !entry.sampleImages.includes(product.image)) {
      entry.sampleImages.push(product.image);
    }
  }

  return Array.from(brandMap.values())
    .map((entry) => ({
      ...entry,
      productCount: entry.products.length,
      categories: Array.from(entry.categories),
    }))
    .sort((a, b) => {
      // Featured curated brands first, then by count desc, then alphabetical
      const aCurated = Boolean(BRAND_METADATA[a.name]);
      const bCurated = Boolean(BRAND_METADATA[b.name]);
      if (aCurated !== bCurated) return aCurated ? -1 : 1;
      if (b.productCount !== a.productCount) return b.productCount - a.productCount;
      return a.name.localeCompare(b.name);
    });
}
