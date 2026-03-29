# Plan: Incorporate Full Dissertation into the Prototype

## Goal
Evolve `ai_interface_prototype.html` from a basic interaction demo into a comprehensive reference implementation that demonstrates every concept, pattern, and accessibility requirement described in the dissertation.

## Approach
The dissertation defines 3 layers of progressive adoption (Section 8.6). The plan follows those same layers, with an additional Layer 0 for foundational work.

---

## Layer 0: Foundation (prerequisite for all other work)

### 0.1 Finish Phase 2 — Accessibility baseline
Source: Section 7, Appendix B
- [x] Add `aria-live="polite"` + `aria-relevant="additions"` to `<main>`
- [x] Add `aria-label` to all interactive elements (nav buttons, send, history, pin)
- [x] Add Escape key to dismiss bottom panels and notifications
- [x] Add `role="combobox"` + `aria-autocomplete="list"` to prompt input (Section 7.4, Appendix B)
- [x] Set initial focus to prompt input on page load (Section 2.2, 7.2)

### 0.2 DOM order alignment with Appendix B
Source: Appendix B — DOM order specification
- [x] Restructure HTML: main → left panel → right panel → prompt → control center
- [x] Use CSS grid `order` property to maintain visual layout (left=1, main=2, right=3)
- [x] Visual layout remains: left | center | right (top), prompt (middle), control center (bottom)

### 0.3 Notification zone as resident element
Source: Section 4.3
- [x] Replace dynamically-inserted notification with permanent `section[aria-label="Notifications"]` inside control center
- [x] Populate/empty innerHTML rather than creating/removing DOM nodes
- [x] Add `aria-live="polite"` + `aria-atomic="false"` to the notification section
- [x] Remove auto-dismiss timer

### Additional Layer 0 improvements made
- [x] Response sections now use `<section>` elements (not `<div>`) with `aria-label`
- [x] Nav items have `aria-haspopup="true"` + `aria-expanded` (Section 4.2)
- [x] `<nav aria-label="Primary navigation">` wraps nav items inside control center
- [x] Pinned section uses `section[aria-label="Pinned to canvas"]`
- [x] Pin buttons use `aria-pressed` toggle state
- [x] Filter labels use `<label>` with `for` attributes
- [x] Bottom panel has `role="region"` + `aria-label` and receives focus on open
- [x] `handlePromptKey()` consolidates keyboard handling with `preventDefault()` on arrows
- [x] User circle has `role="button"` + `aria-label="User session: MP"`

---

## Layer 1: Prompt Input & Bottom Bar (the first adoption layer)

### 1.1 Prompt as command surface
Source: Section 2.4
- [x] Add visible up/down chevron controls for history navigation
- [x] Add prompt count indicator ("2/5") during history cycling with aria-live
- [x] Chevrons enable/disable based on history position
- [x] Placeholder signals command surface: "Ask anything... (type / for commands)"

### 1.2 Slash commands
Source: Appendix E, Pattern 11 (Command Palette convergence)
- [x] Implement "/" trigger with live filtering as user types
- [x] 4 commands: `/requisitions`, `/candidates`, `/pipeline`, `/help`
- [x] Dropdown with `role="listbox"`, `role="option"`, `aria-activedescendant`
- [x] Arrow key navigation + Enter to select within dropdown

### 1.3 Conversation starters — dynamic and role-aware
Source: Section 2.2, 8.4
- [x] Data-driven starters from STARTERS object
- [x] 2 role presets: Recruiter (4 starters) and Hiring Manager (4 different starters)
- [x] Role switcher chips in the blank slate
- [x] Starters demonstrate specific capabilities per role

### 1.4 Bottom bar — already done in Layer 0
- [x] `nav[aria-label="Primary navigation"]` wrapping nav items (done in Layer 0)
- [x] `aria-haspopup` + `aria-expanded` on nav items (done in Layer 0)
- [x] User session circle with `aria-label` (done in Layer 0)

### 1.5 Bottom panels as non-modal contextual overlays
Source: Section 4.2
- [x] Panels slide up without blocking canvas (non-modal, no focus trap)
- [x] Focus enters panel on open (`tabindex="-1"` + `.focus()`)
- [x] Focus returns to trigger button on close via `S.panelTrigger`
- [x] Panel handle present for visual affordance

---

## Layer 2: Response TOC & Left Panel (second adoption layer)

