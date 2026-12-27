
import React from 'react';
import { Link } from 'react-router-dom';
import {
  AFFILIATE_PRODUCTS,
  AFFILIATE_MARKETS
} from '../data/affiliateCatalog';

const styles = {
  page: {
    color: '#253247',
    background: '#FFFFFF'
  },
  hero: {
    background: 'linear-gradient(135deg, #1F3A5C 0%, #294D73 100%)',
    color: '#FFFFFF',
    padding: '65px 20px',
    textAlign: 'center'
  },
  heroInner: {
    maxWidth: '920px',
    margin: '0 auto'
  },
  eyebrow: {
    display: 'inline-block',
    color: '#FFD39B',
    fontSize: '13px',
    fontWeight: 700,
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    marginBottom: '16px'
  },
  title: {
    fontSize: 'clamp(32px, 6vw, 54px)',
    lineHeight: 1.12,
    margin: '0 0 20px',
    fontWeight: 800
  },
  heroText: {
    maxWidth: '760px',
    margin: '0 auto',
    color: '#E5EDF5',
    fontSize: '17px',
    lineHeight: 1.8
  },
  section: {
    maxWidth: '1180px',
    margin: '0 auto',
    padding: '48px 20px'
  },
  sectionTitle: {
    color: '#1F3A5C',
    fontSize: 'clamp(24px, 4vw, 32px)',
    margin: '0 0 12px'
  },
  sectionText: {
    color: '#687789',
    fontSize: '15px',
    lineHeight: 1.8,
    margin: '0 0 25px'
  },
  intro: {
    textAlign: 'center',
    maxWidth: '800px',
    margin: '0 auto 30px'
  },
  marketSection: {
    background: '#F5F7FA'
  },
  marketGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
    gap: '14px'
  },
  marketCard: {
    padding: '20px',
    border: '1px solid #E1E7EF',
    borderRadius: '12px',
    background: '#FFFFFF'
  },
  marketName: {
    color: '#1F3A5C',
    fontWeight: 800,
    fontSize: '17px',
    margin: '0 0 8px'
  },
  marketCurrency: {
    color: '#D66E17',
    fontWeight: 700,
    fontSize: '14px',
    margin: '0 0 8px'
  },
  marketDescription: {
    color: '#687789',
    fontSize: '13px',
    lineHeight: 1.6,
    margin: 0
  },
  productGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
    gap: '20px'
  },
  productCard: {
    padding: '24px',
    border: '1px solid #E1E7EF',
    borderRadius: '14px',
    background: '#FFFFFF',
    boxShadow: '0 5px 18px rgba(31, 58, 92, 0.05)'
  },
  productIcon: {
    fontSize: '34px',
    marginBottom: '14px'
  },
  productTitle: {
    color: '#1F3A5C',
    fontSize: '18px',
    lineHeight: 1.4,
    margin: '0 0 10px'
  },
  productText: {
    color: '#687789',
    fontSize: '14px',
    lineHeight: 1.7,
    margin: '0 0 15px'
  },
  productNote: {
    color: '#687789',
    fontSize: '12px',
    lineHeight: 1.6,
    margin: '0 0 15px'
  },
  productLink: {
    display: 'inline-block',
    padding: '11px 17px',
    borderRadius: '7px',
    background: '#E67E22',
    color: '#FFFFFF',
    textDecoration: 'none',
    fontWeight: 700,
    fontSize: '14px'
  },
  retailer: {
    display: 'block',
    color: '#687789',
    fontSize: '12px',
    marginBottom: '12px'
  },
  informationPanel: {
    padding: '26px',
    border: '1px solid #E1E7EF',
    borderRadius: '12px',
    background: '#FFFFFF'
  },
  informationTitle: {
    color: '#1F3A5C',
    fontSize: '21px',
    margin: '0 0 12px'
  },
  informationText: {
    color: '#687789',
    fontSize: '14px',
    lineHeight: 1.8,
    margin: '0 0 18px'
  },
  packagingLink: {
    display: 'inline-block',
    marginTop: '8px',
    padding: '12px 20px',
    borderRadius: '8px',
    background: '#1F3A5C',
    color: '#FFFFFF',
    textDecoration: 'none',
    fontWeight: 700
  },
  disclosure: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '25px',
    border: '1px solid #E1E7EF',
    borderRadius: '12px',
    background: '#FFFFFF',
    textAlign: 'center'
  },
  disclosureText: {
    color: '#687789',
    fontSize: '14px',
    lineHeight: 1.8,
    margin: '0 0 14px'
  },
  disclosureLink: {
    color: '#D66E17',
    fontWeight: 800,
    textDecoration: 'none'
  }
};

const marketNames = {
  pakistan: 'Pakistan',
  uae: 'United Arab Emirates',
  'saudi-arabia': 'Saudi Arabia',
  international: 'International'
};

