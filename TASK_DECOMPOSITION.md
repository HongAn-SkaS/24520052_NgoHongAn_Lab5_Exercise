## EXERCISE 2.1 & 2.2: Leak-Free WebSocket & MongoDB Change Streams

| ID | Task Name | Description | Tech / Rule Applied | Git Commit Message Template |
| :--- | :--- | :--- | :--- | :--- |
| 9.1 | Env Security | Create .env, add to .gitignore. | Zero Secrets | `chore(env): setup strict env encapsulation` |
| 9.2 | Msg Schema | Normalize Message schema with roomId, senderUid, role. | Schema Norm | `feat(schema): normalize Message schema` |
| 9.3 | Change Stream | Watch MongoDB `insert` events, trigger Pusher. | MongoDB 8 | `feat(backend): implement MongoDB change streams` |
| 9.4 | Auth Middleware| Verify Firebase ID tokens server-side. | Security | `feat(security): add Firebase ID token verification` |
| 9.5 | Leak-Free WS | Strict `[roomId]` dependency, `pusher.disconnect()` cleanup. | React 19, Rule 6 | `feat(chat): build leak-free WebSocket ChatRoom` |
| 9.6 | Firebase v10+ | Replace v8 namespace with modular SDK (getAuth, signInWithPopup). | Firebase v10+ | `feat(auth): migrate to Firebase v10 modular SDK` |