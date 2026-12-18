import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  SiPytorch,
  SiTensorflow,
  SiHuggingface,
  SiScikitlearn,
  SiPython,
  SiJavascript,
  SiReact,
  SiCplusplus,
  SiDocker,
  SiGit,
  SiPandas,
  SiNumpy,
  SiFastapi,
  SiJupyter,
  SiKubernetes,
  SiMlflow,
  SiOpencv,
  SiGo,
  SiGrafana,
  SiLangchain,
} from 'react-icons/si';
import { ArrowDownRight, ArrowUpRight, Cpu, Layers, Terminal, Workflow, X } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from './motion/SectionHeading';
import { staggerContainer, staggerItem, viewportOnce } from './motion/variants';
import { jumpToFilteredProjects, matchProjectsByQuery } from '../lib/skillProjectMatch';

const skillCategories = [
  {
    title: 'Deep Learning & AI Research',
    subtitle: 'Modeling, fine-tuning & vision/NLP/audio',
    icon: Cpu,
    accent: 'text-primary bg-primary/10 border-primary/20',
    skills: [
      { name: 'PyTorch', icon: SiPytorch },
      { name: 'TensorFlow & Keras', icon: SiTensorflow },
      { name: 'Hugging Face Transformers', icon: SiHuggingface },
      { name: 'Scikit-learn', icon: SiScikitlearn },
      { name: 'OpenCV & YOLOv5', icon: SiOpencv },
      { name: 'Pandas & NumPy', icon: SiPandas },
      { name: 'Jupyter Notebooks', icon: SiJupyter },
    ],
  },
  {
    title: 'AI Automation & LLM Systems',
    subtitle: 'Retrieval, agents & structured pipelines',
    icon: Layers,
    accent: 'text-accent-cyan bg-accent-cyan/10 border-accent-cyan/20',
    skills: [
      { name: 'LangChain', icon: SiLangchain },
      { name: 'Retrieval-Augmented Generation (RAG)', icon: SiHuggingface },
      { name: 'GraphRAG Pipelines', icon: SiNumpy },
      { name: 'FastAPI Inference Services', icon: SiFastapi },
      { name: 'Gradio Model Demos', icon: SiPython },
    ],
  },
  {
    title: 'Software Engineering',
    subtitle: 'Languages & application interfaces',
    icon: Terminal,
    accent: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    skills: [
      { name: 'Python', icon: SiPython },
      { name: 'C / C++', icon: SiCplusplus },
      { name: 'JavaScript & TypeScript', icon: SiJavascript },
      { name: 'React', icon: SiReact },
      { name: 'Golang', icon: SiGo },
    ],
  },
  {
    title: 'MLOps & Infrastructure',
    subtitle: 'Containerization, tracking & observability',
    icon: Workflow,
    accent: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    skills: [
      { name: 'Docker', icon: SiDocker },
      { name: 'Kubernetes', icon: SiKubernetes },
      { name: 'MLflow & DVC', icon: SiMlflow },
      { name: 'Grafana Monitoring', icon: SiGrafana },
      { name: 'Git & CI/CD', icon: SiGit },
    ],
  },
];

const Skills = () => {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const matchedProjects = selectedSkill ? matchProjectsByQuery(selectedSkill) : [];

  return (
    <section
      id="skills"
      className="py-20 bg-surface/30 border-t border-border font-sans"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <SectionHeading
            eyebrow="Technical Stack"
            title="Tools across research & production"
            description="Organized by role in the AI lifecycle — click any skill to inspect matching projects and research notes."
          />
          {selectedSkill && (
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1.5 rounded-lg border border-border bg-surface text-xs font-mono text-muted-foreground hover:text-foreground shrink-0"
            >
              <X className="w-3.5 h-3.5" />
              Clear selection
            </button>
          )}
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {skillCategories.map((category) => (
            <motion.section
              key={category.title}
              variants={staggerItem}
              className="rounded-xl border border-border bg-surface p-6 transition-colors hover:border-primary/40 flex flex-col h-full"
            >
              <div className={`w-9 h-9 rounded-lg border flex items-center justify-center mb-4 ${category.accent}`}>
                <category.icon className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-semibold text-foreground mb-1">
                {category.title}
              </h3>
              <p className="text-xs text-muted-foreground mb-4 pb-3 border-b border-border/70">
                {category.subtitle}
              </p>
              <ul className="space-y-1.5 flex-1">
                {category.skills.map((skill) => {
                  const isSelected = selectedSkill === skill.name;
                  return (
                    <li key={skill.name}>
                      <button
                        type="button"
                        onClick={() => setSelectedSkill((prev) => (prev === skill.name ? null : skill.name))}
                        aria-pressed={isSelected}
                        className={`w-full flex items-center gap-2.5 px-2 py-1.5 -mx-2 rounded-lg text-left transition-colors ${
                          isSelected
                            ? 'bg-primary/10 text-primary font-medium'
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
                        }`}
                      >
                        <skill.icon
                          aria-hidden="true"
                          className={`w-4 h-4 shrink-0 ${isSelected ? 'text-primary' : 'text-primary/75'}`}
                        />
                        <span className="text-xs sm:text-sm">{skill.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.section>
          ))}
        </motion.div>

        {selectedSkill && (
          <div className="mt-6 rounded-xl border border-primary/30 bg-surface p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-primary">
                  Skill Filter · {selectedSkill}
                </span>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {matchedProjects.length > 0
                    ? `${matchedProjects.length} portfolio project${matchedProjects.length > 1 ? 's' : ''} connected to ${selectedSkill}:`
                    : `No tagged project listed directly under ${selectedSkill} yet — used in core engineering workflows.`}
                </p>
              </div>
              {matchedProjects.length > 0 && (
                <button
                  type="button"
                  onClick={() => jumpToFilteredProjects(selectedSkill)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-mono hover:opacity-90"
                >
                  Filter in #projects
                  <ArrowDownRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {matchedProjects.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {matchedProjects.map((project) => (
                  <Link
                    key={project.slug}
                    to={project.writeup ? `/work/${project.slug}` : '/projects'}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background text-xs font-mono text-foreground hover:border-primary/50 hover:text-primary transition-colors"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
