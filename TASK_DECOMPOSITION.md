## Exercise 0.2: Zero-Effect Pagination & Container Queries

| # | AI Tool | Prompt Used | Broken Snippet / Hallucination | Root Cause Analysis | Verified Manual Fix |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Copilot | "Create pagination for a list in React" | `useEffect(() => { setVisible(clips.slice(start, end)) }, [clips, page])` | AI defaults to legacy React 8 pattern. Storing derived state in `useState` + `useEffect` causes double renders and sync bugs. | Compute directly during render: `const visible = clips.slice(start, end);` |
| 2 | ChatGPT | "Render a list of items" | `clips.map((clip, index) => <Card key={index} />)` | AI uses index as key. This breaks React reconciliation if list items are filtered or reordered (causing UI state bugs). | `clips.map((clip) => <Card key={clip._id} />)` |
| 3 | Copilot | "Make a full height container" | `height: 100vh;` | AI uses legacy `vh` which causes layout shift on mobile browsers due to the dynamic address bar. | `height: 100dvh;` (Dynamic Viewport Height) |
| 4 | ChatGPT | "Make responsive design" | `@media (max-width: 800px) { ... }` | AI defaults to media queries. Lab 5 requires container queries for modularity. | `@container evidence-container (max-width: 800px) { ... }` |