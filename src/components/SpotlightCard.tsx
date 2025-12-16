import React, { useRef, useCallback } from 'react';
import '../styles/SpotlightCard.css';

type SpotlightCardProps = {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string; // rgba string
};

const SpotlightCard: React.FC<SpotlightCardProps> = ({ children, className, spotlightColor = 'rgba(39, 117, 255, 0.35)' }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--mouse-x', '50%');
    card.style.setProperty('--mouse-y', '50%');
  }, []);

  const classes = ['spotlight-card', className].filter(Boolean).join(' ');

  return (
    <div
      ref={cardRef}
      className={classes}
      style={{ '--spotlight-color': spotlightColor } as React.CSSProperties}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
};

export default SpotlightCard;
