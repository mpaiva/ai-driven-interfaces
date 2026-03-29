---
title: "Pattern Catalog: Categories A–C"
slug: "patterns-a-c"
description: "Sharing, copying, navigation, search, and data interaction patterns."
type: "reference"
---
### Introduction The fifty patterns examined in this appendix represent the most commonly deployed interaction conventions in enterprise and consumer software. Patterns are organized into nine categories reflecting the primary user need they serve.

Each pattern is analyzed in its traditional form, its friction points in the conventional web model are identified, and its behavior in the bottom-up AI interface model is specified, followed by an accessibility note.

---

### Category A — Output and Content Actions Pattern 1 — Share Response Traditional form: Sharing in conventional interfaces means sharing a page URL. The user copies a link, sends it to a colleague, and the colleague lands on the same page — which may look different depending on their role, permissions, or the state of the data. Friction: Shared URLs share destinations, not states.

The recipient sees a generic page, not the specific insight.

In the new model: Each AI response section has a stable anchor ID. Sharing a response means generating a deep link to that specific section — including the prompt that generated it and the session context needed to reproduce it.

The recipient can view the response as a read- only snapshot or replay it in their own session with their own data permissions.

The share action is triggered from the response card, not from a browser address bar. Accessibility note: Share button uses aria-label identifying the response: "Share Open Requisitions response." The generated link dialog follows standard modal focus management.

Pattern 2 — Print / Export Response Traditional form: Printing captures the current page as rendered — navigation, sidebars, and all. Print stylesheets attempt to suppress non-content elements inconsistently. Friction: Printed output reflects page layout, not user intent.

In the new model: Each response section can be printed or exported independently.

A print action on a response card triggers a print view containing only that response — heading, text, and generated components — formatted for paper. Export to PDF produces the same content as a downloadable file. Export format is inferred from data type. Accessibility note: Download confirmation uses the notification zone, not a toast.

Pattern 3 — Copy to Clipboard Traditional form: Copy is typically implemented on specific fields via a small icon button. Friction: Copying entire sections requires manual text selection, losing formatting.

In the new model: Each response card has a format-aware copy action. Text responses copy as plain text or markdown. Data tables copy as tab-separated values. Candidate cards copy as structured summaries. Copy confirmation appears in the notification zone. Accessibility note: Copy button announces action via aria-live on notification zone. Label specifies what is copied: "Copy response as markdown." Pattern 4 — Download as File Traditional form: File download triggered by explicit links, typically producing one pre-defined format. Friction: Download options defined at build time. User needs beyond defined formats require workarounds.

In the new model: Download available on any response section containing structured data. Formats determined at runtime — table: CSV/XLSX/PDF; candidate list: PDF report or CSV; text: DOCX or PDF. Notification zone shows download progress. Accessibility note: Buttons labeled with format and scope: "Download as CSV." Progress uses role="progressbar" with aria-valuenow and aria-valuemax.

Pattern 5 — Bookmark / Save Response Traditional form: Browser bookmarks save URLs, not application states. Friction: Bookmarks save where you were, not what you were seeing.

In the new model: Bookmarking a response section saves it to the user's persistent session library — available in future sessions, referenceable in future prompts.

The saved library persists across sessions and is retrievable via the bottom bar. Accessibility note: Bookmark toggle uses aria-pressed to communicate state.

Pattern 6 — Regenerate / Retry Response Traditional form: No conventional equivalent. Native to AI interfaces. Friction: Most AI interfaces replace the previous response on regeneration, preventing comparison.

In the new model: Regeneration produces a new response section appended above the original in the center column, not replacing it. Both versions are visible and navigable via the response history TOC. The user can compare them, pin either or both, and reference them in follow-up prompts. Accessibility note: New response announced via aria-live="polite" on the AI output region. TOC updates immediately to reflect the new entry.

---

### Category B — Navigation and Wayfinding Pattern 7 — Breadcrumb Trail Traditional form: Displays current location within the navigation hierarchy. Friction: Meaningless when the user arrived through conversational query, not navigation.

In the new model: Replaced by two mechanisms — the response history TOC for temporal orientation and the response h1 for content orientation. Where breadcrumbs are retained in task surfaces during progressive adoption, they remain valid. Accessibility note: Retained breadcrumbs use nav[aria-label="Breadcrumb"] with ol and aria-current="page" on the last item.

Pattern 8 — Pagination Traditional form: Divides large datasets into discrete pages with navigation controls. Friction: Interrupts analytical flow. Users must navigate between pages, losing context.

In the new model: Replaced by conversational refinement — "show me the next 20 candidates" rather than clicking "next page." Where pagination is a technical constraint, the data table exposes "load more" that appends records in place — not a page navigation. Accessibility note: Load more buttons use aria-controls pointing to the table they expand. New rows announced via aria-live region adjacent to the table.

