import { useEffect, useRef } from 'react';
import { animate } from 'motion/react';

interface AnimatedNumberProps {
  value: number;
  format: (n: number) => string;
  className?: string;
}

/**
 * 60fps ref-driven number ticker: writes directly to textContent without calling
 * React setState on every animation frame (zero React re-render cost per frame).
 */
export function AnimatedNumber({ value, format, className = '' }: AnimatedNumberProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const currentRef = useRef<number>(value);
  const formatRef = useRef(format);
  formatRef.current = format;

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      currentRef.current = value;
      el.textContent = formatRef.current(value);
      return;
    }

    const controls = animate(currentRef.current, value, {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        currentRef.current = latest;
        if (spanRef.current) {
          spanRef.current.textContent = formatRef.current(latest);
        }
      },
    });

    return () => controls.stop();
  }, [value]);

  return (
    <span ref={spanRef} className={`tnum ${className}`}>
      {format(value)}
    </span>
  );
}
