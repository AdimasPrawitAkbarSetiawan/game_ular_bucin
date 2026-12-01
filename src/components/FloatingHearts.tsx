import React from 'react';

const HEARTS = [
  { left: '6%', size: 18, delay: '0s', duration: '11s', opacity: 0.35, color: '#fb7185' },
  { left: '16%', size: 14, delay: '2.5s', duration: '13s', opacity: 0.28, color: '#f472b6' },
  { left: '28%', size: 22, delay: '4s', duration: '12s', opacity: 0.25, color: '#fda4af' },
  { left: '42%', size: 16, delay: '1.2s', duration: '14s', opacity: 0.3, color: '#f43f5e' },
  { left: '56%', size: 20, delay: '6s', duration: '11.5s', opacity: 0.25, color: '#c084fc' },
  { left: '68%', size: 15, delay: '3.2s', duration: '12.5s', opacity: 0.32, color: '#fb7185' },
  { left: '80%', size: 24, delay: '0.8s', duration: '13.5s', opacity: 0.22, color: '#f472b6' },
  { left: '91%', size: 17, delay: '5s', duration: '10.5s', opacity: 0.3, color: '#fda4af' },
];

export const FloatingHearts: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {HEARTS.map((h, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="absolute bottom-0 animate-float-heart"
          style={{
            left: h.left,
            width: h.size,
            height: h.size,
            animationDelay: h.delay,
            animationDuration: h.duration,
            opacity: h.opacity,
            fill: h.color,
          }}
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ))}
    </div>
  );
};
