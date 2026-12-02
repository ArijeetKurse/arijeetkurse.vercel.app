import { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, AlertTriangle, FileText, Download, Eye, ShieldCheck, UserCheck } from 'lucide-react';
import { paper } from '@/lib/data';
import { EDITORIAL_EASE } from '@/lib/motion';
import { SectionHeading, FadeIn, StaggerContainer, StaggerItem } from './Section';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const actionIcons = [ShieldCheck, Eye, UserCheck];

export function Research({ onOpenPaper }: { onOpenPaper: () => void }) {
  const [selected, setSelected] = useState(0);
  const stage = paper.stages[selected];
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.35'],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  return (
    <section ref={sectionRef} id="research" className="scroll-mt-20 py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/[0.03] pointer-events-none" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div
          aria-hidden="true"
          className="hidden xl:block absolute -left-4 top-28 bottom-12 w-px bg-border/60"
        >
          <motion.div
            style={reduce ? undefined : { scaleY: lineScaleY }}
            className="h-full w-full origin-top bg-gradient-to-b from-primary via-primary to-primary/20"
          />
        </div>

        <SectionHeading index="02" title="Research" />

        {/* Paper card */}
        <FadeIn>
          <Card className="border-primary/30 bg-card/85 backdrop-blur-sm hover:border-primary/50 transition-colors">
            <CardContent className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Badge className="font-mono text-xs bg-primary/15 text-primary hover:bg-primary/15">First author</Badge>
                {paper.meta.map((m) => (
                  <span key={m} className="font-mono text-xs text-muted-foreground">
                    {m}
                  </span>
                ))}
              </div>
              <h3 className="font-mono text-lg sm:text-2xl font-bold leading-snug text-foreground">{paper.title}</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">{paper.summary}</p>

              <div className="mt-5 rounded-md border border-amber-500/40 bg-amber-500/10 px-4 py-3 flex items-start gap-3">
                <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0 text-amber-500" />
                <p className="text-sm text-amber-600 dark:text-amber-400">{paper.honesty}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button onClick={onOpenPaper} className="font-mono">
                  <FileText className="mr-2 h-4 w-4" /> Read the Paper
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="font-mono border-primary/40 hover:bg-primary/10 hover:text-primary"
                >
                  <a href={paper.pdf} download>
                    <Download className="mr-2 h-4 w-4" /> Download PDF
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* EEI pipeline */}
        <FadeIn delay={0.08} className="mt-16">
          <p className="font-mono text-sm text-muted-foreground mb-6">
            <span className="text-primary">const</span> pipeline = <span className="text-primary">EEI</span>() — click a
            stage to inspect it
          </p>
          <div className="flex flex-col lg:flex-row items-stretch gap-2 lg:gap-0" role="tablist" aria-label="EEI pipeline stages">
            {paper.stages.map((s, i) => (
              <div key={s.id} className="flex flex-col lg:flex-row items-stretch flex-1">
                <button
                  role="tab"
                  aria-selected={selected === i}
                  onClick={() => setSelected(i)}
                  className={`flex-1 rounded-lg lg:rounded-none border px-4 py-4 text-left font-mono text-sm transition-all duration-200 ${
                    selected === i
                      ? 'border-primary bg-primary/10 text-primary shadow-[0_0_20px_-6px] shadow-primary/40'
                      : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                  } lg:first:rounded-l-lg lg:last:rounded-r-lg`}
                >
                  <span className="block text-xs opacity-60 mb-1">stage_{i + 1}</span>
                  {s.name}
                </button>
                {i < paper.stages.length - 1 && (
                  <div className="flex items-center justify-center py-1 lg:py-0 lg:px-1">
                    <ArrowRight className="h-4 w-4 text-primary rotate-90 lg:rotate-0" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={stage.id}
              initial={reduce ? false : { opacity: 0, y: 12, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="mt-4 grid gap-4 sm:grid-cols-2"
            >
              <Card className="border-border">
                <CardContent className="p-5">
                  <p className="font-mono text-xs text-primary mb-2">reason_to_proceed()</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{stage.reason}</p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-5">
                  <p className="font-mono text-xs text-primary mb-2">control_and_record()</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{stage.control}</p>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </FadeIn>

        {/* Decisions row */}
        <FadeIn delay={0.12} className="mt-10">
          <p className="font-mono text-sm text-muted-foreground mb-4">possible outcomes</p>
          <StaggerContainer className="grid gap-4 sm:grid-cols-3" stagger={0.07}>
            {paper.actions.map((a, i) => {
              const Icon = actionIcons[i];
              return (
                <StaggerItem key={a.name}>
                  <Card className="h-full hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-200">
                    <CardContent className="p-5 flex items-start gap-3">
                      <Icon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p className="font-mono text-sm font-bold text-foreground">{a.name}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{a.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </FadeIn>

        {/* Key points */}
        <StaggerContainer className="mt-10 grid gap-4 sm:grid-cols-3" stagger={0.07}>
          {paper.keyPoints.map((k) => (
            <StaggerItem key={k.title}>
              <Card className="h-full hover:border-primary/40 hover:-translate-y-1 transition-all duration-200">
                <CardContent className="p-5">
                  <p className="font-mono text-sm font-bold text-primary">{k.title}</p>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{k.desc}</p>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
