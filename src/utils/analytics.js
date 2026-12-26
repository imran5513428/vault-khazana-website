
const trackEvent = (eventName, eventData = {}) => {
  if (typeof window === 'undefined') return;

  if (typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('event', eventName, eventData);
};

/**
 * Track visits to an affiliate shopping category.
 */
export const trackCategoryView = (category, market) => {
  if (!category) return;

  trackEvent('view_shopping_category', {
    category_id: category.id || '',
    category_name: category.name || '',
    market: market || 'pakistan'
  });
};

/**
 * Track a visitor changing their shopping destination.
 */
export const trackMarketSelection = (market) => {
  if (!market) return;

  trackEvent('market_selection', {
    market
  });
};

/**
 * Track clicks to an affiliate retailer.
 * Do not send the affiliate URL or its tracking parameters to GA4.
 */
export const trackAffiliateClick = (product, market) => {
  if (!product) return;

  trackEvent('affiliate_click', {
    item_id: product.id || '',
    item_name: product.name || '',
    item_category: product.categoryId || '',
    retailer: product.retailer || '',
    market: market || 'pakistan'
  });
};

/**
 * Track clicks to Vault Khazana's WhatsApp contact.
 */
export const trackWhatsAppClick = (location) => {
  trackEvent('whatsapp_click', {
    link_location: location || 'website'
  });
};

export default trackEvent;
