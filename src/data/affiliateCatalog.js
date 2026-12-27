
import React from 'react';
import { Link } from 'react-router-dom';
import {
  getAffiliateProductsByMarket,
  hasValidAffiliateDestination
} from '../data/affiliateCatalog';

function AffiliateShopPage() {
  const products = getAffiliateProductsByMarket('pakistan');

  return (
    <main className="vk-shop-page">
      <section className="vk-shop-hero">
        <div className="vk-shop-hero-inner">
          <p className="vk-shop-eyebrow">
            VAULT KHAZANA ONLINE SHOPPING
          </p>

          <h1>
            Discover Products.
            <br />
            Shop Across Markets.
          </h1>

          <p>
            From useful kitchen gadgets and home essentials
            to electronics, appliances and business equipment,
            explore selected products from online retailers
            in one convenient place.
          </p>
        </div>
      </section>

      <section className="vk-shop-content">
        <div className="vk-shop-heading">
          <p className="vk-shop-label">EXPLORE OUR COLLECTION</p>
          <h2>Shop Online</h2>
          <p>
            Discover practical and interesting products from
            different shopping platforms. We are building our
            collection carefully, with attention to product
            quality, seller information and delivery options.
          </p>
        </div>

        {products.length > 0 ? (
          <div className="vk-shop-grid">
            {products.map((product) => (
              <article className="vk-product-card" key={product.id}>
                <div className="vk-product-image-placeholder">
                  <span className="vk-product-image-icon">✦</span>
                  <span>Product image</span>
                </div>

                <div className="vk-product-details">
                  <p className="vk-product-category">
                    {product.subcategory || 'Featured Product'}
                  </p>

                  <h3>{product.name}</h3>

                  <p className="vk-product-description">
                    {product.shortDescription || product.description}
                  </p>

                  <div className="vk-product-price">
                    <strong>
                      Rs. {Number(product.price).toLocaleString('en-PK')}
                    </strong>
                    <span>Indicative coupon price</span>
                  </div>

                  {product.priceNote && (
                    <p className="vk-product-note">
                      {product.priceNote}
                    </p>
                  )}

                  {product.shippingNote && (
                    <p className="vk-product-shipping">
                      {product.shippingNote}
                    </p>
                  )}

                  <p className="vk-product-retailer">
                    Available through: <strong>{product.retailer}</strong>
                  </p>

                  {hasValidAffiliateDestination(product) ? (
                    <a
                      className="vk-product-buy"
                      href={product.affiliateUrl}
                      target="_blank"
                      rel="sponsored nofollow noopener noreferrer"
                    >
                      Buy on {product.retailer} ↗
                    </a>
                  ) : (
                    <span className="vk-product-unavailable">
                      Shopping link coming soon
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="vk-shop-empty">
            <h3>New Finds Are on the Way</h3>
            <p>
              We are reviewing products from selected online
              retailers. New items will appear here as their
              listings, affiliate links and shopping destinations
              are checked.
            </p>
          </div>
        )}

        <p className="vk-shop-disclosure">
          Some links on this website may be affiliate links.
          We may earn a commission from qualifying purchases
          at no additional cost to you. Prices, discounts and
          delivery availability can change.
          {' '}
          <Link to="/affiliate-disclosure">
            Learn more
          </Link>
        </p>

        <div className="vk-shop-packaging-link">
          <p>
            Looking for packaging and food-service supplies
            in Rawalpindi or Islamabad?
          </p>

          <Link to="/">
            Visit our Packaging Department →
          </Link>
        </div>
      </section>
    </main>
  );
}

const shopStyles = `
.vk-shop-page {
  width: 100%;
  overflow: hidden;
  background: #FFFFFF;
  color: #253247;
}

.vk-shop-hero {
  width: 100%;
  padding: 52px 20px 48px;
  background: linear-gradient(135deg, #1F3A5C 0%, #294D73 100%);
  color: #FFFFFF;
  text-align: center;
}

.vk-shop-hero-inner {
  width: 100%;
  max-width: 820px;
  margin: 0 auto;
}

.vk-shop-eyebrow {
  margin: 0 0 14px;
  color: #FFD39B;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1.6px;
  line-height: 1.5;
}

.vk-shop-hero h1 {
  margin: 0 0 16px;
  color: #FFFFFF;
  font-size: clamp(30px, 5vw, 48px);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.5px;
}

.vk-shop-hero-inner > p:last-child {
  max-width: 700px;
  margin: 0 auto;
  color: #E5EDF5;
  font-size: 16px;
  line-height: 1.65;
}

.vk-shop-content {
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 38px 22px 48px;
}

.vk-shop-heading {
  max-width: 760px;
  margin: 0 auto 30px;
  text-align: center;
}

.vk-shop-label {
  margin: 0 0 8px;
  color: #D66E17;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.3px;
}

.vk-shop-heading h2 {
  margin: 0 0 10px;
  color: #1F3A5C;
  font-size: clamp(26px, 4vw, 34px);
  line-height: 1.2;
}

.vk-shop-heading > p:last-child {
  margin: 0;
  color: #687789;
  font-size: 15px;
  line-height: 1.65;
}

.vk-shop-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  align-items: stretch;
}

.vk-product-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border: 1px solid #E1E7EF;
  border-radius: 13px;
  background: #FFFFFF;
  box-shadow: 0 4px 16px rgba(31, 58, 92, 0.06);
}

.vk-product-image-placeholder {
  min-height: 210px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 9px;
  background: #F5F7FA;
  color: #7A8795;
  font-size: 13px;
  font-weight: 600;
}

.vk-product-image-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: #E8EDF3;
  color: #1F3A5C;
  font-size: 27px;
}

.vk-product-details {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 19px;
}

.vk-product-category {
  margin: 0 0 8px;
  color: #D66E17;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.7px;
  text-transform: uppercase;
}

.vk-product-details h3 {
  margin: 0 0 10px;
  color: #1F3A5C;
  font-size: 19px;
  line-height: 1.35;
}

.vk-product-description {
  margin: 0 0 16px;
  color: #687789;
  font-size: 13px;
  line-height: 1.65;
}

.vk-product-price {
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin: 0 0 10px;
}

.vk-product-price strong {
  color: #1F3A5C;
  font-size: 25px;
  line-height: 1.2;
}

.vk-product-price span {
  color: #7A8795;
  font-size: 11px;
}

.vk-product-note,
.vk-product-shipping {
  margin: 0 0 9px;
  color: #687789;
  font-size: 11px;
  line-height: 1.55;
}

.vk-product-retailer {
  margin: 8px 0 16px;
  color: #687789;
  font-size: 12px;
}

.vk-product-retailer strong {
  color: #1F3A5C;
}

.vk-product-buy {
  display: block;
  width: 100%;
  margin-top: auto;
  padding: 13px 16px;
  border-radius: 7px;
  background: #E67E22;
  color: #FFFFFF;
  font-size: 14px;
  font-weight: 800;
  text-align: center;
  text-decoration: none;
  transition: background 0.2s ease;
}

.vk-product-buy:hover {
  background: #C96816;
  color: #FFFFFF;
}

.vk-product-unavailable {
  display: block;
  padding: 13px 16px;
  border-radius: 7px;
  background: #E8ECF1;
  color: #687789;
  font-size: 13px;
  font-weight: 700;
  text-align: center;
}

.vk-shop-empty {
  max-width: 780px;
  margin: 0 auto;
  padding: 25px 22px;
  border: 1px solid #E1E7EF;
  border-radius: 12px;
  background: #F8FAFC;
  text-align: center;
}

.vk-shop-empty h3 {
  margin: 0 0 9px;
  color: #1F3A5C;
  font-size: 20px;
  line-height: 1.3;
}

.vk-shop-empty p {
  max-width: 650px;
  margin: 0 auto;
  color: #687789;
  font-size: 14px;
  line-height: 1.65;
}

.vk-shop-disclosure {
  max-width: 780px;
  margin: 20px auto 0;
  color: #687789;
  font-size: 12px;
  line-height: 1.6;
  text-align: center;
}

.vk-shop-disclosure a {
  color: #C56A19;
  font-weight: 700;
  text-decoration: underline;
}

.vk-shop-packaging-link {
  max-width: 780px;
  margin: 28px auto 0;
  padding-top: 20px;
  border-top: 1px solid #E8ECF1;
  text-align: center;
}

.vk-shop-packaging-link p {
  margin: 0 0 8px;
  color: #687789;
  font-size: 13px;
  line-height: 1.5;
}

.vk-shop-packaging-link a {
  color: #1F3A5C;
  font-size: 14px;
  font-weight: 800;
}

@media (max-width: 850px) {
  .vk-shop-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .vk-shop-hero {
    padding: 34px 18px 32px;
  }

  .vk-shop-eyebrow {
    margin-bottom: 10px;
    font-size: 10px;
    letter-spacing: 1.1px;
  }

  .vk-shop-hero h1 {
    margin-bottom: 12px;
    font-size: clamp(29px, 8vw, 36px);
    line-height: 1.13;
  }

  .vk-shop-hero-inner > p:last-child {
    font-size: 14px;
    line-height: 1.55;
  }

  .vk-shop-content {
    padding: 28px 17px 34px;
  }

  .vk-shop-heading {
    margin-bottom: 20px;
  }

  .vk-shop-heading h2 {
    font-size: 27px;
  }

  .vk-shop-heading > p:last-child {
    font-size: 14px;
    line-height: 1.55;
  }

  .vk-shop-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .vk-product-image-placeholder {
    min-height: 190px;
  }

  .vk-product-details {
    padding: 17px;
  }

  .vk-product-details h3 {
    font-size: 18px;
  }

  .vk-shop-empty {
    padding: 21px 16px;
  }

  .vk-shop-empty h3 {
    font-size: 18px;
  }

  .vk-shop-empty p {
    font-size: 13px;
  }

  .vk-shop-packaging-link {
    margin-top: 22px;
    padding-top: 17px;
  }
}
`;

function StyledAffiliateShopPage() {
  return (
    <>
      <style>{shopStyles}</style>
      <AffiliateShopPage />
    </>
  );
}

export default StyledAffiliateShopPage;
