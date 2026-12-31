
import React from 'react';
import { Link } from 'react-router-dom';
import './about-us.css';

function AboutUsPage() {
  const whatsappMessage = encodeURIComponent(
    'Hello VAULT KHAZANA, I would like to discuss custom packaging and branding options for my business.'
  );

  const whatsappUrl = `https://wa.me/923335513428?text=${whatsappMessage}`;

  const heroImage = `${import.meta.env.BASE_URL}images/vault-khazana-hero.png`;

  const businessImage = `${import.meta.env.BASE_URL}images/business-solutions-showcase.png`;

  return (
    <main className="about-page">

      {/* ABOUT HERO */}
      <section className="about-hero">
        <div className="about-container">
          <p className="about-eyebrow">GET TO KNOW VAULT KHAZANA</p>

          <h1>About Vault Khazana</h1>

          <h2>One Brand. Two Distinct Business Functions.</h2>

          <p className="about-hero-text">
            Vault Khazana brings together two distinct business
            functions under one brand: Packaging &amp; Business
            Solutions and Product Discovery.
          </p>

          <p className="about-hero-text">
            While these functions serve different audiences and
            needs, they share the same purpose: providing accurate,
            useful information and helping people make better
            decisions.
          </p>

          <Link
            to="/discover"
            className="about-button about-button-primary"
          >
            Explore Product Discovery <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* PRODUCT DISCOVERY */}
      <section className="about-supplies">
        <div className="about-container about-supplies-layout">
          <div className="about-section-copy">
            <p className="about-eyebrow">INTERNATIONAL PRODUCT DISCOVERY</p>

            <h2>Researching Products to Help You Choose Better</h2>

            <p>
              Product Discovery is our international research and
              editorial section. We explore useful products across
              different categories and markets, helping readers
              understand what is available and make more informed
              purchasing decisions.
            </p>

            <p>
              Our initial editorial focus includes practical products
              for everyday cooking, with particular attention to
              smart kitchen gadgets for solo cooks and small
              households. As our research develops, we may explore
              other product areas where reliable information can
              genuinely help buyers.
            </p>

            <p>
              Our buying guides draw on verifiable information,
              including manufacturer specifications, official product
              documentation and reputable independent reviews.
              We distinguish manufacturer claims from independent
              findings and explain relevant limitations.
            </p>

            <Link to="/guides" className="about-text-link">
              Explore our research and buying guides
              <span aria-hidden="true"> →</span>
            </Link>
          </div>

          <div
            className="about-branding-visual about-supplies-hero-visual"
            style={{ order: 2 }}
          >
            <img
              src={heroImage}
              alt="Vault Khazana product discovery and shopping"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* EDITORIAL INDEPENDENCE */}
      <section className="about-branding">
        <div className="about-container about-branding-layout">
          <div className="about-branding-visual">
            <img
              src={businessImage}
              alt="Vault Khazana business and product solutions"
              loading="lazy"
            />
          </div>

          <div className="about-section-copy">
            <p className="about-eyebrow">OUR EDITORIAL APPROACH</p>

            <h2>Honest Research. Clear Product Information.</h2>

            <p>
              We do not invent product tests, ratings, reviews or
              personal experiences. If we have not personally tested
              a product, we do not suggest otherwise.
            </p>

            <p>
              Some products may be linked through affiliate
              partnerships. We disclose these relationships clearly.
              Affiliate commissions do not determine our editorial
              conclusions.
            </p>

            <p>
              We aim to explain both the advantages and limitations
              of products rather than simply promote them. Our goal
              is to give readers useful information they can assess
              before making their own purchasing decisions.
            </p>

            <Link
              to="/editorial-policy"
              className="about-text-link"
            >
              Read our Editorial Policy
              <span aria-hidden="true"> →</span>
            </Link>

            <Link
              to="/affiliate-disclosure"
              className="about-text-link"
            >
              Read our Affiliate Disclosure
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* LOCAL PACKAGING BUSINESS */}
      <section className="about-supplies">
        <div className="about-container">
          <div className="about-section-copy">
            <p className="about-eyebrow">PACKAGING &amp; BUSINESS SOLUTIONS</p>

            <h2>Supporting Businesses in Rawalpindi and Islamabad</h2>

            <p>
              Our local business serves restaurants, cafés, retailers
              and other businesses in Rawalpindi and Islamabad with
              packaging supplies and food-service essentials.
            </p>

            <p>
              Customers can explore available products and check
              relevant pack sizes, minimum quantities and pricing
              on individual product pages.
            </p>

            <p>
              We also provide access to custom printing and branding
              support through our printing partner in Islamabad.
              Printing requirements, materials, quantities and
              quotations can be discussed according to each
              business's needs.
            </p>

            <Link
              to="/"
              state={{ scrollTo: 'shop-by-category' }}
              className="about-text-link"
            >
              Explore packaging supplies
              <span aria-hidden="true"> →</span>
            </Link>

            <div style={{ marginTop: '20px' }}>
              <a
                href={whatsappUrl}
                className="about-button about-button-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Discuss Custom Packaging
                <span aria-hidden="true"> ↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ONE BRAND, ONE STANDARD */}
      <section className="about-branding">
        <div className="about-container">
          <div className="about-section-copy">
            <p className="about-eyebrow">ONE BRAND, ONE STANDARD</p>

            <h2>Helping People Make Better Decisions</h2>

            <p>
              Although our two business functions serve different
              audiences and needs, they share the same principle:
              providing accurate, useful information that helps
              people make better decisions.
            </p>

            <p>
              Whether you are choosing packaging for your business
              or researching a product for your home, our goal is
              to make that decision clearer and better informed.
            </p>

            <p className="about-brand-signoff">
              VAULT KHAZANA
              <span> — From Packaging to Brand.</span>
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="about-contact">
        <div className="about-container">
          <p className="about-eyebrow">LET'S GET STARTED</p>

          <h2>Explore Vault Khazana</h2>

          <p>
            Discover our research and buying guides, explore
            packaging supplies for your business, or contact us
            about custom printing and branding requirements.
          </p>

          <div className="about-contact-actions">
            <Link
              to="/discover"
              className="about-button about-button-light"
            >
              Explore Product Discovery
              <span aria-hidden="true"> →</span>
            </Link>

            <a
              href={whatsappUrl}
              className="about-contact-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact us on WhatsApp ↗
            </a>

            <a
              href="mailto:info@vaultkhazana.com"
              className="about-contact-link"
            >
              Email us: info@vaultkhazana.com
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}

export default AboutUsPage;
