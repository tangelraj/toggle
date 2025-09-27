import React, { useState } from 'react';

/**
 * Light Toggle App
 * - Uses `isOn` state (boolean).
 * - Button toggles the state and uses conditional rendering for label & styles.
 */
export default function App() {
  const [isOn, setIsOn] = useState(false);

  const toggle = () => setIsOn(prev => !prev);

  return (
    <div className="page">
      <div className="card">
        <h1>Light Toggle</h1>

        {/* Lamp visual */}
        <div className={`lamp ${isOn ? 'on' : 'off'}`} aria-hidden="true" />

        {/* Toggle button */}
        <button
          className="toggle-btn"
          onClick={toggle}
          aria-pressed={isOn}
        >
          {isOn ? '💡 Light ON' : '🔌 Light OFF'}
        </button>

        <p className="hint">
          Click the button to toggle. The UI updates using React state and conditional rendering.
        </p>
      </div>
    </div>
  );
}
