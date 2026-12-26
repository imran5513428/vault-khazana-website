
import React from 'react';
import { Link } from 'react-router-dom';
import {
  AFFILIATE_CATEGORIES,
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
    padding: '64px 20px',
    textAlign: 'center'
  },
  heroInner: {
    maxWidth: '900px',
    margin: '0 auto'
  },
  eyebrow: {
    display: 'inline-block',
    color: '#FFD39B',
    fontSize: '13px',
    fontWeight: 700,
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    marginBottom: '15px'
  },
  title: {
    fontSize: 'clamp(32px, 6vw, 52px)',
    lineHeight: 1.12,
    margin: '0 0 18px',
    fontWeight: 800
  },
  heroText: {
    maxWidth: '720px',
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
    margin: '0 0 12px',
    textAlign: 'center'
  },
  sectionText: {
    maxWidth: '760px',
    margin: '0 auto 30px',
    textAlign: 'center',
    color: '#687789',
    fontSize: '15px',
    lineHeight: 1.8
  },
  categoryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '20px'
  },
  categoryCard: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '220px',
    padding: '24px',
    border: '1px solid #E1E7EF',
    borderRadius: '14px',
    background: '#FFFFFF',
    color: '#253247',
    textDecoration: 'none',
    boxShadow: '0 5px 18px rgba(31, 58, 92, 0.06)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease'
  },
  categoryIcon: {
    fontSize: '32px',
    marginBottom: '14px'
  },
  categoryTitle: {
    color: '#1F3A5C',
    fontSize: '19px',
    fontWeight: 800,
    margin: '0 0 10px'
  },
  categoryDescription: {
    color: '#687789',
    fontSize: '14px',
    lineHeight: 1.65,
    margin: '0 0 18px'
  },
  categoryLink: {
    color: '#D66E17',
    fontWeight: 800,
    fontSize: '14px',
    marginTop: 'auto'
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
    background: '#FFFFFF',
    textAlign: 'center'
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
  processGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
    gap: '20px'
  },
  processCard: {
    padding: '22px',
    border: '1px solid #E1E7EF',
    borderRadius: '12px',
    background: '#FFFFFF'
  },
  processNumber: {
    display: 'inline-flex',
    width: '34px',
    height: '34px',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    background: '#1F3A5C',
    color: '#FFFFFF',
    fontWeight: 800,
    marginBottom: '13px'
  },
  processTitle: {
    color: '#1F3A5C',
    fontSize: '17px',
    margin: '0 0 8px'
  },
  processText: {
    color: '#687789',
    fontSize: '14px',
    lineHeight: 1.7,
    margin: 0
  },
  disclosure: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '24px',
    border: '1px solid #E1E7EF',
    borderRadius: '12px',
    background: '#FFFFFF',
    textAlign: 'center'
  },
  disclosureText: {
    color: '#687789',
    fontSize: '14px',
    lineHeight: 1.7,
    margin: '0 0 14px'
  },
  disclosureLink: {
    color: '#D66E17',
    fontWeight: 800,
    textDecoration: 'none'
  }
};

const categoryIcons = {
  'home-appliances': '🏠',
  'crockery-dining': '🍽️',
  electronics: '📺',
  'furniture-living': '🛋️',
  'business-equipment': '🏭',
  lifestyle: '✨'
};

const processSteps = [
  {
    number: '1',
    title: 'Explore categories',
    description:
      'Browse home appliances, crockery, electronics, furniture and business equipment.'
  },
  {
    number: '2',
    title: 'Choose your destination',
    description:
      'Check the shopping market relevant to your country before selecting a product.'
  },
  {
    number: '3',
    title: 'Visit the retailer',
    description:
      'Follow the product link to the retailer and review its latest price, delivery and return terms.'
  },
  {
    number: '4',
    title: 'Order directly',
    description:
      'Complete your purchase and payment directly with the retailer. Vault Khazana does not process affiliate orders.'
  }
];

function AffiliateShopPage() {
  return (
    <main style={styles.page}>
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <span style={styles.eyebrow}>
            VAULT KHAZANA ONLINE SHOPPING
          </span>

          <h1 style={styles.title}>
            Discover Better Products.
            <br />
            Shop with Confidence.
          </h1>

          <p style={styles.heroText}>
            Explore carefully selected products across home appliances,
            crockery, electronics, furniture and business equipment.
            Find shopping opportunities for Pakistan, the Gulf and
            international markets.
          </p>
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>
          Explore Our Shopping Departments
        </h2>

        <p style={styles.sectionText}>
          From modern home appliances to premium dining collections
          and commercial food equipment, explore our growing product
          categories.
        </p>

        <div style={styles.categoryGrid}>
          {AFFILIATE_CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/discover/${category.id}`}
              style={styles.categoryCard}
            >
              <span style={styles.categoryIcon}>
                {categoryIcons[category.id] || '🛍️'}
              </span>

              <h3 style={styles.categoryTitle}>
                {category.name}
              </h3>

              <p style={styles.categoryDescription}>
                {category.description}
              </p>

              <span style={styles.categoryLink}>
                Explore Department →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section style={styles.marketSection}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>
            Shopping Destinations
          </h2>

          <p style={styles.sectionText}>
            Our goal is to help customers discover suitable products
            and retailers according to their destination. Actual
            availability and delivery depend on each retailer.
          </p>

          <div style={styles.marketGrid}>
            {AFFILIATE_MARKETS.map((market) => (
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
        <h2 style={styles.sectionTitle}>
          How Vault Khazana Works
        </h2>

        <p style={styles.sectionText}>
          We help you discover products. Retailers handle the
          actual purchase, payment, delivery and after-sales service.
        </p>

        <div style={styles.processGrid}>
          {processSteps.map((step) => (
            <article
              key={step.number}
              style={styles.processCard}
            >
              <span style={styles.processNumber}>
                {step.number}
              </span>

              <h3 style={styles.processTitle}>
                {step.title}
              </h3>

              <p style={styles.processText}>
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.disclosure}>
          <h2 style={styles.sectionTitle}>
            Transparent Affiliate Shopping
          </h2>

          <p style={styles.disclosureText}>
            Some product links may be affiliate links. If you
            purchase through an eligible link, Vault Khazana
            may earn a commission at no additional cost to you.
            Product prices, availability, delivery and returns
            are determined by the retailer.
          </p>

          <Link
            to="/affiliate-disclosure"
            style={styles.disclosureLink}
          >
            Read our full Affiliate Disclosure →
          </Link>
        </div>
      </section>
    </main>
  );
}

export default AffiliateShopPage;
