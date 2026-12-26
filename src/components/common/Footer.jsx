
import React from 'react';
import { Link } from 'react-router-dom';
import { trackWhatsAppClick } from '../../utils/analytics';
import './footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  const contactMessage = encodeURIComponent(
    'Hello VAULT KHAZANA, I am contacting you with a question about your products, prices, availability, or services. Could you please help me?'
  );

  const whatsappContactUrl =
    `https://wa.me/923335513428?text=${contactMessage}`;

  const handleWhatsAppClick = () => {
    trackWhatsAppClick('footer');
  };

  return (
    <footer className="site-footer">
      <div className="footer-container">

        {/* BRAND INTRODUCTION */}
        <div className="footer-brand">
          <Link
            to="/"
            className="footer-logo"
            aria-label="VAULT KHAZANA Home"
          >
            <img
              className="footer-logo-image"
              src={`${import.meta.env.BASE_URL}images/vault-khazana-logo-light.png`}
              alt="VAULT KHAZANA"
            />
          </Link>

          <p className="footer-tagline">
            From Packaging to Brand
          </p>

          <p className="footer-description">
            Discover products for modern homes and businesses,
            alongside packaging and food-service solutions.
          </p>
        </div>

        {/* FOOTER NAVIGATION COLUMNS */}
        <div className="footer-content">

          {/* COMPANY */}
          <div className="footer-section">
            <h4 className="footer-title">Company</h4>

            <nav className="footer-nav" aria-label="Company">
              <Link to="/about-us">
                About Us
              </Link>

              <a
                href={whatsappContactUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
              >
                Contact
              </a>

              <Link to="/" state={{ scrollTo: 'faq' }}>
                FAQ
              </Link>

              <a
                href="https://sughras-mart.pages.dev/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Sughra's Mart, online grocery and specialty foods in Rawalpindi and Islamabad"
              >
                Sughra’s Mart – Online Grocery &amp; Specialty Foods
              </a>

              <Link to="/shipping-policy">
                Shipping Info
              </Link>
            </nav>
          </div>

          {/* SHOPPING DEPARTMENTS */}
          <div className="footer-section">
            <h4 className="footer-title">Online Shopping</h4>

            <nav className="footer-nav" aria-label="Online Shopping">
              <Link to="/discover">
                Explore All Departments
              </Link>

              <Link to="/discover/home-appliances">
                Home Appliances
              </Link>

              <Link to="/discover/crockery-dining">
                Crockery &amp; Dining
              </Link>

              <Link to="/discover/electronics">
                Electronics &amp; Technology
              </Link>

              <Link to="/discover/furniture-living">
                Furniture &amp; Home Living
              </Link>

              <Link to="/discover/business-equipment">
                Business &amp; Food Equipment
              </Link>

              <Link to="/discover/lifestyle">
                Lifestyle &amp; More
              </Link>
            </nav>
          </div>

          {/* PACKAGING AND BUSINESS */}
          <div className="footer-section">
            <h4 className="footer-title">Packaging &amp; Business</h4>

            <nav className="footer-nav" aria-label="Packaging and Business">
              <Link
                to="/"
                state={{ scrollTo: 'shop-by-category' }}
              >
                All Packaging Products
              </Link>

              <Link to="/category/food-containers">
                Food Containers
              </Link>

              <Link to="/category/cups-drinkware">
                Cups &amp; Drinkware
              </Link>

              <Link to="/category/bags">
                Bags
              </Link>

              <Link to="/category/foil-wrap">
                Foil &amp; Wrap
              </Link>

              <Link to="/business-solutions">
                Business Solutions
              </Link>

              <Link to="/business-solutions">
                Restaurant Packaging Solutions
              </Link>
            </nav>
          </div>

          {/* GUIDES AND CONTACT */}
          <div className="footer-section">
            <h4 className="footer-title">Information &amp; Contact</h4>

            <nav className="footer-nav" aria-label="Information">
              <Link to="/guides">
                Guides &amp; Buying Advice
              </Link>

              <Link to="/affiliate-disclosure">
                Affiliate Disclosure
              </Link>

              <Link to="/editorial-policy">
                Editorial Policy
              </Link>

              <Link to="/privacy-policy">
                Privacy Policy
              </Link>

              <Link to="/terms-of-service">
                Terms of Service
              </Link>

              <Link to="/shipping-policy">
                Shipping Policy
              </Link>
            </nav>

            <div className="footer-contact">
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:info@vaultkhazana.com">
                  info@vaultkhazana.com
                </a>
              </p>

              <p>
                <strong>WhatsApp:</strong>{' '}
                <a
                  href={whatsappContactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                >
                  +92 333 5513428
                </a>
              </p>

              <p>
                <strong>Local Packaging Service:</strong>{' '}
                Islamabad &amp; Rawalpindi, Pakistan
              </p>
            </div>
          </div>

        </div>

        {/* COPYRIGHT AND LEGAL LINKS */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="footer-copyright">
              © {currentYear} VAULT KHAZANA. All rights reserved.
            </p>

            <nav
              className="footer-legal"
              aria-label="Legal information"
            >
              <span className="footer-legal-item">
                <Link to="/shipping-policy">
                  Shipping Policy
                </Link>
              </span>

              <span className="footer-legal-item">
                <Link to="/privacy-policy">
                  Privacy Policy
                </Link>
              </span>

              <span className="footer-legal-item">
                <Link to="/terms-of-service">
                  Terms of Service
                </Link>
              </span>
            </nav>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
