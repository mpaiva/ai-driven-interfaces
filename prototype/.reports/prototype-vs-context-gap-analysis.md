# Gap Analysis: ai_interface_prototype.html vs CONTEXT.md

## Task
Review the ai_interface_prototype.html file against CONTEXT.md and identify gaps, deviations, and improvement opportunities.

## Summary

The prototype implements most interaction patterns correctly but has significant **semantic HTML and accessibility gaps** relative to the spec. The layout model works visually but doesn't use the specified semantic elements.

---

## Semantic Structure Gaps

### 1. Missing `<section>` + `aria-label` for all 5 regions
**Spec:** Each region uses `<section aria-label="...">` with specific labels.
**Prototype:** Uses generic `<div>` elements with class names instead.

| Region | Expected | Actual |
|---|---|---|
| AI output | `<main aria-label="AI output">` | `<div class="ai-output" id="ai-output">` |
| Left panel | `<section aria-label="Left panel">` | `<div class="side-panel" id="left-panel">` |
| Right panel | `<section aria-label="Right panel">` | `<div class="side-panel right" id="right-panel">` |
| Prompt input | `<section aria-label="Prompt input">` | `<div class="prompt-bar">` |
| Control center | `<section aria-label="Control center">` | `<div class="bottom-nav">` |

### 2. Missing `<nav>` + `<ol>` for TOC
**Spec:** TOC uses `<nav>` wrapping an `<ol>` (ordered list, since sequence matters).
**Prototype:** TOC is rendered as flat `<button>` elements inside a `<div>`, no `<nav>` or `<ol>`.

### 3. Heading model partially correct
**Spec:** Each response section has its own `<h1>`. Application name is NOT a heading.
**Prototype:** Uses `<div class="response-h1">` (CSS class, not actual `<h1>` element). App name "AI" in logo is not a heading (correct).

---

## Accessibility Gaps

### 4. No `aria-live` on AI output
**Spec:** Streaming output uses `aria-live="polite"` at sentence/paragraph level.
**Prototype:** No `aria-live` attribute anywhere.

### 5. Response sections missing `tabindex="-1"` in markup
**Spec:** Response sections have `tabindex="-1"` for programmatic focus.
**Prototype:** Set via JavaScript (`sec.setAttribute('tabindex', '-1')`) -- this is correct but only on dynamically created sections. The empty state has no focus management.

### 6. Pinned items lack parallel list representation
**Spec:** Canvas pinned items have a parallel list representation for screen readers.
**Prototype:** Pinned cards render as `<div>` elements, not as a list (`<ul>`/`<ol>`).

---

## Interaction Pattern Gaps

### 7. No `<header>`/`<footer>` constraint is met
**Spec:** NO `<header>` or `<footer>` elements.
**Prototype:** Correct -- no `<header>` or `<footer>` used.

### 8. All 8 interaction patterns — status

| Pattern | Status | Notes |
|---|---|---|
| Blank slate with starters | Implemented | Works correctly |
| AI output grows upward | Implemented | `column-reverse` works |
| History nav (up/down) | Implemented | Works correctly |
| Response TOC | Implemented | Missing semantic markup |
| Pin to canvas | Implemented | Works correctly |
| Bottom panels | Implemented | Works correctly |
| Notifications | Implemented | Inline, not toasts (correct) |
| Three-column mode | Implemented | CSS grid transitions work |

---

## Missing Features (from CONTEXT.md components list)

### 9. No design token / theming system
**Prototype:** References CSS custom properties (`var(--color-*)`) but never defines them. The prototype relies on an external context (likely Figma embed or parent page) to provide these variables. Running standalone shows unstyled/default colors.

### 10. No keyboard accessibility on nav items
Bottom nav buttons and starter chips lack `aria-label` attributes. Nav items use tooltip divs (`.tip`) instead of accessible labels.

---

## What's Working Well

- Core layout model (3-column CSS grid with animated transitions)
- Prompt input with history navigation
- Pin-to-canvas interaction flow
- Bottom panel slide-up pattern
- Inline notification pattern
- State management approach (simple `S` object)
- Response matching and routing
- Empty state / conversation starters
