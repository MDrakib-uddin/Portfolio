import Reveal from './motion/Reveal';
import SectionHeading from './motion/SectionHeading';

const About = () => (
  <section
    id="about"
    className="py-20 bg-surface/30 border-t border-border font-sans"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <SectionHeading
        eyebrow="About"
        title="Bridging foundational AI research with reliable systems."
        className="mb-10"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <Reveal className="lg:col-span-5">
          <div className="rounded-xl border border-border bg-surface p-6 sm:p-7">
            <p className="text-xs font-mono text-primary uppercase tracking-wider mb-3">
              Research Philosophy
            </p>
            <p className="font-display text-lg sm:text-xl font-medium text-foreground leading-relaxed">
              &ldquo;Intelligent systems must not only achieve high benchmark scores — they need spatial grounding, transparent reasoning, and robust real-world execution.&rdquo;
            </p>
          </div>
        </Reveal>

        <div className="lg:col-span-7 space-y-4 text-muted-foreground text-base leading-relaxed">
          <Reveal delay={0.05} y={12}>
            <p>
              I&apos;m <span className="text-foreground font-medium">Rakib Uddin</span>, a Computer Science &amp; Engineering undergraduate at Cox&apos;s Bazar International University working at the intersection of empirical AI research and machine learning engineering.
            </p>
          </Reveal>
          <Reveal delay={0.1} y={12}>
            <p>
              My focus spans multimodal understanding, spatial reasoning, predictive dynamics, and interpretable model evaluation — alongside building reproducible training pipelines, retrieval systems, and production ML services.
            </p>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);

export default About;
