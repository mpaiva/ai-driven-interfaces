---
title: "Coexistence with Established Patterns"
order: 6
slug: "coexistence-with-established-patterns"
description: "Modals, forms, and tables still work. The new model changes the frame around them, not the components themselves."
type: "chapter"
---
### 6.1 A Paradigm That Hosts, Not Replaces

A common and reasonable objection to the interface model described in this dissertation is that real enterprise software is complex. Users do not only ask questions and receive answers. They fill out multi-step forms, review and approve documents, configure system settings, manage records with dozens of fields, and complete workflows that require structured input, confirmation, and error handling. These tasks have been served well by established interface patterns — modals, drawers, step wizards, data tables, confirmation dialogs — that have been refined over decades of web development practice. Replacing them wholesale with a conversational canvas would be neither practical nor beneficial.

This objection is correct. But it addresses a position this dissertation does not hold.

The bottom-up AI interface model does not propose replacing established UI patterns. It proposes a new application shell — a new outer frame within which all of those patterns continue to function exactly as they always have. The disruption is at the level of the application frame and the navigation model. It is not at the level of the component or the task flow.

Modals still modal. Forms still validate. Tables still sort and filter. Step wizards still guide users through sequential decisions. None of this changes. What changes is how the user arrives at these surfaces, and what they return to when they are done.

Understanding this distinction is essential for evaluating the proposal fairly and for implementing it practically. The new model is not a rejection of the component library. It is a new context in which the component library operates.

### 6.2 The Application Frame vs. the Task Surface

It helps to draw a clear distinction between two levels of interface architecture that the industry often treats as a single concern.

The application frame is the persistent structural context within which all user activity takes place. It is the shell: the navigation, the spatial layout, the regions that are always present, the mechanisms through which the user moves between different parts of the system. The application frame is what this dissertation proposes to redesign. It is where the bottom bar, the prompt input, the three-column canvas, and the response stream live.

The task surface is the transient context that appears when the user needs to complete a specific, bounded piece of work. It is the modal dialog for creating a new requisition. It is the multi-step wizard for onboarding a new employee. It is the confirmation dialog for approving an offer. It is the settings panel for configuring notification preferences. The task surface is what established UI patterns are designed to serve. It is not being redesigned.

In the proposed model, the relationship between the application frame and the task surface is straightforward. The user interacts with the AI canvas — asking questions, reviewing responses, navigating their workspace — and at some point, the interaction requires completing a bounded task. This task is presented in a modal, drawer, or step wizard that appears over the canvas. The canvas is still there, behind the task surface, exactly as it was. When the task is complete — or cancelled — the task surface is dismissed and the user is returned to the canvas in the same state they left it.

This is not a new relationship. It is the same relationship that modals have always had with the application frame beneath them. What is new is the application frame itself. The canvas replaces the dashboard, but the modal's behavior, structure, and interaction contract remain unchanged.

### 6.3 Arriving at Task Surfaces

The most significant change that the new model introduces to the relationship between the application frame and the task surface is in how the user arrives at a task surface.

In a conventional interface, task surfaces are typically reached through navigation. The user goes to a page, finds a button, and the button opens a modal or launches a wizard. The journey has multiple steps: navigate, locate, activate. For a user who knows exactly what they want to do, every step in that journey before the final activation is overhead.

In the AI interface model, task surfaces can be arrived at through conversation. A user who wants to create a new requisition can type "create a new requisition" into the prompt input. The system understands the intent, determines that this task requires a structured form, and opens the requisition creation modal directly. The user did not navigate to a page. They did not scan a dashboard for a button. They expressed intent and the system responded by presenting the appropriate task surface.

This is not the only way to arrive at task surfaces in the new model. The bottom bar's contextual panels can contain quick action buttons that open modals. The AI-generated response cards can include inline actions that trigger task surfaces. Traditional navigation remains available for users who prefer it. The point is that the conversational entry point is now available as an additional — and often faster — path to any task surface in the system.

The accessibility implications of this additional path are positive. A user who finds navigation difficult — whether because of a motor impairment, a cognitive disability, or simply unfamiliarity with the application — can reach any task surface through a natural language description of what they want to do. The interface becomes easier to use precisely because it offers more routes to the same destination.

### 6.4 Focus Management Across the Boundary

When a task surface opens over the canvas, focus management follows established conventions without modification. The modal, drawer, or wizard receives focus immediately on opening. If it is a modal in the strict sense — meaning it prevents interaction with the content behind it — it traps focus within its boundaries until it is dismissed. When it is dismissed, focus returns to the element that triggered it, which may be the prompt input, a card action button, or a bottom bar nav item.

This focus contract is already well-specified by ARIA authoring practices and by decades of accessibility implementation experience. The bottom-up AI interface model does not change it. The only new consideration is the range of possible trigger elements — focus can now return to the prompt input as a trigger, which is a new case but not a technically complex one. The prompt input is a focusable element in a named region. Focus management to and from it follows the same rules as focus management to and from any other interactive element.

### 6.5 What the New Model Changes at the Component Level

While the component library's patterns remain intact, adopting the new interface model does require some changes at the component contract level — specifically around the accessibility metadata and prop structures that allow components to be composed by AI at runtime.

A component that is only ever instantiated by a developer writing explicit code does not need to declare its accessible defaults in a machine-readable way. The developer knows what the component does and ensures that the necessary ARIA attributes, labels, and roles are provided in the implementation.

A component that may be instantiated by an AI at runtime — based on a natural language query and a tool response — must declare its accessibility contract explicitly, because the AI cannot infer it. This means that every component that participates in the generative UI system must specify: the ARIA role it carries, the accessible name it requires and how to derive it from its data, the keyboard interaction it supports, and any live region behavior it triggers.

These are not new accessibility requirements. They are existing requirements that must be made explicit and machine-readable rather than implicit and human-assumed.

The practical implication for design system teams is that adopting the new interface model is also an opportunity — and a requirement — to audit and formalize the accessibility contracts of every component that will be used in generative output. Components that have historically relied on developers to provide accessible names on a case-by-case basis must be updated to specify how those names should be generated from data. The design system becomes more accessible not as a side effect but as a prerequisite for participating in the new model.

### 6.6 The Objection, Answered

Returning to the objection with which this section opened: the bottom-up AI interface model does not require throwing away decades of UI pattern development. It requires placing those patterns inside a new shell — one that is spatially inverted, demand-driven rather than supply-side, and navigated through intent rather than hierarchy.

The modals are still there. The forms are still there. The tables are still there. The confirmation dialogs are still there. The step wizards are still there. They are reached differently, returned from in the same way, and rendered inside a canvas that did not exist in the previous model. The component library is not the problem the new model solves. The application frame is. And changing the frame does not require changing everything inside it.