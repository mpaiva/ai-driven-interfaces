# AI Interface Prototype — Project Context

## What this is

A working prototype of a new AI-driven interface paradigm proposed in a UX dissertation.
The core thesis: web interfaces have not fundamentally changed since the 1990s. AI enables
a new bottom-up, intent-driven layout model where the UI builds itself in response to the user.

## Figma file

https://www.figma.com/design/Ssddg83FlaQUKgF5OxYHEz/AI-drive-interfaces

- Page 1: Dissertation slide deck (13 slides with hand sketch references)
- Prototype page: 6 annotated interaction states

## The layout model

The interface has 5 semantic regions replacing the traditional header/nav/main/footer:

| Region             | Semantic element                        | Description                                  |
| ------------------ | --------------------------------------- | -------------------------------------------- |
| AI output (center) | `<main aria-label="AI output">`         | Generative response stream, grows upward     |
| Left panel         | `<section aria-label="Left panel">`     | Response TOC, pinned cards                   |
| Right panel        | `<section aria-label="Right panel">`    | Filters, auxiliary views                     |
| Prompt input       | `<section aria-label="Prompt input">`   | Primary interaction surface, bottom-anchored |
| Control center     | `<section aria-label="Control center">` | Bottom nav, notifications, user session      |

NO `<header>` or `<footer>` — those carry spatial assumptions that conflict with this layout.

## Heading model

Each AI response section owns its own `<h1>` — like chapters in a book.
Subsections within a response use `<h2>` and below.
The application name is NOT a heading.

## Response history (TOC)

The left panel is a live table of contents using `<nav>` with `<ol>` anchor links.
Each response section has `tabindex="-1"` so focus moves on TOC link click.

## Key interaction patterns

1. Blank slate → prompt input only, with dynamic conversation starters
2. First prompt → AI output grows upward, prompt bar stays anchored at bottom
3. History nav → ↑/↓ arrow keys cycle through previous prompts (terminal pattern)
4. Response TOC → left panel opens with ordered list of all response sections
5. Pin to canvas → AI-generated cards persist in left panel independently of conversation
6. Bottom panels → nav items slide up contextual panels, NOT page navigations
7. Notifications → inline in the bottom bar zone, NOT floating toasts
8. Three-column mode → left TOC + center AI + right filters simultaneously

## Tech stack (proposed)

- React + TypeScript
- Tailwind CSS + shadcn/ui
- MCP tools for data fetching (candidates, requisitions, pipeline)

## Components to build

- `<AppShell>` — three-column layout manager with CSS grid transitions
- `<PromptInput>` — input with history navigation (↑/↓), send button, history chevron
- `<BottomNav>` — control center with nav items, notification zone, user circle
- `<AIOutput>` — scrollable center column, flex-direction: column-reverse
- `<ResponseSection>` — each AI response with h1 + content, tabindex=-1
- `<ResponseTOC>` — left panel with ol > li > a anchors to response sections
- `<CandidateCard>` — design system component with pin action
- `<BottomPanel>` — slides up from bottom nav, contextual content
- `<NotificationBar>` — inline dismissible notification in bottom zone
- `<ConversationStarters>` — dynamic chip grid shown on blank slate

## Working prototype (HTML/JS)

A fully interactive single-file prototype exists in this conversation.
All interactions are implemented: prompt submission, TOC navigation,
pin to canvas, bottom panels, filters, notification, prompt history.
Use it as the interaction reference when building the React version.

## Accessibility requirements

- Skip links NOT needed — nav is already below content in DOM
- All regions are `<section>` with `aria-label` — not header/footer
- Streaming AI output uses `aria-live="polite"` at sentence/paragraph level
- TOC uses `<ol>` (ordered — sequence matters) inside `<nav>`
- Each response section has `tabindex="-1"` for programmatic focus
- Canvas pinned items have a parallel list representation for screen readers
- Bottom bar spatial stability is itself an accessibility asset

## Author

Marcelo Paiva — UX Designer & Accessibility Specialist, ClearCompany
Dissertation: "Rethinking the Web Interface for the Age of AI"
