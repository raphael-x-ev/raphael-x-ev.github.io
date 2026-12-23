const STARS = Array.from({ length: 92 }, (_, i) => {
  const jitter = (n: number) => {
    const value = Math.sin((i + 1) * n) * 43758.5453;
    return value - Math.floor(value);
  };

  return {
    cx: Math.round(jitter(12.9898) * 1200),
    cy: Math.round(jitter(78.233) * 640),
    r: Number((0.45 + jitter(37.719) * 1.1).toFixed(2)),
    opacity: Number((0.18 + jitter(94.673) * 0.62).toFixed(2)),
    aqua: jitter(45.164) > 0.78,
    twinkle: jitter(21.337) > 0.82,
    delay: Number((jitter(8.541) * 6).toFixed(2)),
  };
});

export function Starfield({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      {STARS.map((star, index) => (
        <circle
          key={index}
          cx={star.cx}
          cy={star.cy}
          r={star.r}
          fill={star.aqua ? "#8ceaef" : "#ece8de"}
          opacity={star.opacity}
          className={star.twinkle ? "animate-twinkle" : undefined}
          style={star.twinkle ? { animationDelay: `${star.delay}s` } : undefined}
        />
      ))}
    </svg>
  );
}