### 2.1 Response history TOC — full spec
Source: Section 5.5, Section 11 (slide deck)
- [x] Auto-highlight active TOC entry on scroll (IntersectionObserver with threshold [0.1, 0.5, 1.0])
- [x] TOC items carry `data-id` for scroll tracking matching
- [x] Response count shown in TOC header
- [x] Observer re-initializes on each new response

### 2.2 Pinned objects — full spec
Source: Section 5.4, Section 8 (slide deck)
- [x] Pinned items show in `section[aria-label="Pinned to canvas"]` (done in Layer 0)
- [x] Unpin button (x) on each pinned card with `aria-label="Unpin [name]"`
- [x] "Compare these two" prompt produces a comparison table when 2+ items pinned
- [x] Comparison table uses data from pinned objects (name, role, skills, experience)

### 2.3 Session search
Source: Appendix E, Pattern 12
- [x] Search input in left panel filters TOC items
- [x] Non-matching items get `.dimmed` class (opacity 0.3)
- [x] `aria-live="polite"` status announces match count ("3 responses match")
- [x] Search clears on each new response

---

## Layer 3: Full Canvas Model (third adoption layer)

### 3.1 Generative UI components — runtime composition
Source: Section 5.3, Section 7 (slide deck)
- [x] 5 component types implemented:
  - CandidateCard (existing)
  - DataTable (requisition list with status dots)
  - MetricCards (pipeline stats grid)
  - MiniForm ("update Maria Silva's start date" renders inline date form with save/cancel)
  - ComparisonView (comparison table from pinned objects)
- [x] Responses routed by query intent matching in getResponse()
- [x] Each response section carries aria-label derived from title

### 3.2 Right panel — contextual tools
Source: Section 5.2
- [x] Auto-opens right panel when requisition or candidate queries detected
- [x] Right panel has filter controls (department, status, date range)
- [x] Right panel is operational — separate from left panel TOC

### 3.3 Three-column animated transitions — polish
Source: Section 5.2
- [x] `both-open` uses `minmax(300px,1fr)` for center column minimum width
- [x] Smooth CSS grid transitions already working (0.3s ease)
- [x] Center column `min-width:0` prevents overflow

### 3.4 Follow-up question chips
Source: Appendix F, Pattern 52
- [x] 2-3 contextual chips per response type from FOLLOWUPS data map
- [x] Rendered as buttons inside `nav[aria-label="Follow-up suggestions"]`
- [x] Previous chips removed when new prompt submitted

### 3.5 Response section enhancements
Source: Section 5.5, Appendix E Patterns 1-6
- [x] Action buttons per response: Copy, Bookmark, Regenerate
- [x] Copy uses clipboard API with innerText
- [x] Bookmark toggles with aria-pressed and visual state change
- [x] Regenerate appends new response (non-destructive, per Pattern 6)
- [x] Notification zone confirms each action

---

## Layer 4: Trust, Safety & AI-Native Patterns

### 4.1 Confidence indicators
Source: Appendix F, Pattern 53
- [x] Three levels: verified (green), reasoning (amber), caution (red)
- [x] Badge inline with h1 heading per response
- [x] `aria-label` communicates full meaning
- [x] Each RESPONSES entry carries `confidence` property

### 4.2 Source attribution
Source: Appendix F, Pattern 54
- [x] `<sup class="cite">` markers on claims with title tooltip
- [x] Collapsible `<details>/<summary>` source panel per response
- [x] Each source: tool name, record queried, timestamp
- [x] Each RESPONSES entry carries `sources` array

### 4.3 Sensitive action confirmation
Source: Appendix F, Pattern 56
- [x] "Archive the senior engineer requisition" triggers confirmation card
- [x] Card shows: AI interpretation, affected record with details, modify scope option
- [x] Uses `role="alert"` for screen reader announcement
- [x] Confirm button has specific label: "Archive Senior Engineer requisition"

### 4.4 AI action audit log
Source: Appendix F, Pattern 57
- [x] Audit log panel opens from user circle (session controls) in bottom bar
- [x] `S.auditLog` records action, target, confirmation status, timestamp
- [x] `confirmArchive()` adds entry to log
- [x] Table with `role="table"` and `aria-label`

### 4.5 Hallucination warning
Source: Appendix F, Pattern 59
- [x] "What's the salary for Senior Engineer" triggers ungrounded response
- [x] Warning with `role="alert"`: "generated without access to compensation data tool"
- [x] "Verify this" button pre-fills fact-checking prompt
- [x] Confidence badge shows "Verify before acting" (caution level)

---

## Layer 5: Accessibility Deep Cuts