Pattern 9 — Infinite Scroll Traditional form: Automatically loads content as the user scrolls toward the bottom. Friction: Downward infinite scroll contradicts the upward direction of the AI canvas.

In the new model: The response stream already behaves as upward infinite scroll — new content arrives at bottom, older content moves up.

For data components with large datasets, infinite scroll loads additional records within the component's own scroll context. Accessibility note: Infinite scroll components announce loaded content: "Loaded 20 more results. 60 total." A skip link appears when new content is appended.

Pattern 10 — Jump to Top / Scroll Anchor Traditional form: Returns user to top of page. Assumes the top is meaningful. Friction: In a bottom-up interface, the top is the oldest, least relevant content.

In the new model: "Jump to latest" is the meaningful action — returning to the most recent response nearest the prompt input. Appears when the user has scrolled up through history. Accessibility note: Button uses aria-label="Jump to latest response" and moves focus to the most recent response section on activation.

Pattern 11 — Command Palette (⌘K) Traditional form: Keyboard-triggered overlay for text search across all application actions and destinations. Friction: Distinct from search and from AI prompts, requiring users to know which to use.

In the new model: Command palette and AI prompt input converge.

The "/" trigger activates slash commands that invoke specific application actions directly — /create requisition, /open settings — bypassing the AI's language understanding layer for speed. Accessibility note: Command suggestion dropdown uses role="listbox" with role="option" items following the ARIA combobox pattern.

Pattern 12 — Search Within Session Traditional form: Browser find-in-page searches rendered text including non-content strings. Friction: No semantic understanding of what is being searched.

In the new model: Session search is triggered via "/" command or shortcut. Results are presented in the left panel as a filtered subset of the response history TOC — matching responses highlighted, non-matching ones dimmed. Activating a result moves focus to the corresponding response section. Accessibility note: Search results use aria-selected on matching TOC items. Count announced via live region: "3 responses match your search."

---

### Category C — Data Interaction Pattern 13 — Inline Edit Traditional form: Modifies a field directly within a table row or record view. Friction: Limited to pre-defined editable fields on pre-authored screens.

In the new model: Any field in an AI-generated component is inline-editable if the underlying MCP tool supports write operations.

The AI marks writable fields with an edit affordance. Editing invokes the appropriate MCP write tool on save. Accessibility note: Editable fields use role="button" in inactive state with aria-label "Edit [field name]". On activation, focus moves to input. On save or cancel, returns to trigger.

Pattern 14 — Bulk Select / Multi-Select Traditional form: Select multiple records and apply a single action to all of them. Friction: Bulk actions defined at build time. Users cannot describe bulk actions in natural language.

In the new model: Bulk selection works conventionally — checkboxes, select all, action bar. New element: "Ask AI about selected" triggers a pre-filled prompt referencing selected records. "Compare these 3 candidates" combines structured selection with conversational intent. Accessibility note: Selection count announced live: "3 candidates selected." Action bar appearance announced via aria-live="polite".

Pattern 15 — Drag and Drop Reorder Traditional form: Changes sequence of items by dragging to a new position. Friction: Notoriously difficult to implement accessibly with poor screen reader support.

In the new model: Available within generated list components where sequence is meaningful. Keyboard alternative always available: arrow key reordering with position announced after each move. Reordering triggers an MCP write tool to persist the new sequence. Accessibility note: "Reorder mode active. Use up and down arrows to move. Press Enter to confirm, Escape to cancel." Position: "Moved to position 2 of 5." Pattern 16 — Column Visibility Toggle Traditional form: Show or hide specific table columns to customize the display. Friction: Preferences rarely persisted across sessions.

In the new model: Controlled via the right panel when a data table is active.

The AI can also apply via conversation: "hide the salary column" generates a new table response with specified columns. Panel approach is better for exploration; conversational approach is faster for known intent. Accessibility note: Column toggles use input[type="checkbox"] with labels matching column headers. Toggle announces change: "Salary column hidden." Pattern 17 — Data Export Traditional form: Downloads table or dataset as a file in a specified format. Friction: Export options fixed at build time. Export of filtered views inconsistently implemented.

In the new model: Context-aware — exports exactly the data the AI fetched, respecting any filters or columns applied via conversation or right panel. Available formats inferred from data type. Notification zone confirms completion. Accessibility note: Buttons labeled with format and scope: "Export filtered candidates as CSV." Pattern 18 — Record Detail Expand / Collapse Traditional form: Reveals additional record detail inline without navigating away. Friction: Expanded content fixed at build time.

In the new model: Expand on AI-generated list items triggers a tool call to fetch the full record, rendered inline as a mini-card. Lazy-loading keeps initial response fast.

The AI can also expand records via conversation: "show me more about the second candidate." Accessibility note: Expand control uses aria-expanded on trigger and aria-controls pointing to expanded region. Expanded content in natural DOM order immediately after the row.