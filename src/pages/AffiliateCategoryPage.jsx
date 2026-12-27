
import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import {
  AFFILIATE_MARKETS,
  getAffiliateCategoryBySlug,
  getAffiliateProductsForCategoryAndMarket,
  hasValidAffiliateDestination
} from '../data/affiliateCatalog';

import {
  trackCategoryView,
  trackMarketSelection,
  trackAffiliateClick
} from '../utils/analytics';

const styles = {
  page: {
    maxWidth: '1180px',
    margin: '0 auto',
    padding: '36px 20px 64px',
    color: '#253247'
  },
  breadcrumb: {
    fontSize: '14px',
    marginBottom: '24px',
    color: '#687789'
  },
  backLink: {
    color: '#1F3A5C',
    textDecoration: 'none',
    fontWeight: 600
  },
  heading: {
    color: '#1F3A5C',
    fontSize: 'clamp(28px, 5vw, 42px)',
    lineHeight: 1.15,
    margin: '0 0 14px'
  },
  description: {
    color: '#596779',
    fontSize: '16px',
    lineHeight: 1.7,
    maxWidth: '760px',
    margin: '0 0 28px'
  },
  filterPanel: {
    background: '#F5F7FA',
    border: '1px solid #E1E7EF',
    borderRadius: '14px',
    padding: '20px',
    marginBottom: '28px'
  },
  filterLabel: {
    display: 'block',
    fontSize: '14px',
    fontWeight: 700,
    color: '#1F3A5C',
    marginBottom: '9px'
  },
  select: {
    width: '100%',
    maxWidth: '380px',
    padding: '12px 14px',
    border: '1px solid #C9D3DF',
    borderRadius: '9px',
    background: '#FFFFFF',
    color: '#253247',
    fontSize: '15px'
  },
  subheading: {
    color: '#1F3A5C',
    fontSize: '23px',
    margin: '32px 0 16px'
  },
  subcategoryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(155px, 1fr))',
    gap: '10px'
  },
  subcategory: {
    background: '#FFFFFF',
    border: '1px solid #E1E7EF',
    borderRadius: '10px',
    padding: '13px 12px',
    fontSize: '14px',
    fontWeight: 600,
    color: '#34465B'
  },
  guidancePanel: {
    background: '#FFFFFF',
    border: '1px solid #E1E7EF',
    borderRadius: '14px',
    padding: '22px',
    marginTop: '28px'
  },
  guidanceText: {
    color: '#596779',
    fontSize: '15px',
    lineHeight: 1.8,
    margin: '0 0 14px'
  },
  emptyPanel: {
    background: '#FFFFFF',
    border: '1px solid #E1E7EF',
    borderRadius: '14px',
    padding: '28px 22px',
    marginTop: '24px',
    textAlign: 'center'
  },
  emptyTitle: {
    color: '#1F3A5C',
    fontSize: '21px',
    margin: '0 0 10px'
  },
  emptyText: {
    color: '#687789',
    lineHeight: 1.7,
    maxWidth: '650px',
    margin: '0 auto 18px'
  },
  button: {
    display: 'inline-block',
    background: '#E67E22',
    color: '#FFFFFF',
    padding: '12px 20px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: 700
  },
  productGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))',
    gap: '20px'
  },
  productCard: {
    display: 'flex',
    flexDirection: 'column',
    border: '1px solid #E1E7EF',
    borderRadius: '14px',
    padding: '20px',
    background: '#FFFFFF',
    boxShadow: '0 5px 18px rgba(31, 58, 92, 0.06)'
  },
  productTopline: {
    color: '#D66E17',
    fontSize: '12px',
    fontWeight: 800,
    letterSpacing: '0.6px',
    textTransform: 'uppercase',
    margin: '0 0 10px'
  },
  retailer: {
    color: '#687789',
    fontSize: '13px',
    margin: '0 0 8px'
  },
  productName: {
    color: '#1F3A5C',
    fontSize: '19px',
    lineHeight: 1.4,
    margin: '0 0 12px'
  },
  productDescription: {
    color: '#596779',
    fontSize: '14px',
    lineHeight: 1.7,
    margin: '0 0 16px'
  },
  price: {
    color: '#1F3A5C',
    fontSize: '21px',
    fontWeight: 800,
    margin: 'auto 0 5px'
  },
  priceNote: {
    color: '#687789',
    fontSize: '12px',
    lineHeight: 1.6,
    margin: '0 0 12px'
  },
  shippingNote: {
    color: '#596779',
    background: '#F5F7FA',
    borderRadius: '8px',
    padding: '11px',
    fontSize: '13px',
    lineHeight: 1.6,
    margin: '0 0 14px'
  },
  productButton: {
    display: 'block',
    textAlign: 'center',
    background: '#1F3A5C',
    color: '#FFFFFF',
    textDecoration: 'none',
    padding: '13px 12px',
    borderRadius: '8px',
    fontWeight: 700,
    marginTop: 'auto'
  },
  note: {
    fontSize: '12px',
    color: '#788493',
    lineHeight: 1.6,
    marginTop: '12px'
  },
  disclosure: {
    color: '#687789',
    fontSize: '13px',
    lineHeight: 1.7,
    marginTop: '20px'
  }
};

