
import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AFFILIATE_MARKETS,
  getAffiliateProductBySlug,
  isValidAffiliateProduct
} from '../data/affiliateCatalog';

function AffiliateProductPage() {
  const { slug } = useParams();

  const product = getAffiliateProductBySlug(slug);
  const isValid = isValidAffiliateProduct(product);

  const image = product?.imageUrl || product?.image || '';
  const categoryName =
    product?.categoryName || product?.category || '';

  const eligibleMarkets = (product?.markets || []).map(
    (marketId) =>
      AFFILIATE_MARKETS.find(
        (market) => market.id === marketId
      )?.name || marketId
  );

  useEffect(() => {
    const scriptId = 'affiliate-product-jsonld';

    const existing = document.getElementById(scriptId);

    if (!isValid) {
      existing?.remove();
      return undefined;
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      ...(image ? { image } : {}),
      ...(product.brand
        ? {
            brand: {
              '@type': 'Brand',
              name: product.brand
            }
          }
        : {}),
      ...(product.sku ? { sku: product.sku } : {})
    };

    const script =
      existing || document.createElement('script');

    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(structuredData);

    if (!existing) {
      document.head.appendChild(script);
    }

    return () => {
      document.getElementById(scriptId)?.remove();
    };
  }, [isValid, product, image]);

  const handleRetailerClick = () => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'affiliate_click', {
        event_category: 'affiliate',
        event_label: product.name,
        retailer: product.retailer || '',
        product_id: product.id
      });
    }
  };

  if (!isValid) {
    return (
      <main className="affiliate-detail">
        <div className="affiliate-detail-container">
          <p className="affiliate-detail-eyebrow">
            VAULT KHAZANA · GLOBAL DISCOVERY
          </p>

          <h1>Product Not Available</h1>

          <p>
            This product is not currently available in our
            verified catalogue.
          </p>

          <Link
            to="/discover"
            className="affiliate-detail-back"
          >
            Return to Discover Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="affiliate-detail">
      <div className="affiliate-detail-container">
        <nav className="affiliate-detail-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/discover">Discover Products</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="affiliate-detail-grid">
          <div className="affiliate-detail-image">
            {image ? (
              <img src={image} alt={product.name} />
            ) : (
              <div className="affiliate-detail-no-image">
                Product image unavailable
              </div>
            )}
          </div>

          <section className="affiliate-detail-info">
            <p className="affiliate-detail-eyebrow">
              {categoryName || 'PRODUCT DISCOVERY'}
            </p>

            <h1>{product.name}</h1>

            {product.description && (
              <p className="affiliate-detail-description">
                {product.description}
              </p>
            )}

            {(product.priceLabel || product.price) && (
              <p className="affiliate-detail-price">
                {product.priceLabel || product.price}
              </p>
            )}

            {product.priceNote && (
              <p className="affiliate-detail-note">
                {product.priceNote}
              </p>
            )}

            <div className="affiliate-detail-facts">
              {product.retailer && (
                <p>
                  <strong>Retailer:</strong> {product.retailer}
                </p>
              )}

              {product.affiliateNetwork && (
                <p>
                  <strong>Affiliate network:</strong>{' '}
                  {product.affiliateNetwork}
                </p>
              )}

              {eligibleMarkets.length > 0 && (
                <p>
                  <strong>Eligible destinations:</strong>{' '}
                  {eligibleMarkets.join(', ')}
                </p>
              )}

              {product.shippingNote && (
                <p>
                  <strong>Shipping:</strong> {product.shippingNote}
                </p>
              )}
            </div>

            {product.specifications &&
              typeof product.specifications === 'object' && (
                <div className="affiliate-detail-specifications">
                  <h2>Product details</h2>

                  <dl>
                    {Object.entries(product.specifications).map(
                      ([key, value]) =>
                        ['string', 'number', 'boolean'].includes(
                          typeof value
                        ) && (
                          <div key={key}>
                            <dt>{key}</dt>
                            <dd>{String(value)}</dd>
                          </div>
                        )
                    )}
                  </dl>
                </div>
              )}

            <a
              className="affiliate-detail-button"
              href={product.affiliateUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              onClick={handleRetailerClick}
            >
              View Product at Retailer
            </a>

            <p className="affiliate-detail-disclaimer">
              You will continue to the retailer's website.
              Prices, availability, delivery and final terms
              are determined by the retailer.
            </p>

            <p className="affiliate-detail-disclosure">
              We may earn a commission from qualifying purchases
              through affiliate links, at no additional cost to you.
              <br />
              <Link to="/affiliate-disclosure">
                Read our affiliate disclosure
              </Link>
            </p>
          </section>
        </div>
      </div>

      <style>{`
        .affiliate-detail {
          background: #F5F7FA;
          color: #1F3A5C;
          min-height: 70vh;
          padding: 35px 0 65px;
        }

        .affiliate-detail-container {
          width: min(1120px, calc(100% - 36px));
          margin: 0 auto;
        }

        .affiliate-detail-breadcrumb {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          color: #657386;
          font-size: 13px;
          margin-bottom: 30px;
        }

        .affiliate-detail-breadcrumb a {
          color: #1F3A5C;
          text-decoration: none;
        }

        .affiliate-detail-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 42px;
          align-items: start;
        }

        .affiliate-detail-image {
          min-height: 360px;
          background: #fff;
          border: 1px solid #E1E6EC;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .affiliate-detail-image img {
          width: 100%;
          max-height: 520px;
          object-fit: contain;
        }

        .affiliate-detail-no-image {
          padding: 30px;
          color: #657386;
        }

        .affiliate-detail-eyebrow {
          color: #C16A20;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .affiliate-detail-info h1 {
          font-size: clamp(28px, 4vw, 42px);
          line-height: 1.2;
          margin: 10px 0 18px;
        }

        .affiliate-detail-description {
          color: #526174;
          line-height: 1.8;
        }

        .affiliate-detail-price {
          font-size: 25px;
          font-weight: 800;
          margin: 20px 0 5px;
        }

        .affiliate-detail-note,
        .affiliate-detail-disclaimer {
          color: #657386;
          font-size: 13px;
          line-height: 1.7;
        }

        .affiliate-detail-facts {
          background: #fff;
          border: 1px solid #E1E6EC;
          border-radius: 10px;
          padding: 16px 19px;
          margin: 22px 0;
        }

        .affiliate-detail-facts p {
          line-height: 1.6;
          margin: 8px 0;
          overflow-wrap: anywhere;
        }

        .affiliate-detail-specifications {
          margin: 25px 0;
        }

        .affiliate-detail-specifications h2 {
          font-size: 19px;
        }

        .affiliate-detail-specifications dl {
          margin: 0;
        }

        .affiliate-detail-specifications dl div {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          padding: 10px 0;
          border-bottom: 1px solid #DDE4EC;
        }

        .affiliate-detail-specifications dt {
          font-weight: 700;
        }

        .affiliate-detail-specifications dd {
          margin: 0;
          text-align: right;
          overflow-wrap: anywhere;
        }

        .affiliate-detail-button {
          display: inline-block;
          background: #E67E22;
          color: #fff;
          text-decoration: none;
          font-weight: 800;
          border-radius: 7px;
          padding: 15px 22px;
          margin-top: 10px;
        }

        .affiliate-detail-button:hover {
          background: #CF6C17;
        }

        .affiliate-detail-disclosure {
          margin-top: 22px;
          color: #657386;
          font-size: 13px;
          line-height: 1.8;
        }

        .affiliate-detail-disclosure a {
          color: #B85D1B;
          font-weight: 700;
        }

        .affiliate-detail-back {
          display: inline-block;
          margin-top: 18px;
          color: #B85D1B;
          font-weight: 700;
        }

        @media (max-width: 760px) {
          .affiliate-detail-grid {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .affiliate-detail-image {
            min-height: 260px;
          }

          .affiliate-detail-image img {
            max-height: 360px;
          }
        }
      `}</style>
    </main>
  );
}

export default AffiliateProductPage;
