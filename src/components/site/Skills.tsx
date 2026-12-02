import { skillGroups } from '@/lib/data';
import { SectionHeading, StaggerContainer, StaggerItem } from './Section';
import { Badge } from '@/components/ui/badge';

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading index="04" title="Skills" />
        <StaggerContainer className="grid gap-6 sm:grid-cols-2" stagger={0.08}>
          {skillGroups.map((g) => (
            <StaggerItem key={g.title}>
              <div className="h-full rounded-lg border border-border bg-card p-5 hover:border-primary/35 hover:shadow-[0_8px_28px_-14px_hsl(var(--primary)/0.28)] transition-all duration-200">
                <p className="font-mono text-sm text-primary mb-4">
                  <span className="opacity-50">$</span> {g.title.toLowerCase().replace(/ & | and /g, '_')}
                </p>
                <div className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <Badge
                      key={s}
                      variant="secondary"
                      className="font-mono text-xs px-3 py-1.5 hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                    >
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
