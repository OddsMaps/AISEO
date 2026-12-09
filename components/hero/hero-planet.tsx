import { engines } from "@/lib/config";
import { EngineGlyph } from "./engine-glyph";

/**
 * The hero's centerpiece: a molten-orange planet rising over the fold, with the
 * real logos of the AI engines we track orbiting it on a tilted 3D ring.
 * Pure CSS (no JS), server-rendered, decorative.
 */
// Deterministic ember layout (server and client render the same markup).
const EMBERS = Array.from({ length: 22 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  d: 6 + ((i * 7) % 9),
  delay: -((i * 1.7) % 12),
  s: 2 + (i % 3),
}));

export function HeroPlanet() {
  return (
    <div aria-hidden className="planet-stage">
      <div className="planet-halo" />
      <div className="embers">
        {EMBERS.map((e, i) => (
          <span key={i} style={{ left: `${e.x}%`, width: e.s, height: e.s, animationDuration: `${e.d}s`, animationDelay: `${e.delay}s` } as React.CSSProperties} />
        ))}
      </div>
      <div className="planet">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative, CSS-sized background art */}
        <img src="/art/planet.webp" alt="" className="planet-art" fetchPriority="high" />
        <div className="planet-shade" />
      </div>
      <div className="planet-fade" />
      <div className="orbit">
        <div className="orbit-ring">
          <div className="orbit-path" />
          {engines.map((e, i) => (
            <div key={e} className="orbit-item" style={{ "--a": `${(360 / engines.length) * i}deg`, "--p": i / engines.length } as React.CSSProperties}>
              <div className="orbit-spin">
                <div className="orbit-face">
                  <EngineGlyph engine={e} className="size-5" />
                  <span>{e}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
