# TASK DECOMPOSITION - EXERCISE 0.1: Pure useReducer & Split Context

## WORK BREAKDOWN STRUCTURE (WBS)

| ID | Task Name | Description | Tech / Rule Applied | Git Commit Message Template |
| :--- | :--- | :--- | :--- | :--- |
| 1.1 | Init Project | Setup Vite + React 19, ESLint, Prettier. | React 19, Vite | `chore: init vite react 19 project` |
| 1.2 | Init Docs | Create README, AI_AUDIT.md, TASK_DECOMPOSITION.md. | Documentation | `docs: add project documentation and WBS` |
| 2.1 | Setup Context | Create split contexts (State & Dispatch). | Split Context | `feat(context): setup split AppState and AppDispatch contexts` |
| 2.2 | Pure Reducer | Implement `appReducer` with pure functions (no side-effects). | Pure Reducer | `feat(reducer): implement pure appReducer` |
| 2.3 | AppProvider | Wire up `useReducer` inside `AppProvider`. | React 19 | `feat(context): implement AppProvider with useReducer` |
| 3.1 | Semantic UI | Build App shell using `<main>`, `<section>`, `<header>`. | Zero Div-Soup | `refactor(ui): replace div-soup with semantic HTML tags` |
| 3.2 | A11y Form | Build Theme toggle & Tab selector with `<label htmlFor={id}>`. | React 19 useId() | `feat(a11y): add accessible form elements using useId` |
| 3.3 | Connect State | Consume state & dispatch. | Context API | `feat(ui): connect components to split context` |
| 4.1 | Fix Legacy Bug| Invert `dataset.theme` toggle (fix React 6 legacy bug). | DOM API | `fix(theme): invert dataset.theme toggle logic` |
| 4.2 | Fix Legacy Bug| Replace `class=` with `className` (fix React 3 typo). | JSX | `fix(jsx): replace class= typo with className` |
| 5.1 | Audit & Cleanup | Document AI hallucinations in AI_AUDIT.md, final test. | AI Audit | `docs(audit): populate AI_AUDIT.md with Ex 0.1 findings` |
| 5.2 | Final Polish | Formatting, final review against verification contract. | Code Review | `chore: final code polish and review` |