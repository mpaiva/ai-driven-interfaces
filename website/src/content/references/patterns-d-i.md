---
title: "Pattern Catalog: Categories D–I"
slug: "patterns-d-i"
description: "Workspace tools, collaboration, forms, loading states, accessibility helpers, and settings."
type: "reference"
---
### Category D — Workspace and Session Management Pattern 19 — Undo / Redo Traditional form: Reverses or reapplies recent user actions. ⌘Z / ⌘⇧Z. Friction: Inconsistently implemented — most products undo text input but not data mutations.

In the new model: Two layers. Conversational undo: "undo that" triggers the AI to reverse the last MCP write operation. Canvas undo: removing pinned cards, collapsing panels — via keyboard shortcut or undo button in the notification zone after each reversible action. Accessibility note: Notification zone announces what was undone: "Archived requisition restored." Pattern 20 — Session History / Conversation Log Traditional form: Browser history saves URLs. Application-level session history rarely exposed to users. Friction: No native way to retrace analytical steps or audit decisions.

In the new model: The response history TOC is a live session log. Expanding any TOC entry reveals the prompt that generated it, the tools invoked, and the data returned — a full provenance trail.

For enterprise users, this provides an auditable record of the data and reasoning that shaped decisions. Accessibility note: Expanded TOC entry uses details/summary for provenance trail — natively accessible, collapsible, and compatible with screen reader navigation.

Pattern 21 — Save / Export Conversation Traditional form: Session saving exposes conversations as a list of past sessions. Friction: Conversations are viewable but not exportable in structured form.

In the new model: Session export produces a structured document — not a raw transcript. Formats: Markdown, PDF, or native session format reopenable in a future session. Export includes response headings, generating prompts, and structured data components — not screenshots. Accessibility note: Exported PDF must be tagged PDF with proper heading structure.

Pattern 22 — Split View / Compare Mode Traditional form: View two items side by side. Typically requires two browser tabs. Friction: Application-native split views rarely implemented.

In the new model: Compare mode triggered conversationally. "Compare these two candidates" when two profiles are pinned generates a comparison response — structured side-by-side rendering using a comparison component. Two original pinned cards remain in left panel. Accessibility note: Comparison component uses table structure with compared objects as columns and compared attributes as rows.

Pattern 23 — Fullscreen / Focus Mode Traditional form: Expands a component to fill the viewport, suppressing surrounding UI. Friction: Hides navigation, making it difficult to return to context.

In the new model: Focus mode collapses both reserved columns and hides the bottom bar controls except the prompt input. Bottom bar remains accessible via hover or keyboard shortcut — ensuring the user can always exit or submit a new prompt. Accessibility note: Focus mode change announced via live region: "Focus mode active. Press Escape to exit." Bottom bar remains in DOM with CSS visibility — not removed.

Pattern 24 — Zoom and Pan Canvas Traditional form: Changes scale and position of canvas in design tools and maps. Friction: Web application canvases typically non-zoomable at application level.

In the new model: Canvas zoom supported for sessions containing spatial content — diagrams, visual comparisons, image-based responses. Pinch-to-zoom on touch; scroll+modifier on desktop. Activates only when canvas contains spatial content. Accessibility note: Keyboard equivalents: + and
- for zoom, arrow keys for pan. Current zoom level announced: "Zoom level 150%."

---

### Category E — Collaboration Pattern 25 — Share Link to Response Traditional form: Granular deep links — linking to a specific piece of content — poorly supported in conventional SaaS. In the new model: Every response section has a stable anchor ID and shareable deep link. Recipients with appropriate permissions can continue the conversation from that response. Share link generated from the response card action bar. Accessibility note: Link dialog uses role="dialog" with focus management. Link field pre-selected on open for immediate copy.

Pattern 26 — Share Session with Teammate Traditional form: Session sharing means sharing a URL or workspace invite. Real-time collaboration on a session uncommon outside purpose-built tools.

In the new model: Sessions can be shared with read or edit access. Shared sessions appear in both users' session libraries. Presence indicators in the bottom bar show when both users are active. Sequential contribution is a first-class feature. Accessibility note: Presence indicators use aria-label: "2 people viewing this session." Not reliant solely on color or avatar images.

