import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown, ExternalLink, FileText } from 'lucide-react';
import { certificates, type Certificate } from '@/lib/data';
import { EDITORIAL_EASE } from '@/lib/motion';
import { SectionHeading, StaggerContainer, StaggerItem, FadeIn } from './Section';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

export function Certifications() {
  const [openCert, setOpenCert] = useState<Certificate | null>(null);
  const [showMore, setShowMore] = useState(false);
  const reduce = useReducedMotion();

  const featuredCerts = certificates.filter((c) => c.featured);
  const moreCerts = certificates.filter((c) => !c.featured);

  return (
    <section id="certifications" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading index="05" title="Certifications" />

        <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
          {featuredCerts.map((certificate) => (
            <StaggerItem key={certificate.file}>
              <CertificateCard certificate={certificate} onSelect={setOpenCert} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {moreCerts.length > 0 && (
          <FadeIn delay={0.1} className="mt-8">
            <div className="flex items-center justify-center">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowMore((prev) => !prev)}
                aria-expanded={showMore}
                aria-controls="more-certifications"
                className="font-mono text-xs border-primary/40 hover:bg-primary/10 hover:text-primary"
              >
                {showMore ? 'Hide additional certifications' : `More certifications (${moreCerts.length})`}
                <ChevronDown
                  className={`ml-2 h-4 w-4 transition-transform duration-300 ${showMore ? 'rotate-180' : ''}`}
                />
              </Button>
            </div>

            <AnimatePresence initial={false}>
              {showMore && (
                <motion.div
                  id="more-certifications"
                  initial={reduce ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={reduce ? undefined : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {moreCerts.map((certificate, index) => (
                      <motion.div
                        key={certificate.file}
                        initial={reduce ? false : { opacity: 0, y: 14, filter: 'blur(4px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25), ease: EDITORIAL_EASE }}
                      >
                        <CertificateCard certificate={certificate} onSelect={setOpenCert} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </FadeIn>
        )}

        <Dialog open={openCert !== null} onOpenChange={(open) => !open && setOpenCert(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto bg-popover">
            {openCert && (
              <>
                <DialogHeader>
                  <DialogTitle className="font-mono text-left">{openCert.title}</DialogTitle>
                  <DialogDescription className="text-left">
                    {openCert.issuer ?? 'Credential file'}
                    {openCert.date ? ` · ${openCert.date}` : ''}
                  </DialogDescription>
                </DialogHeader>
                <div className="rounded-md border border-border bg-secondary/40 overflow-hidden">
                  {openCert.type === 'image' ? (
                    <img src={openCert.file} alt={openCert.title} className="block max-h-[65vh] w-full object-contain" />
                  ) : (
                    <iframe src={openCert.file} title={openCert.title} className="h-[65vh] w-full" />
                  )}
                </div>
                <a
                  href={openCert.file}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline"
                >
                  Open file in a new tab <ExternalLink className="h-4 w-4" />
                </a>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}

function CertificateCard({
  certificate,
  onSelect,
}: {
  certificate: Certificate;
  onSelect: (cert: Certificate) => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(certificate)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(certificate);
        }
      }}
      aria-label={`View ${certificate.title}`}
      className="h-full cursor-pointer rounded-lg focus-visible:outline-none"
    >
      <Card className="h-full group hover:border-primary/50 hover:-translate-y-1 hover:shadow-[0_10px_30px_-12px] hover:shadow-primary/25 transition-all duration-200 flex flex-col">
        <CredentialPreview certificate={certificate} />
        <CardContent className="p-4 sm:p-5 flex-1 flex flex-col">
          {certificate.tag && (
            <Badge variant="outline" className="w-fit mb-2 font-mono text-[10px] border-primary/40 text-primary">
              {certificate.tag}
            </Badge>
          )}
          <p className="font-mono text-sm font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
            {certificate.title}
          </p>
          {certificate.issuer && <p className="mt-2 text-xs sm:text-sm text-muted-foreground">{certificate.issuer}</p>}
          {certificate.date && (
            <p className="mt-auto pt-2 font-mono text-xs text-muted-foreground/70">{certificate.date}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function CredentialPreview({ certificate }: { certificate: Certificate }) {
  if (certificate.type === 'image') {
    return (
      <div className="aspect-[4/3] bg-secondary/60 border-b border-border overflow-hidden">
        <img
          src={certificate.file}
          alt={`${certificate.title} thumbnail`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-secondary/60">
      <iframe
        src={`${certificate.file}#page=1&toolbar=0&navpanes=0&scrollbar=0`}
        title={`${certificate.title} preview`}
        tabIndex={-1}
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full bg-white"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-background/90 px-3 py-2 backdrop-blur-sm">
        <FileText className="h-4 w-4 text-primary" />
        <span className="font-mono text-[11px] text-muted-foreground">PDF credential</span>
      </div>
    </div>
  );
}
