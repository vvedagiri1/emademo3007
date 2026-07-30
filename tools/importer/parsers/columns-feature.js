/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-feature. Base block: columns.
 * Source: https://www.wknd-trendsetters.site/
 * Generated: 2026-07-30
 *
 * Columns convention: multiple columns, first row is block name, second row defines
 * the column count; additional rows must match that column count.
 *
 * Source layout: two direct-child columns —
 *  - Column 1: feature image
 *  - Column 2: breadcrumbs + heading + author/meta text
 * Rendered as a single content row with 2 columns.
 */
export default function parse(element, { document }) {
  // INPUT EXTRACTION — direct children of the grid are the columns
  const columnEls = Array.from(element.querySelectorAll(':scope > div'));

  // Empty-block guard
  if (columnEls.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  // Each direct-child div becomes one column cell (preserve its full inner content).
  const row = columnEls.map((col) => Array.from(col.childNodes));

  const cells = [row];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-feature', cells });
  element.replaceWith(block);
}
