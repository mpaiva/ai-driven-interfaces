---
title: "Bottom-Up Spatial Model"
order: 3
slug: "bottom-up-spatial-model"
description: "Content flows upward from the prompt, inverting the traditional spatial hierarchy."
type: "chapter"
---
### 3.1 The Direction of Interfaces Every interface encodes a direction. Traditional web interfaces move top to bottom.

The eye enters at the top-left corner — the logo, the application name, the primary navigation — and travels downward through a hierarchy of decreasing authority: global controls give way to local controls, primary actions give way to secondary ones, important content gives way to supplementary content.

The footer, at the bottom, is where things go to be ignored.

This directional convention is so thoroughly naturalized that it rarely appears in design documentation as a deliberate choice.

It simply is the way interfaces are organized, in the same way that text in Latin-script languages runs left to right.

It feels less like a decision and more like a fact about how screens work.

It is not a fact.

It is a convention. And like all conventions, it can be reconsidered when the conditions that gave rise to it no longer apply.

The conditions have changed.

When the primary user interaction is a prompt submitted at the bottom of the interface, and the system's response grows upward from that point, the interface has a new intrinsic direction: bottom to top.

The user's attention naturally anchors at the bottom, where they type.

The system's output naturally rises away from that anchor. Imposing a top-down spatial organization on an interface that is behaviorally bottom-up creates a contradiction between how the interface moves and how it is organized.

This section argues that the spatial organization should align with the behavior. Navigation, controls, and the primary interaction surface should live at the bottom. Content should rise above them.

The interface should move in the direction it already wants to move.

### 3.2 How AI Output Establishes the Direction The upward directionality of AI output is not arbitrary.

It emerges naturally from the structure of a conversational interface in which the most recent content is the most relevant.

In a traditional page, the most important content is typically at the top — the headline, the primary call to action, the summary. Readers scan downward to find supporting detail.

This mirrors the structure of a newspaper, a legal document, or a business report: lead with the conclusion, follow with the evidence.

A conversational AI interface does not have a static hierarchy of importance.

It has a timeline.

The most recent response is the most relevant because it is the direct answer to the most recent prompt. Older responses are context — useful for reference but not the current focus.

If the most recent content is the most relevant, it should be closest to the user's primary interaction point, which is the prompt input at the bottom. Content therefore accumulates upward, with the newest at the bottom of the accumulation and the oldest at the top.

This is the same directional logic that governs messaging applications, terminal sessions, and activity logs.

In all of these, the most recent item sits at the bottom and older items scroll upward as new ones arrive.

The convention is well-established in contexts where content is generated sequentially over time.

The AI interface belongs to this family of interfaces, not to the family of pre-authored documents. Its spatial organization should reflect that membership.

### 3.3 The Case Against the Top Banner If content flows upward from the bottom, then the top of the interface is where content goes after it has been displaced by newer content.

It is the past.

In a sufficiently long session, the top of the canvas is occupied by the earliest responses — the first thing the user asked, the first answer they received, the conversation's origin point.

This is not where navigation should live. Navigation in a traditional interface sits at the top because the top is the most visible, most immediately available region of the screen. Users arriving at a new page look to the top banner first to orient themselves and locate available options.

The top banner's authority derives from its position at the entry point of the user's attention.

In a bottom-up AI interface, the entry point of the user's attention is not the top.

It is the bottom — specifically, the prompt input.

The user's eyes and hands are at the bottom.

That is where work happens. Moving the pointer or the gaze to the top banner to access navigation requires traveling the full height of the screen — a round trip that must be made every time the user needs to switch context, access settings, or navigate to a different section.

This travel cost is not trivial. On a typical laptop screen, the distance from a bottom-anchored prompt input to a top navigation bar is approximately 700 to 900 pixels. On a large external monitor, it can exceed 1400 pixels.

Every navigation interaction requires this journey. Across a working session of dozens of such interactions, the cumulative cost in attention and pointer movement is significant. Moving the navigation to the bottom eliminates this cost entirely.

The navigation bar sits adjacent to the prompt input. Switching context, accessing a panel, or changing settings requires a pointer movement of tens of pixels rather than hundreds.

The controls are where the work is.

### 3.4 Mobile Convergence as Evidence The argument for bottom-anchored navigation is not theoretical.

It has already been validated at industry scale by mobile interface design.

The shift from top navigation to bottom navigation on mobile devices began in the mid-2010s and accelerated as screen sizes grew. Early smartphone interfaces placed navigation at the top, following the web convention. As screens became taller and wider, reaching a top navigation bar with one hand became increasingly difficult for most users. Usability research consistently showed that users preferred controls within thumb reach — which, on a handheld device held in one hand, means the lower third of the screen.

The result was a wholesale migration of primary navigation to the bottom of mobile applications. Bottom tabs, bottom sheets, floating action buttons, bottom-anchored input fields in messaging apps — all of these emerged from the same ergonomic reality: users interact more naturally with the bottom of a touchscreen than with the top. Today, bottom navigation is the default convention for mobile applications across iOS and Android.

The web did not follow. Desktop web applications retained top navigation through this transition, reasoning that desktop users have a mouse and are not constrained by thumb reach.

This reasoning is sound as far as it goes — a mouse user is equally capable of clicking at the top or the bottom of a screen. But it conflates capability with efficiency.

A mouse user can reach the top of the screen, but they travel further and more slowly than they would if the target were at the bottom. More significantly, the reasoning breaks down entirely when desktop and mobile interfaces are considered together.

In a world where users switch between the same application on a phone and a laptop, top-anchored desktop navigation and bottom-anchored mobile navigation mean that every context switch between devices requires relearning the spatial grammar of the same product.

The controls that live at the top on a laptop live at the bottom on a phone.

The mental model is inconsistent across devices.

The bottom-up AI interface resolves this inconsistency by adopting the same spatial model on all screen sizes.

The prompt is at the bottom on every device.

The navigation is at the bottom on every device.

The content grows upward on every device.

The mental model is the same whether the user is on a phone, a tablet, or a 27-inch monitor.

### 3.5 The Three-Layer Stack The full spatial model of the bottom-up interface resolves into three vertical layers, each with a clear role and a clear relationship to the others.

The lowest layer is the control center: the navigation bar containing primary navigation triggers, notifications, and session controls.

This layer is permanently visible and never moves.

It is the most stable element of the interface — the spatial anchor from which all other interactions originate.

The middle layer is the prompt input bar: the primary interaction surface, sitting immediately above the control center.

This layer is also permanently visible and never moves.

It receives the user's intent and dispatches it to the AI. After first use, it remains in place as the session's persistent entry point.

The upper layer is the AI output canvas: the space above the prompt bar where the system's responses accumulate.

This layer is dynamic.

It grows upward as the session progresses, filling with response sections, generated components, and workspace artifacts.

The canvas is the only layer that changes over time.

The two layers below it remain constant, providing a stable foundation from which the dynamic canvas above can grow without disorientation.

This three-layer model is simple, internally consistent, and spatially honest.

It organizes the interface according to what each layer actually does: the user interacts at the bottom, the system responds above. Stable things are below. Dynamic things are above.

The interface moves in the direction its content naturally wants to move.