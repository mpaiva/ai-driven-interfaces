---
title: "The Web Has Not Changed"
order: 1
slug: "the-web-has-not-changed"
description: "Why the web interface model inherited from desktop computing in the 1990s has not fundamentally changed."
type: "chapter"
---
## 1. The Web Has Not Changed

### 1.1 A Familiar Architecture Open any enterprise web application today and you will find the same spatial arrangement that defined the earliest graphical websites of the 1990s.

A horizontal banner runs across the top, carrying a logo on the left and utility actions on the right. Beneath it, a navigation bar presents a fixed menu of destinations. Below that, a main content area fills the majority of the viewport. At the bottom, a footer contains secondary links, legal text, and contact information.

This four-region structure — banner, navigation, main, footer — is so deeply ingrained in web design practice that it has become invisible. Designers rarely question it. Developers implement it reflexively. Accessibility guidelines encode it as a standard.

It is the water that the web profession has been swimming in for three decades, and like all water, it goes largely unnoticed until someone points out it is there.

It is there. And it has not changed.

### 1.2 The WIMP Inheritance To understand why, it helps to trace the architecture back to its roots.

The web's visual model was not invented by web designers.

It was inherited from the desktop computing paradigm that preceded it: WIMP, which stands for Windows, Icons, Menus, Pointers. WIMP was developed at Xerox PARC in the 1970s, commercialized by Apple in the early 1980s, and popularized globally by Microsoft Windows through the 1990s.

When the graphical web browser arrived with Mosaic in 1993 and Netscape shortly after, web designers had no prior visual language to draw from. They borrowed the one that already existed on screens: a top bar for application identity and controls, a content area below, menus arranged horizontally at the top or vertically on the side. Three decades of progressive refinement — CSS layouts, responsive design, component systems, design tokens, atomic design methodologies — have made web interfaces dramatically more consistent, more maintainable, and more visually sophisticated. But none of these advances challenged the underlying spatial model. They improved the implementation of an inherited architecture. They did not question whether the architecture itself was still the right one.

### 1.3 Supply-Side Architecture The deeper problem is not spatial.

It is architectural.

The traditional web interface is what this dissertation calls supply-side: the system decides what the user sees before the user has expressed any intent.

When a user opens a SaaS application, they are presented with a dashboard.

The dashboard contains widgets, charts, recent activity feeds, quick action buttons, and navigation links to every section of the product. All of this was authored by a designer and developer team at build time, based on assumptions about what users generally need.

The interface is not responding to this user, in this moment, with this specific goal.

It is broadcasting a pre-produced set of possibilities and asking the user to locate themselves within it.

This model has a direct cost. Real estate is consumed by elements the user does not need on any given visit. Cognitive load is imposed by the requirement to scan and filter a pre-authored interface before meaningful work can begin. Navigation hierarchies must be learned and re-learned as products evolve. Users who know exactly what they want must still travel through the interface to find it, passing through regions and controls that are irrelevant to their current intent.

The supply-side model is not a design failure.

It was a rational response to a genuine technical constraint: until recently, there was no mechanism by which an application could understand a user's intent in natural language and compose a response in real time. Pre-authoring every possible state was not a choice.

It was the only option available.

### 1.4 The Arrival of AI That constraint no longer exists.

The emergence of large language models and AI-assisted interfaces introduces, for the first time since the graphical browser, a genuine alternative to the supply-side model.

An AI-driven interface can accept a natural language expression of intent, interpret it, invoke the appropriate data tools, and compose a response — textual, visual, or both — that is specific to the user's actual goal in the actual moment. Nothing needs to be pre-authored for every possible state because the interface is no longer broadcasting possibilities.

It is responding to a person.

This is not an incremental improvement to the existing model.

It is a different model entirely. And it demands a different spatial and structural architecture to match.

The web was designed to deliver documents. Hypertext, pages, navigation hierarchies, back buttons, browser history — all of these conventions assume that information exists in a pre-authored, addressable structure and that users traverse it.

An AI interface does not deliver documents.

It generates responses.

The user does not traverse a structure. They express intent and receive a composed result.

If the interaction model has fundamentally changed, then the interface model must change with it.

The question this dissertation sets out to answer is: what does that new interface model look like, how does it work spatially and structurally, and what does it require of the designers and developers who build it?

### 1.5 Why This Moment Matters for UX Practice The UX community has navigated major transitions before — from desktop to web, from web to mobile, from mobile to responsive.

In each case, the transition produced new design conventions, new interaction patterns, and new accessibility requirements. Practitioners who engaged with those transitions early shaped the conventions that everyone else eventually adopted. Those who waited found themselves implementing patterns they had no part in defining.

The transition from supply-side to demand-side interfaces is underway right now. AI-powered chat interfaces, coding assistants, and enterprise copilots are already in widespread use, and they share a common, unresolved tension: they are being designed with AI-generated content poured into traditional web interface containers.

The prompt input sits inside a conventional layout.

The response streams into a content area that was designed for pre-authored text.

The navigation banner remains at the top, unchanged, regardless of whether it is relevant to what the user is doing.

This is not a solution.

It is a placeholder.

The real design work — defining the spatial model, the semantic structure, the landmark vocabulary, the accessibility conventions, and the interaction patterns for a genuinely new generation of interfaces — has not yet been done at the industry level.

This dissertation is a contribution toward doing it.