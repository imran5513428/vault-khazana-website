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

const VALID_MARKET_IDS = new Set(
  AFFILIATE_MARKETS
    .filter((market) => market.id !== 'all')
    .map((market) => market.id)
);

export const AFFILIATE_CATEGORIES = [];

export const AFFILIATE_PRODUCTS = [];

/**
 * Backward compatibility for existing App.jsx metadata.
 * No fixed categories are returned.
 */
export const getAffiliateCategoryBySlug = () => null;

/**
 * Accept only valid HTTPS affiliate destinations.
 * Reject credentials, malformed URLs and local hostnames.
 */
export const hasValidAffiliateDestination = (product) => {
  if (
    !product ||
    product.verified !== true ||
    typeof product.affiliateUrl !== 'string'
  ) {
    return false;
  }

  const destination = product.affiliateUrl.trim();

  if (
    !destination ||
    destination !== product.affiliateUrl ||
    !/^https:\/\//i.test(destination)
  ) {
    return false;
  }

  try {
    const url = new URL(destination);

    if (
      url.protocol !== 'https:' ||
      !url.hostname ||
      url.username ||
      url.password
    ) {
      return false;
    }

    const hostname = url.hostname.toLowerCase();

    if (
      hostname === 'localhost' ||
      hostname.endsWith('.localhost') ||
      hostname.endsWith('.local')
    ) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
};

/**
 * A product is publishable only when its essential information,
 * market eligibility and verified affiliate destination are valid.
 */
export const isValidAffiliateProduct = (product) => {
  if (!product || typeof product !== 'object') {
    return false;
  }

  const hasValidMarkets =
    Array.isArray(product.markets) &&
    product.markets.length > 0 &&
    new Set(product.markets).size === product.markets.length &&
    product.markets.every(
      (market) =>
        typeof market === 'string' &&
        VALID_MARKET_IDS.has(market)
    );

  const hasValidSlug =
    product.slug === undefined ||
    (
      typeof product.slug === 'string' &&
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(product.slug)
    );

  return Boolean(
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
    hasValidMarkets &&
    hasValidSlug &&
    hasValidAffiliateDestination(product)
  );
};

/**
 * "International" means a product is eligible across markets.
 * A product marked for a specific market is not automatically
 * treated as globally available.
 */
export const getAffiliateProductsByMarket = (
  marketId = 'all'
) => {
  if (
    marketId !== 'all' &&
    !VALID_MARKET_IDS.has(marketId)
  ) {
    return [];
  }

  return AFFILIATE_PRODUCTS.filter((product) => {
    if (!isValidAffiliateProduct(product)) {
      return false;
    }

    if (marketId === 'all') {
      return true;
    }

    if (marketId === 'international') {
      return product.markets.includes('international');
    }

    return (
      product.markets.includes(marketId) ||
      product.markets.includes('international')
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
    if (
      !isValidAffiliateProduct(product) ||
      !product.categoryId
    ) {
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