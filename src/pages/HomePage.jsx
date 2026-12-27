
import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CATEGORIES } from '../data/products';
import FAQSection from '../components/common/FAQSection';
import './pages.css';
import './good-finds.css';
import '../styles/home-hero.css';
import '../styles/category-image-pilot.css';

function HomePage() {
  const location = useLocation();

  const contactMessage = encodeURIComponent(
    'Hello Vault Khazana, I would like help finding a product.'
  );

  const whatsappContactUrl =
    `https://wa.me/923335513428?text=${contactMessage}`;

  useEffect(() => {
    const targetId = location.state?.scrollTo;

    if (!['shop-by-category', 'faq'].includes(targetId)) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location]);

  const packagingCategories = CATEGORIES.filter(
    (category) => category.id !== 'takeaway-packaging'
  );

  return (
    <div className="home-page">

      {/* MAIN HERO */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-visual">
            <div className="hero-video-frame">
              <img
                src={`${import.meta.env.BASE_URL}images/vault-khazana-hero.png`}
                className="hero-video"
                alt="Vault Khazana online shopping and packaging solutions"
                fetchPriority="high"
              />

              <div className="hero-content">
                <p className="hero-eyebrow">
                  SHOP ONLINE • PACKAGING • BUSINESS SOLUTIONS
                </p>

                <h1 className="hero-title">
                  Discover Useful Products for Everyday Life
                </h1>

                <p className="hero-description">
                  From practical home and kitchen finds to useful
                  technology and business equipment, discover
                  selected products from retailers serving
                  different shopping destinations.
                </p>

                <p className="hero-delivery-notice">
                  Explore shopping options for Pakistan, the UAE
                  and other supported international markets.
                </p>

                <div className="hero-actions">
                  <Link
                    to="/discover"
                    className="hero-button hero-button-primary"
                  >
                    Shop Online <span aria-hidden="true">→</span>
                  </Link>

                  <Link
                    to="/business-solutions"
                    className="hero-button hero-button-secondary"
                  >
                    Packaging Solutions
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOP ONLINE INTRODUCTION */}
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">ONLINE SHOPPING AT VAULT KHAZANA</p>

            <h2>One Place to Discover Useful Products</h2>

            <p>
              We bring together selected products from online
              retailers so you can explore useful finds for your
              home, kitchen and business. Our catalogue will grow
              as products, retailer information and destination
              availability are checked.
            </p>

            <Link
              to="/discover"
              className="btn btn-primary"
              style={{ marginTop: '22px' }}
            >
              Explore Shop Online →
            </Link>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>Selected Products</h3>
              <p>
                Discover useful products chosen for their
                practicality, value and appeal.
              </p>
            </div>

            <div className="benefit-card">
              <h3>Different Retailers</h3>
              <p>
                Explore products from established online
                marketplaces and specialist stores.
              </p>
            </div>

            <div className="benefit-card">
              <h3>Shopping Destinations</h3>
              <p>
                Find retailer options for Pakistan, the Gulf
                and other supported markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW SHOPPING WORKS */}
      <section className="section section-benefits bg-light">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">A SIMPLE WAY TO DISCOVER PRODUCTS</p>

            <h2>How Shopping Through Vault Khazana Works</h2>

            <p>
              Find something interesting, check the retailer's
              information and complete your purchase directly
              on the retailer's website.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Explore</h3>
              <p>
                Browse our growing selection of useful products
                for everyday needs.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Compare</h3>
              <p>
                Review product details, retailer information
                and destination availability.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Visit the Retailer</h3>
              <p>
                Open the retailer's website to check its latest
                price, delivery information and terms.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">4</div>
              <h3>Order Directly</h3>
              <p>
                Complete your order and payment directly
                with the retailer.
              </p>
            </div>
          </div>

          <p
            style={{
              textAlign: 'center',
              fontSize: '13px',
              marginTop: '20px'
            }}
          >
            Some product links may be affiliate links.
            We may earn a commission from qualifying purchases
            at no additional cost to you.
          </p>
        </div>
      </section>

      {/* EXISTING PACKAGING STORE */}
      <section
        className="section section-categories"
        id="shop-by-category"
      >
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">OUR PACKAGING DEPARTMENT</p>

            <h2>Packaging &amp; Food-Service Supplies</h2>

            <p>
              Need takeaway containers, cups, food packaging
              or everyday supplies for your business?
              Explore our existing packaging range, serving
              customers in Rawalpindi and Islamabad.
            </p>
          </div>

          <div className="category-grid">
            {packagingCategories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.slug}`}
                className="category-card category-card--image"
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/category-${category.id}.jpg`}
                  className="category-card-image"
                  alt={`${category.name} packaging and food-service supplies`}
                  loading="lazy"
                />

                <div className="category-card-copy">
                  <h3 className="category-name">
                    {category.name}
                  </h3>

                  <p className="category-desc">
                    {category.description}
                  </p>
                </div>

                <span
                  className="category-arrow"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESS SOLUTIONS */}
      <section className="section section-business-solutions">
        <div className="container">
          <div className="business-solutions-shell">
            <div className="business-solutions-copy">
              <p className="eyebrow">
                FOR RESTAURANTS &amp; FOOD BUSINESSES
              </p>

              <h2>Give Your Packaging a Brand of Its Own</h2>

              <p className="business-solutions-lead">
                Make your business easier to recognise with
                custom-printed packaging.
              </p>

              <p className="business-solutions-text">
                Explore printed cups, takeaway bags, branded food
                packaging and labels. We can connect you with
                printing and branding support for your business.
              </p>

              <div className="business-solutions-tags">
                <span>Printed Cups</span>
                <span>Branded Bags</span>
                <span>Labels &amp; Packaging</span>
              </div>

              <Link
                to="/business-solutions"
                className="btn btn-accent business-solutions-button"
              >
                Explore Business Solutions
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div
              className="business-solutions-visual"
              aria-label="Branded packaging and printing showcase"
            >
              <div className="business-visual-glow"></div>

              <img
                src={`${import.meta.env.BASE_URL}images/business-solutions-showcase.png`}
                className="business-solutions-showcase-image"
                alt="Custom printed cups, branded bags and packaging materials"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHY VAULT KHAZANA */}
      <section className="section section-benefits bg-light">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">WHY EXPLORE VAULT KHAZANA</p>

            <h2>Useful Choices, Clear Information</h2>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>Carefully Selected Finds</h3>
              <p>
                We focus on useful products and clear
                information rather than filling the catalogue
                with random listings.
              </p>
            </div>

            <div className="benefit-card">
              <h3>Retailer Transparency</h3>
              <p>
                Check current prices, availability, delivery
                and purchase terms directly with the retailer.
              </p>
            </div>

            <div className="benefit-card">
              <h3>Multiple Destinations</h3>
              <p>
                Discover products and retailer options
                for supported shopping markets.
              </p>
            </div>

            <div className="benefit-card">
              <h3>Local Packaging Support</h3>
              <p>
                Our packaging and business solutions remain
                available in Rawalpindi and Islamabad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <div id="faq">
        <FAQSection />
      </div>

      {/* CONTACT */}
      <section className="section section-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Looking for a Particular Product?</h2>

            <p>
              Get in touch if you need help finding something
              for your home or business, or if you want to
              discuss packaging and branding requirements.
            </p>

            <a
              href={whatsappContactUrl}
              className="btn btn-accent btn-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact Us on WhatsApp
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

export default HomePage;
