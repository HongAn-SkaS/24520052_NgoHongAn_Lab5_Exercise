// src/components/ThemeForm.jsx
import { useContext, useId } from 'react';
import { AppStateContext, AppDispatchContext } from '../context/AppProvider';

export function ThemeForm() {
  const state = useContext(AppStateContext);
  const dispatch = useContext(AppDispatchContext);
  const themeId = useId();
  const tabId = useId();

  const handleThemeChange = () => {
    // Legacy bug fix: We don't mutate dataset directly here, 
    // we dispatch to reducer. We'll sync dataset in a top-level component.
    dispatch({ type: 'TOGGLE_THEME' });
  };

  const handleTabChange = (e) => {
    dispatch({ type: 'SET_TAB', payload: e.target.value });
  };

  return (
    <section>
      <header>
        <h2>Settings</h2>
      </header>
      
      {/* Fix Legacy Bug: Replace class= with className */}
      <div className="form-group">
        <label htmlFor={themeId}>Theme Toggle</label>
        <button 
          id={themeId}
          type="button" 
          onClick={handleThemeChange}
          aria-pressed={state.theme === 'light'}
        >
          Current: <output>{state.theme}</output>
        </button>
      </div>

      <div className="form-group">
        <label htmlFor={tabId}>Active Tab</label>
        <select id={tabId} value={state.activeTab} onChange={handleTabChange}>
          <option value="reels">Reels</option>
          <option value="evidence">Evidence</option>
        </select>
      </div>
    </section>
  );
}