
/**
 * VAULT KHAZANA — AFFILIATE CATALOGUE
 *
 * Products are listed by market. Retailer prices, coupons and delivery
 * can change; always check the retailer's final checkout page.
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
    id: 'kitchen-gadgets',
    slug: 'kitchen-gadgets',
    name: 'Kitchen Gadgets',
    description:
      'Useful kitchen tools, food preparation gadgets, slicers, peelers and everyday cooking accessories.',
    subcategories: [
      'Choppers & Slicers',
      'Peelers & Graters',
      'Food Preparation',
      'Kitchen Utensils',
      'Cooking Accessories'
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
 * Current product collection.
 * Keep each product's affiliate URL exactly as supplied and verified.
 */

export const AFFILIATE_PRODUCTS = [
  {
    id: 'temu-multifunctional-onion-chopper',
    name: 'Multifunctional Stainless Steel Onion Chopper',
    slug: 'multifunctional-stainless-steel-onion-chopper',
    categoryId: 'kitchen-gadgets',
    subcategory: 'Choppers & Slicers',

    description:
      'Make everyday food preparation more versatile with this multifunctional stainless steel kitchen tool. The Temu listing advertises onion chopping, chive and vegetable slicing, peeling, grating and a bottle-opening function. It is listed as 420 stainless steel. Check the selected variant and included components on Temu before ordering.',

    shortDescription:
      'A multifunctional stainless steel kitchen tool advertised for chopping, slicing, peeling, grating and bottle opening.',

    retailer: 'Temu',

    retailerUrl:
      'https://www.temu.com/multifunctional-onion-chopper-for-domestic-industrial-and-commercial-use--slicer-peeler-bottle-opener---grater-peeler-and-vegetable-slicer-sturdy-stainless-steel-with-onion-chopper-multifunctional-kitchen-tool-g-606080482544704.html',

    affiliateUrl: 'https://temu.to/k/ecwsg2e27l5',

    image:
      'https://img.kwcdn.com/product/fancy/eae1c1ba-7930-42db-85f9-a86b26028703.jpg',

    images: [
      'https://img.kwcdn.com/product/fancy/eae1c1ba-7930-42db-85f9-a86b26028703.jpg'
    ],

    markets: ['pakistan'],

    price: 523,
    currency: 'PKR',

    priceNote:
      'Rs. 523 coupon price supplied on 27 December 2026. Temu states that discounts may vary; the live product page and checkout price take priority.',

    shippingNote:
      'Pakistan delivery and final shipping charges must be confirmed on the Temu checkout page before purchase.',

    lastVerified: '2026-12-27',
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
