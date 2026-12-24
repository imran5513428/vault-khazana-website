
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
  list: {
    color: '#455468',
    paddingLeft: 24,
    lineHeight: 1.9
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

function EditorialPolicyPage() {
  return (
    <main style={styles.page}>
      <p style={styles.eyebrow}>VAULT KHAZANA · OUR STANDARDS</p>

      <h1 style={styles.title}>Editorial Policy</h1>

      <p style={styles.lead}>
        Our purpose is to help households, retailers, restaurants,
        cafés and small businesses make better-informed purchasing
        decisions through clear and practical information.
      </p>

      <div style={styles.notice}>
        <strong>Our editorial commitment:</strong> Useful information,
        honest descriptions, transparent commercial relationships
        and corrections when something is wrong.
      </div>

      <section style={styles.section}>
        <h2 style={styles.heading}>1. What we publish</h2>
        <p style={styles.paragraph}>
          Vault Khazana focuses on packaging and food-service supplies,
          crockery and tableware, kitchenware and utensils, kitchen
          gadgets and appliances, and selected equipment for small
          businesses.
        </p>
        <p style={styles.paragraph}>
          Our content may include buying guides, product comparisons,
          practical checklists, explanations of product features
          and information about purchasing considerations.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>2. Research and accuracy</h2>
        <p style={styles.paragraph}>
          We aim to use relevant and reliable information, including
          manufacturer specifications, official product information,
          published policies and other appropriate sources.
        </p>
        <p style={styles.paragraph}>
          Product specifications and commercial terms can change.
          Where information is important to a purchasing decision,
          readers should verify the latest details with the manufacturer
          or seller before ordering.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>3. Research is not product testing</h2>
        <p style={styles.paragraph}>
          We distinguish between information gathered from research
          and observations from products that have actually been
          handled or tested.
        </p>
        <p style={styles.paragraph}>
          We will not claim to have personally tested, inspected,
          certified or independently verified a product unless
          we have genuinely done so.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>4. Product comparisons</h2>
        <p style={styles.paragraph}>
          When comparing products, we aim to consider relevant factors
          such as intended use, specifications, materials, compatibility,
          price, running costs, availability, warranty and geographic
          delivery limitations.
        </p>
        <p style={styles.paragraph}>
          A product that suits one buyer may not suit another.
          Our content should help readers understand those differences
          rather than suggesting that one product is best for everyone.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>5. Affiliate relationships and independence</h2>
        <p style={styles.paragraph}>
          Vault Khazana may earn commissions through qualifying
          third-party affiliate links. Where applicable, we aim to
          disclose these relationships clearly.
        </p>
        <p style={styles.paragraph}>
          Affiliate commissions do not guarantee a favourable
          recommendation. We aim to explain relevant advantages,
          limitations and purchasing considerations honestly.
        </p>
        <p style={styles.paragraph}>
          Our affiliate relationships do not mean that we manufacture,
          own, stock, ship or provide customer support for the
          third-party products we discuss.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>6. Geographic accuracy</h2>
        <p style={styles.paragraph}>
          Vault Khazana's own packaging and business-supply services
          are focused on Rawalpindi and Islamabad, Pakistan.
          Third-party affiliate merchants may serve different
          countries and regions.
        </p>
        <p style={styles.paragraph}>
          Product availability, prices, taxes, import duties,
          delivery charges, warranties and return rights may vary
          by destination. Readers should confirm these details
          with the relevant merchant.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>7. Corrections and updates</h2>
        <p style={styles.paragraph}>
          We aim to correct material errors and update information
          when we become aware that published details are outdated
          or inaccurate.
        </p>
        <p style={styles.paragraph}>
          Readers can contact us through the contact details on
          our website to report an error, request clarification
          or suggest an improvement.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>8. Our publishing principles</h2>
        <ul style={styles.list}>
          <li>Prioritise usefulness over promotional language.</li>
          <li>Do not invent product specifications or test results.</li>
          <li>Make commercial relationships transparent.</li>
          <li>Distinguish verified facts from general guidance.</li>
          <li>Respect differences in regional availability and rules.</li>
          <li>Review and correct content when necessary.</li>
        </ul>
      </section>

      <p style={{ ...styles.paragraph, marginTop: 36, fontSize: 13 }}>
        This policy may be updated as Vault Khazana's publishing
        activities and services develop.
      </p>
    </main>
  );
}

export default EditorialPolicyPage;
