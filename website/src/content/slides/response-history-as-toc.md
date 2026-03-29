---
title: "Response History as TOC"
order: 11
slug: "response-history-as-toc"
type: "slide"
---
# Every Response is a Chapter

> Section 11 · Accessibility

The left reserved column becomes a live table of contents for all AI responses. Keyboard and screen reader users can jump between conversation turns like chapters in a book.

Each response section owns its own `<h1>`. The heading is simultaneously the section title and the navigation label. Heading quality is enforced by architecture.

---

**Sketch 09 — Three-column layout**

Left column = live TOC. `<ol>` > `<li>` > `<a href>` anchors to sections.

---

*Speaker notes: `tabindex="-1"` on sections. `<ol>` not `<ul>` — order matters. `<h1>` per response, not per page. New pattern, no current equivalent.*
