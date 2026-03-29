---
title: "The Tool Layer: How MCP Connects AI to Real Data"
order: 10
slug: "the-tool-layer"
description: "The AI needs access to your real systems. MCP is the open standard that connects intent to data, and data to interface components."
type: "chapter"
---
### 8b.1 The Gap Between Language and Action

A language model can interpret a user's intent. It can understand that "show me the top candidate for the senior engineer role" is a request to query a candidate database, filter by role match, sort by score, and present the result as a structured card. But understanding intent is not the same as fulfilling it. Without access to real systems, the AI can only generate plausible-sounding text. It cannot query your ATS. It cannot pull a real candidate record. It cannot compose a card with verified data.

The tool layer closes this gap. It gives the AI access to the systems that hold the data — and a structured way to call them.

### 8b.2 What MCP Is

MCP — Model Context Protocol — is an open standard that defines how an AI application connects to external data sources and tools. It works like this:

An MCP server is a small service that exposes a set of tools. Each tool has a name, a description of what it does, and a schema for its inputs and outputs. A candidate management server might expose tools like `get_candidates`, `get_candidate_profile`, and `update_candidate_status`. A requisition server might expose `list_requisitions`, `create_requisition`, and `close_requisition`.

The AI application connects to one or more MCP servers as a client. When a user submits a prompt, the AI reads the available tools, decides which ones are relevant to the expressed intent, calls them with the appropriate parameters, receives structured data in response, and uses that data to compose the response — whether that response is text, a rendered component, or a combination of both.

The key insight is that MCP separates the AI's reasoning from the data access. The AI decides what to ask for. The MCP server decides how to get it. Neither needs to know the internal details of the other.

### 8b.3 Three Layers of Integration

The tool layer connects to the interface model described in this dissertation through three layers:

**Layer 1: Data fetching.** The AI calls read-only tools to retrieve data. "Show me open requisitions" triggers `list_requisitions({ status: "open" })`. The response is structured JSON that the AI maps to a design system component — in this case, a `<RequisitionTable>`. The user sees a populated, interactive table in the center column. This is the most common interaction pattern.

**Layer 2: Write operations.** The AI calls tools that modify data. "Archive the junior developer requisition" triggers `update_requisition({ id: "req-42", status: "archived" })`. Write operations are where trust and safety patterns become critical. The Sensitive Action Confirmation pattern (Pattern 56) ensures the user sees exactly what the AI intends to do before it does it. The AI Action Audit Log (Pattern 57) records every write operation for review. The Consent Gate (Pattern 60) controls which categories of write operations the AI can perform.

**Layer 3: Composition.** The AI calls multiple tools in sequence or in parallel to compose a complex response. "Compare Maria Pereira and James Chen for the senior engineer role" might trigger `get_candidate_profile` twice, `get_role_requirements` once, and `compute_skills_match` twice — then compose the results into a side-by-side comparison card. The user expressed a single intent. The AI orchestrated five tool calls. The interface shows one coherent result.

### 8b.4 Why This Is a UX Concern

In traditional software, the tool layer — API calls, database queries, service integrations — is exclusively an engineering concern. Designers define what the user sees. Engineers wire up the data.

In AI-driven interfaces, the tool layer is a UX concern because it directly shapes what the AI can do for the user. If the MCP server for candidates exposes `get_candidates` but not `get_candidate_skills`, the AI cannot compose a skills-match comparison. The design vocabulary — what components the AI can generate, what data they can display, what actions they can take — is constrained by the tools available to it.

This means UX practitioners need to understand and participate in tool layer design:

- **Tool naming and descriptions** determine how well the AI can match user intent to available tools. A tool called `fetch_cand_data_v2` with no description is invisible to the AI in practice. A tool called `get_candidate_profile` with the description "Returns the full profile for a candidate including skills, experience, and availability" is immediately usable.

- **Tool granularity** affects the quality of composed responses. Too coarse (one tool that returns everything) gives the AI no way to fetch only what is needed. Too fine (dozens of micro-tools) creates latency and complexity. The right granularity matches the design system's component vocabulary — one tool per component's data needs is a useful heuristic.

- **Tool permissions** define the trust boundary. Which tools can read? Which can write? Which require confirmation? These are design decisions with direct accessibility and safety implications, expressed through Patterns 56, 57, 58, and 60.

### 8b.5 The Connection to Generative UI

The generative UI model described in Section 7 depends entirely on the tool layer. The flow is:

1. User expresses intent via the prompt input.
2. AI interprets intent and selects relevant MCP tools.
3. MCP tools return structured data from real systems.
4. AI selects the appropriate design system component.
5. Component renders in the center column with real data.

Without step 3, there is no step 5. The tool layer is not infrastructure that supports the interface. It is infrastructure that enables the interface to exist at all. An AI interface without MCP (or an equivalent tool protocol) is a chatbot — it can talk about data but it cannot show it, act on it, or compose interfaces from it.

### 8b.6 What This Means for Implementation

Teams adopting the interface model described in this dissertation should treat MCP server development as a first-class UX workstream, not an engineering afterthought:

- **Inventory your data sources.** What systems hold the data your users ask about? Each becomes a candidate for an MCP server.
- **Map tools to components.** For each design system component that appears in AI-composed responses, identify which MCP tool (or tools) provide its data.
- **Design the permission model.** Which tools are read-only? Which can write? Which require user confirmation? These decisions should be made by the UX team in collaboration with engineering, not by engineering alone.
- **Write tool descriptions as if they are UI copy.** The AI reads tool descriptions to decide what to call. If the description is vague, the AI will make poor tool choices. If the description is clear, the AI will match user intent to tools accurately. Tool descriptions are a writing task, not a coding task.
- **Test with real prompts.** The quality of the AI interface depends on how well the AI can find and use the right tools. Prompt-response pair testing (described in Section 8) should include verification that the correct MCP tools were called with the correct parameters.