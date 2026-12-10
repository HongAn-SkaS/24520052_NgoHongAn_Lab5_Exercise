// src/App.jsx
import { useContext, useEffect } from 'react';
import { AppProvider, AppStateContext } from './context/AppProvider';
import { ThemeForm } from './components/ThemeForm';

function AppContent() {
  const state = useContext(AppStateContext);

  // Sync theme to document (Fix legacy invert bug)
  useEffect(() => {
    // Correctly invert: if state is dark, dataset is dark. If light, dataset is light.
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);

  return (
    <main>
      <article>
        <h1>Lab 5 - Ex 0.1</h1>
        <ThemeForm />
        <section aria-live="polite">
          <dl>
            <dt>Current Theme</dt>
            <dd>{state.theme}</dd>
            <dt>Current Tab</dt>
            <dd>{state.activeTab}</dd>
          </dl>
        </section>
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