
import React, { useEffect, useRef } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation
} from 'react-router-dom';

import './App.css';
import './styles/cart-product-polish.css';
import './styles/desktop-layout-fix.css';

import Header from './components/common/Header';
import Footer from './components/common/Footer';

import HomePage from './pages/HomePage';
import AffiliateShopPage from './pages/AffiliateShopPage';
import AboutUsPage from './pages/AboutUsPage';
import CategoryPage from './pages/CategoryPage';
import AffiliateCategoryPage from './pages/AffiliateCategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import BusinessSolutionsPage from './pages/BusinessSolutionsPage';
import ShippingPolicyPage from './pages/ShippingPolicyPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import GuidesPage from './pages/GuidesPage';
import AffiliateDisclosurePage from './pages/AffiliateDisclosurePage';
import EditorialPolicyPage from './pages/EditorialPolicyPage';
import NotFoundPage from './pages/NotFoundPage';

import useCartStore from './store/cartStore';
import trackEvent from './utils/analytics';

import {
  getProductById,
  getCategoryById,
  getCategoryBySlug
} from './data/products';

import {
  getAffiliateCategoryBySlug
} from './data/affiliateCatalog';

const SITE_NAME = 'VAULT KHAZANA';
const SITE_URL = 'https://vaultkhazana.com';
const SOCIAL_IMAGE = `${SITE_URL}/images/vault-khazana-og-image.jpg`;

const DEFAULT_DESCRIPTION =
  'Discover home appliances, crockery, electronics, furniture and business equipment, alongside packaging and food-service supplies.';

function updateMetaTag(attribute, key, content) {
  let element = document.head.querySelector(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

function updateCanonicalLink(url) {
  let element = document.head.querySelector(
    'link[rel="canonical"]'
  );

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }

  element.setAttribute('href', url);
}

/* Add Organization and WebSite structured data for search engines. */
function updateStructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        description: DEFAULT_DESCRIPTION,
        slogan: 'From Packaging to Brand',
        telephone: '+923335513428',
        hasMerchantReturnPolicy: {
          '@type': 'MerchantReturnPolicy',
          '@id': `${SITE_URL}/#return-policy`,
          merchantReturnLink: `${SITE_URL}/shipping-policy`
        },
        areaServed: [
          {
            '@type': 'City',
            name: 'Islamabad',
            containedInPlace: {
              '@type': 'Country',
              name: 'Pakistan'
            }
          },
          {
            '@type': 'City',
            name: 'Rawalpindi',
            containedInPlace: {
              '@type': 'Country',
              name: 'Pakistan'
            }
          }
        ]
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: DEFAULT_DESCRIPTION,
        publisher: {
          '@id': `${SITE_URL}/#organization`
        },
        inLanguage: 'en'
      }
    ]
  };

  let script = document.getElementById(
    'vault-khazana-structured-data'
  );

  if (!script) {
    script = document.createElement('script');
    script.id = 'vault-khazana-structured-data';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(structuredData);
}

