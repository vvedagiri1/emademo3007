/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: wknd-trendsetters section breaks + section metadata.
 * Runs in afterTransform only. Driven by payload.template.sections.
 *
 * For each template section (found via section.selector against the document):
 *  - Non-first sections get a <hr> inserted before them (section break).
 *  - Sections with a `style` get a "Section Metadata" block appended at the
 *    end of the section so the style associates with the correct section.
 *
 * Selectors originate from tools/importer/page-templates.json, which were
 * derived from the captured DOM (migration-work/cleaned.html).
 */

const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName !== TransformHook.afterTransform) return;

  const sections = payload && payload.template && payload.template.sections;
  if (!Array.isArray(sections) || sections.length < 2) return;

  const doc = element.ownerDocument;

  // Process in reverse so earlier inserts do not disturb later lookups.
  sections
    .map((section, index) => ({ section, index }))
    .reverse()
    .forEach(({ section, index }) => {
      const sectionEl = doc.querySelector(section.selector);
      if (!sectionEl) return;

      // Append Section Metadata block for sections that define a style.
      if (section.style) {
        const metadataBlock = WebImporter.Blocks.createBlock(doc, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        sectionEl.append(metadataBlock);
      }

      // Insert a section break before every section except the first.
      if (index > 0) {
        sectionEl.before(doc.createElement('hr'));
      }
    });
}
