/* global window, document */
// Inlined in each HTML head by Vite, before the stylesheet and app.
{
  let preference;
  try {
    preference = window.localStorage.getItem('portfolio-trail-light');
  } catch {
    // Storage can be unavailable in private or restricted contexts.
  }
  document.documentElement.dataset.theme =
    preference === 'day' || preference === 'night'
      ? preference
      : window.matchMedia?.('(prefers-color-scheme: dark)').matches
        ? 'night'
        : 'day';
}