function getPageMetadata(pathname) {
  if (pathname === '/') {
    return {
      title: `${SITE_NAME} | Home Appliances, Crockery & More`,
      description: DEFAULT_DESCRIPTION,
      indexable: true
    };
  }

  if (pathname === '/discover') {
    return {
      title: `Shop Online | Appliances, Crockery & More | ${SITE_NAME}`,
      description:
        'Explore selected home appliances, crockery, electronics, furniture, lifestyle products and business equipment from shopping partners.',
      indexable: true
    };
  }

  const affiliateCategoryMatch = pathname.match(
    /^\/discover\/([^/]+)/
  );

  if (affiliateCategoryMatch) {
    const category = getAffiliateCategoryBySlug(
      decodeURIComponent(affiliateCategoryMatch[1])
    );

    if (category) {
      return {
        title: `${category.name} | ${SITE_NAME}`,
        description: category.description,
        indexable: true
      };
    }

    return {
      title: `Category Not Found | ${SITE_NAME}`,
      description: 'This shopping category could not be found.',
      indexable: false
    };
  }

  const categoryMatch = pathname.match(/^\/category\/([^/]+)/);

  if (categoryMatch) {
    const category = getCategoryBySlug(
      decodeURIComponent(categoryMatch[1])
    );

    if (category) {
      return {
        title: `${category.name} | ${SITE_NAME}`,
        description:
          `${category.description}. Shop packaging and food-service ` +
          'supplies with local delivery in Islamabad and Rawalpindi.',
        indexable: true
      };
    }

    return {
      title: `Category Not Found | ${SITE_NAME}`,
      description: 'This product category could not be found.',
      indexable: false
    };
  }

  const productMatch = pathname.match(/^\/product\/([^/]+)/);

  if (productMatch) {
    const product = getProductById(
      decodeURIComponent(productMatch[1])
    );

    if (product) {
      const category = getCategoryById(product.categoryId);

      const productDescription =
        product.overview ||
        product.description ||
        `${product.name} available from VAULT KHAZANA.`;

      return {
        title: `${product.name} | ${SITE_NAME}`,
        description:
          `${productDescription} ` +
          'Local delivery in Islamabad and Rawalpindi.',
        indexable: true,
        categoryName: category?.name || ''
      };
    }

    return {
      title: `Product Not Found | ${SITE_NAME}`,
      description: 'This product could not be found.',
      indexable: false
    };
  }

  const pages = {
    '/about-us': {
      title: `About Us | ${SITE_NAME}`,
      description:
        'Learn about VAULT KHAZANA and our shopping and packaging services.',
      indexable: true
    },
    '/business-solutions': {
      title: `Custom Packaging & Branding | ${SITE_NAME}`,
      description:
        'Explore custom packaging, printed cups, branded bags, labels and printing support for your business.',
      indexable: true
    },
    '/shipping-policy': {
      title: `Shipping & Payment Policy | ${SITE_NAME}`,
      description:
        'Read VAULT KHAZANA delivery coverage, delivery charges and payment information.',
      indexable: true
    },
    '/privacy-policy': {
      title: `Privacy Policy | ${SITE_NAME}`,
      description:
        'Read how VAULT KHAZANA handles information submitted through its website.',
      indexable: true
    },
    '/terms-of-service': {
      title: `Terms of Service | ${SITE_NAME}`,
      description:
        'Review the terms for using the VAULT KHAZANA website and placing orders.',
      indexable: true
    },
    '/guides': {
      title: `Buying Guides & Advice | ${SITE_NAME}`,
      description:
        'Practical buying guides for home appliances, crockery, electronics, kitchenware and business equipment.',
      indexable: true
    },
    '/affiliate-disclosure': {
      title: `Affiliate Disclosure | ${SITE_NAME}`,
      description:
        'Learn how affiliate links and commercial relationships may work on the VAULT KHAZANA website.',
      indexable: true
    },
    '/editorial-policy': {
      title: `Editorial Policy | ${SITE_NAME}`,
      description:
        'Read the VAULT KHAZANA standards for research, product comparisons, transparency and corrections.',
      indexable: true
    },
    '/cart': {
      title: `Your Cart | ${SITE_NAME}`,
      description: 'Review your selected VAULT KHAZANA products.',
      indexable: false
    },
    '/checkout': {
      title: `Checkout | ${SITE_NAME}`,
      description: 'Submit your VAULT KHAZANA order details.',
      indexable: false
    }
  };

  return pages[pathname] || {
    title: `Page Not Found | ${SITE_NAME}`,
    description: 'The requested VAULT KHAZANA page could not be found.',
    indexable: false
  };
}

