# Dissertation Slide Deck Analysis

Source: Figma file "AI-drive interfaces", Page 1 — 14 frames (cover + 13 slides)
Author: Marcelo Paiva, UX Designer & Accessibility Specialist, ClearCompany
Title: "Rethinking the Web Interface for the Age of AI"

---

## Slide-by-Slide Summary

### 00 — Cover
**Title:** Rethinking the Web Interface for the Age of AI
**Tagline:** "A new interaction paradigm: bottom-anchored, intent-driven interfaces that build themselves in response to the user."

### 01 — The Web Has Not Changed (Section: The Problem)
**Argument:** The fundamental architecture of web interfaces (banner, navigation, main, footer) has remained unchanged since the early 1990s. The user navigates a pre-authored hierarchy. The system decides what you see before you express intent.
**Sketch:** Layout explorations — existing layouts, bottom banner vs. top banner
**Speaker notes:** Establish the status quo. WIMP paradigm, supply-side architecture, cost of pre-authored interfaces.

### 02 — The Hypothesis (Section: The Hypothesis)
**Title:** Deconstruct Everything
**Argument:** Start from the simplest possible form of interaction. Strip the interface to its absolute minimum. Let it build itself in response to user intent. "Not a page served from a server. A canvas that evolves."
**Sketch:** The blank slate — single prompt input + send button. Zero chrome. Zero assumptions.
**Speaker notes:** Demand-side UI vs supply-side UI. The blank slate as intentional design.

### 03 — The Prompt as Entry Point (Section: New Interaction Model)
**Title:** The Prompt is the Entry Point
**Argument:** The prompt input is not a search box. It is the primary interaction surface of the entire application. Everything else is subordinate to it — spatially and conceptually. Conversation starters bridge the blank slate. Prompt history navigation brings terminal conventions to the web for the first time.
**Sketches:** Blank slate (prompt + send), Conversation starters (chip grid)
**Speaker notes:** Fitts's Law. Bottom placement. Terminal UX prompt history. Starters as dynamic, not hardcoded.

### 04 — Bottom-Up Mental Model (Section: New Spatial Model)
**Title:** Content Flows Upward
**Argument:** Traditional interfaces train users top-to-bottom. AI interfaces invert this. Content grows upward from the user's point of interaction. The prompt anchors to the bottom permanently after first use. The interface has no opinion until the user speaks.
**Sketch:** Content scrolling upward — dashed arrows = infinite canvas above.
**Speaker notes:** Inversion of scroll direction metaphor. Mobile-first thinking applied to desktop. Reading order implications.

### 05 — The Bottom Bar as Control Center (Section: Navigation Reinvented)
**Argument:** The bottom bar is not a navigation strip. It is the application's control center: navigation, notifications, system feedback, and session — all in one anchored zone. Nav items surface contextual panels that slide up — not page navigations. A genuinely new SaaS pattern.
**Sketches:** Bottom nav bar, Requisitions panel (slide-up)
**Speaker notes:** Mobile patterns (bottom sheets) validated by industry. Fitts's Law. Contextual panel vs. page navigation.

### 06 — The AI Output Canvas (Section: The Canvas)
**Title:** A Three-Column Living Canvas
**Argument:** The space above the bottom bar is not a page — it is a canvas. Center column: AI output stream. Left and right columns: reserved workspace zones, invisible until needed. The conversation layer and the workspace layer stay separated. The output stream is never interrupted.
**Sketch:** Three-column layout diagram (Column 1: Reserved, Column 2: AI Output, Column 3: Reserved)
**Speaker notes:** Separating conversation from workspace. Reserved columns = on-demand surfaces. Never break the output stream.

### 07 — Generative UI Components (Section: Generative UI)
**Title:** The AI Composes the Interface
**Argument:** AI responses are not limited to text. The AI fetches real data via MCP tools and composes fully functional UI components from the design system — populated and rendered on demand. "Show me the profile for candidate X" returns a rendered card — not a text description. The AI is a runtime UI composer.
**Sketch:** Candidate profile card
**Speaker notes:** MCP as integration layer. Design system as composable vocabulary. Component lifecycle and ARIA contract.

### 08 — Persistent Canvas & Pinned Objects (Section: Workspace State)
**Title:** Pin It. Keep It. Come Back to It.
**Argument:** Users can pin AI-generated components to the canvas. Pinned objects persist independently of the conversation thread — they are workspace artifacts, not chat messages. The AI can reference pinned objects in subsequent prompts. "Compare these two candidates" — because they are still there.
**Sketch:** Save this profile — star/pin action sends card to persistent canvas zone.
**Speaker notes:** Canvas state vs. conversation state. Multi-object reasoning. Parallel saved-items list for accessibility.

