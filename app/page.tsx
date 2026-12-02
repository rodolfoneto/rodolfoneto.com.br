import type { CSSProperties } from "react";

// Deterministic pseudo-random so the dust is identical on every render.
function rand(seed: number) {
  const x = Math.sin(seed * 9301.17 + 49297.31) * 233280;
  return x - Math.floor(x);
}

const dust = Array.from({ length: 48 }, (_, i) => ({
  left: rand(i + 1) * 100,
  size: 1 + rand(i + 101) * 2.6,
  duration: 14 + rand(i + 201) * 18,
  delay: -rand(i + 301) * 30,
  drift: (rand(i + 401) - 0.5) * 120,
  opacity: 0.25 + rand(i + 501) * 0.6,
}));

export default function Home() {
  return (
    <main className="stage">
      <div className="glow" aria-hidden />
      <div className="rays" aria-hidden />

      <div className="dust" aria-hidden>
        {dust.map((d, i) => (
          <span
            key={i}
            style={
              {
                left: `${d.left}%`,
                width: `${d.size}px`,
                height: `${d.size}px`,
                animationDuration: `${d.duration}s`,
                animationDelay: `${d.delay}s`,
                "--drift": `${d.drift}px`,
                "--o": d.opacity,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <h1 className="motto">
        <span className="ornament" aria-hidden>
          <i />
          <b />
          <i />
        </span>
        <span className="silence">Silence</span>
        <span className="is">is</span>
        <span className="golden">Golden</span>
        <span className="ornament ornament--bottom" aria-hidden>
          <i />
          <b />
          <i />
        </span>
      </h1>

      <div className="grain" aria-hidden />
      <div className="vignette" aria-hidden />
    </main>
  );
}
