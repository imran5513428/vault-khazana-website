/**
 * VAULT KHAZANA — AFFILIATE CATALOGUE
 *
 * Publishing rule:
 * A product must have a verified HTTPS affiliate URL and confirmed
 * eligible markets before it can appear in the public shop.
 *
 * Never enter estimated prices, unverified shipping claims or
 * ordinary retailer URLs as affiliate links.
 */

export const AFFILIATE_MARKETS = [
  {
    id: 'international',
    name: 'International',
    description: 'Products verified for selected international destinations.'
  },
  {
    id: 'usa',
    name: 'United States',
    currency: 'USD',
    symbol: '$'
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    currency: 'GBP',
    symbol: '£'
  },
  {
    id: 'europe',
    name: 'Europe',
    currency: 'EUR',
    symbol: '€'
  },
  {
    id: 'uae',
    name: 'United Arab Emirates',
    currency: 'AED',
    symbol: 'AED'
  },
  {
    id: 'saudi-arabia',
    name: 'Saudi Arabia',
    currency: 'SAR',
    symbol: 'SAR'
  },
  {
    id: 'pakistan',
    name: 'Pakistan',
    currency: 'PKR',
    symbol: 'Rs'
  }
];

export const AFFILIATE_CATEGORIES = [
  {
    id: 'home-appliances',
    slug: 'home-appliances',
    name: 'Home Appliances',
    description: 'Useful appliances and equipment for modern homes.',
    subcategories: [
      'Kitchen Appliances',
      'Coffee Machines',
      'Vacuum Cleaners',
      'Air Treatment',
      'Laundry Appliances'
    ]
  },
  {
    id: 'kitchen-gadgets',
    slug: 'kitchen-gadgets',
    name: 'Kitchen Gadgets',
    description: 'Practical kitchen tools and food preparation products.',
    subcategories: [
      'Choppers & Slicers',
      'Food Preparation',
      'Kitchen Utensils',
      'Cooking Accessories',
      'Storage Solutions'
    ]
  },
  {
    id: 'crockery-dining',
    slug: 'crockery-dining',
    name: 'Crockery & Dining',
    description: 'Tableware, serving collections and dining essentials.',
    subcategories: [
      'Dinner Sets',
      'Glassware',
      'Serving Sets',
      'Cookware',
      'Cutlery'
    ]
  },
  {
    id: 'electronics',
    slug: 'electronics',
    name: 'Electronics & Technology',
    description: 'Consumer electronics, smart devices and technology.',
    subcategories: [
      'Computers',
      'Audio & Speakers',
      'Smart Home',
      'Accessories',
      'Monitors'
    ]
  },
  {
    id: 'furniture-living',
    slug: 'furniture-living',
    name: 'Furniture & Home Living',
    description: 'Furniture, lighting, storage and home improvement.',
    subcategories: [
      'Home Furniture',
      'Office Furniture',
      'Lighting',
      'Home Décor',
      'Storage'
    ]
  },
  {
    id: 'business-equipment',
    slug: 'business-equipment',
    name: 'Business & Commercial Equipment',
    description: 'Equipment and tools for businesses and professionals.',
    subcategories: [
      'Restaurant Equipment',
      'Food Processing',
      'Printing Equipment',
      'Office Equipment',
      'Packaging Machinery'
    ]
  },
  {
    id: 'lifestyle',
    slug: 'lifestyle',
    name: 'Lifestyle & Everyday Products',
    description: 'Useful products for everyday life.',
    subcategories: [
      'Travel',
      'Fitness',
      'Personal Accessories',
      'Home Organization',
      'Outdoor'
    ]
  },
  {
    id: 'office-productivity',
    slug: 'office-productivity',
    name: 'Office & Productivity',
    description: 'Products that improve workspaces and productivity.',
    subcategories: [
      'Office Accessories',
      'Printers',
      'Desk Equipment',
      'Storage',
      'Workstation Accessories'
    ]
  },
  {
    id: 'travel-outdoors',
    slug: 'travel-outdoors',
    name: 'Travel & Outdoors',
    description: 'Practical equipment for travel and outdoor activities.',
    subcategories: [
      'Travel Accessories',
      'Camping',
      'Outdoor Equipment',
      'Luggage',
      'Outdoor Living'
    ]
  },
  {
    id: 'personal-care',
    slug: 'personal-care',
    name: 'Personal Care & Beauty',
    description: 'Everyday personal care and beauty equipment.',
    subcategories: [
      'Personal Care Devices',
      'Grooming',
      'Beauty Tools',
      'Accessories'
    ]
  },
  {
    id: 'pet-supplies',
    slug: 'pet-supplies',
    name: 'Pet Supplies',
    description: 'Useful products and accessories for pets.',
    subcategories: [
      'Pet Accessories',
      'Feeding',
      'Grooming',
      'Pet Travel'
    ]
  }
];

