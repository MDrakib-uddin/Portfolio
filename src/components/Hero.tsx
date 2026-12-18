import { useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Download,
  Eye,
  FolderGit2,
  Mail,
  Sparkles,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { useTerminal } from './TerminalContext';
import { featuredProjects, projects, researchProjects } from '../data/projects';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

const researchPillars = [
  'Natural Language Processing (NLP)',
  'Vision-Language Models (VLMs)',
  '3D Vision',
  'Spatial Intelligence',
  'World Models',
  'Embodied AI',
  'Explainable AI (XAI)',
];

const Hero = () => {
  const { toggleTerminal } = useTerminal();
  const [cvOpen, setCvOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('rakibuddinraki2003@gmail.com');
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      setEmailCopied(false);
    }
  };

  const titles = [
    'AI Researcher',
    1600,
    'Machine Learning Engineer',
    1600,
    'NLP & Vision-Language Models',
    1600,
    '3D Vision & Embodied AI',
    1600,
  ];

  const keyFacts = [
    {
      label: 'Latest Experience',
      value: 'FlyRank AI',
      sub: 'ML Engineer Intern · Jun–Sep 2026',
      href: '#experience',
    },
    {
      label: 'Research Scope',
      value: '7 Focus Areas',
      sub: 'Multimodal, Spatial & Explainable AI',
      href: '#research-interests',
    },
    {
      label: 'Portfolio Archive',
      value: `${projects.length} Projects`,
      sub: `${researchProjects.length} Research · ${featuredProjects.length - researchProjects.length} ML & ${projects.length - featuredProjects.length} Full-Stack`,
      href: '#projects',
    },
    {
      label: 'Problem Solving',
      value: '1,200+ Solved',
      sub: 'Competitive Programming & Algorithms',
      href: '#competitive-programming',
    },
  ];

  return (
    <section className="relative bg-background text-foreground font-sans overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-20">
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-research-grid opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]"
      />

      {/* Soft ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-[360px] w-[620px] rounded-full bg-primary/[0.08] blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
        {/* Balanced Centered Hero */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs font-mono text-muted-foreground"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>AI Researcher &amp; ML Engineer</span>
            <span className="text-border">·</span>
            <span className="text-foreground/85">B.Sc. CSE @ CBIU</span>
          </motion.div>

          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]"
            >
              Rakib Uddin
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="h-9 sm:h-11 flex items-center justify-center"
            >
              <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-gradient-ai">
                <TypeAnimation sequence={titles} wrapper="span" speed={52} repeat={Infinity} />
              </h2>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Investigating intelligent systems that perceive, reason, and act reliably across language, vision, and physical space — paired with production-grade machine learning engineering.
          </motion.p>

          {/* Research Area Tags */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="pt-1 space-y-2.5"
          >
            <p className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground inline-flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-primary" />
              Research Areas
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {researchPillars.map((area) => (
                <a
                  key={area}
                  href="#research-interests"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border text-xs font-mono text-foreground/90 hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-colors"
                >
                  <span className="w-1 h-1 rounded-full bg-primary/70" />
                  {area}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="flex flex-wrap justify-center gap-3 pt-2"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-opacity bg-primary text-primary-foreground hover:opacity-90"
            >
              <FolderGit2 className="w-4 h-4" />
              View Projects
            </a>

            <a
              href="#publications"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-colors bg-surface border border-border text-foreground hover:border-primary/50 hover:bg-surface-elevated"
            >
              <BookOpen className="w-4 h-4 text-primary" />
              Publications
            </a>

            <div className="inline-flex items-center rounded-xl bg-surface border border-border overflow-hidden">
              <button
                type="button"
                onClick={() => setCvOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-surface-elevated transition-colors"
              >
                <Eye className="w-4 h-4 text-primary" />
                Preview CV
              </button>
              <a
                href="/Rakib-resume.pdf"
                download
                title="Download CV (PDF)"
                aria-label="Download CV (PDF)"
                className="inline-flex items-center justify-center px-3 py-2.5 border-l border-border text-muted-foreground hover:text-primary hover:bg-surface-elevated transition-colors"
              >
                <Download className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Utility row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-6 pt-1 text-xs font-mono text-muted-foreground"
          >
            <div className="inline-flex items-center gap-2">
              <a
                href="mailto:rakibuddinraki2003@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                rakibuddinraki2003@gmail.com
              </a>
              <button
                type="button"
                onClick={copyEmail}
                title="Copy email address"
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-border/80 bg-surface text-[10px] hover:border-primary/40 hover:text-primary transition-colors"
              >
                {emailCopied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-500" />
                    <span className="text-emerald-500">Copied</span>
                  </>
                ) : (
                  <Copy className="w-3 h-3" />
                )}
              </button>
            </div>
            <button
              type="button"
              onClick={toggleTerminal}
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <TerminalIcon className="w-3.5 h-3.5" />
              CLI Mode
            </button>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Anchor Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {keyFacts.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary/45 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  {item.label}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                {item.value}
              </div>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {item.sub}
              </p>
            </a>
          ))}
        </motion.div>
      </div>

      <Dialog open={cvOpen} onOpenChange={setCvOpen}>
        <DialogContent className="max-w-4xl h-[86vh] flex flex-col p-0 gap-0 bg-surface border-border overflow-hidden">
          <DialogHeader className="px-5 py-3.5 border-b border-border flex-row items-center justify-between space-y-0 pr-12">
            <DialogTitle className="font-display text-base font-semibold text-foreground">
              Curriculum Vitae — Rakib Uddin
            </DialogTitle>
            <div className="flex items-center gap-2 text-xs font-mono">
              <a
                href="/Rakib-resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground transition-colors"
              >
                New tab
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="/Rakib-resume.pdf"
                download
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground hover:opacity-90"
              >
                <Download className="w-3.5 h-3.5" />
                Download PDF
              </a>
            </div>
          </DialogHeader>
          <div className="flex-1 bg-muted/40">
            <iframe
              src="/Rakib-resume.pdf"
              title="Rakib Uddin Curriculum Vitae"
              className="w-full h-full border-0"
            />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Hero;
