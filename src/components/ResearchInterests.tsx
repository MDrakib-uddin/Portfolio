import { lazy, Suspense, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Box,
  Compass,
  Eye,
  FileSearch,
  Globe2,
  Languages,
  LayoutGrid,
  Network,
} from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from './motion/SectionHeading';
import { staggerContainer, staggerItem, viewportOnce } from './motion/variants';

const ResearchGraph = lazy(() => import('./ResearchGraph'));

const researchAreas = [
  {
    icon: Languages,
    code: '01',
    title: 'Natural Language Processing (NLP)',
    focus: 'Representation & Sequence Understanding',
    description:
      'Transformer-based language understanding, token-level structured prediction, low-resource adaptation, and retrieval-grounded reasoning.',
  },
  {
    icon: Eye,
    code: '02',
    title: 'Vision-Language Models (VLMs)',
    focus: 'Multimodal Alignment & Grounding',
    description:
      'Connecting visual encoders with language models for fine-grained visual reasoning, multimodal grounding, and cross-modal transfer.',
  },
  {
    icon: Box,
    code: '03',
    title: '3D Vision',
    focus: 'Geometric Perception & Reconstruction',
    description:
      'Learning geometric representations from visual observations, depth cues, and multi-view structures for robust scene understanding.',
  },
  {
    icon: Compass,
    code: '04',
    title: 'Spatial Intelligence',
    focus: 'Relational & Geometric Reasoning',
    description:
      'Enabling models to reason about object relationships, relative scale, camera viewpoint, and structured physical environments.',
  },
  {
    icon: Globe2,
    code: '05',
    title: 'World Models',
    focus: 'Predictive Dynamics & Simulation',
    description:
      'Internal predictive models that capture environment dynamics and support counterfactual imagination and long-horizon planning.',
  },
  {
    icon: Bot,
    code: '06',
    title: 'Embodied AI',
    focus: 'Perception-Action Loops',
    description:
      'Grounding multimodal perception and spatial reasoning in interactive agents capable of sequential decision-making and task execution.',
  },
  {
    icon: FileSearch,
    code: '07',
    title: 'Explainable AI (XAI)',
    focus: 'Interpretability & Failure Analysis',
    description:
      'Making model predictions inspectable through feature attribution, error taxonomy, calibration analysis, and transparent failure reporting.',
  },
];

const ResearchInterests = () => {
  const [view, setView] = useState<'grid' | 'graph'>('grid');

  return (
    <section
      id="research-interests"
      className="py-20 bg-surface/30 border-t border-border font-sans"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <SectionHeading
            eyebrow="Research Areas"
            title="Core directions in modern AI research."
            description="Investigating how language, vision, 3D geometry, and predictive world models combine to form transparent, spatially grounded embodied agents."
          />

          <div
            className="inline-flex items-center self-start sm:self-auto rounded-lg border border-border bg-surface p-1 shrink-0"
            role="group"
            aria-label="Research view mode"
          >
            <button
              type="button"
              onClick={() => setView('grid')}
              aria-pressed={view === 'grid'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
                view === 'grid'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setView('graph')}
              aria-pressed={view === 'graph'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
                view === 'graph'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Network className="w-3.5 h-3.5" />
              Knowledge Graph
            </button>
          </div>
        </div>

        {view === 'graph' ? (
          <Suspense
            fallback={
              <div className="rounded-xl border border-border bg-surface h-[450px] flex items-center justify-center text-xs font-mono text-muted-foreground">
                Loading interactive knowledge graph...
              </div>
            }
          >
            <ResearchGraph />
          </Suspense>
        ) : (
          /* Symmetrical 2x4 grid on desktop (7 areas + 1 collaboration card = 8 equal cards) */
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {researchAreas.map((area) => (
              <motion.article
                key={area.title}
                variants={staggerItem}
                className="rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary/45 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                      <area.icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-mono text-muted-foreground">
                      {area.code}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-foreground mb-1 leading-snug">
                    {area.title}
                  </h3>
                  <p className="text-[11px] font-mono text-primary mb-2.5">
                    {area.focus}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {area.description}
                  </p>
                </div>
              </motion.article>
            ))}

            {/* 8th Card to complete symmetrical 4x2 grid */}
            <motion.article
              variants={staggerItem}
              className="rounded-xl border border-primary/30 bg-primary/5 p-5 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-primary">
                    Collaboration
                  </span>
                  <span className="text-[11px] font-mono text-primary">08</span>
                </div>
                <h3 className="font-display text-base font-semibold text-foreground mb-2 leading-snug">
                  Open to Research Labs &amp; Co-Authorship
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Interested in empirical studies, benchmark design, interpretability, and multimodal or spatial AI systems with reproducible code.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-primary/15">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-primary hover:underline"
                >
                  Discuss a research topic
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ResearchInterests;
