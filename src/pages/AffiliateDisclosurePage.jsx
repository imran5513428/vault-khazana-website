
import React from 'react';

const styles = {
  page: {
    maxWidth: 900,
    margin: '0 auto',
    padding: '44px 20px 64px',
    color: '#253247',
    lineHeight: 1.75
  },
  eyebrow: {
    color: '#B66A20',
    fontWeight: 700,
    letterSpacing: '.12em',
    fontSize: 12,
    textTransform: 'uppercase'
  },
  title: {
    color: '#1F3A5C',
    fontSize: 'clamp(30px, 5vw, 44px)',
    lineHeight: 1.15,
    margin: '10px 0 16px'
  },
  lead: {
    color: '#526174',
    fontSize: 18,
    marginBottom: 28
  },
  section: {
    marginTop: 28
  },
  heading: {
    color: '#1F3A5C',
    fontSize: 21,
    marginBottom: 8
  },
  paragraph: {
    color: '#455468',
    margin: '10px 0'
  },
  notice: {
    background: '#F5F7FA',
    borderLeft: '4px solid #E67E22',
    padding: '16px 18px',
    borderRadius: 8,
    margin: '24px 0',
    color: '#35465B'
  }
};

function AffiliateDisclosurePage() {
  return (
    <main style={styles.page}>
      <p style={styles.eyebrow}>VAULT KHAZANA · TRANSPARENCY</p>

      <h1 style={styles.title}>Affiliate Disclosure</h1>

      <p style={styles.lead}>
        We believe readers should understand how websites may earn revenue
        from product recommendations. This page explains our approach
        to affiliate links and commercial relationships.
      </p>

      <div style={styles.notice}>
        <strong>Our current position:</strong> Vault Khazana is preparing
        to participate in selected affiliate programmes. We do not claim
        that every product recommendation or link on this website is
        currently an affiliate link, or that any particular programme
        has approved our application.
      </div>

      <section style={styles.section}>
        <h2 style={styles.heading}>What is affiliate marketing?</h2>
        <p style={styles.paragraph}>
          Affiliate marketing is a commercial arrangement in which a
          publisher may receive a commission when a visitor follows a
          qualifying referral link and completes an eligible purchase
          or other specified action with a third-party merchant.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>How Vault Khazana may earn commissions</h2>
        <p style={styles.paragraph}>
          If we join an affiliate programme, some product links may be
          tracked by the relevant merchant or affiliate network. When
          a visitor makes an eligible purchase through such a link,
          Vault Khazana may receive a commission at no additional cost
          to the customer, subject to that programme's terms.
        </p>
        <p style={styles.paragraph}>
          Commission rates, qualifying products, attribution periods,
          payment rules and geographic availability are determined
          by the relevant merchant or affiliate network. They may
          change without notice.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>How we approach recommendations</h2>
        <p style={styles.paragraph}>
          Our aim is to publish useful buying guidance for packaging,
          food-service supplies, crockery, tableware, kitchenware,
          utensils, kitchen gadgets and small-business equipment.
        </p>
        <p style={styles.paragraph}>
          Commercial relationships should not replace clear information.
          We aim to explain relevant product features, limitations,
          intended uses and purchasing considerations so readers can
          make their own informed decisions.
        </p>
        <p style={styles.paragraph}>
          We will distinguish general research from products we have
          personally handled or tested. We will not describe a product
          as independently tested unless that testing has actually
          taken place.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>No guarantee of results</h2>
        <p style={styles.paragraph}>
          Product specifications, prices, stock, delivery areas,
          warranties and return conditions can change. Always check
          the merchant's current product page and policies before
          placing an order.
        </p>
        <p style={styles.paragraph}>
          Vault Khazana does not control third-party merchants,
          their fulfilment services, product quality, delivery
          arrangements or customer-service decisions.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>Questions</h2>
        <p style={styles.paragraph}>
          If you have a question about this disclosure or a commercial
          relationship mentioned on our website, please email us at{' '}
          <a href="mailto:info@vaultkhazana.com">
            info@vaultkhazana.com
          </a>.
        </p>
      </section>

      <p style={{ ...styles.paragraph, marginTop: 36, fontSize: 13 }}>
        This disclosure may be updated as our publishing and affiliate
        activities develop.
      </p>
    </main>
  );
}

export default AffiliateDisclosurePage;
