
/**
 * VAULT KHAZANA — AFFILIATE CATALOGUE
 * UAE launch: three selected AliExpress products.
 *
 * Prices and delivery are retailer-controlled and may change.
 * Never treat unverified shipping as confirmed.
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
 * UAE launch products.
 *
 * ABIR K30: UAE listing checked at AED 930.35 with free shipping.
 * ROUNY and Mijia: destination-specific price and shipping still
 * need confirmation on AliExpress.
 *
 * Do not alter the affiliate tracking URLs.
 */

export const AFFILIATE_PRODUCTS = [
  {
    id: 'abir-k30-robot-vacuum',
    name: 'ABIR K30 Robot Vacuum Cleaner',
    slug: 'abir-k30-robot-vacuum',
    categoryId: 'home-appliances',
    subcategory: 'Vacuum Cleaners',
    description:
      'A robot vacuum with dual LiDAR navigation, multi-floor mapping, app controls and an auto-empty station. The 220–240V variant was selected for the UAE listing.',
    retailer: 'AliExpress — ABIR Official Store',
    retailerUrl:
      'https://www.aliexpress.com/item/1005004803929676.html',
    affiliateUrl:
      'https://rzekl.com/g/1e8d1144945e47b398c316525dc3e8/?ulp=https%3A%2F%2Fwww.aliexpress.com%2Fitem%2F1005004803929676.html',
    markets: ['uae'],
    price: 930.35,
    currency: 'AED',
    priceNote:
      'UAE listing price checked on 26 December 2026. Confirm the latest checkout total before ordering.',
    shippingNote:
      'Free shipping was displayed on the UAE listing when checked. Confirm at checkout.',
    lastVerified: '2026-12-26',
    shippingVerified: true,
    availabilityVerified: true,
    featured: true
  },
  {
    id: 'rouny-5l-air-fryer',
    name: 'ROUNY 5L Air Fryer with Viewing Window',
    slug: 'rouny-5l-air-fryer',
    categoryId: 'home-appliances',
    subcategory: 'Cooking Appliances',
    description:
      'A 5-litre air fryer listing featuring a viewing window, touch controls and preset cooking programmes. Check the selected model and electrical specifications before ordering.',
    retailer: 'AliExpress',
    retailerUrl:
      'https://www.aliexpress.com/item/1005013097160082.html',
    affiliateUrl:
      'https://rzekl.com/g/1e8d1144945e47b398c316525dc3e8/?ulp=https%3A%2F%2Fwww.aliexpress.com%2Fitem%2F1005013097160082.html',
    markets: ['uae'],
    currency: 'AED',
    priceNote: 'Check the current UAE price on AliExpress.',
    shippingNote:
      'UAE delivery availability and shipping cost must be confirmed on the retailer page.',
    lastVerified: '2026-12-26',
    shippingVerified: false,
    availabilityVerified: false,
    featured: true
  },
  {
    id: 'mijia-handheld-vacuum',
    name: 'Mijia 21kPa Handheld Vacuum Cleaner',
    slug: 'mijia-handheld-vacuum',
    categoryId: 'home-appliances',
    subcategory: 'Vacuum Cleaners',
    description:
      'A compact handheld vacuum listing advertised with 21kPa suction and USB-C charging. Check the exact model, included accessories and charging specifications before purchase.',
    retailer: 'AliExpress',
    retailerUrl:
      'https://www.aliexpress.com/item/1005009139287286.html',
    affiliateUrl:
      'https://rzekl.com/g/1e8d1144945e47b398c316525dc3e8/?ulp=https%3A%2F%2Fwww.aliexpress.com%2Fitem%2F1005009139287286.html',
    markets: ['uae'],
    currency: 'AED',
    priceNote: 'Check the current UAE price on AliExpress.',
    shippingNote:
      'UAE delivery availability and shipping cost must be confirmed on the retailer page.',
    lastVerified: '2026-12-26',
    shippingVerified: false,
    availabilityVerified: false,
    featured: true
  }
];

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
