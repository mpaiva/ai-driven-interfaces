---
title: "The AI Output Canvas"
order: 5
slug: "the-ai-output-canvas"
description: "The main screen becomes a workspace with three columns: what the AI says, what you have saved, and what you can do."
type: "chapter"
---
### 5.1 Not a Page, a Canvas The space above the prompt bar and control center is not a page in the conventional web sense.

A page is a pre-authored, bounded container of content — it has edges, a defined structure, and a fixed relationship between its elements. You arrive at a page, read it, and leave it. Its content was there before you and will be there after you.

The AI output canvas is none of these things.

It has no pre-authored content.

It has no fixed structure.

It does not exist as a destination to navigate to.

It comes into being through the user's interaction and grows as that interaction continues.

It is a workspace — a surface that accumulates the products of a session in real time and holds them available for reference, comparison, and further action.

This distinction between page and canvas is not merely rhetorical.

It has direct consequences for how the space should be structured, how its contents should be semantically organized, and how users should be able to navigate and interact with what appears there.

A page model implies a document with a reading order imposed at authoring time.

A canvas model implies a workspace with a structure that emerges from use.

### 5.2 The Three-Column Structure The canvas is organized into three vertical columns, each serving a distinct role in the interface's spatial grammar.

The center column is the AI output stream.

It is the primary content region — the space where the system's responses to user prompts appear, accumulate, and scroll.

Every response generated in a session lives here.

The center column is always present and always active.

It is the spine of the interface, the region that gives the canvas its identity as an AI workspace. Its content grows upward continuously, and its width is wide enough to accommodate text, data tables, generated components, and rich media without horizontal scrolling.

The left and right columns are reserved zones. They are not always visible. By default, they are collapsed to zero width, and the center column occupies the full canvas. They expand on demand — when the user or the system has a reason to use them — and collapse again when they are no longer needed.

This default invisibility is intentional.

A three-column layout displayed at all times would impose visual structure on sessions that do not need it, cluttering the canvas with empty columns and suggesting a complexity that may never materialize.

The columns exist in potential. They become actual when there is something for them to hold.

The left column is the natural home for the response history table of contents, for pinned objects that the user wants to keep available across turns, and for any persistent reference material the session generates.

It is a temporal and organizational surface — things that accumulate over the session's history.

The right column is the natural home for contextual tools that operate on the current output — filters, sort controls, configuration panels, auxiliary views.

It is an operational surface — things that shape what the center column shows or how the user interacts with it.

This distinction is not rigid.

The columns are flexible enough to accommodate different content types as the application's needs evolve.

What is important is the underlying spatial logic: left for history and persistence, center for output and generation, right for tools and operations.

### 5.3 Generative UI Components The center column's content is not limited to text.

This is one of the most important aspects of the canvas model and one of the most significant departures from conventional chatbot or AI assistant interfaces.

In a text-only AI interface, the system's response to any query is a prose answer. Ask for a list of candidates and receive a numbered text list. Ask for a summary of requisitions and receive a paragraph.

The output format is always the same regardless of what was asked.

The interface has no capacity to distinguish between a query that is best answered with text and a query that is best answered with a structured component.

The AI output canvas operates on a different premise.

The system's response to a query can be any of: a text answer, a data table, a card, a chart, a form, a list of interactive items, or any other UI component that the design system provides.

The AI selects the appropriate response format based on the nature of the query and the data available.

A query about a specific candidate returns a rendered candidate profile card, populated with live data fetched via MCP tools, using the design system's actual card component.

A query about pipeline status returns a set of metric cards.

A query about open requisitions returns a structured list component with status indicators and quick actions on each item.

This behavior — AI as a runtime UI composer — requires a specific technical and design architecture.

The AI must know what components are available in the design system.

Each component must have a machine-readable contract defining its props, its required data fields, and its accessible defaults.

The MCP tools that fetch data must return that data in formats that map cleanly to component props. And the rendering layer must be capable of instantiating any design system component from a declarative description, without requiring a developer to have pre-authored a template for every possible query.

When this architecture is in place, the canvas becomes genuinely generative: not just text that describes data, but structured UI that presents data in its most appropriate, most usable form, assembled on demand in response to the user's specific intent.

### 5.4 The Persistent Canvas and Pinned Objects Not all objects on the canvas are ephemeral.

The response stream — the continuous flow of AI output — is transient in the sense that it grows and scrolls, with older responses moving up and out of the immediate viewport. But users can pin specific objects to the canvas, elevating them from transient responses to persistent workspace artifacts.

A pinned object is not simply bookmarked or favorited.

It is promoted to a different category of existence within the session. Where a response section lives in the stream — sequentially ordered, temporally positioned, scrollable — a pinned object is available for immediate access regardless of how much the stream has grown.

It lives in the left panel, labeled and accessible.

It can be referenced in subsequent prompts.

It persists across turns.

The most important property of pinned objects is that the AI can reason about them. Because pinned objects remain present in the interface, they can be referenced in natural language in a subsequent prompt without needing to be described or retrieved again.

A user who has pinned two candidate profiles can ask "compare these two" and the system knows what "these two" means — they are the objects currently pinned to the canvas.

The canvas is not merely a display surface.

It is a working context that the AI can read and reason from.

This is a capability that has no equivalent in conventional web interfaces.

A traditional application can remember user selections within a session, but it cannot reason about them conversationally.

The convergence of a persistent canvas with a conversational AI creates a new kind of working memory: a spatial, visual representation of the objects the user is currently thinking about, which the AI can see and act upon.

### 5.5 Each Response as a Chapter The semantic structure of the center column deserves careful attention because it determines how the canvas is navigable for all users, including those who rely on assistive technologies.

Each AI response is a discrete, self-contained section.

It has a subject — the topic addressed by the prompt that generated it.

It has a structure — headings, content, and component children organized in a logical hierarchy. And it has a boundary — a clear beginning and end that separates it from the responses that came before and after.

This structure maps naturally to the HTML sectioning model.

Each response is a section element with a unique id for anchor navigation and tabindex="-1" so that focus can be moved to it programmatically.

Each response carries a h1 — not a h2 or lower — because each response is a chapter in the session's document, not a subsection of a larger document.

The application name is not the document's h1 in this model.

The session has no single overarching title.

It is a collection of response chapters, each complete in itself.

This heading model follows the logic of a book rather than a web page.

A book does not have one h1 followed by chapters as h2. Each chapter begins fresh, with its own title at the top level.

The AI canvas is a book being written in real time, one chapter per prompt. Its semantic structure should reflect that reality. Subsections within a response — a data table, a summary paragraph, a set of candidate cards — use h2 and below.

The heading hierarchy is local to each response section, not global to the session.

This means a screen reader user navigating by headings encounters a series of h1 elements, each representing a discrete response, followed by h2 subsections within each. They can jump between responses using heading navigation, orient within a response using subheading navigation, and understand the session's structure without needing to read the full content of every response.

The response history table of contents in the left panel provides a parallel navigation mechanism — an explicit, labeled list of all responses in the session, each linked to its corresponding section anchor.

This is the visual complement to heading navigation: sighted users who want to jump to a previous response can use the table of contents, while screen reader users can use either the table of contents or their screen reader's built-in heading navigation. Both mechanisms work because the semantic structure of the canvas was designed to support them.