/**
 * ADD A PRODUCT ONLY AFTER VERIFYING:
 *
 * 1. The product exists and is available.
 * 2. The affiliate network generated the tracking URL.
 * 3. The retailer serves the selected markets.
 * 4. Product specifications and displayed price are checked.
 * 5. The product image is permitted for publisher use.
 *
 * Product structure:
 *
 * {
 *   id: 'unique-product-id',
 *   name: 'Product name',
 *   categoryId: 'electronics',
 *   subcategory: 'Accessories',
 *   retailer: 'Retailer name',
 *   affiliateNetwork: 'CJ',
 *   affiliateUrl: 'https://verified-tracking-link',
 *   imageUrl: 'https://permitted-product-image',
 *   description: 'Accurate product description.',
 *   priceLabel: '$49.99',
 *   priceNote: 'Price checked 31 December 2026.',
 *   shippingNote: 'Check delivery availability at retailer.',
 *   markets: ['usa', 'international'],
 *   featured: false,
 *   verified: true,
 *   lastChecked: '2026-12-31'
 * }
 *
 * Do not publish example or placeholder products.
 */

export const AFFILIATE_PRODUCTS = [];

export const getAffiliateCategoryBySlug = (slug) =>
  AFFILIATE_CATEGORIES.find(
    (category) => category.slug === slug
  ) || null;

export const getAffiliateCategoryById = (categoryId) =>
  AFFILIATE_CATEGORIES.find(
    (category) => category.id === categoryId
  ) || null;

export const getAffiliateProductById = (productId) =>
  AFFILIATE_PRODUCTS.find(
    (product) => product.id === productId
  ) || null;

export const getAffiliateProductBySlug = (slug) =>
  AFFILIATE_PRODUCTS.find(
    (product) => product.slug === slug
  ) || null;

export const hasValidAffiliateDestination = (product) => {
  if (!product || product.verified !== true) return false;

  if (
    typeof product.affiliateUrl !== 'string' ||
    !/^https:\/\//i.test(product.affiliateUrl)
  ) {
    return false;
  }

  try {
    const url = new URL(product.affiliateUrl);
    return Boolean(url.hostname && url.protocol === 'https:');
  } catch {
    return false;
  }
};

export const isValidAffiliateProduct = (product) => {
  return Boolean(
    product &&
    product.id &&
    product.name &&
    product.categoryId &&
    product.retailer &&
    Array.isArray(product.markets) &&
    product.markets.length > 0 &&
    hasValidAffiliateDestination(product)
  );
};

export const getAffiliateProductsByMarket = (marketId) =>
  AFFILIATE_PRODUCTS.filter(
    (product) =>
      isValidAffiliateProduct(product) &&
      (
        marketId === 'all' ||
        product.markets.includes(marketId)
      )
  );

export const getAffiliateProductsByCategory = (categoryId) =>
  AFFILIATE_PRODUCTS.filter(
    (product) =>
      isValidAffiliateProduct(product) &&
      product.categoryId === categoryId
  );

export const getAffiliateProductsForCategoryAndMarket = (
  categoryId,
  marketId
) =>
  AFFILIATE_PRODUCTS.filter(
    (product) =>
      isValidAffiliateProduct(product) &&
      product.categoryId === categoryId &&
      (
        marketId === 'all' ||
        product.markets.includes(marketId)
      )
  );

export const getFeaturedAffiliateProducts = (marketId) =>
  getAffiliateProductsByMarket(marketId).filter(
    (product) => product.featured === true
  );