
import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CATEGORIES } from '../data/products';
import FAQSection from '../components/common/FAQSection';
import './pages.css';
import './good-finds.css';
import '../styles/home-hero.css';
import '../styles/category-image-pilot.css';

const DISCOVERY_CATEGORIES = [
  {
    id: 'home-appliances',
    title: 'Home Appliances',
    description:
      'Explore refrigerators, washing machines, air conditioners, kitchen appliances and other household essentials.',
    icon: '⌂',
    markets: 'Pakistan · UAE · Saudi Arabia · International'
  },
  {
    id: 'crockery-dining',
    title: 'Crockery & Dining',
    description:
      'Browse dinner sets, plates, glassware, cookware and serving collections for everyday meals and special occasions.',
    icon: '◉',
    markets: 'Pakistan · Gulf · International'
  },
  {
    id: 'electronics',
    title: 'Electronics & Technology',
    description:
      'Discover home electronics, smart devices and useful technology for work and everyday life.',
    icon: '▣',
    markets: 'Pakistan · Gulf · International'
  },
  {
    id: 'furniture-living',
    title: 'Furniture & Home Living',
    description:
      'Find furniture, lighting, home décor and practical ideas for comfortable living spaces.',
    icon: '⌂',
    markets: 'Pakistan · UAE · Saudi Arabia'
  },
  {
    id: 'business-equipment',
    title: 'Business & Food Equipment',
    description:
      'Explore commercial kitchen equipment, restaurant supplies and machinery for food businesses.',
    icon: '▤',
    markets: 'Pakistan · Gulf · International'
  },
  {
    id: 'lifestyle',
    title: 'Lifestyle & More',
    description:
      'Browse useful everyday products and practical finds across a range of lifestyle categories.',
    icon: '✦',
    markets: 'Pakistan · Gulf · International'
  }
];

function HomePage() {
  const location = useLocation();

  const contactMessage = encodeURIComponent(
    'Hello Vault Khazana, I would like help finding a product.'
  );

  const whatsappContactUrl =
    `https://wa.me/923335513428?text=${contactMessage}`;

  useEffect(() => {
    const targetId = location.state?.scrollTo;

    if (!['shop-by-category', 'affiliate-categories', 'faq'].includes(targetId)) {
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
                <p className="eyebrow">
                  SHOPPING FOR HOME, KITCHEN & BUSINESS
                </p>

                <h1 className="hero-title">
                  Find What You Need for Everyday Life
                </h1>

                <p className="hero-description">
                  From home appliances and crockery to electronics,
                  furniture and business equipment, explore products
                  and shopping options for different needs and markets.
                </p>

                <p className="hero-delivery-notice">
                  Discover shopping options for Pakistan, the UAE,
                  Saudi Arabia and international destinations.
                </p>

                <div className="hero-actions">
                  <a
                    href="#affiliate-categories"
                    className="hero-button hero-button-primary"
                  >
                    Explore Shopping <span aria-hidden="true">→</span>
                  </a>

                  <Link
                    to="/business-solutions"
                    className="hero-button hero-button-secondary"
                  >
                    Packaging Solutions <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARKET INTRODUCTION */}
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">MORE TO EXPLORE AT VAULT KHAZANA</p>

            <h2>Shopping Ideas for Home and Business</h2>

            <p>
              Looking for a new kitchen appliance, a dinner set,
              useful electronics or equipment for your business?
              Explore our growing range of shopping categories.
              Product prices, availability and delivery options
              are confirmed by the retailer.
            </p>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>Shopping in Pakistan</h3>
              <p>
                Explore products and retailer options for customers
                shopping within Pakistan.
              </p>
            </div>

            <div className="benefit-card">
              <h3>UAE and Saudi Arabia</h3>
              <p>
                Browse shopping categories with Gulf customers
                and their product needs in mind.
              </p>
            </div>

            <div className="benefit-card">
              <h3>International Shopping</h3>
              <p>
                Discover products from international retailers
                where the destination is supported.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AFFILIATE SHOPPING CATEGORIES */}
      <section
        className="section section-categories"
        id="affiliate-categories"
      >
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">EXPLORE OUR SHOPPING DEPARTMENTS</p>

            <h2>Shop Home Appliances, Crockery, Electronics & More</h2>

            <p>
              Explore the categories that matter to your home,
              kitchen and business. We are building these collections
              around useful products and retailer options for different
              shopping destinations.
            </p>
          </div>

          <div className="category-grid">
            {DISCOVERY_CATEGORIES.map((category) => (
              <Link
                to={`/discover/${category.id}`}
                className="category-card category-card--image"
                key={category.id}
                aria-label={`Explore ${category.title}`}
              >
                <div
                  className="category-card-copy"
                  style={{ padding: '28px' }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      display: 'block',
                      fontSize: '38px',
                      color: '#E67E22',
                      marginBottom: '12px'
                    }}
                  >
                    {category.icon}
                  </span>

                  <h3 className="category-name">
                    {category.title}
                  </h3>

                  <p className="category-desc">
                    {category.description}
                  </p>

                  <p
                    style={{
                      fontSize: '12px',
                      lineHeight: 1.6,
                      opacity: 0.8,
                      marginTop: '12px'
                    }}
                  >
                    {category.markets}
                  </p>

                  <span
                    className="category-arrow"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <p
            style={{
              textAlign: 'center',
              marginTop: '24px',
              fontSize: '13px'
            }}
          >
            Our shopping collections are being developed.
            Products will be added as retailer details,
            destination availability and affiliate links
            are checked.
          </p>
        </div>
      </section>

      {/* HOW AFFILIATE SHOPPING WORKS */}
      <section className="section section-benefits bg-light">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">A SIMPLE WAY TO DISCOVER PRODUCTS</p>

            <h2>How Shopping Through Vault Khazana Works</h2>

            <p>
              We help you find products and shopping options.
              When you choose a retailer, the purchase is completed
              directly on its website.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Explore</h3>
              <p>
                Browse our home, kitchen, dining, electronics
                and business categories.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Check</h3>
              <p>
                Review product information and check whether
                the retailer serves your destination.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Visit the Retailer</h3>
              <p>
                Open the retailer's website to see its latest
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

            <h2>Packaging & Food-Service Supplies</h2>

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
              <p className="eyebrow">FOR RESTAURANTS & FOOD BUSINESSES</p>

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
              <h3>Different Shopping Categories</h3>
              <p>
                Explore home appliances, crockery, electronics,
                furniture and equipment for businesses.
              </p>
            </div>

            <div className="benefit-card">
              <h3>Clear Retailer Information</h3>
              <p>
                Follow product links to retailers and check
                their current prices, availability and terms.
              </p>
            </div>

            <div className="benefit-card">
              <h3>Shopping by Destination</h3>
              <p>
                Explore options for Pakistan, Gulf countries
                and other international markets.
              </p>
            </div>

            <div className="benefit-card">
              <h3>Local Packaging Support</h3>
              <p>
                Our packaging and business solutions remain
                available for customers in Rawalpindi
                and Islamabad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <FAQSection />
      </section>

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
