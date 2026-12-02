import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ScrollProgress, Navbar } from '@/components/site/Navbar';
import { Hero } from '@/components/site/Hero';
import { About } from '@/components/site/About';
import { Research } from '@/components/site/Research';
import { Projects } from '@/components/site/Projects';
import { Skills } from '@/components/site/Skills';
import { Certifications } from '@/components/site/Certifications';
import { Contact } from '@/components/site/Contact';
import { PaperViewer } from '@/components/site/PaperViewer';

function App() {
  const [paperOpen, setPaperOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Research onOpenPaper={() => setPaperOpen(true)} />
          <Projects />
          <Skills />
          <Certifications />
          <Contact />
        </main>
        <PaperViewer open={paperOpen} onOpenChange={setPaperOpen} />
      </div>
    </MotionConfig>
  );
}

export default App;
