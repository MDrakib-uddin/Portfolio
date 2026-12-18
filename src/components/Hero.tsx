import {
  ArrowDown,
  BookOpen,
  Download,
  FolderGit2,
  Mail,
  Sparkles,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { useTerminal } from './TerminalContext';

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

  return (
    <section className="relative min-h-[calc(100vh-1rem)] flex flex-col justify-center bg-background text-foreground font-sans overflow-hidden pt-24 pb-12">
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-research-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]"
      />

      {/* Soft ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-primary/[0.08] blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
        <div className="max-w-4xl text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface border border-border shadow-sm text-xs font-mono text-muted-foreground"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>AI Researcher &amp; ML Engineer</span>
            <span className="text-border">·</span>
            <span className="text-foreground/80">Open to Opportunities</span>
          </motion.div>

          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-tight text-foreground leading-[1.05]"
            >
              Rakib Uddin
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="h-9 sm:h-11 flex items-center"
            >
              <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-gradient-ai">
                <TypeAnimation sequence={titles} wrapper="span" speed={52} repeat={Infinity} />
              </h2>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed"
          >
            Investigating intelligent systems that perceive, reason, and act reliably across language, vision, and physical space — paired with production-grade machine learning engineering.
          </motion.p>

          {/* Research Area Tags */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="space-y-2.5 max-w-3xl"
          >
            <p className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-primary" />
              Research Areas
            </p>
            <div className="flex flex-wrap gap-2">
              {researchPillars.map((area) => (
                <a
                  key={area}
                  href="#research-interests"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border text-xs font-mono text-foreground/90 hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                >
                  <span className="w-1 h-1 rounded-full bg-primary/70" />
                  {area}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="flex flex-wrap gap-3 pt-2"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all bg-primary text-primary-foreground hover:opacity-95 shadow-sm"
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

            <a
              href="/Rakib-resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-colors bg-surface border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
            >
              <Download className="w-4 h-4" />
              CV (PDF)
            </a>
          </motion.div>

          {/* Utility row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="flex flex-wrap items-center gap-5 pt-1 text-xs font-mono text-muted-foreground"
          >
            <a
              href="mailto:rakibuddinraki2003@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              rakibuddinraki2003@gmail.com
            </a>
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

        {/* Bottom Scroll Cue */}
        <div className="mt-14 hidden md:flex justify-start">
          <button
            type="button"
            className="cursor-pointer group flex items-center gap-2.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
            onClick={() => {
              const aboutSection = document.getElementById('about');
              if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            <span className="w-7 h-7 rounded-full border border-border flex items-center justify-center group-hover:border-primary transition-colors">
              <ArrowDown className="w-3.5 h-3.5" />
            </span>
            Scroll to explore
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
