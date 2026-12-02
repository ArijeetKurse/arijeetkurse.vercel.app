import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Github, ExternalLink, Star, ChevronDown } from 'lucide-react';
import { projects, profile } from '@/lib/data';
import { EDITORIAL_EASE } from '@/lib/motion';
import { SectionHeading, FadeIn, StaggerContainer, StaggerItem, ScrollParallax } from './Section';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function Projects() {
  const [showMoreRepos, setShowMoreRepos] = useState(false);
  const reduce = useReducedMotion();

  const featured = projects.find((p) => p.category === 'featured');
  const core = projects.filter((p) => p.category === 'core');
  const more = projects.filter((p) => p.category === 'more');

  return (
    <section id="projects" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading index="03" title="Projects" />

        {featured && (
          <ScrollParallax offset={12}>
            <FadeIn>
              <a
                href={featured.link}
                target="_blank"
                rel="noreferrer"
                className="block group rounded-lg border border-primary/40 bg-card overflow-hidden hover:shadow-[0_0_40px_-10px] hover:shadow-primary/30 hover:border-primary transition-all duration-300"
              >
                <div className="bg-primary/[0.06] border-b border-primary/20 px-6 py-3 flex items-center justify-between">
                  <span className="font-mono text-xs text-primary flex items-center gap-2">
                    <Star className="h-3.5 w-3.5 fill-primary" /> FEATURED
                  </span>
                  {featured.badge && <span className="font-mono text-xs text-muted-foreground">{featured.badge}</span>}
                </div>
                <CardContent className="p-6 sm:p-8">
                  <h3 className="font-mono text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {featured.name}
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed max-w-3xl">{featured.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {featured.tech.map((t) => (
                      <Badge key={t} variant="secondary" className="font-mono text-xs">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <p className="mt-5 font-mono text-sm text-primary flex items-center gap-2">
                    <Github className="h-4 w-4" /> github.com/ArijeetKurse/{featured.repoName}
                    <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                  </p>
                </CardContent>
              </a>
            </FadeIn>
          </ScrollParallax>
        )}

        <StaggerContainer className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {core.map((p) => (
            <StaggerItem key={p.repoName}>
              <ProjectCard project={p} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.08} className="mt-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {more.length > 0 && (
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowMoreRepos((prev) => !prev)}
                aria-expanded={showMoreRepos}
                aria-controls="more-repositories"
                className="font-mono text-xs border-primary/40 hover:bg-primary/10 hover:text-primary"
              >
                {showMoreRepos ? 'Hide additional repositories' : `More repositories (${more.length})`}
                <ChevronDown
                  className={`ml-2 h-4 w-4 transition-transform duration-300 ${showMoreRepos ? 'rotate-180' : ''}`}
                />
              </Button>
            )}
            <Button variant="ghost" asChild className="font-mono text-xs text-muted-foreground hover:text-primary">
              <a href={`${profile.socials.github}?tab=repositories`} target="_blank" rel="noreferrer">
                <Github className="mr-2 h-4 w-4" />
                View all {projects.length} repositories on GitHub
                <ExternalLink className="ml-1.5 h-3.5 w-3.5 opacity-60" />
              </a>
            </Button>
          </div>

          <AnimatePresence initial={false}>
            {showMoreRepos && (
              <motion.div
                id="more-repositories"
                initial={reduce ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={reduce ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                className="overflow-hidden"
              >
                <div className="pt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {more.map((p, index) => (
                    <motion.div
                      key={p.repoName}
                      initial={reduce ? false : { opacity: 0, y: 14, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25), ease: EDITORIAL_EASE }}
                    >
                      <ProjectCard project={p} />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </FadeIn>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <a href={project.link} target="_blank" rel="noreferrer" className="block h-full">
      <Card className="h-full group hover:border-primary/50 hover:-translate-y-1 hover:shadow-[0_10px_30px_-12px] hover:shadow-primary/25 transition-all duration-200">
        <CardContent className="p-5 flex flex-col h-full">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-mono font-bold text-foreground group-hover:text-primary transition-colors">
              {project.name}
            </h3>
            <Github className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{project.description}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <Badge key={t} variant="secondary" className="font-mono text-[11px]">
                {t}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </a>
  );
}