Pattern 27 — Assign to Teammate Traditional form: Attaches a record to a specific user — a task, ticket, candidate. Friction: Typically implemented as a field on a form requiring navigation.

In the new model: Conversational: "Assign this candidate to Sarah" triggers an MCP write tool. Card-level: "assign" action opens a compact assignee picker — searchable dropdown constrained to team members with appropriate permissions. Accessibility note: Assignee picker follows ARIA combobox pattern with role="combobox", role="listbox", and aria-autocomplete="list".

Pattern 28 — Comment Thread on Pinned Card Traditional form: Comments attached to records, accessed by navigating to the record. Friction: Comments divorced from analytical context in which they were written.

In the new model: Comment threads attached to pinned cards directly on the canvas. Comments can include references to specific response sections.

This creates a record of not just what was said but what was being looked at when it was said. Accessibility note: Comment thread uses article elements for each comment, time for timestamps. New comments announced via live region.

Pattern 29 — Version History / Change Log Traditional form: Records changes to a specific record over time. Accessed via an Activity tab on a record page. Friction: Version history is record-level, not session-level. Shows what changed, not why.

In the new model: Version history enriched by session provenance. Record changes logged with reference to the session response that triggered them. "Archived by Marcelo Paiva based on session from March 28 — Response: Candidate Pipeline Summary." Accessibility note: Version history entries use time for timestamps. Link to originating session opens in left panel as TOC navigation, not a new page.

---

### Category F — Forms and Input Pattern 30 — Autofill / Suggestions Traditional form: Suggests completions for form fields based on previous entries or system data. Friction: Limited to known field types or explicitly connected suggestion datasets.

In the new model: Context-aware autofill in AI-generated forms.

When editing a candidate record generated in the current session, the AI suggests values based on session context — the role being recruited for, the team's requirements, criteria discussed in prior prompts. Accessibility note: Uses aria-autocomplete="inline" or "both". Ghost text accessible via visually hidden aria-description on the input.

Pattern 31 — File Upload Traditional form: Attaches files to records via a form field on a specific page. Friction: Requires navigating to the record, finding the upload field, triggering upload.

In the new model: Available on generated cards as an action. "Attach resume to this candidate" triggers upload UI directly on the candidate card. Drag-and-drop onto a pinned card attaches the file to that record via the appropriate MCP write tool. Accessibility note: Drop zones use role="button" with keyboard activation. Upload progress uses role="progressbar". Completion announced via notification zone.

Pattern 32 — Date Picker Traditional form: Calendar widget for selecting a date or date range. Friction: Among the most inconsistently implemented and least accessible web components.

In the new model: Follows the ARIA dialog/grid pattern precisely. Also available via natural language: "filter to candidates available before April 15" parses the date from text, bypassing the date picker entirely for users who prefer conversational interaction. Accessibility note: Calendar grids use role="grid" with role="gridcell" for each day. Selected date uses aria-selected="true". Month navigation: "Go to previous month, February 2026." Pattern 33 — Rich Text Editor Traditional form: Allows formatted text authoring with bold, italic, headings, lists. Friction: Most implementations have poor screen reader compatibility and inconsistent keyboard support.

In the new model: Appears as a task surface when the user needs to author document-length content. AI pre-populates with generated draft — "draft a job description for senior engineer." Uses a well-tested open-source implementation (ProseMirror or TipTap) rather than custom. Accessibility note: Uses role="textbox" with aria-multiline="true" and aria-label describing the content. Formatting toolbar follows ARIA toolbar pattern.

Pattern 34 — Inline Validation Feedback Traditional form: Immediate feedback on form field values — required fields, format errors. Friction: Often visual-only. Error messages frequently placed after the submit button.

In the new model: Error messages rendered immediately adjacent to the field, associated via aria-describedby. Field receives aria-invalid="true". Error message always visible when active — not a tooltip. Summary of errors at top of form for multi-field forms. Accessibility note: Error announced via aria-describedby association when focus is on the field. Never visual-only.

