import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Github, Sparkles } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import type { Project } from '../data/projects';

interface ProjectQuickModalProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ProjectQuickModal = ({ project, open, onOpenChange }: ProjectQuickModalProps) => {
  if (!project) return null;

  const writeup = project.writeup;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto chat-scrollbar bg-surface border-border p-0 gap-0">
        {/* Banner */}
        <div className="relative h-44 w-full overflow-hidden border-b border-border bg-muted">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-surface via-surface/35 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-3 left-6 flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-primary/15 border border-primary/30 text-[10px] font-mono uppercase tracking-wider text-primary backdrop-blur-md">
              {project.track}
            </span>
            {writeup && (
              <span
                className={`px-2.5 py-0.5 rounded-md border text-[10px] font-mono uppercase tracking-wider backdrop-blur-md ${
                  writeup.status === 'artifacts-published'
                    ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-500'
                    : 'bg-amber-500/15 border-amber-500/30 text-amber-500'
                }`}
              >
                {writeup.status === 'artifacts-published' ? 'Artifacts published' : 'Metrics pending'}
              </span>
            )}
          </div>
        </div>

        <div className="p-6 space-y-5 font-sans">
          <DialogHeader className="text-left space-y-2">
            <DialogTitle className="font-display text-xl sm:text-2xl font-bold text-foreground leading-snug pr-6">
              {project.title}
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
              {project.description}
            </DialogDescription>
          </DialogHeader>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-md bg-muted border border-border/70 text-[11px] font-mono text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          {writeup && (
            <div className="space-y-4 pt-2 border-t border-border">
              <div className="border-l-2 border-primary/50 pl-3.5">
                <p className="text-[11px] font-mono uppercase tracking-wider text-primary mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  Research Question
                </p>
                <p className="text-sm text-foreground/90 leading-relaxed">{writeup.question}</p>
              </div>

              {writeup.method.length > 0 && (
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-2">
                    Methodology Highlights
                  </p>
                  <ul className="space-y-1.5">
                    {writeup.method.slice(0, 3).map((step, i) => (
                      <li key={step} className="flex gap-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        <span className="font-mono text-primary shrink-0">{String(i + 1).padStart(2, '0')}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {writeup.results.length > 0 && (
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-2">
                    Recorded Results
                  </p>
                  <div className="rounded-lg border border-border bg-background/60 overflow-hidden">
                    {writeup.results.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-4 px-3.5 py-2 border-b border-border/70 last:border-b-0 text-xs"
                      >
                        <span className="text-muted-foreground">{row.label}</span>
                        <span className="font-mono text-foreground font-medium shrink-0">
                          {row.value ?? '—'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="pt-4 border-t border-border flex flex-wrap items-center gap-3 text-xs font-mono">
            {writeup && (
              <Link
                to={`/work/${project.slug}`}
                onClick={() => onOpenChange(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 font-medium"
              >
                <FileText className="w-3.5 h-3.5" />
                Full Research Note
              </Link>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border bg-background text-foreground hover:border-primary/50 hover:text-primary transition-colors"
              >
                {project.demoLabel ?? 'Open Demo'}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground transition-colors ml-auto"
              >
                <Github className="w-3.5 h-3.5" />
                Source / Model
              </a>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectQuickModal;
