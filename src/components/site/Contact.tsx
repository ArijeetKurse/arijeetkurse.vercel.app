import { useState } from 'react';
import { Github, Linkedin, Twitter, Mail, Send, Instagram } from 'lucide-react';
import { profile, faqs } from '@/lib/data';
import { SectionHeading, FadeIn } from './Section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${name || 'a visitor'}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading index="06" title="Contact" />
        <div className="grid gap-10 lg:grid-cols-2">
          <FadeIn>
            <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
              Open to research collaborations, fellowships and internships. If you work on AI security, evaluation or
              governance, I'd love to hear from you.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-6 inline-flex items-center gap-3 font-mono text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="h-4 w-4 text-primary" />
              {profile.email}
            </a>
            <div className="mt-6 flex items-center gap-4">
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
              <a
                href={profile.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <form onSubmit={submit} className="rounded-lg border border-border bg-card p-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="contact-name" className="font-mono text-xs text-muted-foreground">
                  Name
                </Label>
                <Input
                  id="contact-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email" className="font-mono text-xs text-muted-foreground">
                  Email
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-message" className="font-mono text-xs text-muted-foreground">
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What would you like to collaborate on?"
                  rows={5}
                  required
                />
              </div>
              <Button type="submit" className="w-full font-mono">
                <Send className="mr-2 h-4 w-4" /> Send message
              </Button>
              <p className="font-mono text-[11px] text-muted-foreground/70">
                Opens your email app with the message pre-filled.
              </p>
            </form>
          </FadeIn>
        </div>

        {/* Quick Answers for AEO / AIO / direct visitor clarity */}
        <FadeIn delay={0.15} className="mt-16">
          <div className="rounded-lg border border-border bg-card/70 p-6">
            <p className="font-mono text-xs text-primary mb-2">{'//'} quick_answers — overview &amp; FAQ</p>
            <h3 className="font-mono text-lg font-bold text-foreground mb-4">Frequently Asked Questions</h3>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((item, idx) => (
                <AccordionItem key={item.question} value={`faq-${idx}`} className="border-border/60">
                  <AccordionTrigger className="font-mono text-left text-sm hover:no-underline hover:text-primary">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </FadeIn>
      </div>

      <footer className="mt-20 border-t border-border/60 py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-xs text-muted-foreground">© 2026 Arijeet Kurse</p>
          <p className="font-mono text-xs text-muted-foreground/60">
            <span className="text-primary">$</span> exit 0
          </p>
        </div>
      </footer>
    </section>
  );
}
