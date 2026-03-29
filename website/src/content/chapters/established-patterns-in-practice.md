---
title: "Established Patterns in Practice"
order: 7
slug: "established-patterns-in-practice"
description: "Ten familiar patterns — like modals, wizards, and data tables — shown working inside the new layout."
type: "chapter"
---
### Introduction

The ten patterns examined in this appendix represent the most commonly deployed interaction conventions in enterprise SaaS interfaces. Each has been refined over years of web development practice and serves genuine user needs. The question this appendix addresses is not whether these patterns remain valid — they do — but how each one fits within the bottom-up AI interface model described in this dissertation.

In each case, the pattern is described in its traditional form, its friction points in the existing web model are identified, and its role in the new model is specified with concrete implementation guidance.

---

### Pattern 1 — Modal Dialog

Traditional form: A modal dialog is a focused overlay that appears above the current page content, requiring the user to complete a task or make a decision before returning to the page below. It traps keyboard focus within its boundaries and is dismissed by completing the task, cancelling it, or pressing Escape.

Friction in the existing model: Modals are typically reached through navigation — the user goes to a page, finds a button, and activates it. This journey is overhead for users who know exactly what they want to do. Modals also suffer from trigger ambiguity: when a modal is dismissed, returning focus to the element that opened it assumes that element is still visible and relevant, which is not always true on a page that may have scrolled or reflowed.

In the new model: The modal dialog is fully preserved. Its structure, focus management, and interaction contract are unchanged. What changes is how the user arrives at it. A user who types "create a new requisition" into the prompt input should have the requisition creation modal open directly, without navigating to a page or locating a button. The AI interprets the intent, determines that this task requires a structured modal form, and opens it. The canvas remains behind the modal, unchanged. On dismissal, focus returns to the prompt input — a stable, always-present target — which is a more reliable focus return point than a button on a page that may have scrolled.

Accessibility note: No changes to the established modal focus contract are required. The prompt input as a focus return target is a new case handled by existing focus management conventions.

---

### Pattern 2 — Multi-Step Wizard

Traditional form: A multi-step wizard guides the user through a sequential decision process, typically presented as a series of numbered steps within a modal or a full-page flow. Each step must be completed before the next is accessible.

Friction in the existing model: Wizards are often reached through deep navigation. Full- page wizard flows discard the application context entirely, leaving the user disoriented if they need to reference information from elsewhere in the system while completing the wizard.

In the new model: The multi-step wizard appears as a task surface over the canvas — a modal containing the step sequence — rather than replacing the canvas entirely. The canvas remains behind the wizard, giving the user the option to reference a previously generated response or a pinned card without cancelling the wizard. A "minimize" affordance collapses the wizard to the bottom bar as a persistent in-progress indicator. Re-expanding the wizard restores the step and the data entered so far. The user can arrive at the wizard by typing "onboard a new employee" — direct conversational access to a task that conventionally requires multiple navigation steps.

Accessibility note: Step indicators should use aria-current="step" on the active step. The minimized wizard state in the bottom bar should announce its presence as a live region update.

---

### Pattern 3 — Data Table

Traditional form: A data table presents structured records in rows and columns, typically with sortable headers, filterable results, pagination, and inline row actions.

Friction in the existing model: Data tables are static destinations — the user navigates to a page, the table is pre-loaded with default data, and the user applies filters to narrow it. The table reflects the default state the designer chose, not the user's current need.

In the new model: The data table is a generated response component. When the user asks "show me all open requisitions in engineering," the AI fetches the relevant data via MCP tools and renders a data table component populated with exactly the results the user asked for. The right reserved column opens automatically to host sort and filter controls when the table is in view. The table carries its full accessibility contract — role="table", column headers with scope="col", aria-sort on sortable columns, and aria-label derived from the query that generated it.

Accessibility note: The table's aria-label should reflect the query: "Open requisitions — Engineering department, 4 results." This gives screen reader users immediate context before they begin navigating the table's cells.

---

### Pattern 4 — Side Drawer

Traditional form: A side drawer is a panel that slides in from the left or right edge of the screen, triggered by a navigation item or contextual action, providing additional detail or configuration without fully replacing the current view.

Friction in the existing model: Side drawers overlay the current content, covering a variable portion of the screen. On smaller screens they often cover the entire viewport. They have no consistent spatial relationship to their trigger.

In the new model: The side drawer is replaced by the reserved column model. Content that would traditionally appear in a side drawer opens in the left or right reserved column — a zone that is part of the canvas structure rather than layered above it. The column expands with a smooth CSS grid transition, pushing the center column rather than overlaying it. For content that genuinely requires a full-width overlay, the traditional drawer remains available, but the column model handles the majority of drawer use cases more cleanly.

Accessibility note: The reserved column panel receives focus when it opens. It is a named section landmark, not a dialog, so it does not trap focus — the user can tab freely between the column, the center output, and the bottom bar.

---

### Pattern 5 — Toast Notification

Traditional form: A toast is a small, auto-dismissing notification that appears temporarily in a corner of the screen to confirm an action, report a system event, or communicate an error.

