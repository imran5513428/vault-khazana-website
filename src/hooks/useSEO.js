import { useEffect } from 'react';

// Update this if your production domain ever changes.
const SITE_URL = 'https://vaultkhazana.com';

function setMetaTag(attr, key, content) {
  if (!content) return;
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonical(url) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setJsonLd(data) {
  const id = 'page-jsonld';
  let script = document.getElementById(id);
  if (!data) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

/**
 * useSEO - sets a unique page title, meta description, Open Graph /
 * Twitter tags, canonical URL and (optionally) JSON-LD structured data
 * for the current page. Call it once near the top of any page component.
 *
 * No extra npm packages required (no react-helmet) - it writes directly
 * to document.head and cleans up when the page changes.
 *
 * @param {Object} opts
 * @param {string} opts.title        - becomes document.title and og:title
 * @param {string} opts.description  - meta description + og:description
 * @param {string} [opts.image]      - root-relative or absolute image URL.
 *                                     Leave empty to keep the site-wide
 *                                     default OG image from index.html.
 * @param {string} [opts.path]       - route path, e.g. '/product/h3'
 * @param {Object} [opts.jsonLd]     - structured data object (Product, etc.)
 *                                     Pass null/undefined to skip it.
 */
export default function useSEO({ title, description, image, path = '', jsonLd }) {
  useEffect(() => {
    if (title) document.title = title;

    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);

    const url = `${SITE_URL}${path}`;
    setCanonical(url);
    setMetaTag('property', 'og:url', url);

    if (image) {
      const absoluteImage = image.startsWith('http')
        ? image
        : `${SITE_URL}${image.startsWith('/') ? '' : '/'}${image}`;
      setMetaTag('property', 'og:image', absoluteImage);
      setMetaTag('name', 'twitter:image', absoluteImage);
    }

    setJsonLd(jsonLd || null);

    // When this page unmounts (user navigates elsewhere), remove the
    // page-specific structured data so it doesn't leak onto the next page.
    return () => {
      setJsonLd(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, image, path, JSON.stringify(jsonLd)]);
}
