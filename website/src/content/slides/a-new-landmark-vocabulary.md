---
title: "New Landmarks for a New World"
order: 13
slug: "a-new-landmark-vocabulary"
type: "slide"
---
# New Landmarks for a New World

> Section 10 · Better Architecture, Not Just Compliance

`<header>` and `<footer>` carry spatial assumptions that conflict with this layout. Use `<section>` with `aria-label` for new regions. The landmark roles don't change — their position does.

| Element | Purpose |
|---|---|
| `<section>` bottom-bar | Primary control surface |
| `<nav>` bottom-nav | Intent triggers |
| `<main>` ai-output | Generative response stream |
| `<section>` left-panel | Pinned objects, filters |
| `<section>` prompt-input | Primary interaction surface |

No new ARIA roles. No new specs to wait for. Just existing HTML used honestly.

---

*Speaker notes: 2 min. We are not inventing new semantics. We are using existing semantics without the spatial lies. `<header>` means "top" to assistive tech users, so don't use it for a bottom region. Transition: "And with these landmarks in place, something interesting happens to the heading model."*