### 09 — Skip Links Evolved (Section: Accessibility)
**Title:** Skip Links Are an Apology
**Argument:** Skip links exist because top-anchored navigation is in the way. In the bottom-up model, that problem dissolves structurally. The navigation is already below the content. Focus lands on the prompt input on page load. There is nothing above it to skip. The architectural fix IS the accessibility fix.
**Sketch:** Bottom nav bar (reused from slide 05)
**Speaker notes:** WCAG 2.4.1 Bypass Blocks. Skip link as workaround vs. architectural fix. New role: landmark navigation shortcuts.

### 10 — A New Landmark Vocabulary (Section: Accessibility)
**Title:** New Landmarks for a New World
**Argument:** `<header>` and `<footer>` carry spatial assumptions that conflict with this layout. Use `<section>` with `aria-label` for new regions. The landmark roles don't change — their position does.
**Landmark table from slide:**
| Element | Purpose |
|---|---|
| `<section>` bottom-bar | Primary control surface |
| `<nav>` bottom-nav | Intent triggers |
| `<main>` ai-output | Generative response stream |
| `<section>` left-panel | Pinned objects, filters |
| `<section>` prompt-input | Primary interaction surface |
**Speaker notes:** No new ARIA roles proposed. Existing roles remapped. `section` + `aria-label` = named region landmark.

### 11 — Response History as Table of Contents (Section: Accessibility)
**Title:** Every Response is a Chapter
**Argument:** The left reserved column becomes a live table of contents for all AI responses. Keyboard and screen reader users can jump between conversation turns like chapters in a book. Each response section owns its own `<h1>`. The heading is simultaneously the section title and the navigation label. Heading quality is enforced by architecture.
**Sketch:** Three-column layout with left column = live TOC (`ol > li > a href` anchors to sections)
**Speaker notes:** `tabindex=-1` on sections. `ol` not `ul` — order matters. `h1` per response, not per page. New pattern, no current equivalent.

### 12 — Coexistence with Existing Patterns (Section: Implementation)
**Title:** It Hosts Existing Patterns, Not Replaces Them
**Argument:** Modals, drawers, multi-step wizards, confirmation dialogs — unchanged in structure. The disruption is at the shell layer, not the component layer. Designers don't need to unlearn components. They need to rethink the application frame.
**Sketch:** Task modal overlay — step modal floats over canvas, completes task, returns to AI.
**Speaker notes:** Answer to "what about complex tasks". The shell is new. The components are not.

### 13 — From Pages to Canvases (Closing)
**Title:** From Pages to Canvases
**Closing statement:** "The web was built to deliver documents. AI interfaces need to deliver experiences that respond to people."
**Flow summary:** Blank slate -> Prompt input -> Dynamic output -> Persistent canvas -> Bottom-anchored control

---

## Key Theoretical Concepts

1. **Supply-side vs. Demand-side UI** — Traditional interfaces pre-author what the user sees (supply). AI interfaces let the user pull what they need (demand).
2. **Bottom-up spatial model** — Content flows upward from the prompt, inverting the top-down reading pattern.
3. **The prompt as primary interaction surface** — Not a search box; the entire application is subordinate to it.
4. **Runtime UI composition** — AI fetches data via MCP and renders design system components on demand.
5. **Canvas state vs. conversation state** — Pinned objects live independently of the chat thread.
6. **Architectural accessibility** — Skip links become unnecessary when navigation is below content. The layout itself is the accessibility fix.
7. **Landmark remapping** — No new ARIA roles; existing roles (`section`, `main`, `nav`) are repositioned with `aria-label`.
8. **Shell disruption, not component disruption** — Existing UI patterns (modals, dialogs, wizards) work unchanged inside the new shell.

## Design Principles Referenced
- **Fitts's Law** — Bottom placement reduces distance to interaction targets
- **WCAG 2.4.1** — Bypass Blocks requirement dissolved by architecture
- **Terminal UX** — Prompt history navigation (up/down arrow)
- **Mobile-first** — Bottom sheets pattern validated by iOS/Android, applied to desktop

## Hand Sketches Inventory (in uploads section)
10 unique hand sketches referenced across slides, covering: layout explorations, blank slate, conversation starters, content scrolling upward, bottom nav bar, requisitions panel, candidate profile card, save-to-canvas, three-column layout, task modal overlay.
