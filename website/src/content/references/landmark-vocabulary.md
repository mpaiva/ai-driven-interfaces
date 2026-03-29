---
title: "Landmark Vocabulary"
slug: "landmark-vocabulary"
description: "Which HTML elements go where in the 5-region layout, and what to call them."
type: "reference"
---
The following table maps each region of the bottom-up AI interface to its correct HTML element and ARIA label. header and footer elements are deliberately absent — both carry implicit ARIA roles (banner and contentinfo respectively) that encode spatial assumptions incompatible with this layout. section with aria-label creates named region landmarks that are spatially neutral and descriptively accurate.

| Region | Element | ARIA Label | Notes |
|----------------------|--------------------------|-------------------------|-------------------------------------------|
| Bottom bar | section | "Control center" | Wraps all bottom bar content |
| Navigation items | nav (inside section) | "Primary navigation" | Contains buttons, not links |
| Notification zone | section (inside nav) | "Notifications" | aria-live="polite" aria-atomic="false" |
| AI output stream | main | "AI output" | flex-direction: column-reverse |
| Each response | section (inside main) | Response title | tabindex="-1" unique id for anchor nav |
| Response heading | h1 (inside section) | — | One h1 per response — the chapter model |
| Left panel | section | "Left panel" | Collapsed by default, 0 width |
| Response TOC | nav (inside left panel) | "Response history" | ol > li > a[href="#response-id"] |
| Pinned items list | section (inside left) | "Pinned to canvas" | Parallel list representation |
| Right panel | section | "Right panel" | Collapsed by default, 0 width |
| Prompt input zone | section | "Prompt input" | Contains input + history controls |
| Prompt input | input (role="combobox") | "Ask anything" | aria-controls="prompt-history" |
| User session | (within control center) | — | Avatar/monogram in bottom-right of bar |

### DOM order

The correct DOM order from top to bottom is:

1. main[aria-label="AI output"]
   └── section (each response, h1, content)
2. section[aria-label="Left panel"]
   └── nav[aria-label="Response history"]
   └── section[aria-label="Pinned to canvas"]
3. section[aria-label="Right panel"]
4. section[aria-label="Prompt input"]
5. section[aria-label="Control center"]
   └── nav[aria-label="Primary navigation"]
   └── section[aria-label="Notifications"]

Note: Visual position is inverted from DOM order via CSS. The control center appears at the bottom visually but its DOM position does not affect accessibility — screen readers follow DOM order, which places the AI output first and the controls last, consistent with the semantic hierarchy of the interface.