
import React from 'react';
import { Link } from 'react-router-dom';
import './about-us.css';

function AboutUsPage() {
  const whatsappMessage = encodeURIComponent(
    'Hello VAULT KHAZANA, I would like to discuss custom packaging and branding options for my business.'
  );

  const whatsappUrl = `https://wa.me/923335513428?text=${whatsappMessage}`;

  const heroImage = `${import.meta.env.BASE_URL}images/vault-khazana-hero.png`;

  return (
    <main className="about-page">

      {/* ABOUT HERO */}
      <section className="about-hero">
        <div className="about-container">
          <p className="about-eyebrow">GET TO KNOW VAULT KHAZANA</p>

          <h1>About Vault Khazana</h1>

          <h2>Helping You Discover Products for Home, Kitchen and Business</h2>

          <p className="about-hero-text">
            Vault Khazana brings together online product discovery
            and practical packaging solutions in one place. From
            home appliances, crockery and electronics to furniture
            and equipment for businesses, we want to make it easier
            to explore products that suit your needs.
          </p>

          <p className="about-hero-text">
            We also continue to serve businesses in Rawalpindi
            and Islamabad with packaging and food-service supplies,
            along with access to custom printing and branding support.
          </p>

          <Link
            to="/discover"
            className="about-button about-button-primary"
          >
            Explore Online Shopping <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* ONLINE SHOPPING */}
      <section className="about-supplies">
        <div className="about-container about-supplies-layout">
          <div className="about-section-copy">
            <p className="about-eyebrow">EXPLORE MORE</p>

            <h2>Products for Different Needs and Markets</h2>

            <p>
              Shopping needs are different for everyone. A family
              may be looking for a refrigerator or a new dinner set,
              while a business owner may need commercial kitchen
              equipment or reliable everyday supplies.
            </p>

            <p>
              Our online shopping departments bring these interests
              together, with categories covering home appliances,
              crockery and dining, electronics, furniture, business
              equipment and lifestyle products.
            </p>

            <p>
              We are building our collections with retailer listings
              suited to Pakistan, the UAE, Saudi Arabia and other
              international destinations. Product availability,
              prices and delivery depend on the retailer and
              destination.
            </p>

            <Link to="/discover" className="about-text-link">
              Browse our shopping departments <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div
            className="about-branding-visual about-supplies-hero-visual"
            style={{ order: 2 }}
          >
            <img
              src={heroImage}
              alt="Vault Khazana online shopping and product categories"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* HOW SHOPPING WORKS */}
      <section className="about-branding">
        <div className="about-container about-branding-layout">
          <div className="about-branding-visual">
            <img
              src={`${import.meta.env.BASE_URL}images/business-solutions-showcase.png`}
              alt="Packaging and branding solutions for businesses"
              loading="lazy"
            />
          </div>

          <div className="about-section-copy">
            <p className="about-eyebrow">A CLEAR WAY TO SHOP</p>

            <h2>Discover Products, Then Shop Directly with Retailers</h2>

            <p>
              Vault Khazana is a product discovery platform. We help
              visitors explore products and find relevant retailer
              options. When you choose a product link, you visit
              the retailer's own website to check its latest price,
              availability, delivery and other terms.
            </p>

            <p>
              Orders, payments, delivery and after-sales service
              for affiliate products are handled by the respective
              retailers, not by Vault Khazana.
            </p>

            <p>
              Some links may be affiliate links. If you make an
              eligible purchase through one of them, we may receive
              a commission at no extra cost to you. We aim to be
              clear about these relationships.
            </p>

            <Link
              to="/affiliate-disclosure"
              className="about-text-link"
            >
              Read our affiliate disclosure <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* PACKAGING BUSINESS */}
      <section className="about-supplies">
        <div className="about-container">
          <div className="about-section-copy">
            <p className="about-eyebrow">OUR LOCAL BUSINESS</p>

            <h2>Packaging and Food-Service Supplies in Pakistan</h2>

            <p>
              Packaging remains an important part of Vault Khazana.
              We serve customers in Rawalpindi and Islamabad with
              disposable products, takeaway packaging, food-service
              essentials and supplies for day-to-day business use.
            </p>

            <p>
              Whether you run a restaurant, café, takeaway service,
              shop or another business, you can explore our available
              products and check pack sizes, minimum quantities
              and pricing on the relevant product pages.
            </p>

            <Link
              to="/"
              state={{ scrollTo: 'shop-by-category' }}
              className="about-text-link"
            >
              Explore packaging supplies <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CUSTOM BRANDING */}
      <section className="about-branding">
        <div className="about-container about-branding-layout">
          <div className="about-branding-visual">
            <img
              src={`${import.meta.env.BASE_URL}images/business-solutions-showcase.png`}
              alt="Custom printed cups, branded bags and packaging materials"
              loading="lazy"
            />
          </div>

          <div className="about-section-copy">
            <p className="about-eyebrow">FROM PACKAGING TO BRAND</p>

            <h2>Make Your Packaging Part of Your Brand</h2>

            <p>
              Good packaging does more than carry a product.
              It can help customers recognise your business and
              leave a lasting impression.
            </p>

            <p>
              For custom-printed packaging and branding enquiries,
              we can connect you with an experienced printing
              partner in Islamabad. The printing team can discuss
              suitable materials, printing options, quantities
              and quotations according to your requirements.
            </p>

            <a
              href={whatsappUrl}
              className="about-button about-button-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Discuss Custom Packaging <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="about-contact">
        <div className="about-container">
          <p className="about-eyebrow">LET'S GET STARTED</p>

          <h2>What Are You Looking For?</h2>

          <p>
            Explore our shopping categories, browse packaging
            supplies for your business, or get in touch if you
            have a particular requirement. We are happy to help
            you find the right place to start.
          </p>

          <div className="about-contact-actions">
            <Link
              to="/discover"
              className="about-button about-button-light"
            >
              Explore Online Shopping <span aria-hidden="true">→</span>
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

          <p className="about-brand-signoff">
            VAULT KHAZANA <span>— From Packaging to Brand.</span>
          </p>
        </div>
      </section>

    </main>
  );
}

export default AboutUsPage;
