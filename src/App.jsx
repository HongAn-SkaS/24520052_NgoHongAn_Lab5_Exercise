// src/App.jsx
import { useContext, useEffect } from 'react';
import { AppProvider, AppStateContext } from './context/AppProvider';
import { ThemeForm } from './components/ThemeForm';
import { EvidenceGrid } from './components/EvidenceGrid';

function AppContent() {
  const state = useContext(AppStateContext);

  // Ex 0.1: Sync theme
  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);

  return (
    // Sử dụng thẻ main, article, header (Zero Div-Soup)
    <main style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header>
        <h1>Lab 5 - Exercises Dashboard</h1>
      </header>
      
      {/* KHU VỰC EX 0.1: Settings */}
      <article>
        <h2>Ex 0.1: Architecture & Context</h2>
        <ThemeForm />
        <section aria-live="polite" style={{ marginTop: '1rem' }}>
          <dl>
            <dt>Current Theme</dt>
            <dd>{state.theme}</dd>
          </dl>
        </section>
      </article>

      {/* KHU VỰC EX 0.2: Evidence Grid */}
      <article>
        <h2>Ex 0.2: Zero-Effect Pagination</h2>
        <EvidenceGrid />
      </article>
    </main>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}