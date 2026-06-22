import React, { useEffect, useState } from 'react';

export const FloatingHearts: React.FC = () => {
  const [hearts, setHearts] = useState<{id: number, left: number, delay: number, size: number}[]>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // 0 to 100vw
      delay: Math.random() * 10, // 0 to 10s animation delay
      size: Math.random() * 20 + 10 // 10px to 30px
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="heart-bg">
      {hearts.map(heart => (
        <div 
          key={heart.id} 
          className="heart-particle"
          style={{
            left: `${heart.left}vw`,
            animationDelay: `${heart.delay}s`,
            fontSize: `${heart.size}px`
          }}
        >
          {Math.random() > 0.5 ? '💖' : '✨'}
        </div>
      ))}
    </div>
  );
};
