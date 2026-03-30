#!/usr/bin/env node
/**
 * Extracts structured pattern data from dissertation markdown files.
 * Outputs a JSON file used by the PatternCatalog Preact island.
 */

import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DISS_DIR = join(__dirname, '../../dissertation');
const OUT_FILE = join(__dirname, '../src/data/patterns.json');

const sources = [
  { file: 'appendix-d-established-patterns-in-ai-interfaces.md', group: 'Established' },
  { file: 'appendix-e-50-patterns-part1-categories-A-C.md', group: 'Catalog A–C' },
  { file: 'appendix-e-50-patterns-part2-categories-D-I.md', group: 'Catalog D–I' },
  { file: 'appendix-f-emerging-patterns-part1-J-K.md', group: 'Emerging J–K' },
  { file: 'appendix-f-emerging-patterns-part2-L-M.md', group: 'Emerging L–M' },
  { file: 'pattern-72-conversational-wizard.md', group: 'N' },
];

// Category labels for nice display
const categoryNames = {
  'Established': 'Established Patterns',
  'A': 'Output & Content Actions',
  'B': 'Navigation & Wayfinding',
  'C': 'Data Interaction',
  'D': 'Workspace & Session',
  'E': 'Collaboration',
  'F': 'Forms & Input',
  'G': 'Feedback & Status',
  'H': 'Accessibility & Orientation',
  'I': 'Settings & Preferences',
  'J': 'AI-Native',
  'K': 'Trust & Safety',
  'L': 'Multimodal Input',
  'M': 'Mobile',
  'N': 'AI-Native Workflows',
};

function extractPatterns(content, defaultGroup) {
  const patterns = [];
  let currentCategory = defaultGroup;

  // Normalize: insert line breaks before headings and pattern starts
  let text = content;
  text = text.replace(/ (#{2,3} )/g, '\n\n$1');
  text = text.replace(/ (Category [A-Z] —)/g, '\n\n### $1');
  text = text.replace(/ (Pattern \d+ —)/g, '\n\n$1');
  // Also break before field labels that follow a period
  text = text.replace(/([."])\s+(Traditional form:)/g, '$1\n\n$2');
  text = text.replace(/([."])\s+(Friction(?:\s+in the existing model)?:)/g, '$1\n\n$2');
  text = text.replace(/([."])\s+(In the new model:)/g, '$1\n\n$2');
  text = text.replace(/([."])\s+(Accessibility note:)/g, '$1\n\n$2');

  // Split into sections by pattern headings
  const sections = text.split(/(?=\nPattern \d+ —|(?=### Pattern))/);

  for (const section of sections) {
    // Check if this section has a category heading
    const catMatch = section.match(/Category ([A-Z]) — /);
    if (catMatch) {
      currentCategory = catMatch[1];
    }

    // Check if this section contains a pattern
    const patternMatch = section.match(/Pattern (\d+) — ([^\n]+)/);
    if (!patternMatch) continue;

    const number = parseInt(patternMatch[1]);
    const name = patternMatch[2].trim();

    // Extract the four fields by looking for their labels
    const body = section.slice(section.indexOf(patternMatch[0]) + patternMatch[0].length);

    const traditional = extractField(body, 'Traditional form:');
    const friction = extractField(body, 'Friction');
    const newModel = extractField(body, 'In the new model:');
    const accessibility = extractField(body, 'Accessibility note:');

    patterns.push({
      number,
      name,
      category: currentCategory,
      categoryName: categoryNames[currentCategory] || currentCategory,
      traditional,
      friction,
      newModel,
      accessibility,
    });
  }

  return patterns;
}

function extractField(text, label) {
  // Find the label (may have variations like "Friction:" vs "Friction in the existing model:")
  const labelPatterns = {
    'Traditional form:': /Traditional form:\s*/i,
    'Friction': /Friction(?:\s+in the existing model)?:\s*/i,
    'In the new model:': /In the new model:\s*/i,
    'Accessibility note:': /Accessibility note:\s*/i,
  };

  const regex = labelPatterns[label];
  if (!regex) return '';

  const match = text.match(regex);
  if (!match) return '';

  const start = match.index + match[0].length;

  // Find where this field ends (at next field label, next pattern heading, or section break)
  const nextLabels = [
    /Traditional form:/i,
    /Friction(?:\s+in the existing model)?:/i,
    /In the new model:/i,
    /Accessibility note:/i,
    /\n---/,
    /\n### /,
    /\nPattern \d+/,
  ];

  let end = text.length;
  for (const nextRegex of nextLabels) {
    const nextMatch = text.slice(start).match(nextRegex);
    if (nextMatch && nextMatch.index > 0) {
      end = Math.min(end, start + nextMatch.index);
    }
  }

  return text.slice(start, end).trim().replace(/\n+/g, ' ');
}

// Process all files
const allPatterns = [];
for (const { file, group } of sources) {
  const content = readFileSync(join(DISS_DIR, file), 'utf-8');
  const patterns = extractPatterns(content, group);
  allPatterns.push(...patterns);
  console.log(`  ${file}: ${patterns.length} patterns`);
}

// Sort by pattern number
allPatterns.sort((a, b) => a.number - b.number);

// Get unique categories in order
const categories = [...new Map(allPatterns.map(p => [p.category, p.categoryName])).entries()]
  .map(([key, label]) => ({ key, label }));

const output = { categories, patterns: allPatterns };

mkdirSync(dirname(OUT_FILE), { recursive: true });
writeFileSync(OUT_FILE, JSON.stringify(output, null, 2));
console.log(`\nExtracted ${allPatterns.length} patterns into ${OUT_FILE}`);