### 5.1 Spatial orientation tool
Source: Section 7.8
- [x] `?` key with empty prompt announces full workspace state
- [x] Summary: "AI output: N responses. Left panel: state. Right panel: state. Bottom bar: notifications."
- [x] Dedicated `aria-live="assertive"` region (`#orientation-announce`)
- [x] Uses setTimeout to ensure screen reader re-announces

### 5.2 Landmark navigation shortcuts
Source: Section 7.2
- [x] `Alt+1` → focus AI output, `Alt+2` → focus prompt input, `Alt+3` → focus control center
- [x] Orientation tools replacing skip links — no top barrier to escape

### 5.3 Streaming output chunking
Source: Section 7.5
- [x] `addResponseStreaming()` reveals content child-by-child with 150ms delays
- [x] CSS `.streaming-chunk` animation fades each chunk in
- [x] Actions and follow-ups appear after all content has streamed
- [x] Main region `aria-live="polite"` announces additions

### 5.4 Prompt input as combobox
Source: Appendix B, Section 7.4
- [x] `role="combobox"` + `aria-autocomplete="list"` + `aria-controls`
- [x] History dropdown `role="listbox"` with `role="option"` items
- [x] Dropdown opens on arrow key navigation through history
- [x] Click any history item to restore it
- [x] `aria-expanded` toggles with dropdown state

---

## Layer 6: Extended Patterns (from Appendixes D, E, F)

### 6.1 Established patterns demo suite
Source: Appendix D (10 patterns)
- [x] Modal dialog — "create a new requisition" opens form modal with focus trap + Escape
- [x] Multi-step wizard — "onboard a new employee" opens 3-step wizard with minimize-to-bottom-bar
- [x] Data table — generated in responses (already done in Layer 3)
- [x] Side drawer → reserved column model (done in Layer 0)
- [x] Toast → resident notification (done in Layer 0)
- [x] Inline form — "update start date" (done in Layer 3)
- [x] Contextual menu → explicit action buttons on cards (done in Layer 3)
- [x] Tabs — "show pipeline details" generates tabbed response (Summary/By Stage/By Role)
- [x] Confirmation dialog — "archive requisition" (done in Layer 4 as confirmation card)

### 6.2 Extended patterns sampler
Source: Appendix E (50 patterns)
- [x] Inline edit (Pattern 13) — `inlineEdit()` function, editable fields logged to audit
- [x] Jump to latest (Pattern 10) — button appears when scrolled up, scrolls to newest response
- [x] CSS and infrastructure for bulk-bar (Pattern 14) ready for future wiring

### 6.3 Emerging patterns
Source: Appendix F (20 patterns)
- [x] Prompt autocomplete via slash commands (Pattern 51, done in Layer 1)
- [x] Follow-up question chips (Pattern 52, done in Layer 3)
- [x] Confidence indicators (Pattern 53, done in Layer 4)
- [x] Source attribution (Pattern 54, done in Layer 4)
- [x] Hallucination warning (Pattern 59, done in Layer 4)
- [x] Sensitive action confirmation (Pattern 56, done in Layer 4)
- [x] AI action audit log (Pattern 57, done in Layer 4)

---

## Execution Priority

| Priority | Layer | Rationale |
|----------|-------|-----------|
| **Now** | 0 | Foundation — without this, nothing else is correct |
| **Next** | 1 | First adoption layer — validates the core thesis |
| **Then** | 2 | Second adoption layer — proves the workspace model |
| **Then** | 3 | Full canvas — the dissertation's complete vision |
| **Then** | 4 | Trust/safety — essential for enterprise credibility |
| **Then** | 5 | Accessibility deep cuts — differentiator and dissertation strength |
| **Last** | 6 | Extended patterns — completeness for reference implementation |

## Out of Scope (deferred to React migration)
- Real MCP tool integration (prototype uses mock data)
- Real AI model connection (prototype uses pattern matching)
- Persistent storage across sessions
- Multi-user / role-switching
- Responsive/mobile layout (though the spatial model is designed for it)
- Dark mode / theme switching
- Performance optimization

---

## Success Criteria
When complete, the prototype should:
1. Demonstrate every concept from the 9 dissertation sections
2. Implement all 5 semantic regions per Appendix B with correct DOM order
3. Show at least 5 generative UI component types
4. Include trust/safety patterns (confidence, attribution, audit)
5. Pass a screen reader walkthrough with no dead ends or unlabeled controls
6. Serve as the definitive interaction reference for the React migration
