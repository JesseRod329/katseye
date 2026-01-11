'use client';

export default function Marquee() {
  const news = [
    "BEAUTIFUL CHAOS TOUR 2025",
    "GRAMMY NOMINATED - BEST NEW ARTIST",
    "NEW SINGLE 'GABRIELA' OUT NOW",
    "FENDI x KATSEYE COLLAB",
    "GLOSSIER LIP GLAZE COLLECTION",
    "VMAs PUSH PERFORMANCE OF THE YEAR",
  ];

  return (
    <div className="w-full overflow-hidden py-3 rainbow-border bg-black/50 backdrop-blur-sm">
      <div className="flex whitespace-nowrap marquee-content">
        {[...news, ...news].map((item, index) => (
          <span key={index} className="mx-8 inline-flex items-center gap-3">
            <span
              className="text-lg font-bold tracking-wider"
              style={{
                fontFamily: "'Passion One', sans-serif",
                background: 'linear-gradient(90deg, #FF69B4, #00BFFF, #FFD700)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {item}
            </span>
            <svg
              className="w-5 h-5 sparkle"
              viewBox="0 0 24 24"
              fill="#FF69B4"
            >
              <path d="M12 2L14.09 8.26L20.18 9.27L15.54 13.14L16.82 19.02L12 16.5L7.18 19.02L8.46 13.14L3.82 9.27L9.91 8.26L12 2Z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
