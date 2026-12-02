import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { profile } from '@/lib/data';
import { SectionHeading, FadeIn, StaggerContainer, StaggerItem, ScrollParallax } from './Section';
import { Badge } from '@/components/ui/badge';

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setN(value);
      return;
    }
    const dur = 900;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className="font-mono text-3xl sm:text-4xl font-bold text-primary">
      {n}
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading index="01" title="About" />
        <div className="grid gap-10 lg:grid-cols-5">
          <FadeIn className="lg:col-span-3">
            <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">{profile.bio}</p>
            <div className="mt-8">
              <p className="font-mono text-sm text-foreground mb-3">Research interests</p>
              <StaggerContainer className="flex flex-wrap gap-2" stagger={0.05}>
                {profile.interests.map((i) => (
                  <StaggerItem key={i}>
                    <Badge
                      variant="secondary"
                      className="font-mono text-xs px-3 py-1.5 hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                    >
                      {i}
                    </Badge>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </FadeIn>

          <ScrollParallax offset={14} className="lg:col-span-2">
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4" stagger={0.08}>
              {profile.stats.map((s) => (
                <StaggerItem key={s.label}>
                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-lg border border-border bg-card p-5 hover:border-primary/40 hover:shadow-[0_8px_24px_-14px_hsl(var(--primary)/0.35)] transition-colors"
                  >
                    <CountUp value={s.value} />
                    <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </ScrollParallax>
        </div>
      </div>
    </section>
  );
}
