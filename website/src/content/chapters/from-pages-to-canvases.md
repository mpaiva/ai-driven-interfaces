---
title: "From Pages to Canvases"
order: 12
slug: "from-pages-to-canvases"
description: "The conclusion: the web was built for documents, AI delivers responses, and the interface must change."
type: "chapter"
---
### 9.1 What This Dissertation Has Argued

This dissertation has made a single, sustained argument across eight sections: that the web interface model inherited from desktop computing in the 1990s is structurally misaligned with the interaction model that AI-driven interfaces require, and that the UX community has both the opportunity and the responsibility to define what comes next.

The argument has moved through several layers.

It began with the observation that web interfaces have not fundamentally changed since the browser was invented — that responsive design, component systems, and design tokens improved the implementation of an inherited architecture without questioning the architecture itself. It introduced the concept of supply-side UI: interfaces that broadcast pre-authored possibilities and ask users to locate themselves within them. And it identified the arrival of AI as the first genuine disruption to this model since the graphical browser — a disruption that makes demand-side UI possible for the first time.

From there, the argument became spatial. If the prompt is the entry point, it belongs at the bottom — anchored permanently, subordinated to nothing, treated as the command surface it actually is. If AI output flows upward from the prompt, the interface has a new intrinsic direction, and its spatial organization should align with that direction rather than contradict it. If content accumulates upward over time, the top of the interface becomes the past, and navigation does not belong in the past. The control center belongs at the bottom, adjacent to the work.

The canvas that grows above the control center is not a page. It is a workspace — three columns, each with a distinct role, each serving a different relationship between the user and the session's accumulated output. The center column is the AI's voice. The left column is memory and orientation. The right column is operational context. Together they constitute a new kind of application surface that has no precise predecessor in the history of web design.

The dissertation then addressed the two most important practical objections.

First: what about established UI patterns? They are intact. Modals, forms, step wizards, and dialogs continue to function exactly as they always have, reached differently and returned from in the same way. The new model changes the shell. It does not change the furniture.

Second: what does this require of accessibility? More than retrofitting ARIA landmarks onto a new layout. It requires rethinking skip links, heading models, focus management, live regions, and the semantic vocabulary of landmark regions from the ground up — producing, in the process, a more accessible interface than the one it replaces, not by adding workarounds but by eliminating the architectural decisions that made workarounds necessary.

Finally, the dissertation turned to implementation — to what UX practitioners must actually do differently. The primary deliverable shifts from screen to system. The component vocabulary must be machine-readable, not just human-readable. Tool layer quality is a UX concern, not only an engineering concern. Conversation starters are a research and writing task. Testing methodology must evolve. And adoption can be progressive, layer by layer, without requiring a full rebuild.

### 9.2 What This Is Not

It is worth being precise about the limits of this proposal.

This dissertation does not argue that conversational AI is the right interface model for every application or every user. There are tasks for which a structured, predictable interface is demonstrably superior to a conversational one — tasks with rigid step sequences, tasks performed by users under time pressure, tasks where the user's intent is not expressed naturally in language. The bottom-up AI interface model is not a universal replacement for all web UI. It is an appropriate model for applications in which natural language intent is a natural and efficient way to access complex data and functionality.

This dissertation does not argue that the specific layout proposals made here are the final word on what AI interfaces should look like. They are a starting position — a coherent, internally consistent proposal for the industry to engage with, argue with, build from, and improve upon. The three-column canvas, the bottom bar control center, the response history table of contents, the prompt history navigation — each of these is a design hypothesis backed by reasoning, not a prescription backed by longitudinal evidence. The longitudinal evidence does not yet exist because the interfaces do not yet exist at scale. Building them, studying them, and revising the proposals that do not hold up is the work of the next decade.

This dissertation does not argue that accessibility in the new model is solved. Section 7 identifies the problems that need solving — the new focus management conventions, the streaming output announcement challenge, the spatial canvas accessibility problem, the spatial orientation tool that does not yet have a standard implementation. It proposes directions. It does not deliver solutions. The solutions will require collaboration between UX practitioners, accessibility specialists, assistive technology developers, and standards bodies — and they will take years to mature.

### 9.3 What the UX Community Should Do Now

The transition described in this dissertation is not approaching. It is underway. AI-powered interfaces are already in the hands of millions of users. The patterns being established now — the interaction conventions, the accessibility approaches, the semantic structures, the spatial models — will become the defaults that the next generation of designers inherits and perpetuates without questioning, in the same way that the WIMP-derived web conventions of the 1990s became the invisible water the profession has been swimming in ever since.

The UX community has a narrow window in which to shape those defaults rather than inherit them. The window is defined by the gap between the current state — AI content poured into traditional containers — and the future state — a new generation of native AI interfaces built from first principles. That gap is closing.

The teams that build the first generation of native AI interfaces at scale will define the conventions that everyone else follows. This dissertation is addressed to those teams. Not as a specification to implement, but as an argument to engage with.

Take the bottom-up spatial model and test it with real users. Take the landmark vocabulary proposal and evaluate it with accessibility specialists. Take the component vocabulary concept and apply it to a real design system. Take the progressive adoption framework and use it to introduce conversational AI into an existing product without disrupting the users who depend on it. Find where the proposals are wrong and publish that finding. Find where they are right and build on them.

The work of defining what comes after the traditional web interface is not the work of a single dissertation. It is the work of a community — and it has only just begun.

### 9.4 The Web Was Built to Deliver Documents

The web was built to deliver documents. Its URL structure is an address system for documents. Its navigation model is a traversal system for documents. Its landmark vocabulary — banner, navigation, main, footer — is a layout system for documents. Its accessibility conventions were written to make documents usable for everyone.

Documents are not what AI interfaces deliver. They deliver responses. Not pre-authored, not addressable by URL, not traversable by navigation, not structured by a layout designed before the user arrived. They deliver composed, specific, immediate answers to expressed intent — assembled in real time from components, data, and tools that the system knows how to use.

The interface that delivers responses is not a page. It is a canvas. The canvas grows upward. The controls are at the bottom. The structure is semantic, not spatial. The design system is a vocabulary, not a collection of screens. The test of the interface is not whether the user can find what the designer put there. It is whether the system can understand what the user needs and give it to them.

That is a different kind of interface. It requires a different kind of design. And it begins with the recognition that the water we have been swimming in for thirty years is water — and that we can, at last, step out of it.

But stepping out of the water is not the end of the journey. The canvas described in this dissertation is a visual answer to a question that is rapidly becoming multi-channel. Voice-primary interaction, ambient computing, and screenless interfaces are already emerging — and the spatial model, semantic structure, and trust patterns defined in these pages were designed to survive that transition. Section 10 follows the arc of reduction to its logical conclusion: the interface that does not need to be seen at all.