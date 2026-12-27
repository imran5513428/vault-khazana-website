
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
            Explore useful kitchen gadgets, home essentials,
            electronics and interesting products from online
            shopping platforms around the world.
          </p>
        </div>
      </section>

      <section className="vk-shop-content">
        <div className="vk-shop-heading">
          <p className="vk-shop-label">EXPLORE OUR COLLECTION</p>
          <h2>Shop Online</h2>
          <p>
            Discover selected products from different shopping
            platforms. Check product details, prices and delivery
            availability with the retailer before ordering.
          </p>
        </div>

        {products.length > 0 ? (
          <div className="vk-shop-grid">
            {products.map((product) => (
              <article className="vk-product-card" key={product.id}>
                <div className="vk-product-image-placeholder">
                  <span className="vk-product-image-icon">✦</span>
                  <span>Product image coming soon</span>
                </div>

                <div className="vk-product-details">
                  <p className="vk-product-category">
                    {product.subcategory}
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

                  <p className="vk-product-note">
                    {product.priceNote}
                  </p>

                  <p className="vk-product-shipping">
                    {product.shippingNote}
                  </p>

                  <p className="vk-product-retailer">
                    Retailer: <strong>{product.retailer}</strong>
                  </p>

                  {hasValidAffiliateDestination(product) && (
                    <a
                      className="vk-product-buy"
                      href={product.affiliateUrl}
                      target="_blank"
                      rel="sponsored nofollow noopener noreferrer"
                    >
                      Buy on {product.retailer} ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="vk-shop-empty">
            <h3>New Finds Are on the Way</h3>
            <p>
              We are reviewing products from selected retailers.
              New products will appear here as they are added
              to our collection.
            </p>
          </div>
        )}

        <p className="vk-shop-disclosure">
          Some links on this website are affiliate links. We may
          earn a commission from qualifying purchases at no
          additional cost to you.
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
  max-width: 820px;
  margin: 0 auto;
}

.vk-shop-eyebrow {
  margin: 0 0 14px;
  color: #FFD39B;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1.6px;
}

.vk-shop-hero h1 {
  margin: 0 0 16px;
  color: #FFFFFF;
  font-size: clamp(30px, 5vw, 48px);
  font-weight: 800;
  line-height: 1.12;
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
}

.vk-shop-heading > p:last-child {
  color: #687789;
  font-size: 15px;
  line-height: 1.65;
}

.vk-shop-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.vk-product-card {
  display: flex;
  flex-direction: column;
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
  margin-bottom: 10px;
}

.vk-product-price strong {
  color: #1F3A5C;
  font-size: 25px;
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
  margin-top: auto;
  padding: 13px 16px;
  border-radius: 7px;
  background: #E67E22;
  color: #FFFFFF;
  font-size: 14px;
  font-weight: 800;
  text-align: center;
  text-decoration: none;
}

.vk-product-buy:hover {
  background: #C96816;
  color: #FFFFFF;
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
  color: #1F3A5C;
}

.vk-shop-empty p {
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
}

.vk-shop-packaging-link {
  max-width: 780px;
  margin: 28px auto 0;
  padding-top: 20px;
  border-top: 1px solid #E8ECF1;
  text-align: center;
}

.vk-shop-packaging-link p {
  color: #687789;
  font-size: 13px;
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

  .vk-shop-hero h1 {
    font-size: clamp(29px, 8vw, 36px);
  }

  .vk-shop-hero-inner > p:last-child {
    font-size: 14px;
  }

  .vk-shop-content {
    padding: 28px 17px 34px;
  }

  .vk-shop-grid {
    grid-template-columns: 1fr;
  }

  .vk-product-image-placeholder {
    min-height: 190px;
  }

  .vk-product-details {
    padding: 17px;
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
