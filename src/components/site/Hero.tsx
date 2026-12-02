import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Github, Linkedin, Twitter, FileDown, FolderCode, FlaskConical, ArrowDown } from 'lucide-react';
import { profile } from '@/lib/data';
import { EDITORIAL_EASE } from '@/lib/motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const roles = profile.roles;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const gridOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-[92vh] flex items-center pt-16 overflow-hidden"
    >
      <motion.div
        style={reduce ? undefined : { y: gridY, opacity: gridOpacity }}
        className="absolute inset-0 grid-bg grid-animated"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-primary/[0.08] blur-[120px]"
        aria-hidden="true"
      />

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative mx-auto max-w-6xl px-4 sm:px-6 py-20 w-full"
      >
        <motion.p
          initial={reduce ? false : { opacity: 0, filter: 'blur(4px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="font-mono text-primary text-sm mb-4"
        >
          {'$'} whoami
        </motion.p>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 20, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
          className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground"
        >
          Arijeet Kurse
        </motion.h1>

        <TypingLine />

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.6, delay: 0.35, ease: EDITORIAL_EASE }}
          className="mt-6 max-w-2xl text-muted-foreground text-base sm:text-lg leading-relaxed"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.48, ease: EDITORIAL_EASE }}
          className="mt-6 flex flex-wrap gap-2"
        >
          {profile.chips.map((chip) => (
            <Badge key={chip} variant="outline" className="font-mono text-xs border-primary/40 text-primary">
              {chip}
            </Badge>
          ))}
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: EDITORIAL_EASE }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <Button asChild size="lg" className="font-mono">
            <a href="#research">
              <FlaskConical className="mr-2 h-4 w-4" /> View Research
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="font-mono border-primary/40 hover:bg-primary/10 hover:text-primary"
          >
            <a href="#projects">
              <FolderCode className="mr-2 h-4 w-4" /> See Projects
            </a>
          </Button>
          <Button asChild size="lg" variant="ghost" className="font-mono text-muted-foreground hover:text-foreground">
            <a href={profile.resumePdf} download>
              <FileDown className="mr-2 h-4 w-4" /> Download Resume
            </a>
          </Button>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="mt-10 flex items-center gap-4"
        >
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href={profile.socials.x}
            target="_blank"
            rel="noreferrer"
            aria-label="X"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Twitter className="h-5 w-5" />
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        style={reduce ? undefined : { opacity: cueOpacity }}
        aria-label="Scroll to About section"
        className="hidden sm:inline-flex items-center gap-2 absolute bottom-7 left-1/2 -translate-x-1/2 font-mono text-xs text-muted-foreground/70 hover:text-primary transition-colors"
      >
        <span>scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </motion.a>
    </section>
  );
}

function TypingLine() {
  const reduce = useReducedMotion();
  const [index] = useTypingState(Boolean(reduce));

  if (reduce) {
    return <p className="mt-3 font-mono text-lg sm:text-xl text-primary">{roles[0]}</p>;
  }
  const current = roles[index % roles.length];
  return (
    <motion.p
      key={index}
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
      className="mt-3 font-mono text-lg sm:text-xl text-primary"
      aria-label={current}
    >
      {current}
      <span className="typing-caret text-primary ml-1">▍</span>
    </motion.p>
  );
}

function useTypingState(reduce: boolean) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setIndex((i) => i + 1), 3000);
    return () => clearInterval(t);
  }, [reduce]);
  return [index, setIndex] as const;
}