function AffiliateShopPage() {
  const availableProducts = AFFILIATE_PRODUCTS.filter(
    (product) =>
      product.featured === true &&
      product.availabilityVerified === true &&
      product.affiliateUrl &&
      product.markets?.length > 0
  );

  const activeMarkets = AFFILIATE_MARKETS.filter(
    (market) =>
      market.id === 'pakistan' || market.id === 'uae'
  );

  return (
    <main style={styles.page}>
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <span style={styles.eyebrow}>
            VAULT KHAZANA ONLINE SHOPPING
          </span>

          <h1 style={styles.title}>
            Discover Products.
            <br />
            Shop Across Markets.
          </h1>

          <p style={styles.heroText}>
            From useful kitchen gadgets and home essentials
            to electronics, appliances and business equipment,
            explore products from selected online retailers
            in one convenient place.
          </p>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.intro}>
          <h2 style={styles.sectionTitle}>
            Shop Online
          </h2>

          <p style={styles.sectionText}>
            We are building a carefully selected collection
            of products from different shopping platforms.
            Our aim is to make it easier to discover useful
            products and compare shopping opportunities
            across supported destinations.
          </p>
        </div>

        {availableProducts.length > 0 ? (
          <div style={styles.productGrid}>
            {availableProducts.map((product) => (
              <article
                key={product.id}
                style={styles.productCard}
              >
                <div style={styles.productIcon}>
                  🛍️
                </div>

                <h3 style={styles.productTitle}>
                  {product.name}
                </h3>

                <span style={styles.retailer}>
                  Available through {product.retailer}
                </span>

                <p style={styles.productText}>
                  {product.description}
                </p>

                <p style={styles.productNote}>
                  Shopping destinations:{' '}
                  {product.markets
                    .map((id) => marketNames[id] || id)
                    .join(', ')}
                </p>

                <a
                  href={product.affiliateUrl}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  style={styles.productLink}
                >
                  View Product →
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div style={styles.informationPanel}>
            <h3 style={styles.informationTitle}>
              New products are on the way
            </h3>

            <p style={styles.informationText}>
              We are reviewing products and shopping
              opportunities from different marketplaces.
              Our collection will grow as suitable products,
              destination availability and affiliate links
              are verified.
            </p>
          </div>
        )}
      </section>

      <section style={styles.marketSection}>
        <div style={styles.section}>
          <div style={styles.intro}>
            <h2 style={styles.sectionTitle}>
              Our Shopping Destinations
            </h2>

            <p style={styles.sectionText}>
              We are beginning with Pakistan and the UAE.
              We plan to expand our shopping opportunities
              to Saudi Arabia, the USA, Europe and other
              international markets as suitable retailer
              programmes become available.
            </p>
          </div>

          <div style={styles.marketGrid}>
            {activeMarkets.map((market) => (
              <article
                key={market.id}
                style={styles.marketCard}
              >
                <h3 style={styles.marketName}>
                  {market.name}
                </h3>

                <p style={styles.marketCurrency}>
                  Currency: {market.currency}
                </p>

                <p style={styles.marketDescription}>
                  {market.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.informationPanel}>
          <h2 style={styles.informationTitle}>
            More Than Just Everyday Gadgets
          </h2>

          <p style={styles.informationText}>
            Our shopping collection will cover useful
            products across home appliances, kitchen
            equipment, crockery, cookware, electronics,
            furniture, personal accessories, home living
            and selected business equipment.
          </p>

          <p style={styles.informationText}>
            We will introduce products as we find worthwhile
            options from reliable retailers. Product
            specifications, seller details, prices and
            destination availability will be checked before
            products are featured.
          </p>

          <h3 style={styles.informationTitle}>
            Shopping for Homes and Businesses
          </h3>

          <p style={styles.informationText}>
            We also recognise the needs of restaurants,
            cafés, retailers and other businesses looking
            for equipment, machinery and bulk supplies.
            Our collection will include suitable business
            products as those opportunities are verified.
          </p>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.informationPanel}>
          <h2 style={styles.informationTitle}>
            Still Looking for Packaging Supplies?
          </h2>

          <p style={styles.informationText}>
            Vault Khazana continues to serve its original
            packaging and business-supplies customers.
            Our packaging business remains a separate
            department from the international affiliate
            shopping collection.
          </p>

          <Link
            to="/"
            style={styles.packagingLink}
          >
            Visit Vault Khazana Home & Packaging
          </Link>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.disclosure}>
          <h2 style={styles.sectionTitle}>
            Transparent Affiliate Shopping
          </h2>

          <p style={styles.disclosureText}>
            Some product links on Vault Khazana may be
            affiliate links. If you make an eligible purchase
            through one of these links, we may earn a
            commission at no additional cost to you.
            Affiliate relationships do not determine
            whether a product is featured. Product prices,
            availability, shipping, payment, warranty and
            returns are controlled by the respective retailer.
          </p>

          <Link
            to="/affiliate-disclosure"
            style={styles.disclosureLink}
          >
            Read our Affiliate Disclosure →
          </Link>
        </div>
      </section>
    </main>
  );
}

export default AffiliateShopPage;
