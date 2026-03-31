# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AI Interface Prototype — a working proof-of-concept for an AI-driven interface paradigm from a UX dissertation by Marcelo Paiva, Naomi Durman, and Badredine Aniba. The core thesis: AI enables a bottom-up, intent-driven layout model where the UI builds itself in response to user prompts, replacing traditional header/nav/main/footer with semantic regions.

## Repository Structure

```
poc-clearco-mcp/
├── prototype/           ← Interactive HTML/CSS/JS prototype
│   └── ai_interface_prototype.html
├── dissertation/        ← Full dissertation text (9 sections + appendixes)
└── slides/              ← Slide deck summaries (14 slides)
```

## Current State

Single-file HTML/CSS/JS prototype (`prototype/ai_interface_prototype.html`) with all interactions implemented: prompt submission, response TOC navigation, pin-to-canvas, bottom panels, filters, notifications, and prompt history. This serves as the interaction reference for a planned React + TypeScript + Tailwind + shadcn/ui implementation.

## Running the Prototype

Open `prototype/ai_interface_prototype.html` directly in a browser. No build step or dependencies.

## Architecture: The 5-Region Layout Model

The interface replaces traditional web layout with 5 semantic regions — NO `<header>` or `<footer>`:

| Region             | Element                                 | Behavior                                                           |
| ------------------ | --------------------------------------- | ------------------------------------------------------------------ |
| AI output (center) | `<main aria-label="AI output">`         | Response stream, grows upward via `flex-direction: column-reverse` |
| Left panel         | `<section aria-label="Left panel">`     | Response TOC (`<nav>` + `<ol>`) and pinned cards                   |
| Right panel        | `<section aria-label="Right panel">`    | Filters, auxiliary views                                           |
| Prompt input       | `<section aria-label="Prompt input">`   | Bottom-anchored, supports ↑/↓ history navigation                   |
| Control center     | `<section aria-label="Control center">` | Bottom nav with slide-up panels, inline notifications              |

Three-column layout uses CSS grid with animated `grid-template-columns` transitions.

## Heading Model

Each AI response section owns its own `<h1>` (chapters in a book). Subsections use `<h2>` and below. The application name is NOT a heading.

## Key Interaction Patterns

1. Blank slate shows conversation starters; prompt input is the only visible element
2. AI output grows upward, prompt stays anchored at bottom
3. ↑/↓ arrow keys cycle through prompt history (terminal pattern)
4. TOC in left panel uses `<ol>` anchor links; response sections have `tabindex="-1"` for focus
5. Pin-to-canvas persists candidate cards in left panel independently of conversation
6. Bottom nav items slide up contextual panels (NOT page navigations)
7. Notifications are inline in the bottom bar zone (NOT floating toasts)

## Accessibility Constraints

- Skip links NOT needed — nav is already below content in DOM order
- All regions use `<section>` with `aria-label`, never `<header>`/`<footer>`
- Streaming AI output uses `aria-live="polite"` at sentence/paragraph level
- Pinned items must have a parallel list representation for screen readers

## Target Tech Stack (React Migration)

- React + TypeScript
- Tailwind CSS + shadcn/ui
- MCP tools for data fetching (candidates, requisitions, pipeline)

### Planned Component Hierarchy

- `<AppShell>` — three-column CSS grid layout manager with animated transitions
- `<PromptInput>` — input with ↑/↓ history navigation, send button, history chevron
- `<AIOutput>` — scrollable center column, `flex-direction: column-reverse`
- `<ResponseSection>` — each AI response with h1 + content, `tabindex="-1"`
- `<ResponseTOC>` — left panel `<ol>` anchors to response sections
- `<CandidateCard>` — design system component with pin action
- `<BottomNav>` — control center with nav items, notification zone, user circle
- `<BottomPanel>` — slides up from bottom nav, contextual content
- `<NotificationBar>` — inline dismissible notification in bottom zone
- `<ConversationStarters>` — dynamic chip grid shown on blank slate

## Figma Reference

Design file: https://www.figma.com/design/Ssddg83FlaQUKgF5OxYHEz/AI-drive-interfaces

- Page 1: Dissertation slide deck (13 slides)
- Prototype page: 6 annotated interaction states

## Author

Marcelo Paiva, Naomi Durman, and Badredine Aniba
Dissertation: "Rethinking the Web Interface for the Age of AI"
