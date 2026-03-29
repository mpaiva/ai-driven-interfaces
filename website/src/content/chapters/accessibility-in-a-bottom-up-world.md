---
title: "Accessibility in a Bottom-Up World"
order: 8
slug: "accessibility-in-a-bottom-up-world"
description: "How to make this new layout work for everyone, including people who use screen readers and keyboards."
type: "chapter"
---
### 7.1 The Problem with Inherited Conventions

Web accessibility standards were designed alongside the interfaces they were meant to serve. WCAG success criteria, ARIA landmark roles, focus management patterns, and reading order conventions all emerged from a shared assumption: that interfaces are structured top-to- bottom, that navigation lives at the top, that content flows downward, and that the page is a pre-authored, stable document delivered by a server.

The bottom-up, AI-driven interface described in this dissertation challenges every one of those assumptions simultaneously. The navigation is at the bottom. The content is dynamic and generative. The layout is not authored — it is composed at runtime. The interface is not a document — it is a canvas that evolves with each user interaction.

This does not mean accessibility becomes impossible. It means that accessibility practitioners have an opportunity — and a responsibility — to rethink conventions that were never universal truths, only practical responses to a particular architectural moment. That moment has passed.

### 7.2 Skip Links: From Workaround to Structural Relic

Skip links are one of the oldest and most widely recognized accessibility patterns on the web. Their purpose is simple: allow keyboard and screen reader users to bypass repetitive navigation blocks — typically a top banner full of links — and jump directly to the main content. WCAG 2.4.1 (Bypass Blocks) exists specifically because top-anchored navigation creates a genuine barrier for non-mouse users.

What is rarely acknowledged is that the skip link is an apology. It is the accessibility community's workaround for an architectural decision — the top banner — that was never made with keyboard users in mind. The skip link does not fix the problem. It acknowledges the problem and provides an escape route.

In the bottom-up interface model, the skip link problem dissolves structurally. The navigation bar lives at the bottom, below the content in both the visual layout and the DOM. When the page loads, the user's initial focus lands on the prompt input — the primary interaction surface — with no navigation barrier above it to bypass. There is nothing to skip.

This is not a minor convenience. It represents a genuine architectural improvement for keyboard and screen reader users, achieved not by adding an accessibility workaround but by removing the design decision that made the workaround necessary. Accessibility was improved as a direct consequence of rethinking the layout for all users, not as a remediation layer added afterward.

The skip link pattern does not disappear entirely, however — it evolves. In a three-column canvas interface with multiple active regions, landmark navigation shortcuts remain valuable. But their purpose shifts from "escape the top barrier" to "orient within a spatial workspace." The pattern transforms from an emergency exit into a genuine navigation tool: jump to AI output, jump to left panel, jump to right panel, return to prompt.

### 7.3 A New Landmark Vocabulary

The five ARIA landmark roles most relevant to web applications — banner, navigation, main, complementary, and contentinfo — map almost perfectly to the traditional top-down layout.

None of these map cleanly to the bottom-up interface. Rather than forcing this new architecture into inherited role names that no longer describe the spatial reality, this dissertation proposes using existing ARIA roles remapped to new spatial positions, using section elements with aria-label for novel zones:

section[aria-label="Control center"] — Bottom bar: nav, notifications, session
nav[aria-label="Primary navigation"] — Intent triggers within the bottom bar
main[aria-label="AI output"] — The generative response stream
section[aria-label="Left panel"] — Response TOC, pinned objects
section[aria-label="Right panel"] — Filters, auxiliary views
section[aria-label="Prompt input"] — The primary user interaction surface
section[aria-label="Notifications"] — Inline notification zone within bottom bar

Critically, header and footer elements are absent. Both carry implicit ARIA roles — banner and contentinfo respectively — that encode spatial assumptions incompatible with this layout. Using section with aria-label creates named region landmarks that are spatially neutral and descriptively accurate.

### 7.4 Focus Management in an Inverted Space

Focus management in traditional interfaces follows a well-established contract: modals trap focus on open and return it to the trigger on close; drawers slide in from the side and receive focus; notifications appear at the top and are announced via live regions.

The bottom-up interface inverts this in ways that require careful rethinking.

