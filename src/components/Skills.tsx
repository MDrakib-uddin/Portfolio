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
import { Cpu, Layers, Terminal, Workflow } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from './motion/SectionHeading';
import { staggerContainer, staggerItem, viewportOnce } from './motion/variants';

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

const Skills = () => (
  <section
    id="skills"
    className="py-20 bg-surface/30 border-t border-border font-sans"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <SectionHeading
        eyebrow="Technical Stack"
        title="Tools across research & production"
        description="Organized by role in the AI lifecycle — from exploratory training and RAG pipelines to containerized MLOps deployment."
        className="mb-10"
      />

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
            <ul className="space-y-2.5 flex-1">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center gap-2.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <skill.icon
                    aria-hidden="true"
                    className="w-4 h-4 text-primary/75 shrink-0"
                  />
                  <span className="text-xs sm:text-sm">{skill.name}</span>
                </li>
              ))}
            </ul>
          </motion.section>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Skills;