function formatPrice(product) {
  if (
    product.price === undefined ||
    product.price === null ||
    product.price === ''
  ) {
    return null;
  }

  const amount = Number(product.price);

  if (!Number.isFinite(amount)) {
    return null;
  }

  try {
    return new Intl.NumberFormat('en', {
      style: 'currency',
      currency: product.currency || 'USD'
    }).format(amount);
  } catch {
    return `${product.currency || ''} ${amount}`;
  }
}

function AffiliateProductCard({ product, marketId }) {
  const destinationIsValid =
    hasValidAffiliateDestination(product);

  const displayedPrice = formatPrice(product);

  return (
    <article style={styles.productCard}>
      <p style={styles.productTopline}>
        {product.subcategory || 'Selected product'}
      </p>

      <p style={styles.retailer}>
        {product.retailer || 'Retailer listing'}
      </p>

      <h3 style={styles.productName}>
        {product.name}
      </h3>

      {product.description && (
        <p style={styles.productDescription}>
          {product.description}
        </p>
      )}

      {displayedPrice ? (
        <>
          <p style={styles.price}>
            {displayedPrice}
          </p>

          <p style={styles.priceNote}>
            {product.priceNote ||
              'Retailer prices can change. Check the current price before ordering.'}
          </p>
        </>
      ) : (
        <p style={styles.priceNote}>
          {product.priceNote ||
            'Check the current price on the retailer website.'}
        </p>
      )}

      <p style={styles.shippingNote}>
        {product.shippingNote ||
          'Check delivery availability and shipping charges with the retailer.'}
      </p>

      {destinationIsValid ? (
        <a
          href={product.affiliateUrl}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          style={styles.productButton}
          onClick={() => trackAffiliateClick(product, marketId)}
        >
          Check Price at AliExpress
        </a>
      ) : (
        <p style={styles.note}>
          Retailer link is being checked.
        </p>
      )}

      <p style={styles.note}>
        Product availability, final price, delivery charges,
        customs and taxes are determined by the retailer.
        Affiliate links may earn Vault Khazana a commission
        without increasing your purchase price.
      </p>
    </article>
  );
}

