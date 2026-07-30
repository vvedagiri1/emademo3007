/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-gallery. Base block: cards.
 * Source: https://www.wknd-trendsetters.site/
 * Generated: 2026-07-30
 *
 * Cards convention: 2 columns, multiple rows. First row is block name.
 * Each subsequent row is a card: image/icon in cell 1, text content in cell 2.
 *
 * Source layout: image-only gallery tiles (no title/description/CTA).
 * Each tile becomes a card row: image in cell 1, empty cell 2 to keep the
 * table rectangular (every content row must have the same column count).
 */
export default function parse(element, { document }) {
  // INPUT EXTRACTION — each direct-child div is a tile containing one image
  const tiles = Array.from(element.querySelectorAll(':scope > div'));

  // Empty-block guard
  if (tiles.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];
  tiles.forEach((tile) => {
    const img = tile.querySelector('img');
    if (img) {
      // 2-column row: image + empty text cell
      cells.push([img, '']);
    }
  });

  // If no images were found, bail gracefully
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-gallery', cells });
  element.replaceWith(block);
}
