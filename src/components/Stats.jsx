import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { BarChart3 } from "lucide-react";
import Countdown from "../sections/Countdown";

const stats = [
  { end: 20, suffix: "+", label: "Expert Speakers" },
  { end: 10, suffix: "+", label: "Countries" },
  { end: 3, suffix: "", label: "Conference Days" },
  { end: 500, suffix: "+", label: "Participants" },
];

function AnimatedValue({ end, suffix, active }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return undefined;

    const duration = 2200;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setValue(Math.round(end * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, end]);

  return `${value}${suffix}`;
}

function StatCell({ end, suffix, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className="mx-cell">
      <span className="mx-num mx-num--stat">
        <AnimatedValue end={end} suffix={suffix} active={inView} />
      </span>
      <span className="mx-lbl">{label}</span>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="metrics-band" aria-label="Conference highlights">
      <div className="metrics-shell">
        <div className="metrics-row">
          <Countdown />

          <div className="metrics-vsep" aria-hidden="true" />

          <div className="metrics-panel">
            <p className="metrics-panel-title">
              <span className="metrics-hourglass" aria-hidden="true">
                <BarChart3 size={15} strokeWidth={2} />
              </span>
              Conference Highlights
            </p>

            <div className="mx-grid">
              {stats.map((item) => (
                <StatCell key={item.label} {...item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
