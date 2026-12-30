import React, { useEffect, useRef, useState } from 'react';
import type { MetricItem } from '@data/types';

interface MetricsCounterProps {
  metrics: MetricItem[];
}

export function MetricsCounter({ metrics }: MetricsCounterProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);
  const [counts, setCounts] = useState<number[]>(metrics.map(() => 0));

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const duration = 1400;
    const startTime = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setCounts(metrics.map((m) => Math.round(m.value * eased)));
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, metrics]);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-8 max-w-[1292px] mx-auto text-center"
    >
      {metrics.map((metric, idx) => (
        <div
          key={metric.id}
          className="flex flex-col items-center justify-center gap-2 md:gap-4 p-6 md:p-4 rounded-[20px] bg-[#f3f1ea] md:bg-transparent"
        >
          <div className="yum-h1 text-[#1d1d1f] font-semibold leading-[1.2] tracking-[-0.02em]">
            {counts[idx]}
            {metric.suffix}
          </div>
          <p className="text-[16px] font-medium text-[#444444] leading-[1.625] max-w-[355px] mx-auto">
            {metric.description}
          </p>
        </div>
      ))}
    </div>
  );
}
