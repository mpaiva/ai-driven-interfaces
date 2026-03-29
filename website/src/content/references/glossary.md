---
title: "Key Concepts Glossary"
slug: "glossary"
description: "Plain definitions of terms like supply-side, demand-side, canvas, and control center."
type: "reference"
---
**Application Frame**
The persistent structural context within which all user activity takes place. Includes the navigation, spatial layout, and permanently present regions. Distinguished from the task surface, which is transient. The application frame is what this dissertation proposes to redesign.

**Blank Slate State**
The initial application state containing only the prompt input, send button, and conversation starters. No pre-loaded content, no navigation chrome, no assumptions about user intent. A deliberate architectural statement: the system has no opinion about what the user needs until the user expresses it.

**Bottom-Up Mental Model**
An interaction paradigm in which content grows upward from the user's point of input, controls are anchored at the bottom, and the most recent content is closest to the interaction point. Inverts the traditional top-down reading and navigation pattern of web interfaces.

**Component Vocabulary**
A well-defined, machine-readable library of UI components that an AI is permitted to use when composing its responses. Distinguished from a conventional component library by its requirement to specify ARIA contracts, accessible name derivation rules, and prop structures in a format that the AI can reason about directly.

**Conversation Starters**
Pre-composed prompt chips displayed near the input on the blank slate, generated dynamically based on user role, recent activity, and available tools. The system's first act of responsiveness — occurring before the user has typed anything.

**Demand-Side UI**
An interface architecture in which the user's expressed intent drives what gets rendered. Contrasted with supply-side UI, in which the system pre-authors all possible states and the user locates themselves within them.

**Generative UI Components**
UI components composed and populated at runtime by an AI, using design system primitives and live data fetched via MCP tools. The AI functions as a runtime UI composer, selecting the appropriate component for each query result and instantiating it with correct data and accessible defaults.

**MCP (Model Context Protocol)**
An open protocol that enables AI models to invoke external tools and data sources. In the context of this dissertation, the integration layer between AI intent and application data — the mechanism through which the AI fetches the data it needs to compose generative UI components.

**Persistent Canvas**
The application workspace above the bottom bar, where AI-generated components can be pinned by the user and retained across conversation turns. Distinguished from the response stream by its independence from the conversation's temporal sequence. The AI can reason about objects pinned to the persistent canvas in subsequent prompts.

**Prompt History Navigation**
A terminal-inspired interaction pattern allowing users to cycle through previous prompts using up and down arrow keys, or via visible chevron controls adjacent to the input. Treats the prompt input as a stateful command surface rather than a disposable text field.

**Response History (Table of Contents)**
A live, ordered list of all AI response sections in the current session, displayed in the left reserved column and linked to their corresponding section anchors. Provides explicit in-page navigation for both sighted users and screen reader users. Built with ol > li > a elements, reflecting the ordered, sequential nature of the conversation.

**Spatial Orientation Tool**
A proposed keyboard-triggered mechanism for announcing the current state of the interface workspace — what is in each column, what is pinned, whether a notification is active. A candidate for standardization as generative UIs become common. The functional successor to skip links as the primary orientation tool for screen reader users in AI interfaces.

**Supply-Side Architecture**
An interface model in which the system decides what the user sees before the user has expressed any intent. Pre-authored at build time, broadcast to all users regardless of their current goal. The dominant model for web applications since the 1990s.

**Task Surface**
A transient interface context — a modal, drawer, step wizard, or dialog — that appears when a user needs to complete a specific, bounded piece of work. Distinguished from the application frame by its impermanence. Task surfaces are not redesigned in this proposal; only the application frame that hosts them is.

**WIMP**
Windows, Icons, Menus, Pointers. The interaction paradigm developed at Xerox PARC in the 1970s and commercialized through the 1980s and 1990s. The unacknowledged foundation of web interface design, inherited by web designers who had no prior visual language when the graphical browser arrived in 1993.