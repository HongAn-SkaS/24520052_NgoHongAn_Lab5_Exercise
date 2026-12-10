## EXERCISE 1.1 & 1.2: 60fps Reels & Atomic $inc

| ID | Task Name | Description | Tech / Rule Applied | Git Commit Message Template |
| :--- | :--- | :--- | :--- | :--- |
| 7.1 | ReelCard UI | Build `ReelCard` with semantic `<article>`, `<figure>`, `<video>`. | Zero Div-Soup | `feat(ui): build ReelCard semantic layout` |
| 7.2 | Observer Logic | Implement `IntersectionObserver` (threshold 0.75) with cleanup. | Effect Cleanup | `feat(observer): add auto-play lifecycle with cleanup` |
| 7.3 | Reels CSS | Apply `100dvh`, `scroll-snap-type: y mandatory`. | Modern CSS | `style(reels): implement scroll-snap 100dvh layout` |
| 8.1 | Backend Schema | Update Mongoose Schema for numeric endorsements. | Mongoose 8 | `feat(schema): add numeric endorsements validation` |
| 8.2 | Atomic Route | Create PATCH route using `$inc` and `findByIdAndUpdate`. | Atomic $inc | `feat(api): implement atomic endorsement route` |
| 8.3 | Legacy Fix | Remove legacy async callbacks, use `async/await`. | Express 5 | `refactor(api): purge legacy async callbacks` |