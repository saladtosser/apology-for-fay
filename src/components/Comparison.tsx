import React from 'react';

export const Comparison: React.FC = () => {
  return (
    <div className="comparison-grid">
      <div className="comparison-card fay floating">
        <div className="pixel-art-icon">👼✨</div>
        <h3 style={{ color: 'var(--accent-cyan)' }}>Fay (Literal Angel)</h3>
        <ul style={{ textAlign: 'left', marginTop: '10px', listStyleType: 'square', paddingLeft: '20px' }}>
          <li>Perfect time management</li>
          <li>Radiant and beautiful</li>
          <li>Patient and kind</li>
          <li>Deserves the entire universe</li>
        </ul>
      </div>

      <div className="comparison-card me" style={{ animationDelay: '1.5s' }}>
        <div className="pixel-art-icon">🧌💤</div>
        <h3 style={{ color: 'var(--error-red)' }}>Me (Sleepy Gremlin)</h3>
        <ul style={{ textAlign: 'left', marginTop: '10px', listStyleType: 'square', paddingLeft: '20px' }}>
          <li>Sleeps through alarms</li>
          <li>Misses important dates</li>
          <li>Awful boyfriend material</li>
          <li>Unbelievably lucky to have Fay</li>
        </ul>
      </div>
    </div>
  );
};
