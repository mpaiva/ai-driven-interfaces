#!/usr/bin/env node
/**
 * Preprocesses dissertation markdown files for Astro content collections.
 * - Adds frontmatter (title, order, description, type)
 * - Normalizes single-line files by inserting line breaks before headings
 * - Copies into website/src/content/chapters/ and website/src/content/references/
 */

import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DISS_DIR = join(__dirname, '../../dissertation');
const SLIDES_DIR = join(__dirname, '../../slides');
const CONTENT_DIR = join(__dirname, '../src/content');
const CHAPTERS_DIR = join(CONTENT_DIR, 'chapters');
const REFERENCES_DIR = join(CONTENT_DIR, 'references');
const SLIDES_CONTENT_DIR = join(CONTENT_DIR, 'slides');

// Chapter definitions: order matters
const chapters = [
  { file: 'section-01-the-web-has-not-changed.md', slug: 'the-web-has-not-changed', title: 'The Web Has Not Changed', order: 1, description: 'Web interfaces look the same as they did 30 years ago. Here is why that matters now.' },
  { file: 'section-02-the-prompt-as-new-entry-point.md', slug: 'the-prompt-as-new-entry-point', title: 'The Prompt as New Entry Point', order: 2, description: 'Instead of clicking through menus, you just say what you need. The prompt becomes the front door.' },
  { file: 'section-03-bottom-up-spatial-model.md', slug: 'bottom-up-spatial-model', title: 'Bottom-Up Spatial Model', order: 3, description: 'You type at the bottom, and content builds upward. The whole layout flips.' },
  { file: 'section-04-the-bottom-bar-as-control-center.md', slug: 'the-bottom-bar-as-control-center', title: 'The Bottom Bar as Control Center', order: 4, description: 'Navigation moves to the bottom of the screen, closer to where your thumbs and attention already are.' },
  { file: 'section-05-the-ai-output-canvas.md', slug: 'the-ai-output-canvas', title: 'The AI Output Canvas', order: 5, description: 'The main screen becomes a workspace with three columns: what the AI says, what you have saved, and what you can do.' },
  { file: 'section-06-coexistence-with-established-patterns.md', slug: 'coexistence-with-established-patterns', title: 'Coexistence with Established Patterns', order: 6, description: 'Modals, forms, and tables still work. The new model changes the frame around them, not the components themselves.' },
  { file: 'appendix-d-established-patterns-in-ai-interfaces.md', slug: 'established-patterns-in-practice', title: 'Established Patterns in Practice', order: 7, description: 'Ten familiar patterns — like modals, wizards, and data tables — shown working inside the new layout.' },
  { file: 'section-07-accessibility-in-a-bottom-up-world.md', slug: 'accessibility-in-a-bottom-up-world', title: 'Accessibility in a Bottom-Up World', order: 8, description: 'How to make this new layout work for everyone, including people who use screen readers and keyboards.' },
  { file: 'section-08-implementation-considerations.md', slug: 'implementation-considerations', title: 'Implementation Considerations', order: 9, description: 'What changes for designers and developers: new deliverables, new testing, and a step-by-step adoption path.' },
  { file: 'section-08b-the-tool-layer.md', slug: 'the-tool-layer', title: 'The Tool Layer: How MCP Connects AI to Real Data', order: 10, description: 'The AI needs access to your real systems. MCP is the open standard that connects intent to data, and data to interface components.' },
  { file: 'appendix-f-emerging-patterns-part1-J-K.md', slug: 'emerging-ai-native-patterns-trust', title: 'Emerging Patterns: AI-Native & Trust', order: 11, description: 'New patterns that only exist because of AI: smart suggestions, confidence signals, and safety checks.' },
  { file: 'appendix-f-emerging-patterns-part2-L-M.md', slug: 'emerging-ai-native-patterns-multimodal', title: 'Emerging Patterns: Multimodal & Mobile', order: 12, description: 'Voice input, image context, live conversation, and mobile-friendly gestures for AI interfaces.' },
  { file: 'section-09-from-pages-to-canvases.md', slug: 'from-pages-to-canvases', title: 'From Pages to Canvases', order: 13, description: 'The web was built to show documents. AI gives answers. That calls for a different kind of interface.' },
  { file: 'section-10-toward-invisible-interfaces.md', slug: 'toward-invisible-interfaces', title: 'Toward Invisible Interfaces', order: 14, description: 'What happens when you do not need a screen at all? Voice, ambient computing, and the future beyond the canvas.' },
];

