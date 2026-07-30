/* eslint-disable */
/* global WebImporter */
/**
 * Parser for tabs-testimonial. Base block: tabs.
 * Source: https://www.wknd-trendsetters.site/
 * Generated: 2026-07-30
 *
 * Tabs convention: 2 columns, multiple rows. First row is block name.
 * Each subsequent row is a tab: label in cell 1, content in cell 2.
 *
 * Source layout: a .tabs-content region holding .tab-pane panels and a separate
 * .tab-menu region holding .tab-menu-link buttons. Menu buttons and panes align by
 * order (tab-0 ↔ tabpanel-0, ...). We pair each label with its content pane by index.
 *  - Label cell: the person's name (from the menu button) — buttons don't map to a table label well,
 *    so we use the pane's own name/role as the label for a clean, self-describing tab.
 *  - Content cell: the full pane content (image + name/role + quote).
 */
export default function parse(element, { document }) {
  // INPUT EXTRACTION
  const panes = Array.from(element.querySelectorAll('.tab-pane'));
  const menuButtons = Array.from(element.querySelectorAll('.tab-menu-link'));

  // Empty-block guard
  if (panes.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];
  panes.forEach((pane, i) => {
    // Label: prefer the menu button label (name) for this tab; fall back to pane name.
    let labelContent;
    const button = menuButtons[i];
    if (button) {
      const btnName = button.querySelector('strong');
      labelContent = btnName ? btnName.textContent.trim() : button.textContent.trim();
    } else {
      const paneName = pane.querySelector('strong');
      labelContent = paneName ? paneName.textContent.trim() : `Tab ${i + 1}`;
    }

    // Content: the full pane inner content (image + name/role + quote)
    const contentCell = Array.from(pane.childNodes);

    // 2-column row: label cell + content cell
    cells.push([labelContent, contentCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-testimonial', cells });
  element.replaceWith(block);
}
