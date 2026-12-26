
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
      'Explore major appliances for modern homes, kitchens and everyday living.',
    icon: '⌂',
    markets: 'Pakistan · UAE · Saudi Arabia · International'
  },
  {
    id: 'crockery-dining',
    title: 'Crockery & Dining',
    description:
      'Discover dinner sets, serving collections, cookware and elegant tableware.',
    icon: '◉',
    markets: 'Pakistan · Gulf · International'
  },
  {
    id: 'electronics',
    title: 'Electronics & Technology',
    description:
      'Explore useful electronics, smart devices and technology products.',
    icon: '▣',
    markets: 'Pakistan · Gulf · International'
  },
  {
    id: 'furniture-living',
    title: 'Furniture & Home Living',
    description:
      'Find furniture, home décor, lighting and practical living solutions.',
    icon: '⌂',
    markets: 'Pakistan · UAE · Saudi Arabia'
  },
  {
    id: 'business-equipment',
    title: 'Business & Food Equipment',
    description:
      'Explore equipment and supplies for restaurants, cafés and food businesses.',
    icon: '▤',
    markets: 'Pakistan · Gulf · International'
  },
  {
    id: 'lifestyle',
    title: 'Lifestyle & More',
    description:
      'Discover selected products across useful everyday lifestyle categories.',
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
                alt="Vault Khazana shopping and packaging solutions"
                fetchPriority="high"
              />

              <div className="hero-content">
                <p className="eyebrow">DISCOVER BETTER. SHOP SMARTER.</p>

                <h1 className="hero-title">
                  From Packaging to Brand
                </h1>

                <p className="hero-description">
                  Discover useful products for your home, kitchen and
                  business — alongside our established packaging solutions.
                </p>

                <p className="hero-delivery-notice">
                  Explore product recommendations for Pakistan and
                  international markets, including the Gulf.
                </p>

                <div className="hero-actions">
                  <a
                    href="#affiliate-categories"
                    className="hero-button hero-button-primary"
                  >
                    Explore Products <span aria-hidden="true">→</span>
                  </a>

                  <Link
                    to="/business-solutions"
                    className="hero-button hero-button-secondary"
                  >
                    Business Solutions <span aria-hidden="true">→</span>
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
            <p className="eyebrow">ONE DESTINATION. MORE CHOICES.</p>
            <h2>Find Products for the Way You Live</h2>
            <p>
              Browse selected products from online retailers. Product
              availability, prices, delivery destinations and final terms
              are confirmed on the retailer's website.
            </p>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>Pakistan</h3>
              <p>
                Discover products and shopping opportunities available
                to customers in Pakistan.
              </p>
            </div>

            <div className="benefit-card">
              <h3>UAE & Gulf</h3>
              <p>
                Explore home, kitchen and lifestyle products for customers
                shopping in Gulf markets.
              </p>
            </div>

            <div className="benefit-card">
              <h3>International</h3>
              <p>
                Find selected products from international retailers
                serving eligible destinations.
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
            <p className="eyebrow">EXPLORE OUR COLLECTIONS</p>
            <h2>Shop by Category</h2>
            <p>
              From major home appliances and crockery to electronics
              and business equipment.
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
            Our product collections are being developed. We will publish
            products only after checking their retailer listings and
            destination availability.
          </p>
        </div>
      </section>

      {/* HOW AFFILIATE SHOPPING WORKS */}
      <section className="section section-benefits bg-light">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">SIMPLE SHOPPING</p>
            <h2>How Product Discovery Works</h2>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Explore</h3>
              <p>
                Browse our categories and discover selected products.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Compare</h3>
              <p>
                Review product details, retailer information and
                destination availability.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Visit Retailer</h3>
              <p>
                Follow the product link to the retailer's website.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">4</div>
              <h3>Purchase</h3>
              <p>
                Complete your purchase directly with the retailer.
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
            Some product links may be affiliate links. We may earn
            a commission from qualifying purchases, at no additional
            cost to you.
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
            <p className="eyebrow">OUR ORIGINAL BUSINESS</p>
            <h2>Packaging & Food-Service Supplies</h2>
            <p>
              Continue shopping our existing packaging range for
              restaurants, cafés, food businesses and everyday needs.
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
                  alt={`${category.name} products`}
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
              <p className="eyebrow">BUSINESS SOLUTIONS</p>

              <h2>Put Your Brand on Every Order</h2>

              <p className="business-solutions-lead">
                Custom packaging that looks like your business.
              </p>

              <p className="business-solutions-text">
                From printed cups and takeaway bags to branded food
                packaging and labels, explore packaging, branding
                and printing support built around your food business.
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
                alt="Branded packaging, labels and printed materials"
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
            <p className="eyebrow">WHY VAULT KHAZANA</p>
            <h2>Discover with More Confidence</h2>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>Useful Categories</h3>
              <p>
                Explore home, kitchen, dining, technology and business
                product collections.
              </p>
            </div>

            <div className="benefit-card">
              <h3>Retailer Transparency</h3>
              <p>
                Product purchases are completed with the retailer.
                Check its current terms before ordering.
              </p>
            </div>

            <div className="benefit-card">
              <h3>Market Awareness</h3>
              <p>
                We aim to identify products and retailers suitable
                for different shopping destinations.
              </p>
            </div>

            <div className="benefit-card">
              <h3>Business Support</h3>
              <p>
                Our packaging and business solutions remain available
                alongside our new product collections.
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
            <h2>Looking for Something Specific?</h2>

            <p>
              Contact us if you need help finding a product or
              exploring our packaging and business solutions.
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