When a contextual panel slides up from the bottom bar — triggered by a navigation item — focus should move into that panel immediately. But the panel is appearing above its trigger, not below it. Users accustomed to focus moving downward or to the right when new content appears will need to relearn the directional expectation. This must be intentional and consistent: focus enters on open, returns to the trigger on close, and never leaves the panel while it is open.

The prompt history navigation — cycling through previous prompts with up and down arrow keys — introduces another focus consideration. These keys already carry meaning in many contexts: navigating lists, moving through radio buttons, scrolling pages. The prompt input must clearly communicate to assistive technologies that it is a command surface with history navigation, not a simple text field. A custom ARIA role or a clearly announced mode switch may be required.

### 7.5 Live Regions and the Streaming Output Problem

AI responses in this interface stream progressively — text and components appear incrementally as the model generates them. For screen reader users, this creates a potential firehose problem: if every character or token triggers an announcement, the experience becomes unusable.

The solution is not to silence the output but to chunk it meaningfully. ARIA live regions with aria-live="polite" and aria-atomic="true" set at the sentence or paragraph level — rather than the character level — allow screen reader users to follow the response without being overwhelmed.

When the AI generates a complete UI component rather than text, the announcement should describe the component type and its primary content rather than reading every field in sequence.

The design system plays a critical role here. Every component that can be generated by the AI must carry a well-formed accessible name and description by default. This cannot be left to runtime inference. It must be a contract enforced at the component definition level — part of what it means for a component to be AI-composable.

### 7.6 The Persistent Canvas and Spatial Cognition

The persistent canvas — where users pin AI-generated components for ongoing reference — presents the most complex accessibility challenge in this paradigm. Spatial canvases are inherently visual constructs. Objects have position. Position communicates relationship and priority. None of this is available to a screen reader user navigating a flat DOM.

The solution is a parallel representation: a saved-items landmark region structured as a list, mirroring everything present on the visual canvas in a semantically meaningful order. This is not a hidden accessibility layer bolted on afterward. It is an equal-status interface for non-visual navigation of the same workspace.

Pinning a card to the canvas should simultaneously add it to the saved-items list. The two representations must stay in sync.

This parallel structure also benefits users with cognitive disabilities and users in high- distraction environments who prefer a linear, list-based view of their workspace over a spatial one. The accessibility accommodation and the usability enhancement are the same feature.

### 7.7 Stability as an Accessibility Asset

Perhaps the most underappreciated accessibility strength of the bottom-up model is its spatial stability. In traditional SaaS interfaces, navigation can change based on role, context, or feature flags. Modals appear over arbitrary content. Notifications float in different corners across different products. Every interface is a new spatial puzzle.

The bottom bar in this model is permanent, consistent, and predictable. It is always at the bottom. It always contains the same types of controls in the same regions. Notifications always appear in the same location within it. The prompt input never moves.

For users with low vision who rely on screen magnification, a stable control zone means they know exactly where to look without scanning the entire viewport. For users with motor impairments who use switch access or eye-tracking, a predictable target location reduces the cognitive and physical cost of each interaction. For users with cognitive disabilities who benefit from consistent layouts, the bottom bar's permanence is itself a therapeutic design decision.

Stability was not a design goal that motivated the bottom-up layout. It emerged as a structural consequence of anchoring everything to a single zone. This is what good universal design looks like: accessibility benefits that arise from sound architectural decisions, not from remediation applied after the fact.

### 7.8 The Spatial Orientation Tool

In a generative interface where the canvas changes with each interaction, users — particularly screen reader users — need a reliable mechanism to understand the current state of their workspace. What is in the AI output column? What has been pinned to the left panel? Is a notification present in the bottom bar?

This need points toward a spatial orientation tool: a keyboard-triggered summary of the current interface state, announced as a structured description. Something triggered by a predictable key combination — for example, pressing the question mark key while focus is on the prompt input — that reads: "AI output: candidate comparison table, 3 results. Left panel: 2 pinned profiles. Right panel: empty. Bottom bar: 1 notification pending."

This pattern already exists in nascent form in some assistive technology tooling, but it is not a standard web convention. The bottom-up AI interface is the right context to propose and standardize it. As generative UIs become more common, the spatial orientation tool will become as fundamental to accessibility as skip links were to the previous generation of interfaces — except this time, it will be designed in from the beginning rather than retrofitted as a workaround.