// Reference pages (not chapters)
const references = [
  { file: 'appendix-b-landmark-vocabulary.md', slug: 'landmark-vocabulary', title: 'Landmark Vocabulary', description: 'Which HTML elements go where in the 5-region layout, and what to call them.' },
  { file: 'appendix-c-key-concepts-glossary.md', slug: 'glossary', title: 'Key Concepts Glossary', description: 'Plain definitions of terms like supply-side, demand-side, canvas, and control center.' },
  { file: 'appendix-e-50-patterns-part1-categories-A-C.md', slug: 'patterns-a-c', title: 'Pattern Catalog: Categories A–C', description: 'Sharing, copying, navigation, search, and data interaction patterns.' },
  { file: 'appendix-e-50-patterns-part2-categories-D-I.md', slug: 'patterns-d-i', title: 'Pattern Catalog: Categories D–I', description: 'Workspace tools, collaboration, forms, loading states, accessibility helpers, and settings.' },
];

// Slide definitions
const slides = [
  { file: '00-cover.md', slug: 'cover', title: 'Cover', order: 0 },
  { file: '00b-section-the-problem.md', slug: 'section-the-problem', title: 'The Problem', order: 1 },
  { file: '01-the-web-has-not-changed.md', slug: 'the-web-has-not-changed', title: 'The Web Has Not Changed', order: 2 },
  { file: '01b-supply-side-vs-demand-side.md', slug: 'supply-side-vs-demand-side', title: 'Supply-Side vs. Demand-Side', order: 3 },
  { file: '13-from-pages-to-canvases.md', slug: 'from-pages-to-canvases', title: 'From Pages to Canvases', order: 4 },
  { file: '03b-section-the-model.md', slug: 'section-the-model', title: 'The Model', order: 5 },
  { file: '02-the-hypothesis.md', slug: 'the-hypothesis', title: 'What If You Started With Nothing?', order: 6 },
  { file: '03-the-prompt-as-entry-point.md', slug: 'the-prompt-as-entry-point', title: 'The Prompt as Entry Point', order: 7 },
  { file: '04-bottom-up-mental-model.md', slug: 'bottom-up-mental-model', title: 'Content Flows Upward', order: 8 },
  { file: '05-the-bottom-bar-as-control-center.md', slug: 'the-bottom-bar-as-control-center', title: 'The Bottom Bar as Control Center', order: 9 },
  { file: '06-the-ai-output-canvas.md', slug: 'the-ai-output-canvas', title: 'A Three-Column Living Canvas', order: 10 },
  { file: '06c-section-the-ai-layer.md', slug: 'section-the-ai-layer', title: 'The AI Layer', order: 11 },
  { file: '06b-now-what-fills-the-canvas.md', slug: 'now-what-fills-the-canvas', title: 'Now: What Fills the Canvas?', order: 12 },
  { file: '07-generative-ui-components.md', slug: 'generative-ui-components', title: 'The AI Composes the Interface', order: 13 },
  { file: '07b-the-tool-layer.md', slug: 'the-tool-layer', title: 'The Tool Layer: MCP', order: 14 },
  { file: '08-persistent-canvas-and-pinned-objects.md', slug: 'persistent-canvas-and-pinned-objects', title: 'Pin It. Keep It. Come Back to It.', order: 15 },
  { file: '08b-section-built-for-everyone.md', slug: 'section-built-for-everyone', title: 'Built for Everyone', order: 16 },
  { file: '09-skip-links-evolved.md', slug: 'skip-links-evolved', title: 'Skip Links Are an Apology', order: 17 },
  { file: '10-a-new-landmark-vocabulary.md', slug: 'a-new-landmark-vocabulary', title: 'New Landmarks for a New World', order: 18 },
  { file: '11-response-history-as-table-of-contents.md', slug: 'response-history-as-toc', title: 'Every Response is a Chapter', order: 19 },
  { file: '12-coexistence-with-existing-patterns.md', slug: 'coexistence-with-existing-patterns', title: 'It Hosts Existing Patterns', order: 20 },
  { file: '12b-section-the-patterns.md', slug: 'section-the-patterns', title: 'The Patterns', order: 21 },
  { file: '12c-71-patterns.md', slug: '71-patterns', title: '71 Patterns, Five Categories', order: 22 },
  { file: '12d-20-pattern-examples.md', slug: '20-pattern-examples', title: '20 Patterns at a Glance', order: 23 },
  { file: '12e-pattern-01.md', slug: 'pattern-design-system-rationale', title: 'Your Design System Already Works Here', order: 24 },
  { file: '12e-pattern-02.md', slug: 'pattern-data-table', title: 'Pattern: Data Table', order: 25 },
  { file: '12e-pattern-03.md', slug: 'pattern-multi-step-wizard', title: 'Pattern: Multi-Step Wizard', order: 26 },
  { file: '12e-pattern-04.md', slug: 'pattern-share-response', title: 'Pattern: Share Response', order: 27 },
  { file: '12e-pattern-05.md', slug: 'pattern-copy-to-clipboard', title: 'Pattern: Copy to Clipboard', order: 28 },
  { file: '12e-pattern-06.md', slug: 'pattern-breadcrumb', title: 'Pattern: Breadcrumb', order: 29 },
  { file: '12e-pattern-07.md', slug: 'pattern-inline-edit', title: 'Pattern: Inline Edit', order: 30 },
  { file: '12e-pattern-08.md', slug: 'pattern-undo-redo', title: 'Pattern: Undo / Redo', order: 31 },
  { file: '12e-pattern-09.md', slug: 'pattern-loading-skeleton', title: 'Pattern: Loading Skeleton', order: 32 },
  { file: '12e-pattern-10.md', slug: 'pattern-prompt-suggestion', title: 'Pattern: Prompt Suggestion', order: 33 },
  { file: '12e-pattern-11.md', slug: 'pattern-follow-up-chips', title: 'Pattern: Follow-Up Chips', order: 34 },
  { file: '12e-pattern-12.md', slug: 'pattern-confidence-indicator', title: 'Pattern: Confidence Indicator', order: 35 },
  { file: '12e-pattern-13.md', slug: 'pattern-source-attribution', title: 'Pattern: Source Attribution', order: 36 },
  { file: '12e-pattern-14.md', slug: 'pattern-sensitive-action', title: 'Pattern: Sensitive Action Confirmation', order: 37 },
  { file: '12e-pattern-15.md', slug: 'pattern-hallucination-warning', title: 'Pattern: Hallucination Warning', order: 38 },
  { file: '12e-pattern-16.md', slug: 'pattern-voice-input', title: 'Pattern: Voice Input', order: 39 },
  { file: '12e-pattern-17.md', slug: 'pattern-live-voice', title: 'Pattern: Live Voice Conversation', order: 40 },
  { file: '12e-pattern-18.md', slug: 'pattern-drag-to-prompt', title: 'Pattern: Drag to Prompt', order: 41 },
  { file: '12e-pattern-19.md', slug: 'pattern-bottom-sheet', title: 'Pattern: Bottom Sheet Snap Points', order: 42 },
  { file: '12e-pattern-20.md', slug: 'pattern-offline-mode', title: 'Pattern: Offline Mode', order: 43 },
];

