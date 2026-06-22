import React from 'react';

interface PixelWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const PixelWindow: React.FC<PixelWindowProps> = ({ title, children, className = '' }) => {
  return (
    <div className={`pixel-window ${className}`}>
      <div className="window-header">
        <span>{title}</span>
        <div className="buttons">
          <span className="window-button" title="Minimize">_</span>
          <span className="window-button" title="Maximize">□</span>
          <span className="window-button" title="Close" style={{ fontWeight: 'bold' }}>X</span>
        </div>
      </div>
      <div className="window-content">
        {children}
      </div>
    </div>
  );
};
