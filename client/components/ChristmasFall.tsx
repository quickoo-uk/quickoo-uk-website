import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

// Festive "falling decorations" shown for 5 seconds when someone opens the site.
// Runs once per page load (this component sits outside <Routes>), never blocks
// clicks, and switches itself off automatically after 29 December 2026.

const LAST_DAY_END = Date.UTC(2026, 11, 30, 0, 0, 0); // end of 29 Dec 2026 (UK time = GMT)
const SHOW_MS = 5000;
const ITEMS = ["⭐", "🌟", "🍬", "🍭", "🍒", "❄️", "🎁", "🎄", "🔔", "❄️", "⭐", "🍒"];
const COUNT = 42;

// The admin panel and the Google Ads landing funnel stay free of decorations.
const EXCLUDED_PREFIXES = ["/admin-panel", "/lp/"];

const isFestiveSeason = () => Date.now() < LAST_DAY_END;

export const ChristmasFall = () => {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined" || !isFestiveSeason()) return false;
    if (EXCLUDED_PREFIXES.some((p) => pathname.startsWith(p))) return false;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
    return true;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), SHOW_MS);
    return () => window.clearTimeout(timer);
  }, [visible]);

  const pieces = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => ({
        id: i,
        char: ITEMS[i % ITEMS.length],
        left: Math.random() * 100,
        size: 24 + Math.random() * 22,
        delay: Math.random() * 1.8,
        duration: 2.4 + Math.random() * 1.2,
        drift: (Math.random() - 0.5) * 120,
        spin: (Math.random() - 0.5) * 540,
      })),
    [],
  );

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      <style>{`
        @keyframes quickoo-xmas-fall {
          0%   { transform: translate3d(0, -12vh, 0) rotate(0deg); opacity: 0; }
          10%  { opacity: 1; }
          85%  { opacity: 1; }
          100% { transform: translate3d(var(--drift), 108vh, 0) rotate(var(--spin)); opacity: 0; }
        }
      `}</style>
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]"
          style={
            {
              left: `${p.left}%`,
              fontSize: `${p.size}px`,
              animation: `quickoo-xmas-fall ${p.duration}s ease-in ${p.delay}s both`,
              "--drift": `${p.drift}px`,
              "--spin": `${p.spin}deg`,
            } as React.CSSProperties
          }
        >
          {p.char}
        </span>
      ))}
    </div>
  );
};
