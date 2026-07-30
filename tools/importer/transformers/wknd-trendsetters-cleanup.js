/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: wknd-trendsetters site-wide cleanup.
 * All selectors validated against migration-work/cleaned.html.
 *
 * IMPORTANT: The hero is authored as <header class="section secondary-section">
 * INSIDE #main-content, and the site navigation is <div class="navbar"> (NOT a
 * <header> tag). A bare `header` selector would delete the hero, so the site
 * chrome is targeted by its specific classes (.navbar, .skip-link, footer.footer).
 */

const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Breadcrumb sits inside the featured-story block region (found in cleaned.html
    // as <div class="breadcrumbs"> within #main-content > section.section:nth-of-type(1)).
    // Remove before block parsing so it does not pollute the columns-feature block.
    WebImporter.DOMUtils.remove(element, ['.breadcrumbs']);
  }

  if (hookName === TransformHook.afterTransform) {
    // Non-authorable site chrome (found in cleaned.html):
    //  - a.skip-link          : accessibility skip link
    //  - div.navbar           : top navigation + mega menu + mobile toggle
    //  - footer.footer        : site footer (single <footer> outside main)
    WebImporter.DOMUtils.remove(element, [
      '.skip-link',
      '.navbar',
      'footer',
      'link',
      'noscript',
    ]);

    // Strip Astro build artifact attributes (data-astro-cid-* on body/elements).
    element.querySelectorAll('*').forEach((el) => {
      [...el.attributes].forEach((attr) => {
        if (attr.name.startsWith('data-astro-cid')) {
          el.removeAttribute(attr.name);
        }
      });
    });
  }
}
