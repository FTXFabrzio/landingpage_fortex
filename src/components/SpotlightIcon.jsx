import React, { useRef, useCallback } from 'react';
import '../styles/SpotlightIcon.css';

const SpotlightIcon = ({ children, className, spotlightColor = 'rgba(39, 117, 255, 0.28)' }) => {
  const iconRef = useRef(null);

  const handleMouseMove = useCallback((event) => {
    const icon = iconRef.current;
    if (!icon) return;
    const rect = icon.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    icon.style.setProperty('--mouse-x', `${x}px`);
    icon.style.setProperty('--mouse-y', `${y}px`);
  }, []);

  const handleMouseLeave = useCallback(() => {
    const icon = iconRef.current;
    if (!icon) return;
    icon.style.setProperty('--mouse-x', '50%');
    icon.style.setProperty('--mouse-y', '50%');
  }, []);

  const classes = ['spotlight-icon', className].filter(Boolean).join(' ');

  return (
    <span
      ref={iconRef}
      className={classes}
      style={{ '--spotlight-color': spotlightColor }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </span>
  );
};

export default SpotlightIcon;
