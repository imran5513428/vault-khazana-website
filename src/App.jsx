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
import AboutUsPage from './pages/AboutUsPage';
import CategoryPage from './pages/CategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import BusinessSolutionsPage from './pages/BusinessSolutionsPage';
import ShippingPolicyPage from './pages/ShippingPolicyPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import NotFoundPage from './pages/NotFoundPage';

import useCartStore from './store/cartStore';
import trackEvent from './utils/analytics';

import {
  getProductById,
  getCategoryById,
  getCategoryBySlug
} from './data/products';

const SITE_NAME = 'VAULT KHAZANA';
const SITE_URL = 'https://vaultkhazana.com';
const SOCIAL_IMAGE = `${SITE_URL}/images/vault-khazana-og-image.jpg`;

const DEFAULT_DESCRIPTION =
  'Shop packaging and food-service supplies for homes, restaurants, cafes and businesses. Local delivery in Islamabad and Rawalpindi.';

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
    scrip