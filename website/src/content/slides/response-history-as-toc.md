---
title: "Every Response is a Chapter"
order: 13
slug: "response-history-as-toc"
type: "slide"
---
# Every Response is a Chapter

> Section 11 · Better Architecture, Not Just Compliance

The left column becomes a live table of contents for all AI responses. Keyboard and screen reader users can jump between conversation turns like chapters in a book.

Each response section owns its own `<h1>`. The heading is simultaneously the section title and the navigation label. Heading quality is enforced by architecture, not by linting rules.

This means a screen reader user navigating by headings gets the same experience as a sighted user scanning the left panel.

---

*Speaker notes: 2 min. `tabindex="-1"` on sections for programmatic focus. `<ol>` not `<ul>` because order matters. One `<h1>` per response, not one per page. There is no current equivalent to this pattern. Transition: "So if the architecture is new but the components are familiar — what does that mean for existing design systems?"*
