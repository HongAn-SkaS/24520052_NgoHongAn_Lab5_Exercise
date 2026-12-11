## Exercise 3.1 & 3.2: Agentic Web & Human-in-the-Loop

| # | AI Tool | Prompt Used | Broken Snippet / Hallucination | Root Cause Analysis | Verified Manual Fix |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Copilot | "Register a tool using WebMCP" | `navigator.modelContext.registerTool({ name: 'test' })` | AI forgets the mandatory `readOnlyHint` and `inputSchema` properties required by the W3C standard. | Add `readOnlyHint: true` and a valid JSON schema. |
| 2 | ChatGPT | "Cleanup WebMCP tool in React" | `useEffect(() => { register(); }, []);` | AI completely omits the cleanup function, leaving the tool registered in memory after component unmounts. | Add `return () => navigator.modelContext.unregisterTool('toolName');` |
| 3 | Copilot | "Mutate data via AI tool" | `execute: async () => { fetch('/api/delete') }` | AI executes network requests directly without user consent. This is a huge security risk (Prompt Injection). | Add `await client.requestUserInteraction({...})` and check for boolean consent before fetching. |
| 4 | ChatGPT | "Use icons in React" | `import { Icon } from 'phosphor-react'` | AI defaults to deprecated libraries mentioned in legacy slides. Lab 5 requires modern alternatives. | `import { Search } from 'lucide-react'` |