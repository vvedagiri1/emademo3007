/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-article. Base block: cards.
 * Source: https://www.wknd-trendsetters.site/
 * Generated: 2026-07-30
 *
 * Cards convention: 2 columns, multiple rows. First row is block name.
 * Each subsequent row is a card: image/icon in cell 1, text content in cell 2.
 *
 * Source layout: each card is an <a class="article-card card-link"> wrapping
 *  - .article-card-image > img
 *  - .article-card-body > (.article-card-meta [tag + date], h3 title)
 * The whole card is a link; we preserve the article href as a CTA link on the title
 * so the card remains navigable after import.
 */
export default function parse(element, { document }) {
  // INPUT EXTRACTION — each article-card anchor is one card
  const cards = Array.from(element.querySelectorAll('a.article-card, a.card-link, .article-card'));

  // Empty-block guard
  if (cards.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];
  cards.forEach((card) => {
    const href = card.getAttribute('href');
    const img = card.querySelector('img');
    const meta = card.querySelector('.article-card-meta');
    const title = card.querySelector('h1, h2, h3, h4, [class*="heading"]');

    // Cell 2: text content (meta + title, with title linked to the article)
    const textCell = [];
    if (meta) textCell.push(meta);
    if (title) {
      if (href) {
        // Place the link INSIDE the heading (h3 > a) so markdown renders a
        // linked heading ("### [Title](href)") rather than a literal "###".
        const link = document.createElement('a');
        link.setAttribute('href', href);
        link.textContent = title.textContent;
        const headingWithLink = document.createElement(title.tagName.toLowerCase());
        headingWithLink.append(link);
        textCell.push(headingWithLink);
      } else {
        textCell.push(title);
      }
    }

    // 2-column row: image cell + text cell
    cells.push([img || '', textCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-article', cells });
  element.replaceWith(block);
}
