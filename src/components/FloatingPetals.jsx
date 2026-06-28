import { useMemo } from 'react';

const EMOJIS = ['🌸', '🌿', '🌼'];

export default function FloatingPetals({ count = 18 }) {
  const petals = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      emoji: EMOJIS[i % EMOJIS.length],
      left: `${(i * 5.5 + 2) % 100}%`,
      size: 16 + (i * 7) % 22,
      duration: `${14 + (i * 3.7) % 16}s`,
      delay: `${(i * 2.1) % 12}s`,
    }));
  }, [count]);

  return (
    <div
      style={{
        pointerEvents: 'none',
        position: 'fixed',
        inset: 0,
        zIndex: 10,
        overflow: 'hidden',
      }}
    >
      {petals.map(p => (
        <span
          key={p.id}
          className="animate-float-petal"
          style={{
            position: 'absolute',
            left: p.left,
            top: '-10vh',
            fontSize: p.size,
            animationDuration: p.duration,
            animationDelay: p.delay,
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
