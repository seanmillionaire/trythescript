(() => {
  'use strict';
  const checkout = 'https://whop.com/checkout/plan_DateipySmkQwP/';
  const plan = 'plan_DateipySmkQwP';
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  const incoming = new URLSearchParams(location.search);
  const approved = new URLSearchParams();
  for (const key of keys) {
    const value = incoming.get(key);
    // Campaign labels only: reject contact-like values, whitespace, and free-form data.
    if (value && /^[a-z][a-z0-9_.-]{0,79}$/i.test(value) && !/(?:[0-9][._-]?){7}/.test(value)) approved.set(key, value);
  }
  const destination = new URL(checkout);
  destination.search = approved.toString();
  function matches(link) {
    try {
      const url = new URL(link.href, location.href);
      return url.origin === 'https://whop.com' && url.pathname === '/checkout/' + plan + '/' && !url.username && !url.password;
    } catch { return false; }
  }
  for (const link of document.querySelectorAll('a[data-whop-checkout]')) {
    if (matches(link)) link.href = destination.href;
  }
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[data-whop-checkout]');
    if (!link || event.defaultPrevented || !matches(link) || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
    (window.dataLayer ||= []).push({event: 'checkout_click', checkout_host: 'whop.com', checkout_plan: plan, page: location.pathname});
  });
})();
