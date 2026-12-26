/**
 * VAULT KHAZANA — AFFILIATE CATALOGUE
 *
 * Central data source for affiliate product discovery.
 *
 * IMPORTANT:
 * - Do not add unverified products.
 * - Do not invent prices, sellers or affiliate URLs.
 * - Add a product only after checking its retailer listing,
 *   destination availability and affiliate tracking link.
 * - Affiliate products are purchased directly from retailers.
 * - Existing packaging products continue using the local cart.
 */

export const AFFILIATE_MARKETS = [
  {
    id: 'pakistan',
    name: 'Pakistan',
    currency: 'PKR',
    currencySymbol: 'Rs',
    description: 'Products and retailers serving customers in Pakistan.'
  },
  {
    id: 'uae',
    name: 'United Arab Emirates',
    shortName: 'UAE',
    currency: 'AED',
    currencySymbol: 'AED',
    description: 'Shopping opportunities for customers in the UAE.'
  },
  {
    id: 'saudi-arabia',
    name: 'Saudi Arabia',
    shortName: 'Saudi Arabia',
    currency: 'SAR',
    currencySymbol: 'SAR',
    description: 'Shopping opportunities for customers in Saudi Arabia.'
  },
  {
    id: 'international',
    name: 'International',
    currency: 'USD',
    currencySymbol: '$',
    description: 'International retailers and eligible shipping destinations.'
  }
];

export const AFFILIATE_CATEGORIES = [
  {
    id: 'home-appliances',
    slug: 'home-appliances',
    name: 'Home Appliances',
    description:
      'Large and small home appliances, kitchen appliances and modern household equipment.',
    image: '/images/affiliate-home-appliances.jpg',
    subcategories: [
      'Refrigerators',
      'Washing Machines',
      'Dishwashers',
      'Air Conditioners',
      'Ovens & Microwaves',
      'Cooking Appliances',
      'Coffee Machines',
      'Vacuum Cleaners'
    ]
  },
  {
    id: 'crockery-dining',
    slug: 'crockery-dining',
    name: 'Crockery & Dining',
    description:
      'Dinner sets, tableware, serving collections, cookware and dining essentials.',
    image: '/images/affiliate-crockery-dining.jpg',
    subcategories: [
      'Dinner Sets',
      'Porcelain & Bone China',
      'Ceramic Crockery',
      'Glassware',
      'Serving Sets',
      'Cookware',
      'Cutlery',
      'Table Accessories'
    ]
  },
  {
    id: 'electronics',
    slug: 'electronics',
    name: 'Electronics & Technology',
    description:
      'Consumer electronics, smart devices, entertainment and useful technology.',
    image: '/images/affiliate-electronics.jpg',
    subcategories: [
      'Televisions',
      'Laptops & Computers',
      'Tablets',
      'Audio & Speakers',
      'Smart Home',
      'Cameras',
      'Monitors',
      'Home Entertainment'
    ]
  },
  {
    id: 'furniture-living',
    slug: 'furniture-living',
    name: 'Furniture & Home Living',
    description:
      'Furniture, lighting, home décor, storage and comfortable living solutions.',
    image: '/images/affiliate-furniture-living.jpg',
    subcategories: [
      'Living Room Furniture',
      'Bedroom Furniture',
      'Dining Furniture',
      'Office Furniture',
      'Lighting',
      'Home Décor',
      'Storage Solutions',
      'Outdoor Furniture'
    ]
  },
  {
    id: 'business-equipment',
    slug: 'business-equipment',
    name: 'Business & Food Equipment',
    description:
      'Commercial kitchen equipment, restaurant supplies and machinery for businesses.',
    image: '/images/affiliate-business-equipment.jpg',
    subcategories: [
      'Commercial Ovens',
      'Food Processing Equipment',
      'Restaurant Equipment',
      'Refrigeration Equipment',
      'Coffee Shop Equipment',
      'Food Preparation',
      'Commercial Dishwashing',
      'Packaging Machinery'
    ]
  },
  {
    id: 'lifestyle',
    slug: 'lifestyle',
    name: 'Lifestyle & More',
    description:
      'Selected household, personal lifestyle and everyday-use products.',
    image: '/images/affiliate-lifestyle.jpg',
    subcategories: [
      'Home Organization',
      'Cleaning Equipment',
      'Garden & Outdoor',
      'Travel',
      'Fitness',
      'Personal Accessories',
      'Pet Supplies',
      'Everyday Essentials'
    ]
  }
];

/**
 * Affiliate products are added here only after verification.
 *
 * Expected product structure:
 *
 * {
 *   id: 'unique-product-id',
 *   name: 'Verified product name',
 *   slug: 'verified-product-name',
 *   categoryId: 'crockery-dining',
 *   subcategory: 'Dinner Sets',
 *   description: 'Accurate product description',
 *   image: 'https://verified-image-url',
 *   retailer: 'Retailer name',
 *   retailerUrl: 'https://retailer-product-page',
 *   affiliateUrl: 'https://verified-tracking-link',
 *   markets: ['uae', 'saudi-arabia'],
 *   price: 0,
 *   currency: 'AED',
 *   lastVerified: 'YYYY-MM-DD',
 *   shippingVerified: true,
 *   availabilityVerified: true,
 *   featured: false
 * }
 *
 * Price and shipping information must be checked again
 * before being presented as current.
 */

export const AFFILIATE_PRODUCTS = [];

/**
 * Find a category by its URL slug.
 */
export const getAffiliateCategoryBySlug = (slug) => {
  return AFFILIATE_CATEGORIES.find(
    (category) => category.slug === slug
  ) || null;
};

/**
 * Find a category by its ID.
 */
export const getAffiliateCategoryById = (categoryId) => {
  return AFFILIATE_CATEGORIES.find(
    (category) => category.id === categoryId
  ) || null;
};

/**
 * Find a product by its ID.
 */
export const getAffiliateProductById = (productId) => {
  return AFFILIATE_PRODUCTS.find(
    (product) => product.id === productId
  ) || null;
};

/**
 * Find a product by its URL slug.
 */
export const getAffiliateProductBySlug = (slug) => {
  return AFFILIATE_PRODUCTS.find(
    (product) => product.slug === slug
  ) || null;
};

/**
 * Return products belonging to a category.
 */
export const getAffiliateProductsByCategory = (categoryId) => {
  return AFFILIATE_PRODUCTS.filter(
    (product) => product.categoryId === categoryId
  );
};

/**
 * Return products available in a selected market.
 */
export const getAffiliateProductsByMarket = (marketId) => {
  return AFFILIATE_PRODUCTS.filter(
    (product) => Array.isArray(product.markets) &&
      product.markets.includes(marketId)
  );
};

/**
 * Return products for a category and market.
 */
export const getAffiliateProductsForCategoryAndMarket = (
  categoryId,
  marketId
) => {
  return AFFILIATE_PRODUCTS.filter(
    (product) =>
      product.categoryId === categoryId &&
      Array.isArray(product.markets) &&
      product.markets.includes(marketId)
  );
};

/**
 * Return featured products for a selected market.
 */
export const getFeaturedAffiliateProducts = (marketId) => {
  return AFFILIATE_PRODUCTS.filter(
    (product) =>
      product.featured === true &&
      Array.isArray(product.markets) &&
      product.markets.includes(marketId)
  );
};

/**
 * Check whether a product has a usable affiliate destination.
 */
export const hasValidAffiliateDestination = (product) => {
  return Boolean(
    product &&
    typeof product.affiliateUrl === 'string' &&
    /^https:\/\//i.test(product.affiliateUrl)
  );
};