---
title: "Implementation Considerations"
order: 9
slug: "implementation-considerations"
description: "What UX practitioners must do differently: systems over screens, machine-readable vocabularies, new testing methods."
type: "chapter"
---
### 8.1 A Different Kind of Design Work

Designing for a bottom-up AI interface is not simply a matter of rearranging existing deliverables. It requires a shift in what design work produces, what designers are responsible for, and how design decisions are expressed and enforced through the system.

In the traditional web design process, the primary deliverable is a screen. Screens are visual documents — annotated, handed off, and implemented component by component by a development team. The designer's role is to specify what the user sees at each state, in each context, for each user role. The interface is authored before it is built, and built before it is used. The sequence is linear: design, then develop, then deploy.

In an AI-driven interface, the primary deliverable is not a screen. It is a system. The designer is not specifying what the user sees — the AI is determining that in real time based on the user's intent. The designer is specifying the vocabulary from which the AI composes its responses: the components, the data contracts, the interaction patterns, the semantic rules, and the accessibility defaults that constrain and enable what the AI can produce.

The sequence is not linear. Design, development, and AI behavior are mutually dependent and must evolve together. This is a profound shift in the nature of the work, and practitioners who approach the new model with the tools and habits of screen-level design will find themselves producing deliverables that the development and AI teams cannot use. The sections that follow describe what the new work actually requires.

### 8.2 Designing the Component Vocabulary

The most important design deliverable for a generative AI interface is a component vocabulary: a well-defined, machine-readable library of UI components that the AI is permitted to use when composing its responses.

This vocabulary is not simply a component library in the conventional sense. A conventional component library documents components for human developers who read the documentation and make implementation decisions. A component vocabulary for AI-driven composition must be structured so that the AI can read it, understand what each component does, determine which component is appropriate for a given data type or query result, and instantiate it correctly with the right props, accessible defaults, and data bindings.

Each component in the vocabulary must specify, at minimum: its name and purpose in plain language that the AI can reason about, the data fields it requires and their types, the accessible name it expects and how to derive it from data when not explicitly provided, the ARIA role it carries and any additional ARIA attributes it requires, and the keyboard interaction it supports.

These specifications are not annotations for developers. They are contracts for the AI. Writing them is design work, and it requires the designer to think about components at a level of precision that exceeds what most component libraries currently achieve.

The practical implication is that design system teams adopting the new model must conduct a comprehensive accessibility and composability audit of every component in the library. Components that work well when instantiated by a careful developer may fail when instantiated by an AI that cannot infer context. Components that have relied on developers to supply accessible names on a case-by-case basis must be updated to specify how those names should be generated from data. The audit is not optional. It is the prerequisite for the entire generative UI system to function correctly.

### 8.3 Designing the Tool Layer

The second major design deliverable for a generative AI interface is the tool layer: the set of MCP server tools that the AI uses to fetch data, perform actions, and interact with the application's back-end systems.

Tool design is not conventionally considered a UX responsibility. Tools are typically defined by backend engineers based on what data the system can expose and what operations it can perform. In an AI interface, however, the quality of the tool layer directly determines the quality of the user experience — not just technically but experientially.

An AI that has access to poorly described, coarsely structured tools will produce responses that are vague, incomplete, or structured in ways that do not map to the components available in the vocabulary. An AI that has access to well-described, precisely structured tools will produce responses that are specific, complete, and composed using the right components with the right data.

This means that UX practitioners must be involved in defining tool descriptions, naming conventions, and data structures — not because they are the right people to write the technical implementation, but because they are the right people to evaluate whether the AI's resulting responses serve the user.

A tool that returns a flat list of candidate objects when the user asked to compare two candidates is technically functional but experientially wrong. The UX practitioner is the person best positioned to identify this failure and specify the correction.

The practical process is one of iteration: define a tool, observe how the AI uses it in response to realistic user prompts, evaluate whether the responses serve the user's intent, and refine the tool description and data structure accordingly. This is user research conducted at the interface between the AI and its tools rather than between the user and the interface — a new form of design research that requires new methods and new collaboration between UX and engineering teams.

### 8.4 Designing Conversation Starters

Conversation starters — the prompt chips displayed on the blank slate before the user has typed anything — are a design deliverable that requires both UX judgment and system knowledge. They are the interface's first act of communication, and they shape the user's initial mental model of what the system is capable of.

Starters that are too generic fail to signal the system's capabilities. "Ask me anything" tells the user nothing about what the system actually knows or can do. Starters that are too specific fail to generalize across the user population. A starter that perfectly serves a senior recruiter may be irrelevant to a hiring manager or a new employee.

The best starters are role-aware, context-aware, and capability-revealing. They show the user something the system can actually do that the user did not already know was possible. They demonstrate the value of the conversational entry point by contrast with the navigation-based approach: the user can see immediately that asking the system directly is faster than finding the right page and clicking through to a filtered view.

Designing starters well requires the practitioner to understand the system's tools deeply enough to know what is genuinely fast and impressive to access through conversation, and to understand the user population well enough to know what those users actually need most often. It is a design research task as much as a writing task, and it should be revisited regularly as both the tool layer and the user base evolve.

### 8.5 Testing Generative Interfaces

Traditional usability testing assumes a relatively predictable interface. The researcher observes a participant completing a set of tasks, notes where the participant encounters difficulty, and uses those observations to identify design problems. The underlying assumption is that every participant sees the same interface — or a sufficiently similar one — that the observations can be aggregated into conclusions.

Generative interfaces break this assumption. Two participants asking semantically similar questions may receive structurally different responses. One may receive a data table; another may receive a card layout. One may receive a response that correctly invokes a tool and surfaces a relevant component; another, with a slightly different phrasing, may receive a fallback text response that fails to use the component vocabulary at all. The interface is not consistent across participants, and the variability is not random — it is a function of how the AI interprets each specific prompt in combination with each specific tool configuration.

Testing generative interfaces therefore requires a different methodology. Prompt-response pair testing — in which the researcher systematically evaluates the AI's response to a curated set of representative prompts — is one approach. It tests the reliability of the system's compositional behavior across a defined range of inputs and identifies cases where the AI fails to use the appropriate component, fails to surface the right data, or produces accessible output incorrectly.

This is not a replacement for observational user research but a complement to it: the researcher needs to understand both how the system behaves across a range of inputs and how real users navigate the variability in those behaviors.

### 8.6 Progressive Adoption

The model proposed in this dissertation does not require a full rebuild of an existing application. It can be introduced progressively, layer by layer, in a way that delivers value at each stage without requiring the previous stage to be completed first.

The first layer is the prompt input and bottom bar. These can be introduced as an enhancement to an existing application — an AI-powered prompt input added to the existing interface, anchored to the bottom, providing conversational access to existing features without replacing any navigation or content. The user gains a new way to access the system without losing any existing way. This layer tests the tool layer, the conversation starters, and the basic interaction model with real users in a real product.

The second layer is the response TOC and left panel. As the prompt input generates responses, the left panel can emerge to provide history navigation and context management. This layer can be deployed as an opt-in feature, visible only when the user has submitted at least one prompt, without affecting users who do not use the conversational entry point.

The third layer is the full canvas model — the three-column layout, the generative UI components, the persistent canvas, and the complete bottom bar as control center. This layer represents the full realization of the proposed model and requires the most design and development investment. It is also the most disruptive to existing navigation patterns and should be introduced to users with appropriate orientation and documentation.

The progressive adoption path allows teams to learn from each layer before investing in the next. It de-risks the adoption of a genuinely new interface model by ensuring that each component of that model has been validated with real users before the full model is assembled.