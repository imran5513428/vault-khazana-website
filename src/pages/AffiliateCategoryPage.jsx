
/**
 * VAULT KHAZANA — AFFILIATE CATALOGUE
 *
 * A central Shop Online catalogue for multiple markets.
 * Products should only be featured after their listing,
 * affiliate tracking link and destination availability
 * have been checked.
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

/**
 * Internal product departments.
 * These are retained for future organisation and existing routes.
 * They are not required to appear in the Shop Online navigation.
 */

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
 * Products are added here only after verification.
 *
 * Required checks before setting featured: true:
 * - Working affiliate tracking URL
 * - Correct product and selected variant
 * - Confirmed destination market
 * - Current retailer listing availability
 *
 * Keep market-specific links and prices separate.
 * Never assume that one retailer link works in every country.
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

export const getAffiliateProductsByCategory = (categoryId) =>
  AFFILIATE_PRODUCTS.filter(
    (product) => product.categoryId === categoryId
  );

export const getAffiliateProductsByMarket = (marketId) =>
  AFFILIATE_PRODUCTS.filter(
    (product) =>
      Array.isArray(product.markets) &&
      product.markets.includes(marketId)
  );

export const getAffiliateProductsForCategoryAndMarket = (
  categoryId,
  marketId
) =>
  AFFILIATE_PRODUCTS.filter(
    (product) =>
      product.categoryId === categoryId &&
      Array.isArray(product.markets) &&
      product.markets.includes(marketId)
  );

export const getFeaturedAffiliateProducts = (marketId) =>
  AFFILIATE_PRODUCTS.filter(
    (product) =>
      product.featured === true &&
      Array.isArray(product.markets) &&
      product.markets.includes(marketId)
  );

export const hasValidAffiliateDestination = (product) =>
  Boolean(
    product &&
    typeof product.affiliateUrl === 'string' &&
    /^https:\/\//i.test(product.affiliateUrl)
  );
