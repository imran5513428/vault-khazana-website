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

  // Use the first gallery image as an absolute URL for search engines
  // and social previews. The same image remains in the existing gallery.
  const productImage = product?.images?.[0] || '';
  const absoluteProductImage = productImage
    ? productImage.startsWith('http')
      ? productImage
      : `https://vaultkhazana.com${productImage.startsWith('/') ? '' : '/'}${productImage}`
    : undefined;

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
            price: product.pricePerUnit || product.price,
            availability: product.inStock
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
            // Same genuine return policy link as the site-wide Organization
            // markup. Repeated on the Offer itself because Google's Merchant
            // listing check evaluates the Offer in isolation. No return
            // window or fee is stated here, since the actual policy does
            // not specify one.
            hasMerchantReturnPolicy: {
              '@type': 'MerchantReturnPolicy',
              merchantReturnLink: 'https://vaultkhazana.com/shipping-policy'
            }
          }
        }
      : null
  });

  // All hooks must run before any conditional return.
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
  const selectedVariant =
    variants.find((variant) => variant.id === selectedVariantId) || null;

  const sellingUnit = product.sellingUnit || 'piece';
  const moq = Number(product.moq) || 1;
  const step = Number(product.step) || 1;
  const packSize = Number(product.packSize) || null;

  const pricePerUnit = Number(
    selectedVariant?.pricePerUnit ??
    selectedVariant?.price ??
    product.pricePerUnit ??
    product.price ??
    0
  );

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