Pattern 35 — Field-Level Help / Tooltip Traditional form: Contextual guidance for form fields via a question mark revealing a tooltip on hover. Friction: Hover-based tooltips inaccessible to keyboard-only and touch users. Disappear when cursor moves.

In the new model: Field-level help as persistent description beneath the field label — not a tooltip. Long guidance uses the right panel via "learn more" link. AI can populate field descriptions from the tool contract's field documentation automatically. Accessibility note: Descriptions associated via aria-describedby. Visible by default. Long descriptions use right panel — not hover-based tooltip.

---

### Category G — Feedback and Status Pattern 36 — Loading Skeleton (Streaming State) Traditional form: Placeholder shapes while content loads, providing spatial anticipation. Friction: Skeletons represent a known layout. Dynamically generated content has no known layout in advance.

In the new model: Two phases.

First: minimal skeleton indicating response is being generated.

Second: content streams in as generated — text token by token, components on completion. Accessibility note: Streaming state announced once via aria-live="polite": "Generating response." Completion: "Response complete." Individual tokens not announced.

Pattern 37 — Progress Indicator Traditional form: Communicates completion status of long-running operations. Friction: Typically modal — user must wait before doing anything else.

In the new model: Long-running operations are non-blocking. Progress reported in notification zone. User can continue interacting with canvas while operation runs. AI provides natural language updates: "Your export is 60% complete. I'll notify you when it's ready." Accessibility note: Notification zone progress uses role="progressbar" with aria-valuenow, aria-valuemin, aria-valuemax. Completion announced via live region.

Pattern 38 — Error State / Retry Traditional form: Communicates operation failure. Page-level errors replace current content. Friction: Errors interrupt the user's flow. Page replacement discards working context.

In the new model: Errors appear as response sections in the center column — not as page replacements. Error card explains what failed, why (if known), and how to proceed.

A retry button re-invokes the tool. "Try a different approach" pre-fills input with a modified prompt. Errors localized to their response section. Accessibility note: Error response sections use role="alert" on the error card. Retry button is the first focusable element in the error section.

Pattern 39 — Success Confirmation Traditional form: Communicates successful completion via toasts — ephemeral, floating, positionally unpredictable. Friction: Disappear before slow readers finish. Positionally inconsistent.

In the new model: Success confirmations are residents of the notification zone. Remain until dismissed. Include brief summary and immediate undo access: "Senior Engineer requisition archived. Undo?" Accessibility note: Announced via aria-live="polite". Undo action within notification is a button element, immediately focusable after announcement.

Pattern 40 — AI Thinking / Reasoning Indicator Traditional form: No conventional equivalent. Native to AI interfaces. Friction: Most AI interfaces show a spinner — communicating only that something is happening, not what.

In the new model: Structured status display in the center column showing which tools are being invoked in sequence: "Searching candidates… fetching 3 profiles… generating comparison." Each step completes visually as it resolves. Collapses into the response section when generation is complete. Accessibility note: Step completions announced via aria-live="polite". Final completion uses aria-live="assertive": "Response ready." Pattern 41 — Rate Limit / Quota Warning Traditional form: Communicates usage limits via banners or modal dialogs at unpredictable times. Friction: Appears suddenly, interrupts current task, rarely explains context or reset time.

In the new model: Quota warnings appear in notification zone at 80% and 95% before limit is reached. Includes current usage, limit, and reset time. At 100%, prompt input is disabled with aria-disabled="true" and explanatory message. Accessibility note: 100% threshold uses role="alert" for immediate announcement. Earlier warnings use aria-live="polite". Disabled prompt input has aria-describedby pointing to quota warning message.

---

### Category H — Accessibility and Orientation Pattern 42 — Spatial Orientation Tool Traditional form: No conventional equivalent. Proposed in this dissertation.

In the new model: ? keyboard shortcut announces structured canvas state summary. "AI output: 4 responses. Left panel open: response history, 2 pinned profiles. Right panel: closed. Notifications: none." Also available as persistent canvas summary panel from bottom bar. Accessibility note: Uses aria-live="assertive" because explicitly requested by user. Brief and structured. Adapts to current canvas state.

Pattern 43 — Landmark Navigation Menu Traditional form: Screen reader technique using built-in landmark navigation.

