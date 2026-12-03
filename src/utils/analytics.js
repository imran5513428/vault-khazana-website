
const trackEvent = (eventName, eventData = {}) => {
  if (typeof window === 'undefined') return;

  if (typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('event', eventName, eventData);
};

export default trackEvent;
