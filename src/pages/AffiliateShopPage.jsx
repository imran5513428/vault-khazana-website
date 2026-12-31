
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AFFILIATE_MARKETS,
  getAffiliateProductsByMarket,
  getAffiliateCategoriesFromProducts,
  hasValidAffiliateDestination
} from '../data/affiliateCatalog';

function AffiliateShopPage() {
  const [market, setMarket] = useState('all');
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');

  // Keep the complete product list for the selected market.
  const marketProducts = useMemo(
    () => getAffiliateProductsByMarket(market),
    [market]
  );

  // Categories must not disappear when a search or category filter is used.
  const categories = useMemo(
    () => getAffiliateCategoriesFromProducts(marketProducts),
    [marketProducts]
  );

  // Apply category and search filters separately.
  const products = useMemo(() => {
    let result = marketProducts;

    if (category !== 'all') {
      result = result.filter(
        (product) => product.categoryId === category
      );
    }

    const term = search.trim().toLowerCase();

    if (term) {
      result = result.filter((product) =>
        [
          product.name,
          product.description,
          product.retailer,
          product.categoryName,
          product.subcategory
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(term)
      );
    }

    return [...result].sort(
      (a, b) =>
        Number(b.featured === true) -
        Number(a.featured === true)
    );
  }, [marketProducts, category, search]);

  const availableMarkets = AFFILIATE_MARKETS.filter(
    (item) => item.id !== 'all'
  );

  return (
    <main className="vk-affiliate">
      <section className="vk-affiliate-hero">
        <div className="vk-affiliate-container">
          <p className="vk-affiliate-eyebrow">
            VAULT KHAZANA · GLOBAL DISCOVERY
          </p>

          <h1>
            Discover Products.
            <br />
            Shop Across Markets.
          </h1>

          <p>
            Explore useful products from retailers around the
            world. We focus on worthwhile finds, clear information
            and shopping options that match your destination.
          </p>

          <a href="#affiliate-products" className="vk-affiliate-cta">
            EXPLORE PRODUCTS
          </a>
        </div>
      </section>

      <section
        className="vk-affiliate-container vk-affiliate-content"
        id="affiliate-products"
      >
        <div className="vk-affiliate-heading">
          <div>
            <p className="vk-affiliate-eyebrow">OUR COLLECTION</p>
            <h2>Shop Online</h2>
            <p>
              Browse verified products by shopping destination.
              Availability and delivery are confirmed by each retailer.
            </p>
          </div>
        </div>

        <div className="vk-affiliate-filters">
          <label>
            <span>Shopping destination</span>
            <select
              value={market}
              onChange={(event) => {
                setMarket(event.target.value);
                setCategory('all');
              }}
            >
              <option value="all">All destinations</option>
              {availableMarkets.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>Product category</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="all">All categories</option>
              {categories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <label className="vk-affiliate-search">
            <span>Search products</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products or retailers..."
            />
          </label>
        </div>

        {categories.length > 0 && (
          <div className="vk-affiliate-categories">
            <button
              type="button"
              className={category === 'all' ? 'active' : ''}
              onClick={() => setCategory('all')}
            >
              All products
            </button>

            {categories.map((item) => (
              <button
                type="button"
                key={item.id}
                className={category === item.id ? 'active' : ''}
                onClick={() => setCategory(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}

        {products.length > 0 ? (
          <div className="vk-affiliate-grid">
            {products.map((product) => {
              const image = product.imageUrl || product.image;
              const price = product.priceLabel || product.price;
              const categoryName =
                product.categoryName || product.category;
              const detailSlug = product.slug || product.id;

              return (
                <article
                  className="vk-affiliate-card"
                  key={product.id}
                >
                  {image && (
                    <div className="vk-affiliate-image">
                      <img
                        src={image}
                        alt={product.name}
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="vk-affiliate-card-body">
                    {categoryName && (
                      <p className="vk-affiliate-category">
                        {categoryName}
                      </p>
                    )}

                    <h3>{product.name}</h3>

                    <Link
                      className="vk-affiliate-details-link"
                      to={`/affiliate-product/${encodeURIComponent(detailSlug)}`}
                    >
                      View product details →
                    </Link>

                    {product.description && (
                      <p className="vk-affiliate-description">
                        {product.description}
                      </p>
                    )}

                    {price && (
                      <p className="vk-affiliate-price">
                        {price}
                      </p>
                    )}

                    {product.priceNote && (
                      <p className="vk-affiliate-note">
                        {product.priceNote}
                      </p>
                    )}

                    {product.shippingNote && (
                      <p className="vk-affiliate-note">
                        {product.shippingNote}
                      </p>
                    )}

                    {product.retailer && (
                      <p className="vk-affiliate-retailer">
                        Retailer: {product.retailer}
                      </p>
                    )}

                    {product.markets?.length > 0 && (
                      <p className="vk-affiliate-note">
                        Eligible destinations:{' '}
                        {product.markets
                          .map((id) =>
                            AFFILIATE_MARKETS.find(
                              (item) => item.id === id
                            )?.name || id
                          )
                          .join(', ')}
                      </p>
                    )}

                    {hasValidAffiliateDestination(product) && (
                      <a
                        className="vk-affiliate-product-link"
                        href={product.affiliateUrl}
                        target="_blank"
                        rel="sponsored nofollow noopener noreferrer"
                        onClick={() => {
                          if (typeof window.gtag === 'function') {
                            window.gtag('event', 'affiliate_click', {
                              event_category: 'affiliate',
                              event_label: product.name,
                              retailer: product.retailer || ''
                            });
                          }
                        }}
                      >
                        View at retailer
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="vk-affiliate-empty">
            <div className="vk-affiliate-empty-icon">✦</div>

            <h3>No products listed yet</h3>

            <p>
              We are researching products and affiliate opportunities
              for different markets. Products will appear here only
              after their information, affiliate links and destination
              eligibility have been checked.
            </p>

            <p>
              We do not display invented prices, unverified offers
              or ordinary retailer links as affiliate links.
            </p>
          </div>
        )}

        <div className="vk-affiliate-disclosure">
          <strong>Affiliate disclosure</strong>

          <p>
            Some links on this website may be affiliate links.
            We may earn a commission from qualifying purchases
            at no additional cost to you.
          </p>

          <Link to="/affiliate-disclosure">
            Read our full affiliate disclosure →
          </Link>
        </div>

        <div className="vk-affiliate-packaging">
          <h3>Looking for packaging and food-service supplies?</h3>

          <p>
            Explore our packaging products for businesses in
            Rawalpindi and Islamabad.
          </p>

          <Link
            to="/"
            state={{ scrollTo: 'shop-by-category' }}
          >
            Visit our Packaging Department →
          </Link>
        </div>
      </section>

      <style>{`
        .vk-affiliate {
          color: #1F3A5C;
          background: #F5F7FA;
          min-height: 70vh;
        }

        .vk-affiliate-container {
          width: min(1160px, calc(100% - 36px));
          margin: 0 auto;
        }

        .vk-affiliate-hero {
          background: linear-gradient(125deg, #1F3A5C, #294D73);
          color: #fff;
          padding: 76px 0 82px;
        }

        .vk-affiliate-hero h1 {
          font-size: clamp(34px, 5vw, 58px);
          line-height: 1.12;
          margin: 14px 0;
          letter-spacing: -1.5px;
        }

        .vk-affiliate-hero p:not(.vk-affiliate-eyebrow) {
          max-width: 650px;
          line-height: 1.8;
          color: #E4EAF1;
          font-size: 16px;
        }

        .vk-affiliate-eyebrow {
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          color: #E67E22;
          margin: 0 0 10px;
        }

        .vk-affiliate-cta,
        .vk-affiliate-product-link {
          display: inline-block;
          background: #E67E22;
          color: #fff;
          text-decoration: none;
          font-weight: 800;
          border-radius: 7px;
          padding: 13px 19px;
          margin-top: 18px;
        }

        .vk-affiliate-content {
          padding-top: 55px;
          padding-bottom: 65px;
        }

        .vk-affiliate-heading h2 {
          font-size: 32px;
          margin: 5px 0 8px;
        }

        .vk-affiliate-heading p:not(.vk-affiliate-eyebrow) {
          color: #657386;
          line-height: 1.7;
        }

        .vk-affiliate-filters {
          display: grid;
          grid-template-columns: 1fr 1fr 1.4fr;
          gap: 15px;
          margin: 28px 0 20px;
        }

        .vk-affiliate-filters label {
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-weight: 700;
          font-size: 13px;
        }

        .vk-affiliate-filters select,
        .vk-affiliate-filters input {
          width: 100%;
          min-height: 46px;
          border: 1px solid #D5DDE6;
          border-radius: 7px;
          padding: 10px 12px;
          background: #fff;
          color: #1F3A5C;
          font: inherit;
          box-sizing: border-box;
        }

        .vk-affiliate-categories {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin: 20px 0 28px;
        }

        .vk-affiliate-categories button {
          border: 1px solid #D5DDE6;
          background: #fff;
          color: #1F3A5C;
          border-radius: 30px;
          padding: 9px 14px;
          cursor: pointer;
          font-weight: 650;
        }

        .vk-affiliate-categories button.active {
          background: #1F3A5C;
          border-color: #1F3A5C;
          color: #fff;
        }

        .vk-affiliate-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        .vk-affiliate-card {
          background: #fff;
          border: 1px solid #E1E6EC;
          border-radius: 12px;
          overflow: hidden;
        }

        .vk-affiliate-image {
          height: 220px;
          background: #EDF1F5;
        }

        .vk-affiliate-image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .vk-affiliate-card-body {
          padding: 19px;
        }

        .vk-affiliate-category {
          color: #C16A20;
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
        }

        .vk-affiliate-card h3 {
          font-size: 19px;
          margin: 8px 0;
        }

        .vk-affiliate-details-link {
          display: inline-block;
          color: #B85D1B;
          font-size: 14px;
          font-weight: 750;
          text-decoration: none;
          margin: 3px 0 10px;
        }

        .vk-affiliate-details-link:hover {
          text-decoration: underline;
        }

        .vk-affiliate-description,
        .vk-affiliate-note {
          color: #657386;
          line-height: 1.6;
          font-size: 14px;
        }

        .vk-affiliate-price {
          font-size: 20px;
          font-weight: 800;
          margin-bottom: 4px;
        }

        .vk-affiliate-retailer {
          font-size: 13px;
          font-weight: 700;
        }

        .vk-affiliate-product-link {
          margin-top: 12px;
        }

        .vk-affiliate-empty {
          text-align: center;
          background: #fff;
          border: 1px solid #DDE4EC;
          border-radius: 12px;
          padding: 48px 22px;
          max-width: 760px;
          margin: 25px auto;
        }

        .vk-affiliate-empty-icon {
          color: #E67E22;
          font-size: 35px;
        }

        .vk-affiliate-empty h3 {
          font-size: 24px;
          margin: 12px 0;
        }

        .vk-affiliate-empty p {
          max-width: 610px;
          margin: 10px auto;
          line-height: 1.7;
          color: #657386;
        }

        .vk-affiliate-disclosure,
        .vk-affiliate-packaging {
          margin-top: 28px;
          padding: 23px;
          background: #fff;
          border: 1px solid #DDE4EC;
          border-radius: 10px;
          line-height: 1.7;
        }

        .vk-affiliate-disclosure p,
        .vk-affiliate-packaging p {
          color: #657386;
        }

        .vk-affiliate-disclosure a,
        .vk-affiliate-packaging a {
          color: #B85D1B;
          font-weight: 750;
        }

        @media (max-width: 760px) {
          .vk-affiliate-hero {
            padding: 55px 0 60px;
          }

          .vk-affiliate-filters {
            grid-template-columns: 1fr;
          }

          .vk-affiliate-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .vk-affiliate-card-body {
            padding: 13px;
          }

          .vk-affiliate-image {
            height: 155px;
          }

          .vk-affiliate-card h3 {
            font-size: 16px;
          }
        }

        @media (max-width: 420px) {
          .vk-affiliate-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}

export default AffiliateShopPage;