In the new model: Elevated to a first-class feature. Keyboard-triggered menu listing all named regions in the current interface state. Adapts dynamically: if left panel is open, lists it; if closed, does not. Converts static landmark structure into a dynamic state- aware navigation tool. Accessibility note: Uses role="dialog" with ul of buttons. Dismissed by Escape or by activating a landmark.

Pattern 44 — Reading Mode / Simplified View Traditional form: Browser reading mode strips navigation and chrome, presenting only article text.

In the new model: Collapses three-column canvas to single column, hides bottom bar controls except prompt input, increases text size and line height, applies high-contrast reading palette. Toggled from bottom bar or keyboard shortcut. Prompt input remains active. Accessibility note: Mode change announced via live region. Reduced DOM complexity benefits screen reader users who prefer simpler structure.

Pattern 45 — Focus Indicator (Visible Focus Ring) Traditional form: Visual outline around currently focused interactive element. Friction: Among the most commonly suppressed accessibility features. Many design systems remove focus rings without providing custom replacements.

In the new model: Every interactive element has a visible, high-contrast focus indicator that is never suppressed.

The focus ring is a design system token — consistent, branded, visible in light and dark modes. Part of the component accessibility contract. Accessibility note: Must meet WCAG 2.2 SC 2.4.11 Focus Appearance — minimum 2px outline, minimum 3:1 contrast against adjacent colors. Hard requirement in component contract.

Pattern 46 — Reduced Motion Preference Traditional form: prefers-reduced-motion CSS media query respects OS preference. Friction: Often applied as global transition: none override, missing complex components.

In the new model: All animations — column expansion, response slide-up, notification fade, panel slide-up — respect prefers-reduced-motion preference. Reduced motion behavior is part of every animated component's accessibility contract, tested explicitly per component. Accessibility note: Must be tested explicitly for every animated component.

Not assumed covered by global override. Streaming text and progress indicators require special handling to remain useful without motion.

---

### Category I — Settings, Preferences, and Configuration Pattern 47 — User Preferences Panel Traditional form: Settings page or modal for personal experience configuration. Friction: Isolated page reached through navigation. Connection between preference and its effect on interface rarely demonstrated in place.

In the new model: Opens in the right reserved column — a persistent configuration surface alongside the canvas, not a page replacement. Changes take effect immediately and are visible in the canvas as the user adjusts them. Adjusting font size updates response text in real time. Accessibility note: section[aria-label="User preferences"] in right column, not a dialog. Does not trap focus. All controls follow their respective ARIA patterns with descriptive labels.

Pattern 48 — Theme / Dark Mode Toggle Traditional form: Switches interface between color schemes. Often requires page reload. Friction: Page reload or flash of unstyled content during transition.

In the new model: Immediate and transition-free for reduced motion users, smooth cross-fade for others. Respects prefers-color-scheme on first load automatically. Design system color tokens structured to support both modes natively. Accessibility note: Uses role="switch" with aria-checked. Label describes the mode: "Dark mode" with aria-checked="true" when active — not "Toggle theme." Pattern 49 — Notification Preferences Traditional form: Controls which events trigger notifications, via which channels, at what frequency. Friction: Divorced from the notifications themselves — setting in preferences page with no connection to actual notifications.

In the new model: Accessible from the notification zone itself — "manage notification preferences" link opens the preferences panel in the right column, filtered to the notification type that just appeared. Contextual path makes the connection explicit. Accessibility note: Notification preferences table uses table semantics with descriptive headers. Toggle controls use role="switch" with aria-label including event name and channel: "Candidate status change — email notifications." Pattern 50 — AI Behavior Settings Traditional form: No conventional equivalent. Controls AI response verbosity, tone, language, default format, and tool invocation transparency.

In the new model: In the preferences panel with controls for response length (concise to detailed), preferred format (prose, structured components, mixed), language, and thinking indicator visibility. Can be overridden per-session via conversation: "be more concise for the rest of this session" temporarily overrides the stored verbosity setting. Accessibility note: Same patterns as Pattern 47. A "preview" section in the preferences panel shows a sample response rendered at current settings — a live reference for adjustments.