function RouteMetadata() {
  const location = useLocation();
  const cartItems = useCartStore((state) => state.items);

  const checkoutTrackedRef = useRef(false);
  const checkoutItemsRef = useRef([]);

  useEffect(() => {
    const metadata = getPageMetadata(location.pathname);

    const description = String(
      metadata.description || DEFAULT_DESCRIPTION
    )
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 160);

    const canonicalUrl = `${SITE_URL}${location.pathname}`;

    document.title = metadata.title;

    updateMetaTag('name', 'description', description);

    updateMetaTag(
      'name',
      'robots',
      metadata.indexable ? 'index, follow' : 'noindex, nofollow'
    );

    updateCanonicalLink(canonicalUrl);

    updateMetaTag('property', 'og:site_name', SITE_NAME);
    updateMetaTag('property', 'og:type', 'website');
    updateMetaTag('property', 'og:url', canonicalUrl);
    updateMetaTag('property', 'og:title', metadata.title);
    updateMetaTag('property', 'og:description', description);
    updateMetaTag('property', 'og:image', SOCIAL_IMAGE);
    updateMetaTag('property', 'og:image:width', '1200');
    updateMetaTag('property', 'og:image:height', '630');
    updateMetaTag(
      'property',
      'og:image:alt',
      'VAULT KHAZANA - From Packaging to Brand'
    );

    updateMetaTag(
      'name',
      'twitter:card',
      'summary_large_image'
    );
    updateMetaTag('name', 'twitter:title', metadata.title);
    updateMetaTag('name', 'twitter:description', description);
    updateMetaTag('name', 'twitter:image', SOCIAL_IMAGE);

    updateStructuredData();

    // Keep the existing single GA4 setup and page-view tracking.
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_title: metadata.title,
        page_location: window.location.href,
        page_path: `${location.pathname}${location.search}`
      });
    }
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (location.pathname !== '/checkout') {
      checkoutTrackedRef.current = false;
      checkoutItemsRef.current = [];
      return;
    }

    if (
      checkoutTrackedRef.current &&
      Array.isArray(cartItems) &&
      cartItems.length === 0
    ) {
      const submittedItems = checkoutItemsRef.current;

      checkoutTrackedRef.current = false;
      checkoutItemsRef.current = [];

      if (submittedItems.length > 0) {
        trackEvent('order_request', {
          currency: 'PKR',
          items: submittedItems
        });
      }

      return;
    }

    if (
      checkoutTrackedRef.current ||
      !Array.isArray(cartItems) ||
      cartItems.length === 0
    ) {
      return;
    }

    const analyticsItems = cartItems.map((item) => {
      const product = getProductById(item.productId);

      return {
        item_id: item.productId || 'special-offer',
        item_name:
          item.displayName ||
          product?.name ||
          'Special offer',
        item_variant: item.variantLabel || undefined,
        price: Number(
          item.pricePerUnit ??
          product?.pricePerUnit ??
          product?.price
        ) || 0,
        quantity: Number(item.quantity) || 1
      };
    });

    checkoutItemsRef.current = analyticsItems;

    trackEvent('begin_checkout', {
      currency: 'PKR',
      items: analyticsItems
    });

    checkoutTrackedRef.current = true;
  }, [location.pathname, cartItems]);

  return null;
}

function RouteScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo === 'shop-by-category') {
      const scrollToCategory = () => {
        const target = document.getElementById('shop-by-category');

        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });

          return true;
        }

        return false;
      };

      let attempts = 0;

      const tryScroll = () => {
        attempts += 1;

        if (!scrollToCategory() && attempts < 10) {
          requestAnimationFrame(tryScroll);
        }
      };

      requestAnimationFrame(tryScroll);
    } else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'auto'
      });
    }
  }, [location]);

  return null;
}

function DeliveryAnnouncement() {
  return (
    <div
      className="delivery-announcement"
      role="region"
      aria-label="Delivery information"
    >
      <div
        className="delivery-announcement__track"
        aria-hidden="true"
      >
        <span className="delivery-announcement__message">
          LOCAL DELIVERY ONLY — ISLAMABAD &amp; RAWALPINDI
        </span>

        <span className="delivery-announcement__message delivery-announcement__message--second">
          DELIVERY CHARGES CONFIRMED BEFORE DISPATCH
        </span>
      </div>

      <p className="delivery-announcement__accessible">
        Local delivery only in Islamabad and Rawalpindi.
        Delivery charges are confirmed before dispatch.
      </p>
    </div>
  );
}

function AppContent() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className="app">
      <RouteMetadata />
      <RouteScrollManager />

      <Header />

      {isHomePage && <DeliveryAnnouncement />}

      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/discover"
            element={<AffiliateShopPage />}
          />

          <Route
            path="/about-us"
            element={<AboutUsPage />}
          />

          <Route
            path="/category/:slug"
            element={<CategoryPage />}
          />

          <Route
            path="/discover/:slug"
            element={<AffiliateCategoryPage />}
          />

          <Route
            path="/product/:id"
            element={<ProductDetailPage />}
          />

          <Route path="/cart" element={<CartPage />} />

          <Route
            path="/checkout"
            element={<CheckoutPage />}
          />

          <Route
            path="/business-solutions"
            element={<BusinessSolutionsPage />}
          />

          <Route
            path="/shipping-policy"
            element={<ShippingPolicyPage />}
          />

          <Route
            path="/privacy-policy"
            element={<PrivacyPolicyPage />}
          />

          <Route
            path="/terms-of-service"
            element={<TermsOfServicePage />}
          />

          <Route
            path="/guides"
            element={<GuidesPage />}
          />

          <Route
            path="/affiliate-disclosure"
            element={<AffiliateDisclosurePage />}
          />

          <Route
            path="/editorial-policy"
            element={<EditorialPolicyPage />}
          />

          <Route
            path="*"
            element={<NotFoundPage />}
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
