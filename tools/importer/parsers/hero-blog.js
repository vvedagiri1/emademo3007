/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-blog. Base block: hero.
 * Source: https://www.wknd-trendsetters.site/
 * Generated: 2026-07-30
 *
 * Hero convention: 1 column, 3 rows.
 *  - Row 1: block name (handled by createBlock)
 *  - Row 2: background image(s) (optional)
 *  - Row 3: title (heading) + subheading + CTA links
 *
 * Source variations handled: multiple background images, missing subheading, 0..n CTAs.
 */
export default function parse(element, { document }) {
  // INPUT EXTRACTION — selectors validated against source.html
  const heading = element.querySelector('h1, h2, .h1-heading, [class*="heading"]');
  const subheading = element.querySelector('p.subheading, p[class*="subheading"], :scope > div > p');
  const ctaLinks = Array.from(element.querySelectorAll('.button-group a, a.button'));
  const images = Array.from(element.querySelectorAll('img.cover-image, img[class*="cover"]'));

  // Empty-block guard
  if (!heading && !subheading && images.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Row 2: background image(s) — optional, single cell holding all images
  if (images.length > 0) {
    cells.push([images]);
  }

  // Row 3: content — single cell holding heading, subheading, CTAs
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (subheading) contentCell.push(subheading);
  contentCell.push(...ctaLinks);
  cells.push([contentCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-blog', cells });
  element.replaceWith(block);
}