function AffiliateCategoryPage() {
  const { slug } = useParams();

  // UAE is the first launch market.
  const [marketId, setMarketId] = useState('uae');

  const category = getAffiliateCategoryBySlug(slug);

  const products = useMemo(() => {
    if (!category) {
      return [];
    }

    return getAffiliateProductsForCategoryAndMarket(
      category.id,
      marketId
    );
  }, [category, marketId]);

  useEffect(() => {
    if (category) {
      trackCategoryView(category, marketId);
    }
  }, [category, marketId]);

  if (!category) {
    return (
      <section style={styles.page}>
        <h1 style={styles.heading}>
          Category not found
        </h1>

        <p style={styles.description}>
          This shopping category may have moved or may not
          be available.
        </p>

        <Link to="/discover" style={styles.backLink}>
          Return to shopping categories
        </Link>
      </section>
    );
  }

  const handleMarketChange = (event) => {
    const nextMarket = event.target.value;

    if (nextMarket !== marketId) {
      trackMarketSelection(nextMarket);
      setMarketId(nextMarket);
    }
  };

  return (
    <section style={styles.page}>
      <div style={styles.breadcrumb}>
        <Link to="/" style={styles.backLink}>
          Home
        </Link>
        {' / '}
        <Link to="/discover" style={styles.backLink}>
          Shopping Categories
        </Link>
        {' / '}
        {category.name}
      </div>

      <h1 style={styles.heading}>
        {category.name}
      </h1>

      <p style={styles.description}>
        {category.description}
      </p>

      <div style={styles.filterPanel}>
        <label
          htmlFor="affiliate-market"
          style={styles.filterLabel}
        >
          Select your shopping destination
        </label>

        <select
          id="affiliate-market"
          value={marketId}
          onChange={handleMarketChange}
          style={styles.select}
        >
          {AFFILIATE_MARKETS.map((market) => (
            <option key={market.id} value={market.id}>
              {market.name}
            </option>
          ))}
        </select>

        <p style={styles.note}>
          Product selection, prices and delivery options
          may differ by destination. Always check the
          retailer's checkout page before ordering.
        </p>
      </div>

      <h2 style={styles.subheading}>
        Explore this category
      </h2>

      <div style={styles.subcategoryGrid}>
        {category.subcategories.map((item) => (
          <div key={item} style={styles.subcategory}>
            {item}
          </div>
        ))}
      </div>

      <h2 style={styles.subheading}>
        Selected products for your market
      </h2>

      {products.length > 0 ? (
        <>
          <div style={styles.productGrid}>
            {products.map((product) => (
              <AffiliateProductCard
                key={product.id}
                product={product}
                marketId={marketId}
              />
            ))}
          </div>

          <p style={styles.disclosure}>
            These are selected retailer listings, not products
            sold or delivered by Vault Khazana. Product
            availability and shipping are subject to the
            destination and the retailer's current terms.
          </p>
        </>
      ) : (
        <div style={styles.emptyPanel}>
          <h3 style={styles.emptyTitle}>
            More products are on the way
          </h3>

          <p style={styles.emptyText}>
            We are checking retailer listings and delivery
            options for this destination. Products will
            appear here as suitable offers become available.
          </p>

          <Link to="/affiliate-disclosure" style={styles.button}>
            Our Affiliate Disclosure
          </Link>
        </div>
      )}

      <div style={styles.guidancePanel}>
        <h2 style={styles.subheading}>
          Choosing the right {category.name.toLowerCase()}
        </h2>

        <p style={styles.guidanceText}>
          The right purchase depends on how you plan to use
          the product, your available space, your budget and
          the features that matter in everyday use. Compare
          product specifications carefully rather than
          choosing on appearance or price alone.
        </p>

        <p style={styles.guidanceText}>
          Before ordering, check the seller's reputation,
          warranty terms, return policy and the full product
          description. For larger appliances and electronics,
          pay particular attention to dimensions, voltage,
          plug type, installation needs and after-sales support.
        </p>

        <p style={styles.guidanceText}>
          International orders may involve customs duties,
          local taxes or other charges. Check the complete
          checkout total and delivery estimate for your
          selected destination.
        </p>

        <p style={styles.guidanceText}>
          Vault Khazana helps shoppers discover products
          and retailer options. Orders, payments, warranties
          and delivery arrangements are handled by the
          retailer you choose.
        </p>
      </div>

      <p style={styles.note}>
        Affiliate links may earn Vault Khazana a commission
        without increasing the price you pay. Prices and
        availability are controlled by the retailer.
      </p>

      <p style={{ marginTop: '28px' }}>
        <Link to="/discover" style={styles.backLink}>
          ← Back to all shopping categories
        </Link>
      </p>
    </section>
  );
}

export default AffiliateCategoryPage;
