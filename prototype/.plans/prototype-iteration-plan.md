# Plan: Prototype Iteration — Align with CONTEXT.md Spec

## Goal
Bring ai_interface_prototype.html into full compliance with CONTEXT.md, fixing semantic HTML, accessibility, and missing features before the React migration.

## Priority Order
Semantic/accessibility fixes first (they define the component contract for React), then visual/interaction polish.

---

## Phase 1: Semantic HTML (Critical — defines React component boundaries)

### 1.1 Replace `<div>` regions with proper semantic elements
- [x] AI output: `<div class="ai-output">` -> `<main aria-label="AI output" class="ai-output">`
- [x] Left panel: `<div class="side-panel">` -> `<section aria-label="Left panel" class="side-panel">`
- [x] Right panel: `<div class="side-panel right">` -> `<section aria-label="Right panel" class="side-panel right">`
- [x] Prompt bar: `<div class="prompt-bar">` -> `<section aria-label="Prompt input" class="prompt-bar">`
- [x] Bottom nav: `<div class="bottom-nav">` -> `<section aria-label="Control center" class="bottom-nav">`

### 1.2 Fix TOC markup to use `<nav>` + `<ol>`
- [x] Wrap TOC in `<nav aria-label="Response history">`
- [x] Render TOC items as `<ol><li><button>` instead of flat `<button>` elements
- [x] Update `refreshTOC()` JS function accordingly

### 1.3 Fix heading model
- [x] Change `<div class="response-h1">` to actual `<h1>` elements in response sections
- [x] Update CSS to target `h1` within `.response-section` instead of `.response-h1`

### 1.4 Fix pinned items to use list markup
- [x] Wrap pinned cards in `<ul>` with `<li>` items
- [x] Update `refreshPinned()` JS function

---

## Phase 2: Accessibility (Required by spec)

### 2.1 Add `aria-live` to AI output region
- [ ] Add `aria-live="polite"` to the AI output `<main>` element
- [ ] Consider `aria-relevant="additions"` to announce new responses only

### 2.2 Add accessible labels to interactive elements
- [ ] Add `aria-label` to bottom nav buttons (TOC, Requisitions, Filters, Notifications)
- [ ] Add `aria-label` to send button ("Send prompt")
- [ ] Add `aria-label` to history button ("Previous prompts")
- [ ] Add `aria-label` to pin buttons on candidate cards

### 2.3 Add keyboard support
- [ ] Ensure bottom panel can be closed with Escape key
- [ ] Ensure notification can be dismissed with Escape key

---

## Phase 3: Design Tokens (Visual completeness)

### 3.1 Define CSS custom properties
- [x] Add a `:root` block defining all `--color-*`, `--font-*`, and `--border-radius-*` variables
- [x] Use a neutral/professional palette aligned with the Figma design
- [x] Ensure prototype renders correctly standalone (not just in Figma embed)

---

## Phase 4: Interaction Polish

### 4.1 Prompt input enhancements
- [ ] Add visual feedback when cycling through history (subtle flash or counter)
- [ ] Clear prompt input placeholder text on focus for cleaner UX

### 4.2 TOC active state tracking
- [ ] Auto-update TOC active state on scroll (intersection observer)
- [ ] Highlight current response section in TOC as user scrolls

### 4.3 Empty state transitions
- [ ] Animate empty state removal when first prompt is submitted
- [ ] Smooth transition from blank slate to content state

---

## Out of Scope (deferred to React migration)
- Component decomposition (handled by React architecture)
- MCP tool integration (requires backend)
- Real streaming output (requires API connection)
- Responsive/mobile layout
- Dark mode / theme switching

---

## Next Steps
Start with Phase 1 (semantic HTML) — these changes are small, low-risk, and directly define the React component contracts.
