
/**
 * VAULT KHAZANA
 * Flexible Global Affiliate Catalogue
 *
 * Products and niches are added only after research and approval.
 * No sample or placeholder products.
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

export const AFFILIATE_CATEGORIES = [];

export const AFFILIATE_PRODUCTS = [];

/**
 * Backward compatibility for existing App.jsx metadata.
 * No fixed categories are returned.
 */
export const getAffiliateCategoryBySlug = () => null;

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

    return url.protocol === 'https:' && Boolean(url.hostname);
  } catch {
    return false;
  }
};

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

export const getAffiliateProductById = (productId) => {
  return (
    AFFILIATE_PRODUCTS.find(
      (product) => product.id === productId
    ) || null
  );
};

export const getAffiliateProductBySlug = (slug) => {
  return (
    AFFILIATE_PRODUCTS.find(
      (product) => (product.slug || product.id) === slug
    ) || null
  );
};

export const getAffiliateCategoriesFromProducts = (
  products = AFFILIATE_PRODUCTS
) => {
  const categories = new Map();

  products.forEach((product) => {
    if (!product.categoryId) return;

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

export const getAffiliateProductsByCategory = (categoryId) => {
  return getAffiliateProductsByMarket('all').filter(
    (product) => product.categoryId === categoryId
  );
};

export const getAffiliateProductsForCategoryAndMarket = (
  categoryId,
  marketId = 'all'
) => {
  return getAffiliateProductsByMarket(marketId).filter(
    (product) => product.categoryId === categoryId
  );
};

export const getFeaturedAffiliateProducts = (
  marketId = 'all'
) => {
  return getAffiliateProductsByMarket(marketId).filter(
    (product) => product.featured === true
  );
};
