import { ExternalLink } from 'lucide-react';
import { paper } from '@/lib/data';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

export function PaperViewer({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[90vh] p-0 overflow-hidden bg-popover flex flex-col">
        <DialogHeader className="px-6 py-4 border-b border-border shrink-0 flex-row items-center justify-between space-y-0">
          <div className="min-w-0 pr-4">
            <DialogTitle className="font-mono text-sm leading-snug">{paper.title}</DialogTitle>
            <DialogDescription className="text-xs">Research paper · IEEE format · 6 pages</DialogDescription>
          </div>
          <Button asChild variant="outline" size="sm" className="font-mono shrink-0">
            <a href={paper.pdf} target="_blank" rel="noreferrer">
              <ExternalLink className="mr-2 h-3.5 w-3.5" /> New tab
            </a>
          </Button>
        </DialogHeader>
        <iframe src={paper.pdf} title="Research paper PDF" className="flex-1 w-full bg-secondary/30" />
      </DialogContent>
    </Dialog>
  );
}
