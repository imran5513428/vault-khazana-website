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
    maxWidth: '800px',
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
  informationPanel: {
    maxWidth: '900px',
    margin: '0 auto',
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
    margin: '0 0 14px'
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
  },
  packagingLink: {
    display: 'inline-block',
    marginTop: '18px',
    padding: '12px 20px',
    borderRadius: '8px',
    background: '#1F3A5C',
    color: '#FFFFFF',
    textDecoration: 'none',
    fontWeight: 700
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
    title: 'Explore products',
    description:
      'Browse departments and discover products that suit your home, kitchen or business.'
  },
  {
    number: '2',
    title: 'Check your market',
    description:
      'Choose the relevant destination and check whether the retailer serves your country.'
  },
  {
    number: '3',
    title: 'Compare retailer details',
    description:
      'Review specifications, price, delivery charges, warranty and return conditions.'
  },
  {
    number: '4',
    title: 'Order from the retailer',
    description:
      'Complete your purchase and payment directly on the retailer website.'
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
            Discover Products for
            <br />
            Your Home and Business
          </h1>

          <p style={styles.heroText}>
            Explore home appliances, crockery, kitchen essentials,
            electronics, furniture and commercial equipment.
            Vault Khazana brings useful shopping departments
            together, with a focus on Pakistan, the Gulf and
            international shopping opportunities.
          </p>
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>
          Explore Our Shopping Departments
        </h2>

        <p style={styles.sectionText}>
          Whether you are furnishing a home, upgrading your kitchen,
          choosing a new appliance or sourcing equipment for a
          food business, start with the department that matches
          what you need.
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
            We are building shopping options for customers in
            Pakistan, the United Arab Emirates, Saudi Arabia
            and other international markets. A retailer may
            serve one country but not another, so always check
            the destination and delivery terms on its website.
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
          Shopping for Homes, Kitchens and Businesses
        </h2>

        <p style={styles.sectionText}>
          Good shopping starts with finding the right product
          for the job. We want our departments to cover more than
          small accessories and everyday gadgets.
        </p>

        <div style={styles.informationPanel}>
          <h3 style={styles.informationTitle}>
            Home appliances and kitchen equipment
          </h3>

          <p style={styles.informationText}>
            Explore product options such as refrigerators,
            washing machines, air conditioners, ovens,
            dishwashers, coffee machines and other kitchen
            appliances. Check dimensions, capacity, energy use,
            voltage compatibility and local warranty support
            before making a decision.
          </p>

          <h3 style={styles.informationTitle}>
            Crockery, cookware and dining
          </h3>

          <p style={styles.informationText}>
            Browse ideas for dinner sets, porcelain and ceramic
            crockery, glassware, serving collections, cookware
            and cutlery. Consider the material, number of pieces,
            care instructions and suitability for everyday use
            or special occasions.
          </p>

          <h3 style={styles.informationTitle}>
            Commercial and food business equipment
          </h3>

          <p style={styles.informationText}>
            Businesses may need commercial ovens, food
            preparation equipment, refrigeration, restaurant
            machinery, coffee shop equipment and packaging
            machinery. For larger purchases, confirm capacity,
            installation requirements, electrical specifications,
            spare parts and after-sales service.
          </p>

          <h3 style={styles.informationTitle}>
            Electronics and home living
          </h3>

          <p style={styles.informationText}>
            Our wider shopping departments also cover televisions,
            computers, audio equipment, furniture, lighting,
            storage and selected lifestyle products. Compare
            specifications and seller terms rather than relying
            on photographs alone.
          </p>
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>
          How Vault Khazana Works
        </h2>

        <p style={styles.sectionText}>
          Our role is to help you discover products and retailer
          options. The retailer handles the actual order,
          payment, delivery, warranty and after-sales service.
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
        <div style={styles.informationPanel}>
          <h2 style={styles.sectionTitle}>
            Still Need Packaging Supplies?
          </h2>

          <p style={styles.sectionText}>
            Vault Khazana also retains its original packaging
            business section for food businesses, retailers and
            other customers looking for packaging products.
            Local packaging orders continue to be handled
            separately from affiliate shopping.
          </p>

          <div style={{ textAlign: 'center' }}>
            <Link
              to="/"
              style={styles.packagingLink}
            >
              Visit Vault Khazana Home & Packaging
            </Link>
          </div>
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
            We aim to identify affiliate links clearly.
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