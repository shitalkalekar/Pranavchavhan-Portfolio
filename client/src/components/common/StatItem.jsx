import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import './StatItem.css';

function formatStat(num, padTo, suffix) {
  const rounded = Math.round(num);
  const padded = padTo ? String(rounded).padStart(padTo, '0') : String(rounded);
  return `${padded}${suffix || ''}`;
}

export function StatItem({ value, suffix = '', padTo = 2, label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(() =>
    prefersReducedMotion ? value : 0,
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return undefined;
    }

    if (!isInView) return undefined;

    let frameId = 0;
    const duration = 1100;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out for a smooth deceleration near the final figure
      const eased = 1 - (1 - progress) ** 3;
      setDisplayValue(value * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReducedMotion, value]);

  return (
    <div ref={ref} className="stat-item">
      <span className="stat-item__value">
        {formatStat(displayValue, padTo, suffix)}
      </span>
      <span className="stat-item__label">{label}</span>
    </div>
  );
}
