'use client';

import { useEffect, useState } from 'react';

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

const colors = ['#FF69B4', '#00BFFF', '#FFD700', '#9B30FF', '#32CD32', '#FF1493'];

export default function SparklesCursor() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    let sparkleId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      // Create new sparkle at cursor position
      const newSparkle: Sparkle = {
        id: sparkleId++,
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 15 + 10,
        color: colors[Math.floor(Math.random() * colors.length)],
      };

      setSparkles((prev) => [...prev.slice(-20), newSparkle]);
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Cleanup old sparkles
    const cleanup = setInterval(() => {
      setSparkles((prev) => prev.slice(-15));
    }, 100);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(cleanup);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9998]">
      {sparkles.map((sparkle, index) => (
        <svg
          key={sparkle.id}
          className="absolute"
          style={{
            left: sparkle.x - sparkle.size / 2,
            top: sparkle.y - sparkle.size / 2,
            width: sparkle.size,
            height: sparkle.size,
            opacity: 1 - index * 0.05,
            transform: `scale(${1 - index * 0.03}) rotate(${index * 15}deg)`,
            transition: 'opacity 0.3s, transform 0.3s',
          }}
          viewBox="0 0 24 24"
          fill={sparkle.color}
        >
          <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z" />
        </svg>
      ))}
    </div>
  );
}
