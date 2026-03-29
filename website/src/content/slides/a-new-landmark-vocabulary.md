---
title: "A New Landmark Vocabulary"
order: 10
slug: "a-new-landmark-vocabulary"
type: "slide"
---
# New Landmarks for a New World

> Section 10 · Accessibility

`<header>` and `<footer>` carry spatial assumptions that conflict with this layout. Use `<section>` with `aria-label` for new regions. The landmark roles don't change — their position does.

| Element | Purpose |
|---|---|
| `<section>` bottom-bar | Primary control surface |
| `<nav>` bottom-nav | Intent triggers |
| `<main>` ai-output | Generative response stream |
| `<section>` left-panel | Pinned objects, filters |
| `<section>` prompt-input | Primary interaction surface |

---

**Landmark vocabulary table**

`<section>` replaces `<header>`/`<footer>`. Neutral, spatially honest semantics.

---

*Speaker notes: No new ARIA roles proposed. Existing roles remapped. `<section>` + `aria-label` = named region landmark.*
