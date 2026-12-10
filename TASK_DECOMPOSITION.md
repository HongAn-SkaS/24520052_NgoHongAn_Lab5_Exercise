## EXERCISE 0.2: Zero-Effect Pagination & Container Queries

| ID | Task Name | Description | Tech / Rule Applied | Git Commit Message Template |
| :--- | :--- | :--- | :--- | :--- |
| 6.1 | Fix useState | Initialize `useState([])` correctly, mock data. | React 19 | `fix(state): initialize clips useState correctly` |
| 6.2 | Derived Pagination | Calculate `totalPages` & `visibleItems` during render. | Zero-useEffect | `feat(pagination): compute derived state during render` |
| 6.3 | Fix React Keys | Bind `key={clip._id}` instead of index. | React 8 Bugfix | `fix(keys): use stable clip._id as react key` |
| 6.4 | Modern CSS | Add `100dvh`, CSS `@container`, and `44x44` touch targets. | Container Queries | `style(layout): add container queries and 44x44 touch targets` |
| 6.5 | Audit & Cleanup | Update AI_AUDIT.md for Ex 0.2, final test. | AI Audit | `docs(audit): log AI hallucinations for Ex 0.2` |