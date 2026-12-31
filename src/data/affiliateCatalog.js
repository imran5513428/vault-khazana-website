
/**
 * VAULT KHAZANA
 * Flexible Global Affiliate Catalogue
 *
 * Products and niches will be added only after research
 * and approval. Do not add sample or placeholder products.
 */

export const AFFILIATE_MARKETS = [
  { id: 'all', name: 'All destinations' },
  { id: 'international', name: 'International' },
  { id: 'usa', name: 'United States', currency: 'USD' },
  { id: 'uk', name: 'United Kingdom', currency: 'GBP' },
  { id: 'europe', name: 'Europe', currency: 'EUR' },
  { id: 'uae', name: 'United Arab Emirates', currency: 'AED' },
  { id: 'saudi-arabia', name: 'Saudi Arabia', currency: 'SAR' },
  { id: 'pakistan', name: 'Pakistan', currency: 'PKR' }
];

/**
 * Intentionally empty.
 * Categories will be generated from approved products.
 */
export const AFFILIATE_CATEGORIES = [];

/**
 * Product data structure for future approved listings:
 *
 * {
 *   id: 'unique-product-id',
 *   slug: 'search-friendly-product-name',
 *   name: 'Accurate product name',
 *   categoryId: 'approved-niche-id',
 *   categoryName: 'Approved niche',
 *   subcategory: 'Approved micro-niche',
 *   retailer: 'Retailer name',
 *   affiliateNetwork: 'Affiliate network',
 *   affiliateUrl: 'https://verified-tracking-url',
 *   imageUrl: 'https://permitted-image-url',
 *   description: 'Original product description',
 *   priceLabel: 'Verified displayed price',
 *   priceNote: 'Price checked date',
 *   shippingNote: 'Verified shipping information',
 *   markets: ['usa', 'international'],
 *   specifications: [],
 *   featured: false,
 *   verified: true,
 *   lastChecked: 'YYYY-MM-DD'
 * }
 */

export const AFFILIATE_PRODUCTS = [];

/**
 * Verify an affiliate destination.
 */
export const hasValidAffiliateDestination = (product) => {
  if (!product || product.verified !== true) {
    return false;
  }

  if (
    typeof product.affiliateUrl !== 'string' ||
    !/^https:\/\//i.test(product.affiliateUrl)
  ) {
    return false;
  }

  try {
    const url = new URL(product.affiliateUrl);

    return (
      url.protocol === 'https:' &&
      Boolean(url.hostname)
    );
  } catch {
    return false;
  }
};

/**
 * Validate the minimum required product information.
 */
export const isValidAffiliateProduct = (product) => {
  return Boolean(
    product &&
    typeof product.id === 'string' &&
    product.id.trim() &&
    typeof product.name === 'string' &&
    product.name.trim() &&
    typeof product.description === 'string' &&
    product.description.trim() &&
    typeof product.retailer === 'string' &&
    product.retailer.trim() &&
    typeof product.affiliateNetwork === 'string' &&
    product.affiliateNetwork.trim() &&
    Array.isArray(product.markets) &&
    product.markets.length > 0 &&
    product.markets.every(
      (market) => typeof market === 'string'
    ) &&
    hasValidAffiliateDestination(product)
  );
};

/**
 * Get verified products for a selected destination.
 */
export const getAffiliateProductsByMarket = (
  marketId = 'all'
) => {
  return AFFILIATE_PRODUCTS.filter((product) => {
    if (!isValidAffiliateProduct(product)) {
      return false;
    }

    return (
      marketId === 'all' ||
      product.markets.includes(marketId) ||
      (
        marketId !== 'international' &&
        product.markets.includes('international')
      )
    );
  });
};

/**
 * Find one product by ID.
 */
export const getAffiliateProductById = (productId) => {
  return (
    AFFILIATE_PRODUCTS.find(
      (product) => product.id === productId
    ) || null
  );
};

/**
 * Find one product by SEO-friendly slug.
 */
export const getAffiliateProductBySlug = (slug) => {
  return (
    AFFILIATE_PRODUCTS.find(
      (product) =>
        (product.slug || product.id) === slug
    ) || null
  );
};

/**
 * Generate niches dynamically from approved products.
 */
export const getAffiliateCategoriesFromProducts = (
  products = AFFILIATE_PRODUCTS
) => {
  const categories = new Map();

  products.forEach((product) => {
    if (!product.categoryId) {
      return;
    }

    if (!categories.has(product.categoryId)) {
      categories.set(product.categoryId, {
        id: product.categoryId,
        name: product.categoryName || product.categoryId
      });
    }
  });

  return Array.from(categories.values()).sort(
    (a, b) => a.name.localeCompare(b.name)
  );
};

/**
 * Get products by niche.
 */
export const getAffiliateProductsByCategory = (
  categoryId
) => {
  return getAffiliateProductsByMarket('all').filter(
    (product) => product.categoryId === categoryId
  );
};

/**
 * Get products by niche and destination.
 */
export const getAffiliateProductsForCategoryAndMarket = (
  categoryId,
  marketId = 'all'
) => {
  return getAffiliateProductsByMarket(marketId).filter(
    (product) => product.categoryId === categoryId
  );
};

/**
 * Get featured verified products.
 */
export const getFeaturedAffiliateProducts = (
  marketId = 'all'
) => {
  return getAffiliateProductsByMarket(marketId).filter(
    (product) => product.featured === true
  );
};
