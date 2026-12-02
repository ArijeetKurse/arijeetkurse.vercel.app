# Project memory

## Product intent & audience

- Personal portfolio for Arijeet Kurse: AI security researcher, Python developer, aspiring AI governance researcher.
- Third-year B.Tech CSE student at Vishwakarma University, Pune, India.
- Target audience: research collaborators, fellowship/internship reviewers, academic peers.
- First author of IEEE-format paper on AI-based phishing detection and Indian IP law (co-authored with Aman Sharma, Vaishanavi Baheti, Zainulabeddin Syed).

## Brand personality & voice

- Terminal / security-research aesthetic: clean, minimal, credible, not generic.
- Factual and honest — explicit honesty note that the phishing paper is conceptual (no detector built, no performance measured). Do not invent metrics, testimonials, or features.
- Approachable but academic tone.

## Visual design & UX direction

- Dark theme by default with light/dark toggle (persisted).
- Colors: near-black background `#0d1117`, green accent `#2EA043`, soft grey text.
- Fonts: Inter for body; JetBrains Mono for headings, labels, code accents.
- Subtle animated grid background; fade/slide-in on scroll; hover effects on cards.
- Sticky navbar with active-section highlighting, section links, and "Download Resume" button.
- Scroll progress bar at top.
- Section headings styled as `// 01 — About` numbered labels.
- Mobile-first, fully responsive; keyboard navigation; respects `prefers-reduced-motion`.
- Single-page app with smooth-scroll navigation between sections.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind + shadcn/ui + Lucide icons + Framer Motion (installed).
- All editable content centralized in `src/lib/data.ts` (projects, skills, certifications, socials, paper info).
- Contact form uses `mailto:` — no backend; placeholder email `arijeet.kurse@example.com` needs replacement.
- Research paper opens in a modal PDF viewer; "Download PDF" also available.
- Certificates displayed as thumbnails and open in a lightbox on click.
- Skills shown as animated chips with no fake percentage bars.
- SecureFS is the featured/larger project card.
- Interactive EEI pipeline diagram: Passive URL check → Reputation query → Isolated retrieval → Model/review; each stage reveals "Reason to proceed" / "Control and record"; outcomes Allow / Warn / Analyst review.
- Typing animation cycles: "AI Security Researcher", "Python Developer", "Aspiring AI Governance Researcher".
- Hero chips: "Currently building: PRiority AI" and "Learning Rust".
- Favicon: "AK" letters.
- SEO title: "Arijeet Kurse — AI Security Researcher & Developer".
- Footer: "© 2026 Arijeet Kurse".

## Open questions & assumptions

- Placeholder email in `data.ts` must be replaced with real address.
- Missing assets to add to `public/` (filenames noted in `data.ts` comments): resume PDF, research paper PDF, Java Fundamentals certificate, Energy Literacy certificate.
- React JS, Data Processing, and Power BI certificate files already present and mapped.
- Future-dated certifications (Mar 2026 / Apr 2026) are per user spec, not errors.