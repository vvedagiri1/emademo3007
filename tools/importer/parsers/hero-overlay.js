/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-overlay. Base block: hero.
 * Source: https://www.wknd-trendsetters.site/
 * Generated: 2026-07-30
 *
 * Hero convention: 1 column, 3 rows.
 *  - Row 1: block name (handled by createBlock)
 *  - Row 2: background image (optional)
 *  - Row 3: title (heading) + subheading + CTA link(s)
 *
 * Source variation: image + overlay text/CTA layered inside a relative-positioned card.
 * Skips the decorative empty ".overlay" element; extracts real content from ".card-body".
 */
export default function parse(element, { document }) {
  // INPUT EXTRACTION — selectors validated against source.html
  const bgImage = element.querySelector('img.cover-image, img[class*="cover"], img[class*="overlay"]');
  const contentRoot = element.querySelector('.card-body') || element;
  const heading = contentRoot.querySelector('h1, h2, .h1-heading, [class*="heading"]');
  const subheading = contentRoot.querySelector('p.subheading, p[class*="subheading"], p');
  const ctaLinks = Array.from(contentRoot.querySelectorAll('.button-group a, a.button'));

  // Empty-block guard
  if (!heading && !subheading && !bgImage) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Row 2: background image — optional
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 3: content — single cell holding heading, subheading, CTAs
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (subheading) contentCell.push(subheading);
  contentCell.push(...ctaLinks);
  cells.push([contentCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-overlay', cells });
  element.replaceWith(block);
}