Friction in the existing model: Toasts have no fixed position. They are dynamically inserted DOM elements, producing unreliable behavior with assistive technologies. They are auto-dismissing, creating time pressure for users who read slowly. They can obscure the content the user is trying to read.

In the new model: Toasts are replaced entirely by the resident notification zone in the bottom bar. A notification is a permanent DOM element in a named section — populated when active, empty when not. It does not float, does not auto-dismiss without acknowledgment, does not obscure content, and always appears in the same location. The notification zone's aria-live="polite" region announces the notification when the user is not actively interacting.

Accessibility note: Because the notification is a permanent DOM element rather than dynamically inserted, it produces more consistent behavior across screen readers and avoids the common failure mode of live region announcements firing before content is fully rendered.

---

### Pattern 6 — Form

Traditional form: A form is a structured input surface containing labeled fields, validation feedback, and a submission action. Forms range from simple single-field inputs to complex multi-section records with conditional logic.

Friction in the existing model: Forms are reached through navigation and pre-loaded with empty or default values. For simple tasks, the overhead of navigating to a form page is disproportionate to the complexity of the action.

In the new model: Simple forms appear as inline response components within the center column. When the user asks "update Maria Silva's start date," the AI generates a minimal form component — one or two fields, a save button — directly in the canvas. Complex forms that require structured multi-field input appear as modal task surfaces. The design system's form components are unchanged. The access path is different; the component is the same.

Accessibility note: Inline form components generated by the AI must carry correct label associations (label[for] or aria-labelledby), error message associations (aria-describedby), and required field indicators (aria-required="true"). These must be specified in the component's accessibility contract.

---

### Pattern 7 — Empty State

Traditional form: An empty state is the view shown when a page, table, or section has no content — a new user's dashboard before any data exists, a search with no results, an inbox with no messages.

Friction in the existing model: Empty states are authored defensively at build time and can only offer generic guidance rather than guidance specific to the user's actual situation.

In the new model: The blank slate is the application's primary empty state — intentional rather than defensive. The absence of content on first load is not a failure condition but the correct initial state. Conversation starters provide specific, role-aware guidance that a conventional empty state cannot offer. For within-session empty states — a search that returned no results — the AI generates a contextual response explaining the result and offering refined options, rather than displaying a static illustration.

Accessibility note: The blank slate should place focus on the prompt input on load, ensuring screen reader users understand that the interface is ready for input rather than loading or erroring.

---

### Pattern 8 — Contextual Menu and Dropdown

Traditional form: A contextual menu is a small overlay of actions relevant to a specific object, appearing on right-click or a kebab button. A dropdown presents a list of options for a field or filter.

Friction in the existing model: Contextual menus hide their actions until opened, making them invisible to users who do not know to look for them. On touch interfaces, right-click menus are inaccessible.

In the new model: Contextual menus are replaced by explicit action buttons on AI-generated cards — visible affordances rather than hidden menus. A candidate card has visible action buttons: pin, view full profile, move to next stage. For actions that require a list, the dropdown remains the correct component and is composed into the card by the AI at generation time.

Accessibility note: All action buttons on generated cards must have explicit aria-label values that include the object's name: "Pin Maria Silva to canvas," not just "Pin." This is specified in the component's accessibility contract.

---

### Pattern 9 — Tabs

Traditional form: Tabs organize content within a single surface into named sections, allowing the user to switch between them without navigating to a new page. Commonly used to segment a record's details.

Friction in the existing model: Tabs in conventional interfaces often duplicate navigation. Content behind inactive tabs is hidden, which can be disorienting for keyboard and screen reader users who expect content to follow DOM order.

In the new model: The response history TOC replaces tab-based session navigation. Within individual response sections, tabs remain valid for organizing multi-part content — a summary view and a detailed data table of the same results, for example. For record-level tab navigation — different aspects of a candidate record — the AI can generate a tabbed component using the design system's tab implementation.

Accessibility note: Generated tabbed components must correctly associate each tab with its tabpanel via aria-controls and aria-labelledby. Tab keyboard navigation (arrow keys within the tab list, Tab to move to the panel) must be enforced by the component contract.

---

### Pattern 10 — Confirmation Dialog

Traditional form: A confirmation dialog is a modal that asks the user to confirm an irreversible or significant action — deleting a record, sending a message to a large group, publishing a change.

Friction in the existing model: Confirmation dialogs are triggered by actions deep in navigation, appearing with no ambient context about what is being confirmed. Users navigating quickly may confirm reflexively without reading carefully.

In the new model: Confirmation dialogs are triggered by action buttons on AI-generated cards. When the user clicks "Archive this requisition" on a generated card, the dialog appears with full context: the card is still visible behind the modal, the description references the specific record by name, and the confirm button's label is specific — "Archive Senior Engineer requisition" rather than "Confirm." On confirmation, the dialog dismisses, the AI generates a response confirming the action, and focus returns to the prompt input.

Accessibility note: Confirmation dialogs should use role="alertdialog" rather than role="dialog" to signal urgency to screen reader users. The dialog's aria-describedby should point to the full description of the action, ensuring the complete consequence is announced.