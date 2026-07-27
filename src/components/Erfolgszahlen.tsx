import React, { useState, useEffect, useRef } from 'react';
import { SUCCESS_NUMBERS } from '../data/kanzleiData';

export const Erfolgszahlen: React.FC = () => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<number[]>(SUCCESS_NUMBERS.map(() => 0));
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    const duration = 2000; // ms
    const steps = 60;
    const intervalTime = duration / steps;

    let stepCount = 0;
    const timer = setInterval(() => {
      stepCount++;
      const progress = stepCount / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounts(
        SUCCESS_NUMBERS.map((item) =>
          Math.min(item.value, Math.floor(item.value * easeOut))
        )
      );

      if (stepCount >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="py-20 bg-[#1B1B1B] text-white border-b border-[#B89B5E]/20">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-[#B89B5E]/20">
          {SUCCESS_NUMBERS.map((item, idx) => (
            <div key={idx} className="pt-6 md:pt-0 px-4">
              <div className="font-serif-luxury text-5xl sm:text-6xl lg:text-7xl font-light text-[#B89B5E] mb-2 tracking-tight">
                {counts[idx].toLocaleString('de-DE')}
                {item.suffix}
              </div>
              <p className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-gray-300">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
