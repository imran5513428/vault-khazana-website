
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
    gap: '18px'
  },
  productCard: {
    border: '1px solid #E1E7EF',
    borderRadius: '12px',
    padding: '16px',
    background: '#FFFFFF'
  },
  productImage: {
    width: '100%',
    height: '190px',
    objectFit: 'contain',
    borderRadius: '8px',
    background: '#F5F7FA'
  },
  retailer: {
    color: '#687789',
    fontSize: '13px',
    margin: '12px 0 5px'
  },
  productName: {
    color: '#1F3A5C',
    fontSize: '17px',
    margin: '0 0 10px'
  },
  productDescription: {
    color: '#687789',
    fontSize: '14px',
    lineHeight: 1.6
  },
  price: {
    color: '#1F3A5C',
    fontSize: '19px',
    fontWeight: 800,
    margin: '14px 0'
  },
  productButton: {
    display: 'block',
    textAlign: 'center',
    background: '#1F3A5C',
    color: '#FFFFFF',
    textDecoration: 'none',
    padding: '12px',
    borderRadius: '8px',
    fontWeight: 700
  },
  note: {
    fontSize: '12px',
    color: '#788493',
    lineHeight: 1.5,
    marginTop: '10px'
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

  const currency = product.currency || 'USD';

  try {
    return new Intl.NumberFormat('en', {
      style: 'currency',
      currency
    }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
}

function AffiliateProductCard({ product, marketId }) {
  const destinationIsValid =
    hasValidAffiliateDestination(product);

  return (
    <article style={styles.productCard}>
      {product.image && (
        <img
          src={product.image}
          alt={product.name}
          style={styles.productImage}
          loading="lazy"
        />
      )}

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

      {formatPrice(product) && (
        <p style={styles.price}>
          {formatPrice(product)}
        </p>
      )}

      {destinationIsValid ? (
        <a
          href={product.affiliateUrl}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          style={styles.productButton}
          onClick={() => trackAffiliateClick(product, marketId)}
        >
          View at Retailer
        </a>
      ) : (
        <p style={styles.note}>
          Retailer destination is awaiting verification.
        </p>
      )}

      <p style={styles.note}>
        Affiliate links may earn Vault Khazana a commission
        at no additional cost to the customer.
      </p>
    </article>
  );
}

function AffiliateCategoryPage() {
  const { slug } = useParams();
  const [marketId, setMarketId] = useState('pakistan');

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

  const verifiedProducts = products.filter(
    (product) =>
      hasValidAffiliateDestination(product) &&
      product.availabilityVerified === true &&
      product.shippingVerified === true
  );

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

        <Link to="/" style={styles.backLink}>
          Return to Vault Khazana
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
        Shopping Categories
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
          Product availability, prices and delivery options
          can differ by destination.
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
        Products for your market
      </h2>

      {verifiedProducts.length > 0 ? (
        <div style={styles.productGrid}>
          {verifiedProducts.map((product) => (
            <AffiliateProductCard
              key={product.id}
              product={product}
              marketId={marketId}
            />
          ))}
        </div>
      ) : (
        <div style={styles.emptyPanel}>
          <h3 style={styles.emptyTitle}>
            We are researching products for this market
          </h3>

          <p style={styles.emptyText}>
            We are building this category with carefully
            checked retailer listings. We will add products
            only when their product details, destination
            availability, shipping information and affiliate
            links have been verified.
          </p>

          <Link to="/affiliate-disclosure" style={styles.button}>
            Our Affiliate Disclosure
          </Link>
        </div>
      )}

      <p style={styles.note}>
        Vault Khazana provides product discovery. Affiliate
        purchases and payments are completed directly with
        the retailer. Prices and availability are controlled
        by the retailer.
      </p>

      <p style={{ marginTop: '28px' }}>
        <Link to="/" style={styles.backLink}>
          ← Back to all shopping categories
        </Link>
      </p>
    </section>
  );
}

export default AffiliateCategoryPage;
