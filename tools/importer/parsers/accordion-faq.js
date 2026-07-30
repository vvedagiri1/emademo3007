/* eslint-disable */
/* global WebImporter */
/**
 * Parser for accordion-faq. Base block: accordion.
 * Source: https://www.wknd-trendsetters.site/
 * Generated: 2026-07-30
 *
 * Accordion convention: 2 columns, multiple rows. First row is block name.
 * Each subsequent row is an accordion item: title cell + content cell.
 *
 * Source layout: a .faq-list of <details class="faq-item"> elements, each with
 *  - <summary class="faq-question"><span>Question</span><img toggle icon></summary>
 *  - <div class="faq-answer"><p>Answer</p></div>
 * We extract the question text (span, excluding the decorative toggle icon) as the
 * title cell and the answer body as the content cell.
 */
export default function parse(element, { document }) {
  // INPUT EXTRACTION — each <details> is one FAQ item
  const items = Array.from(element.querySelectorAll('details.faq-item, details, .faq-item'));

  // Empty-block guard
  if (items.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];
  items.forEach((item) => {
    // Title: the question text — prefer the <span> inside summary to exclude the toggle icon
    const summary = item.querySelector('summary, .faq-question');
    const questionSpan = summary ? summary.querySelector('span') : null;
    const titleContent = questionSpan
      ? questionSpan.textContent.trim()
      : (summary ? summary.textContent.trim() : '');

    // Content: the answer body
    const answer = item.querySelector('.faq-answer');
    const contentCell = answer ? Array.from(answer.childNodes) : [''];

    // 2-column row: title cell + content cell
    cells.push([titleContent, contentCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  element.replaceWith(block);
}
