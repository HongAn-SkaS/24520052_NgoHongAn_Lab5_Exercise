## EXERCISE 3.1 & 3.2: Agentic Web (WebMCP) & Human-in-the-Loop

| ID | Task Name | Description | Tech / Rule Applied | Git Commit Message Template |
| :--- | :--- | :--- | :--- | :--- |
| 10.1 | Read-Only Tool | Register `searchEvidenceClips` with `readOnlyHint: true`. | W3C WebMCP | `feat(mcp): register read-only evidence search tool` |
| 10.2 | Tool Cleanup | Teardown tool via `unregisterTool()` in useEffect return. | Rule 6: Cleanup | `fix(mcp): add unregisterTool cleanup on unmount` |
| 10.3 | Mutating Tool | Register `submitEndorsement` with `readOnlyHint: false`. | W3C WebMCP | `feat(mcp): register mutating endorsement tool` |
| 10.4 | Human Consent | Enforce `client.requestUserInteraction()` before API call. | Security | `feat(mcp): enforce human-in-the-loop consent` |
| 10.5 | Agent Discoverability| Create `/public/llms.txt` with API schemas. | Static file | `docs(agent): add llms.txt for agent discoverability` |
| 10.6 | React 9 Refactor | Replace legacy icons with `lucide-react`. | React 9 | `refactor(ui): replace legacy icons with lucide-react` |