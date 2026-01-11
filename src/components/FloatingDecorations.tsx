'use client';

import { useEffect, useState } from 'react';

interface Decoration {
  id: number;
  type: 'star' | 'butterfly' | 'heart' | 'sparkle';
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

const colors = ['#FF69B4', '#00BFFF', '#FFD700', '#9B30FF', '#32CD32', '#EC4899', '#8B5CF6'];

export default function FloatingDecorations() {
  const [decorations, setDecorations] = useState<Decoration[]>([]);

  useEffect(() => {
    const items: Decoration[] = [];

    // Generate random decorations
    for (let i = 0; i < 30; i++) {
      items.push({
        id: i,
        type: ['star', 'butterfly', 'heart', 'sparkle'][Math.floor(Math.random() * 4)] as Decoration['type'],
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 30 + 15,
        delay: Math.random() * 5,
        duration: Math.random() * 3 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    setDecorations(items);
  }, []);

  const renderDecoration = (dec: Decoration) => {
    switch (dec.type) {
      case 'star':
        return (
          <svg viewBox="0 0 24 24" fill={dec.color}>
            <path d="M12 2L14.09 8.26L20.18 9.27L15.54 13.14L16.82 19.02L12 16.5L7.18 19.02L8.46 13.14L3.82 9.27L9.91 8.26L12 2Z" />
          </svg>
        );
      case 'butterfly':
        return (
          <svg viewBox="0 0 24 24" fill={dec.color}>
            <path d="M12 12c-2-2.5-6-5-8-3s0 6 3 8c-3 2-5 6-3 8s5.5-0.5 8-3c2.5 2.5 6 5 8 3s0-6-3-8c3-2 5-6 3-8s-5.5 0.5-8 3z" />
          </svg>
        );
      case 'heart':
        return (
          <svg viewBox="0 0 24 24" fill={dec.color}>
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        );
      case 'sparkle':
        return (
          <svg viewBox="0 0 24 24" fill={dec.color}>
            <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z" />
          </svg>
        );
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {decorations.map((dec) => (
        <div
          key={dec.id}
          className="absolute"
          style={{
            left: `${dec.x}%`,
            top: `${dec.y}%`,
            width: dec.size,
            height: dec.size,
            animation: `float ${dec.duration}s ease-in-out infinite`,
            animationDelay: `${dec.delay}s`,
            filter: 'drop-shadow(0 0 5px currentColor)',
            opacity: 0.7,
          }}
        >
          {renderDecoration(dec)}
        </div>
      ))}
    </div>
  );
}
