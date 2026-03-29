---
title: "The Prompt as New Entry Point"
order: 2
slug: "the-prompt-as-new-entry-point"
description: "Instead of clicking through menus, you just say what you need. The prompt becomes the front door."
type: "chapter"
---
### 2.1 Rethinking the Starting Point Every interface has an entry point — the first thing a user encounters when they open an application and the mechanism through which they begin doing meaningful work.

In the traditional web interface, that entry point is navigation.

The user is presented with a dashboard or a landing page, scans the available options, selects a destination, and arrives at the surface where work can begin.

The entry point is a place to go to, not a thing to do with.

In an AI-driven interface, this changes completely.

The entry point is the prompt input.

It is not a search box, not a filter field, not a utility control tucked into a corner.

It is the primary interaction surface of the entire application — the one element through which all meaningful work begins.

Every other element in the interface is, in some sense, a consequence of what happens here.

This distinction has profound implications for how the interface should be designed, where its elements should be placed, and how it should be structured semantically and spatially.

If the prompt is the entry point, then everything else should be subordinate to it — in position, in visual hierarchy, and in DOM order.

### 2.2 The Blank Slate as Intentional Design The most direct expression of the prompt-as-entry-point principle is the blank slate: an interface that, on first load, shows nothing except the prompt input and a send button.

No navigation.

No dashboard.

No pre-loaded content.

No assumptions about what the user needs.

This is a radical proposition by the standards of enterprise software design.

The instinct in product teams is almost always toward more — more information, more shortcuts, more context, more onboarding.

The blank slate looks, at first glance, like an unfinished interface.

It is not.

It is a deliberate architectural statement: the system has no opinion about what you need until you tell it.

The blank slate also solves a problem that dashboard-first interfaces create without acknowledging.

A dashboard filled with widgets, metrics, and navigation links is only useful to a user whose current goal aligns with what the dashboard was designed to surface.

For every other user, in every other moment, the dashboard is noise that must be scanned past before work can begin.

The blank slate removes that noise entirely.

The first thing the user sees is the one thing they need: a way to express their intent.

This does not mean the blank slate is empty of guidance. Conversation starters — pre-composed prompt chips displayed near the input on first load — bridge the gap between the blank slate and user activation. Critically, these starters should not be hardcoded. They should be generated dynamically based on the user's role, their recent activity, and the tools available to the system.

A recruiter opening the application might see starters related to open requisitions and candidate pipelines.

An analyst might see starters related to reports and data summaries.

The starters are the system's first act of responsiveness — and they happen before the user has typed a single character.

### 2.3 Why the Prompt Belongs at the Bottom The spatial position of the prompt input is not a stylistic choice.

It is a functional and ergonomic argument with several converging justifications.

The most immediate is directional. AI output in a conversational interface naturally flows upward — each new response appears above the previous one, pushing older content toward the top of the viewport.

The prompt is the source of this upward flow. Placing it at the bottom aligns the control with the direction of its output, in the same way that a water source sits at the bottom of a fountain.

This spatial logic is intuitive once established: the user types at the bottom, the interface responds by building upward.

The second justification is ergonomic. Fitts's Law — one of the most reliable principles in human-computer interaction — states that the time to acquire a target is a function of the distance to it and its size. On a large desktop screen, a prompt input anchored at the bottom of the viewport is within easy reach of a hand resting near a trackpad or mouse.

A prompt placed at the top requires the user's pointer to travel the full height of the screen. On a touchscreen, the case is even stronger: the thumb's natural resting zone is the lower portion of the screen, and bottom-anchored controls are reachable with one hand without repositioning.

The third justification is cross-device consistency. Mobile interfaces have already converged on bottom-anchored primary controls — bottom navigation bars, bottom sheets, bottom-anchored input fields in messaging applications.

This convergence happened precisely because bottom placement serves users better on handheld devices. By anchoring the prompt at the bottom on desktop as well, the AI interface achieves something that web applications have historically failed to deliver: a genuinely homogeneous interaction model across screen sizes.

The same spatial logic applies on a 27-inch monitor and a 6-inch phone screen alike.

### 2.4 The Prompt as a Command Surface The prompt input in an AI interface is not a text field in the conventional web sense.

A conventional text field is a passive container — it holds whatever the user types until the user submits a form.

The prompt input is an active command surface.

It is the interface's equivalent of a terminal, and it should behave like one.

The most immediately practical expression of this is prompt history navigation.

In any Unix terminal, pressing the up arrow key retrieves the previous command. Pressing it again retrieves the one before that.

This allows users to cycle through their command history, reuse previous inputs, and modify them without retyping.

It is one of the most efficient interaction patterns in computing, and it has existed in terminal interfaces for over fifty years. Web applications have almost universally ignored this pattern. Text inputs in web forms do not offer command history. Search fields offer autocomplete suggestions from a database but not navigation through the user's own history.

The prompt input in an AI interface is the first web UI element that is both semantically and functionally equivalent to a terminal command line — and it should behave accordingly. Implementing prompt history navigation means treating the input as a stateful command surface. Previous prompts are stored in session memory.

The user can cycle through them using up and down arrow keys, or via visible chevron controls adjacent to the input for users who prefer pointer interaction.

The most recently submitted prompt is the first item in history. Pressing up once retrieves it. Pressing up again retrieves the one before. Pressing down moves forward through the history or clears the input if the user has reached the present.

This is not a minor convenience feature.

It fundamentally changes the nature of the interaction. Users who work iteratively — refining a prompt, trying variations, returning to a previous approach — can do so without cognitive overhead.

The interface remembers what they asked and makes it retrievable.

The prompt input becomes a workspace in time as well as a widget in space.

### 2.5 The Prompt After First Use Once the user has submitted their first prompt and the interface has responded, the spatial arrangement changes in a way that defines the entire subsequent experience.

The blank slate disappears. AI output begins building upward from the prompt. And the prompt input — critically — stays exactly where it is.

This permanence is intentional and important.

The prompt input does not disappear after first use, does not move to accommodate the growing output, and does not compete with the response for space.

It is anchored to the bottom of the interface for the entire session.

Every subsequent prompt is submitted from the same location, with the same controls, in the same spatial relationship to the output above it.

This permanence serves multiple purposes.

It creates a stable, predictable home for the user's attention.

It ensures that the primary interaction surface is always within reach, regardless of how much output has accumulated above it. And it establishes the fundamental spatial grammar of the interface: things you do are at the bottom; things the system shows you are above. Action below, output above.

This grammar, once learned, applies to every interaction in the session without exception.