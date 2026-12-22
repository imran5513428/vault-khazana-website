import React, { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import useCartStore from '../store/cartStore';
import useSEO from '../hooks/useSEO';
import {
  getProductById,
  getCategoryById,
  getProductsByCategory,
  getProductLineTotal
} from '../data/products';

function ProductDetailPage() {
  const { id } = useParams();
  const product = getProductById(id);

  const variants = Array.isArray(product?.variants)
    ? product.variants
    : [];

  // All hooks must run before any conditional return, in the same order
  // every render.
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(
    variants.length > 0 ? variants[0].id : null
  );
  const [selectedQuantity, setSelectedQuantity] = useState(
    Number(product?.moq) || 1
  );
  const [isAdding, setIsAdding] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [quantityError, setQuantityError] = useState('');

  const touchStartX = useRef(null);
  const addToCart = useCartStore((state) => state.addToCart);
  const getQuantity = useCartStore((state) => state.getQuantity);

  useEffect(() => {
    const nextVariants = Array.isArray(product?.variants)
      ? product.variants
      : [];

    setSelectedVariantId(
      nextVariants.length > 0 ? nextVariants[0].id : null
    );
    setSelectedQuantity(Number(product?.moq) || 1);
    setSelectedImage(0);
    setQuantityError('');
    setIsAdded(false);
  }, [product?.id]);

  // Resolve the currently selected variant as a plain value (not a hook)
  // so both the on-page price below and the structured data passed to
  // useSEO use exactly the same figure.
  const selectedVariant =
    variants.find((variant) => variant.id === selectedVariantId) || null;

  // Use the first gallery image as an absolute URL for search engines
  // and social previews. The same image remains in the existing gallery.
  const productImage = product?.images?.[0] || '';
  const absoluteProductImage = productImage
    ? productImage.startsWith('http')
      ? productImage
      : `https://vaultkhazana.com${productImage.startsWith('/') ? '' : '/'}${productImage}`
    : undefined;

  // The price of the variant currently selected on the page. Falls back
  // to the base product price only when there is no variant selected.
  // This is the single source of truth used for both the visible price
  // and the structured data offer price below, so they can never drift
  // apart, and it is recalculated whenever the shopper picks a different
  // variant.
  const structuredDataPrice = Number(
    selectedVariant?.pricePerUnit ??
    selectedVariant?.price ??
    product?.pricePerUnit ??
    product?.price ??
    0
  );

  // Unique per-product SEO: title, meta description, OG/Twitter tags,
  // canonical URL and Product structured data (price, stock, image).
  // Must run before the early "not found" return, like every other hook.
  useSEO({
    title: product
      ? `${product.name} | VAULT KHAZANA`
      : 'Product Not Found | VAULT KHAZANA',
    description: product
      ? (product.overview ||
         product.description ||
         `Buy ${product.name} online with delivery in Islamabad and Rawalpindi.`)
      : 'The product you are looking for could not be found.',
    image: absoluteProductImage,
    path: `/product/${id}`,
    jsonLd: product
      ? {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: product.overview || product.description,
          image: absoluteProductImage,
          sku: product.id,
          // Only included when the product record carries a genuine,
          // verified value. Never defaulted or guessed, and never set
          // to the store name, so we don't claim VAULT KHAZANA
          // manufactures the product.
          ...(product.brand ? { brand: { '@type': 'Brand', name: product.brand } } : {}),
          ...(product.gtin ? { gtin: product.gtin } : {}),
          ...(product.mpn ? { mpn: product.mpn } : {}),
          offers: {
            '@type': 'Offer',
            url: `https://vaultkhazana.com/product/${product.id}`,
            priceCurrency: 'PKR',
            // Always the price of the variant currently selected on the
            // page (see structuredDataPrice above), so this stays correct
            // as the shopper switches between sizes/variants.
            price: structuredDataPrice,
            availability: product.inStock
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
            // References the single, site-wide return policy declared once
            // on the Organization in App.jsx (by its stable @id), instead
            // of repeating the policy's fields on every product. No return
            // window, fee or change-of-mind terms are stated or implied.
            hasMerchantReturnPolicy: {
              '@id': 'https://vaultkhazana.com/#return-policy'
            }
          }
        }
      : null
  });

  if (!product) {
    return (
      <div className="product-detail-page">
        <div className="container">
          <div className="product-not-found">
            <h1>Product Not Found</h1>
            <p>The product you're looking for doesn't exist.</p>
            <Link to="/" className="btn btn-primary">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const category = getCategoryById(product.categoryId);

  const sellingUnit = product.sellingUnit || 'piece';
  const moq = Number(product.moq) || 1;
  const step = Number(product.step) || 1;
  const packSize = Number(product.packSize) || null;

  // Same value already computed above for the structured data offer, so
  // the visible price and the structured data price can never disagree.
  const pricePerUnit = structuredDataPrice;

  const displayedDimensions =
    selectedVariant?.dimensions || product.dimensions;

  const images = Array.isArray(product.images)
    ? product.images.filter(Boolean)
    : [];

  const displayedImage = images[selectedImage] || images[0] || '';

  const cartQuantity = getQuantity(id, selectedVariant?.id);

  const relatedProducts = getProductsByCategory(product.categoryId)
    .filter((item) => item.id !== product.id);

  const getUnitName = (unit, quantity = 1) => {
    const plural = quantity !== 1;

    switch (unit) {
      case 'kg':
        return 'kg';
      case '250g':
        return '250g pack';
      case 'pair':
        return plural ? 'pairs' : 'pair';
      case 'pack':
        return plural ? 'packs' : 'pack';
      case 'roll':
        return plural ? 'rolls' : 'roll';
      case 'set':
        return plural ? 'sets' : 'set';
      case 'carton':
        return plural ? 'cartons' : 'carton';
      case 'weight':
        return selectedVariant?.orderQuantity || product.pack || 'weight';
      default:
        return plural ? 'pieces' : 'piece';
    }
  };

  const getQuantityLabel = (quantity) => {
    if (sellingUnit === 'pack' && packSize) {
      const pieces = quantity * packSize;
      return `${quantity} ${getUnitName('pack', quantity)} (${pieces} pieces)`;
    }

    return `${quantity} ${getUnitName(sellingUnit, quantity)}`;
  };

  const getPriceBasisLabel = () => {
    switch (sellingUnit) {
      case 'kg':
        return 'kg';
      case '250g':
        return '250g pack';
      case 'pair':
        return 'pair';
      case 'pack':
        return product.pack
          ? `pack (${product.pack})`
          : packSize
            ? `pack of ${packSize} pieces`
            : 'pack';
      case 'roll':
        return 'roll';
      case 'set':
        return product.pack ? `set (${product.pack})` : 'set';
      case 'carton':
        return 'carton';
      case 'weight':
        return selectedVariant?.orderQuantity || product.pack || 'weight';
      default:
        return 'piece';
    }
  };

  const selectedQuantityTotal = product.pairOffer
    ? getProductLineTotal(product, selectedQuantity)
    : pricePerUnit * selectedQuantity;

  const displayPrice = pricePerUnit;

  const handleQuantityChange = (event) => {
    const value = event.target.value;

    if (value === '') {
      setQuantityError('Please enter a quantity.');
      return;
    }

    const quantity = Number(value);

    if (!Number.isInteger(quantity) || quantity < moq) {
      setQuantityError(`Minimum order is ${getQuantityLabel(moq)}.`);
      return;
    }

    if ((quantity - moq) % step !== 0) {
      setQuantityError(
        step > 1
          ? `Please increase the quantity in steps of ${step}.`
          : 'Please enter a valid quantity.'
      );
      return;
    }

    setQuantityError('');
    setSelectedQuantity(quantity);
  };

  const changeQuantity = (direction) => {
    setQuantityError('');

    setSelectedQuantity((current) => {
      if (direction === 'increase') return current + step;
      return Math.max(moq, current - step);
    });
  };

  const handleVariantChange = (variantId) => {
    setSelectedVariantId(variantId);
    setQuantityError('');
    setIsAdded(false);
  };

  const handleAddToCart = () => {
    if (quantityError || selectedQuantity < moq) return;

    setIsAdding(true);

    const result = addToCart(
      product.id,
      selectedQuantity,
      selectedVariant?.id
    );

    setIsAdding(false);

    if (!result?.success) {
      setQuantityError(
        result?.error || 'Unable to add this product to the cart.'
      );
      return;
    }

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const showPreviousImage = () => {
    if (images.length <= 1) return;

    setSelectedImage((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const showNextImage = () => {
    if (images.length <= 1) return;

    setSelectedImage((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const distance =
      event.changedTouches[0].clientX - touchStartX.current;

    touchStartX.current = null;

    if (Math.abs(distance) < 50) return;

    if (distance < 0) {
      showNextImage();
    } else {
      showPreviousImage();
    }
  };

  return (
    <div className="product-detail-page">
      <div className="breadcrumb-section">
        <div className="container">
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to={`/category/${category?.slug || ''}`}>
              {category?.name || 'Products'}
            </Link>
            <span>/</span>
            <span>{product.name}</span>
          </nav>
        </div>
      </div>

      <section className="product-detail-section">
        <div className="container">
          <div className="product-detail-grid">
            <div className="product-gallery">
              <div
                className="main-image"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {displayedImage && (
                  <img src={displayedImage} alt={product.name} />
                )}

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="secondary-slide-arrow secondary-slide-prev"
                      onClick={showPreviousImage}
                      aria-label="Previous product image"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="secondary-slide-arrow secondary-slide-next"
                      onClick={showNextImage}
                      aria-label="Next product image"
                    >
                      ›
                    </button>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="thumbnails">
                  {images.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      className={`thumbnail ${
                        selectedImage === index ? 'active' : ''
                      }`}
                      onClick={() => setSelectedImage(index)}
                      aria-label={`View product image ${index + 1}`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} image ${index + 1}`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="product-info">
              <p className="product-category">
                {category?.name || 'Product'}
              </p>

              <h1 className="product-title">{product.name}</h1>

              {displayedDimensions && (
                <p className="product-dimensions">
                  {displayedDimensions}
                </p>
              )}

              {variants.length > 0 && (
                <div className="product-variant-section">
                  <label className="variant-label">Choose Size</label>

                  <div className="variant-options">
                    {variants.map((variant) => (
                      <button
                        key={variant.id}
                        type="button"
                        className={`variant-option ${
                          selectedVariantId === variant.id ? 'active' : ''
                        }`}
                        onClick={() => handleVariantChange(variant.id)}
                        disabled={isAdding}
                        aria-pressed={selectedVariantId === variant.id}
                      >
                        <span className="variant-option-label">
                          {variant.label}
                        </span>

                        {(variant.quantity || variant.orderQuantity) && (
                          <span className="variant-option-quantity">
                            {variant.quantity || variant.orderQuantity}
                          </span>
                        )}

                        <span className="variant-option-price">
                          Rs {Number(
                            variant.price ?? variant.pricePerUnit ?? 0
                          ).toLocaleString('en-PK')}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="product-pricing-section">
                <p className="product-price">
                  Rs {displayPrice.toLocaleString('en-PK', {
                    maximumFractionDigits: 2
                  })}
                </p>

                <p className="product-pack-info">
                  per {getPriceBasisLabel()}
                </p>

                {sellingUnit === 'pack' && packSize && (
                  <p className="product-unit-price">
                    {packSize} pieces per pack
                    {' · '}
                    Equivalent to Rs {(pricePerUnit / packSize).toLocaleString(
                      'en-PK',
                      { maximumFractionDigits: 2 }
                    )} per piece
                  </p>
                )}

                {product.pairOffer && (
                  <p className="product-unit-price">
                    {product.pairOffer.note}
                  </p>
                )}
              </div>

              <div className="stock-status">
                {product.inStock ? (
                  <span className="in-stock">✓ In Stock</span>
                ) : (
                  <span className="out-of-stock">Out of Stock</span>
                )}
              </div>

              <div className="add-to-cart-section">
                <div className="product-quantity-section">
                  <label
                    htmlFor="product-quantity"
                    className="quantity-label"
                  >
                    Quantity
                  </label>

                  <div className="quantity-controls">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => changeQuantity('decrease')}
                      disabled={selectedQuantity <= moq || isAdding || !product.inStock}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <input
                      id="product-quantity"
                      type="number"
                      value={selectedQuantity}
                      onChange={handleQuantityChange}
                      min={moq}
                      step={step}
                      inputMode="numeric"
                      className="qty-input"
                      disabled={isAdding || !product.inStock}
                      aria-describedby={quantityError ? 'quantity-error' : undefined}
                    />

                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => changeQuantity('increase')}
                      disabled={isAdding || !product.inStock}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <p className="quantity-help">
                    Minimum: {getQuantityLabel(moq)}
                    {step > 1 && ` · Add in steps of ${step}`}
                  </p>

                  <p
                    className="product-selected-total"
                    aria-live="polite"
                    style={{
                      margin: '10px 0 0',
                      fontSize: '1.05rem',
                      fontWeight: 700,
                      color: '#1F3A5C'
                    }}
                  >
                    Order total: Rs {selectedQuantityTotal.toLocaleString(
                      'en-PK',
                      { maximumFractionDigits: 2 }
                    )}
                    <span
                      style={{
                        display: 'block',
                        marginTop: '3px',
                        fontSize: '0.8rem',
                        fontWeight: 400,
                        color: '#667085'
                      }}
                    >
                      Product total only; delivery charges are not included.
                    </span>
                  </p>

                  {quantityError && (
                    <p
                      id="quantity-error"
                      className="quantity-error"
                      role="alert"
                    >
                      {quantityError}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!product.inStock || isAdding || Boolean(quantityError)}
                  className={`btn btn-accent btn-lg add-to-cart-btn ${
                    isAdded ? 'added' : ''
                  }`}
                >
                  {isAdding
                    ? 'Adding...'
                    : isAdded
                      ? 'Added to Cart!'
                      : 'Add to Cart'}
                </button>

                {cartQuantity > 0 && (
                  <p className="cart-qty">
                    {getQuantityLabel(cartQuantity)} in cart
                  </p>
                )}
              </div>

              <div className="product-section">
                <h2>About this product</h2>
                <p>{product.overview || product.description || product.name}</p>
                {product.description &&
                  product.description !== product.overview && (
                    <p>{product.description}</p>
                  )}
              </div>

              <div className="product-section">
                <h2>Product Details</h2>

                <dl className="details-list">
                  {displayedDimensions && (
                    <>
                      <dt>Dimensions</dt>
                      <dd>{displayedDimensions}</dd>
                    </>
                  )}

                  {(selectedVariant?.capacity || product.capacity) && (
                    <>
                      <dt>Capacity</dt>
                      <dd>{selectedVariant?.capacity || product.capacity}</dd>
                    </>
                  )}

                  {product.material && (
                    <>
                      <dt>Material</dt>
                      <dd>{product.material}</dd>
                    </>
                  )}

                  {product.shape && (
                    <>
                      <dt>Shape</dt>
                      <dd>{product.shape}</dd>
                    </>
                  )}

                  {product.colour && (
                    <>
                      <dt>Colour</dt>
                      <dd>{product.colour}</dd>
                    </>
                  )}

                  {product.lid && (
                    <>
                      <dt>Lid</dt>
                      <dd>{product.lid}</dd>
                    </>
                  )}

                  {product.pack && (
                    <>
                      <dt>Pack Size</dt>
                      <dd>{product.pack}</dd>
                    </>
                  )}
                </dl>
              </div>

              {product.suitableFor && (
                <div className="product-section">
                  <h2>Suitable for</h2>
                  <p>{product.suitableFor}</p>
                </div>
              )}

              {product.idealFor && (
                <div className="product-section">
                  <h2>Ideal for</h2>
                  <p>{product.idealFor}</p>
                </div>
              )}

              {product.recommendation && (
                <div className="product-section recommendation">
                  <strong>Our Recommendation</strong>
                  <p>{product.recommendation}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="section related-products-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">
                More from {category?.name || 'this category'}
              </p>
              <h2>You May Also Like</h2>
              <p>Explore other products from this category.</p>
            </div>

            <div
              className="related-products-track"
              style={{
                display: 'flex',
                gap: '20px',
                overflowX: 'auto',
                overflowY: 'hidden',
                paddingBottom: '12px',
                WebkitOverflowScrolling: 'touch'
              }}
            >
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  to={`/product/${relatedProduct.id}`}
                  className="product-card"
                  style={{ flex: '0 0 260px' }}
                >
                  <div className="product-image">
                    {relatedProduct.images?.[0] && (
                      <img
                        src={relatedProduct.images[0]}
                        alt={relatedProduct.name}
                      />
                    )}
                  </div>

                  <div className="product-info">
                    <p className="product-category">
                      {category?.name}
                    </p>
                    <h3 className="product-name">
                      {relatedProduct.name}
                    </h3>
                    <p className="product-price">
                      Rs {Number(
                        relatedProduct.pricePerUnit ??
                        relatedProduct.price ??
                        0
                      ).toLocaleString('en-PK')}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default ProductDetailPage;