/**
 * Normalize single-line markdown by inserting line breaks before headings and paragraphs.
 */
function normalizeMarkdown(content) {
  // If the file has reasonable line structure already (more than 5 lines), skip normalization
  if (content.split('\n').length > 5) return content;

  let normalized = content;

  // Insert double newline before markdown headings (##, ###, etc.)
  // Match a space followed by 2-6 # chars, then a space — this is a heading boundary
  normalized = normalized.replace(/ (#{2,6} )/g, '\n\n$1');

  // Insert double newline before "---" separators
  normalized = normalized.replace(/ (---)/g, '\n\n$1');

  // Insert double newline after "---" separators
  normalized = normalized.replace(/(---) /g, '$1\n\n');

  // Insert paragraph breaks at sentence boundaries that look like paragraph starts
  // Only match after a period+space where the next sentence starts with common paragraph openers
  // Avoid matching inside headings by requiring the period to NOT be preceded by a digit (e.g., "## 1.")
  normalized = normalized.replace(/([a-z)"])\. ((?:The |This |That |In |A |An |If |It |When |Each |For |From |What |No |First|Second|Third|Consider|Take|Not |Every |Neither|Pattern \d))/g, '$1.\n\n$2');

  // Also break before list items
  normalized = normalized.replace(/ (- )/g, '\n$1');

  // Clean up any triple+ newlines
  normalized = normalized.replace(/\n{3,}/g, '\n\n');

  return normalized.trim();
}

/**
 * Strip the first H1/H2 heading from content (it becomes the frontmatter title).
 */
function stripLeadingHeading(content) {
  return content.replace(/^#{1,2}\s+[^\n]+\n*/, '').trim();
}

/**
 * Add frontmatter to content.
 */
function addFrontmatter(content, meta) {
  const fm = [
    '---',
    `title: "${meta.title}"`,
    meta.order !== undefined ? `order: ${meta.order}` : null,
    `slug: "${meta.slug}"`,
    meta.description ? `description: "${meta.description}"` : null,
    meta.type ? `type: "${meta.type}"` : null,
    '---',
    '',
  ].filter(Boolean).join('\n');

  return fm + '\n' + content;
}

// Create output directories
[CHAPTERS_DIR, REFERENCES_DIR, SLIDES_CONTENT_DIR].forEach(dir => mkdirSync(dir, { recursive: true }));

// Process chapters
console.log('Processing chapters...');
for (const ch of chapters) {
  const raw = readFileSync(join(DISS_DIR, ch.file), 'utf-8');
  let content = normalizeMarkdown(raw);

  // For the main title heading that matches the dissertation structure (e.g., "# Rethinking..." or "## 1. The Web...")
  // Strip it since frontmatter carries the title
  content = stripLeadingHeading(content);

  const output = addFrontmatter(content, { ...ch, type: 'chapter' });
  const outPath = join(CHAPTERS_DIR, `${ch.slug}.md`);
  writeFileSync(outPath, output);
  console.log(`  ${ch.order}. ${ch.title} -> ${ch.slug}.md`);
}

// Process references
console.log('\nProcessing references...');
for (const ref of references) {
  const raw = readFileSync(join(DISS_DIR, ref.file), 'utf-8');
  let content = normalizeMarkdown(raw);
  content = stripLeadingHeading(content);

  const output = addFrontmatter(content, { ...ref, type: 'reference' });
  const outPath = join(REFERENCES_DIR, `${ref.slug}.md`);
  writeFileSync(outPath, output);
  console.log(`  ${ref.title} -> ${ref.slug}.md`);
}

// Process slides
console.log('\nProcessing slides...');
for (const slide of slides) {
  const raw = readFileSync(join(SLIDES_DIR, slide.file), 'utf-8');
  const output = addFrontmatter(raw, { ...slide, type: 'slide' });
  const outPath = join(SLIDES_CONTENT_DIR, `${slide.slug}.md`);
  writeFileSync(outPath, output);
  console.log(`  ${slide.order}. ${slide.title} -> ${slide.slug}.md`);
}

console.log('\nDone! Content collections ready.');
