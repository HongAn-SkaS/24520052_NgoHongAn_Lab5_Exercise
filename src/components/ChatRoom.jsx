import { useEffect, useState, useId, useRef } from 'react';
import Pusher from 'pusher-js';
// Modernize Auth SDK: Firebase v10+ Modular
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';

// Giả lập cấu hình Firebase (Thay bằng config thật của bạn nếu có)
const firebaseConfig = {
  apiKey: "mock-api-key",
  authDomain: "mock-auth-domain",
  projectId: "mock-project-id",
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export function ChatRoom({ roomId }) {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [user, setUser] = useState(null);
  const inputId = useId();
  const abortControllerRef = useRef(null);

  // Fix Secret Exposure: Source keys via import.meta.env
  const pusherKey = import.meta.env.VITE_PUSHER_KEY;
  const pusherCluster = import.meta.env.VITE_PUSHER_CLUSTER;

  // Firebase v10+ Modular Sign-In
  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  // Eliminate WebSocket Leak: Strict dependency [roomId] with cleanup
  useEffect(() => {
    if (!roomId || !pusherKey) return;

    const pusher = new Pusher(pusherKey, {
      cluster: pusherCluster,
    });

    const channel = pusher.subscribe(`room-${roomId}`);
    
    channel.bind('chat-message', (data) => {
      // Dùng stable _id key
      setMessages((prev) => [...prev, data]);
    });

    // RULE 6: EFFECT CLEANUP (Bắt buộc để chống rò rỉ WebSocket)
    return () => {
      channel.unbind_all();
      channel.unsubscribe();
      pusher.disconnect(); 
    };
  }, [roomId, pusherKey, pusherCluster]); // Chỉ phụ thuộc vào roomId và keys

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || !user) return;

    // RULE 6: Cleanup fetch with AbortController
    abortControllerRef.current = new AbortController();

    try {
      await fetch('/api/v2/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${await user.getIdToken()}`
        },
        body: JSON.stringify({ roomId, text: inputText, senderName: user.displayName }),
        signal: abortControllerRef.current.signal
      });
      setInputText('');
    } catch (error) {
      if (error.name !== 'AbortError') console.error('Send failed', error);
    }
  };

  // Cleanup AbortController khi unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) abortControllerRef.current.abort();
    };
  }, []);

  return (
    <section aria-label="Chat Room">
      <header>
        <h2>Room: {roomId}</h2>
        {!user && <button onClick={handleLogin}>Login with Google</button>}
      </header>

      <ul aria-live="polite">
        {messages.map((msg) => (
          <li key={msg._id}>
            <strong>{msg.senderName}:</strong> {msg.text}
          </li>
        ))}
      </ul>

      <form onSubmit={handleSendMessage}>
        <label htmlFor={inputId}>Message</label>
        <input
          id={inputId}
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          disabled={!user}
          placeholder={user ? "Type a message..." : "Login to chat"}
        />
        <button type="submit" disabled={!user}>Send</button>
      </form>
    </section>
  );
}