import React, { useState, useRef } from 'react';

export const ForgivenessButton: React.FC = () => {
  const [forgiven, setForgiven] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const noBtnRef = useRef<HTMLButtonElement>(null);

  const handleNoHover = () => {
    // Generate random coordinates within a reasonable range to run away
    const randomX = Math.floor(Math.random() * 200) - 100; // -100 to 100 px
    const randomY = Math.floor(Math.random() * 200) - 100; // -100 to 100 px
    
    setNoPosition({ x: randomX, y: randomY });
  };

  const handleNoClick = () => {
    // In case they manage to click it on mobile or fast enough
    alert("Error: Action not permitted. You are legally required to forgive me.");
    handleNoHover();
  };

  if (forgiven) {
    return (
      <div style={{ textAlign: 'center', marginTop: '20px', animation: 'float 3s infinite' }}>
        <h2 style={{ color: 'var(--accent-pink)', fontSize: '2em' }}>
          <span className="glitch" data-text="YAYYY!">YAYYY!</span>
        </h2>
        <p>I promise I will set 10 alarms next time!</p>
        <div style={{ fontSize: '4rem', marginTop: '10px' }}>💖💖💖</div>
      </div>
    );
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '30px' }}>
      <h2 style={{ marginBottom: '20px' }}>Will you please forgive me?</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', alignItems: 'center', minHeight: '100px' }}>
        <button 
          className="pixel-btn" 
          onClick={() => setForgiven(true)}
          style={{ 
            fontSize: '24px', 
            background: 'var(--accent-pink)', 
            color: 'white',
            transform: 'scale(1.2)'
          }}
        >
          YES!
        </button>
        
        <div style={{ position: 'relative' }}>
          <button 
            ref={noBtnRef}
            className="pixel-btn" 
            onMouseEnter={handleNoHover}
            onClick={handleNoClick}
            style={{ 
              position: 'relative',
              left: `${noPosition.x}px`,
              top: `${noPosition.y}px`,
              transition: 'all 0.2s ease-out'
            }}
          >
            NO 
          </button>
        </div>
      </div>
    </div>
  );
};
