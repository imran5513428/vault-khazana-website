
import React, { useEffect, useRef } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation
} from 'react-router-dom';

import './App.css';
import './styles/cart-product-polish.css';
import './styles/desktop-layout-fix.css';

import Header from './components/common/Header';
import Footer from './components/common/Footer';

import HomePage from './pages/HomePage';
import AffiliateShopPage from './pages/AffiliateShopPage';
import AffiliateProductPage from './pages/AffiliateProductPage';
import AboutUsPage from './pages/AboutUsPage';
import CategoryPage from './pages/CategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import BusinessSolutionsPage from './pages/BusinessSolutionsPage';
import ShippingPolicyPage from './pages/ShippingPolicyPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import GuidesPage from './pages/GuidesPage';
import SmartKitchenGadgetsGuide from './pages/SmartKitchenGadgetsGuide';
import ImmersionBlendersGuide from './pages/ImmersionBlendersGuide';
import SmallPressureCookersGuide from './pages/SmallPressureCookersGuide';
import CoffeeBrewingForOneGuide from './pages/CoffeeBrewingForOneGuide';
import CookwareBuyingGuide from './pages/CookwareBuyingGuide';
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
  getAffiliateCategoryBySlug,
  getAffiliateProductBySlug,
  isValidAffiliateProduct
} from './data/affiliateCatalog';

const SITE_NAME = 'VAULT KHAZANA';
const SITE_URL = 'https://vaultkhazana.com';
const SOCIAL_IMAGE = `${SITE_URL}/images/vault-khazana-og-image.jpg`;

const DEFAULT_DESCRIPTION =
  'Discover useful products for modern homes and businesses, alongside packaging and food-service solutions.';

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
      title: `${SITE_NAME} | From Packaging to Brand`,
      description: DEFAULT_DESCRIPTION,
      indexable: true
    };
  }

  if (pathname === '/discover') {
    return {
      title: `Shop Online | VAULT KHAZANA`,
      description:
        'Discover selected products from online shopping platforms, with useful finds for homes and businesses.',
      indexable: true
    };
  }

  if (
    pathname ===
    '/guides/smart-kitchen-gadgets-for-solo-cooks'
  ) {
    return {
      title:
        'Smart Kitchen Gadgets for Solo Cooks: What Is Worth Buying? | VAULT KHAZANA',
      description:
        'Research-based comparison of the Ninja Crispi, AROMA mini rice cooker and CHEF iQ Sense, including limitations, model details and international buying considerations.',
      indexable: true
    };
  }

  if (
    pathname ===
    '/guides/immersion-blenders-for-solo-cooks'
  ) {
    return {
      title:
        'Immersion Blenders for Solo Cooks: Braun or KitchenAid? | VAULT KHAZANA',
      description:
        'A research-based comparison of the Braun MultiQuick 7 MQ7035X and KitchenAid Classic 5KHBV53, with practical buying considerations, limitations and regional model differences.',
      indexable: true
    };
  }

  if (
    pathname ===
    '/guides/small-electric-pressure-cookers-for-solo-cooks'
  ) {
    return {
      title:
        'Small Electric Pressure Cookers for Solo Cooks: What a 3-Quart Instant Pot Can—and Cannot—Do | VAULT KHAZANA',
      description:
        'A researched guide to the Instant Pot Duo Mini, including independent testing, regional voltage differences, capacity limits, owner feedback and essential pressure-cooker safety.',
      indexable: true
    };
  }

  if (
    pathname ===
    '/guides/coffee-makers-for-solo-cooks'
  ) {
    return {
      title:
        'Coffee Makers for Solo Cooks: AeroPress, Hario V60 or Ratio Four? | VAULT KHAZANA',
      description:
        'A research-based comparison of the AeroPress Original, Hario V60 Plastic Dripper 02 and Ratio Four, covering independent testing, owner feedback, practical differences and electrical safety.',
      indexable: true
    };
  }

  if (
    pathname ===
    '/guides/cookware-buying-guide'
  ) {
    return {
      title:
        'Cookware Buying Guide: How to Choose the Right Pots and Pans | VAULT KHAZANA',
      description:
        'Compare stainless steel, ceramic nonstick, cast iron and carbon steel cookware. Learn about induction compatibility, warranties, care and independent product testing.',
      indexable: true
    };
  }

  const affiliateProductMatch = pathname.match(
    /^\/affiliate-product\/([^/]+)\/?$/
  );

  if (affiliateProductMatch) {
    const product = getAffiliateProductBySlug(
      decodeURIComponent(affiliateProductMatch[1])
    );

    if (isValidAffiliateProduct(product)) {
      const description = (
        product.description ||
        `Explore ${product.name} from ${product.retailer}.`
      ).replace(/\s+/g, ' ').trim();

      return {
        title: `${product.name} | ${SITE_NAME}`,
        description: description.slice(0, 160),
        indexable: true
      };
    }

    return {
      title: `Product Not Available | ${SITE_NAME}`,
      description:
        'This product is not currently available in our verified catalogue.',
      indexable: false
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
        title: `Shop Online | ${SITE_NAME}`,
        description:
          'Discover selected products from online shopping platforms.',
        indexable: false
      };
    }

    return {
      title: `Shop Online | ${SITE_NAME}`,
      description: 'Browse our central online shopping collection.',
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
        'Practical buying guides and useful information for homes and businesses.',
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

function AppContent() {
  return (
    <div className="app">
      <RouteMetadata />
      <RouteScrollManager />

      <Header />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/discover"
            element={<AffiliateShopPage />}
          />

          <Route
            path="/affiliate-product/:slug"
            element={<AffiliateProductPage />}
          />

          <Route
            path="/discover/:slug"
            element={<Navigate to="/discover" replace />}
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
            path="/guides/smart-kitchen-gadgets-for-solo-cooks"
            element={<SmartKitchenGadgetsGuide />}
          />

          <Route
            path="/guides/immersion-blenders-for-solo-cooks"
            element={<ImmersionBlendersGuide />}
          />

          <Route
            path="/guides/small-electric-pressure-cookers-for-solo-cooks"
            element={<SmallPressureCookersGuide />}
          />

          <Route
            path="/guides/coffee-makers-for-solo-cooks"
            element={<CoffeeBrewingForOneGuide />}
          />

          <Route
            path="/guides/cookware-buying-guide"
            element={<CookwareBuyingGuide />}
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
