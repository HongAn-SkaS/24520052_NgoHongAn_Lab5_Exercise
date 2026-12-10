## Exercise 1.1 & 1.2: 60fps Reels & Atomic $inc

| # | AI Tool | Prompt Used | Broken Snippet / Hallucination | Root Cause Analysis | Verified Manual Fix |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Copilot | "Create an IntersectionObserver in React" | `useEffect(() => { const obs = new IntersectionObserver(cb); obs.observe(ref.current); }, []);` | AI forgets cleanup. This leaks memory and causes multiple observers to attach on re-renders. | `return () => obs.disconnect();` inside the `useEffect`. |
| 2 | ChatGPT | "Update Mongoose document by ID" | `const reel = await Reel.findById(id); reel.endorsements += 1; await reel.save();` | AI uses read-modify-write. Causes race conditions under high concurrency. | `await Reel.findByIdAndUpdate(id, { $inc: { endorsements: 1 } }, { new: true });` |
| 3 | Copilot | "Play video in React" | `<video autoPlay />` | AI relies on native `autoPlay` which fails on mobile browsers without user interaction. | Use `IntersectionObserver` + `video.play().catch(e => console.log(e))`. |