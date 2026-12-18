import { useNavigate, useParams, Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TerminalOverlay from '../components/TerminalOverlay';
import Reveal from '../components/motion/Reveal';
import { TerminalProvider } from '../components/TerminalContext';
import { findProject, researchProjects } from '../data/projects';

const statusLabel = {
  'artifacts-published': 'Artifacts published',
  'metrics-pending': 'Metrics pending',
} as const;

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="border-t border-border pt-8 mt-8 first:border-0 first:pt-0 first:mt-0">
    <h2 className="text-xs font-mono text-primary tracking-widest uppercase mb-5">
      {title}
    </h2>
    {children}
  </section>
);

const Writeup = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const project = slug ? findProject(slug) : undefined;

  if (!project) {
    return (
      <TerminalProvider>
        <div className="min-h-screen bg-background text-foreground font-sans">
          <TerminalOverlay />
          <Header />
          <main className="max-w-3xl mx-auto px-6 pt-40 pb-24">
            <h1 className="font-display text-3xl font-bold text-foreground mb-4">Note not found</h1>
            <p className="text-muted-foreground mb-8">
              That slug does not match a listed project.
            </p>
            <Link to="/" className="text-sm font-mono text-primary hover:underline">
              Back to the front page
            </Link>
          </main>
          <Footer />
        </div>
      </TerminalProvider>
    );
  }

  const writeup = project.writeup;
  const notes = researchProjects.filter((item) => item.writeup);
  const index = notes.findIndex((item) => item.slug === project.slug);
  const previous = index > 0 ? notes[index - 1] : undefined;
  const next = index >= 0 && index < notes.length - 1 ? notes[index + 1] : undefined;
  const emptyRows = writeup ? writeup.results.filter((row) => row.value === null).length : 0;
  const numericResults = writeup
    ? writeup.results
        .map((row) => {
          if (!row.value) return null;
          const match = row.value.match(/^(-?\d+(?:\.\d+)?)/);
          if (!match) return null;
          const num = Number.parseFloat(match[1]);
          if (!Number.isFinite(num)) return null;
          return {
            name: row.label.length > 28 ? `${row.label.slice(0, 26)}…` : row.label,
            fullLabel: row.label,
            value: num,
            raw: row.value,
          };
        })
        .filter((item): item is NonNullable<typeof item> => Boolean(item))
    : [];

  return (
    <TerminalProvider>
      <div className="min-h-screen bg-background text-foreground relative font-sans">
        <TerminalOverlay />
        <Header />

        <main className="relative z-10 pt-32 pb-24">
          <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
            <button
              onClick={() => navigate(-1)}
              className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              Back
            </button>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-2.5 py-1 rounded-full border border-primary/25 bg-primary/10 text-[10px] font-mono uppercase tracking-wider text-primary">
                {project.track}
              </span>
              {writeup && (
                <span
                  className={`px-2.5 py-1 rounded-full border text-[10px] font-mono uppercase tracking-wider ${
                    writeup.status === 'artifacts-published'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500'
                      : 'border-amber-500/30 bg-amber-500/10 text-amber-500'
                  }`}
                >
                  {statusLabel[writeup.status]}
                </span>
              )}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground max-w-3xl">
              {project.title}
            </h1>

            {writeup && (
              <p className="mt-6 max-w-3xl text-lg sm:text-xl text-muted-foreground leading-relaxed border-l-2 border-primary/50 pl-5">
                {writeup.question}
              </p>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-12 lg:gap-16 mt-12">
              {/* Main column */}
              <div className="max-w-3xl">
                {writeup ? (
                  <>
                    <Section title="Setup">
                      <ul className="space-y-3">
                        {writeup.setup.map((item) => (
                          <li key={item} className="flex gap-3 text-muted-foreground leading-relaxed">
                            <span className="text-primary font-mono" aria-hidden="true">—</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </Section>

                    <Section title="Method">
                      <ol className="space-y-4">
                        {writeup.method.map((item, i) => (
                          <li key={item} className="flex gap-4 text-muted-foreground leading-relaxed">
                            <span className="text-xs font-mono text-primary pt-1 w-5 shrink-0">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            {item}
                          </li>
                        ))}
                      </ol>
                    </Section>

                    <Section title="Results">
                      <div className="rounded-xl border border-border bg-surface overflow-hidden">
                        {writeup.results.map((row) => (
                          <div
                            key={row.label}
                            className="flex items-center justify-between gap-6 px-4 py-3 border-b border-border last:border-b-0"
                          >
                            <span className="text-sm text-muted-foreground">{row.label}</span>
                            <span
                              className={`text-sm font-mono ${
                                row.value ? 'text-foreground font-medium' : 'text-muted-foreground/50'
                              }`}
                              title={row.value ? undefined : 'Not recorded during the run'}
                            >
                              {row.value ?? '—'}
                            </span>
                          </div>
                        ))}
                      </div>
                      {writeup.resultsNote && (
                        <p className="mt-4 text-xs font-mono text-muted-foreground leading-relaxed">
                          {emptyRows > 0 && `${emptyRows} row${emptyRows > 1 ? 's' : ''} unrecorded. `}
                          {writeup.resultsNote}
                        </p>
                      )}
                      {numericResults.length >= 2 && (
                        <div className="mt-6 rounded-xl border border-border bg-surface p-4 sm:p-5">
                          <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-3">
                            Recorded Metrics Comparison
                          </p>
                          <div className="h-52 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart
                                data={numericResults}
                                layout="vertical"
                                margin={{ top: 4, right: 18, left: 8, bottom: 4 }}
                              >
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                                <XAxis
                                  type="number"
                                  domain={[0, (dataMax: number) => (dataMax <= 1 ? 1 : Math.ceil(dataMax * 1.1))]}
                                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }}
                                  axisLine={{ stroke: 'hsl(var(--border))' }}
                                  tickLine={false}
                                />
                                <YAxis
                                  type="category"
                                  dataKey="name"
                                  width={150}
                                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }}
                                  axisLine={false}
                                  tickLine={false}
                                />
                                <Tooltip
                                  cursor={{ fill: 'hsl(var(--muted) / 0.35)' }}
                                  contentStyle={{
                                    backgroundColor: 'hsl(var(--surface))',
                                    borderColor: 'hsl(var(--border))',
                                    borderRadius: '0.5rem',
                                    fontSize: '12px',
                                    fontFamily: 'JetBrains Mono, monospace',
                                    color: 'hsl(var(--foreground))',
                                  }}
                                  formatter={(_val: number, _name: string, props: { payload?: { raw?: string; fullLabel?: string } }) => [
                                    props.payload?.raw ?? _val,
                                    props.payload?.fullLabel ?? 'Value',
                                  ]}
                                />
                                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 6, 6, 0]} barSize={20} />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      )}
                    </Section>

                    <Section title="Failure analysis">
                      <p className="text-muted-foreground leading-relaxed">{writeup.failureAnalysis}</p>
                    </Section>

                    <Section title="Limitations">
                      <ul className="space-y-3">
                        {writeup.limitations.map((item) => (
                          <li key={item} className="flex gap-3 text-muted-foreground leading-relaxed">
                            <span className="text-primary font-mono" aria-hidden="true">—</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </Section>

                    <Section title="Next">
                      <ol className="space-y-4">
                        {writeup.nextSteps.map((item, i) => (
                          <li key={item} className="flex gap-4 text-muted-foreground leading-relaxed">
                            <span className="text-xs font-mono text-primary pt-1 w-5 shrink-0">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            {item}
                          </li>
                        ))}
                      </ol>
                    </Section>
                  </>
                ) : (
                  <div className="rounded-2xl border border-border bg-surface p-8">
                    <h2 className="font-display text-lg font-semibold text-foreground mb-3">Note in progress</h2>
                    <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                    <p className="mt-4 text-sm text-muted-foreground/80 leading-relaxed">
                      Engineering case studies follow a deployment architecture template and have not been written yet. Inspect the repository for implementation details.
                    </p>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <aside className="lg:sticky lg:top-28 self-start space-y-6 rounded-2xl border border-border bg-surface p-6 shadow-sm">
                <div>
                  <h2 className="text-xs font-mono text-primary tracking-widest uppercase mb-4">
                    Artifacts
                  </h2>
                  <div className="space-y-3 text-sm">
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium"
                      >
                        {project.demoLabel ?? 'Open project'}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <p className="text-muted-foreground text-xs font-mono">No public demo yet.</p>
                    )}
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Source
                      </a>
                    ) : (
                      <p className="text-muted-foreground text-xs font-mono">Repository not published.</p>
                    )}
                  </div>
                </div>

                <div className="border-t border-border pt-5">
                  <h2 className="text-xs font-mono text-primary tracking-widest uppercase mb-4">
                    Tags
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-muted border border-border text-[11px] font-mono text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-border pt-5">
                  <p className="text-xs font-mono text-muted-foreground leading-relaxed">
                    No peer-reviewed publication is claimed for this research note.
                  </p>
                </div>
              </aside>
            </div>

            {/* Prev / next notes */}
            <Reveal className="mt-20 border-t border-border pt-8 flex flex-col sm:flex-row gap-6 sm:justify-between">
              {previous ? (
                <Link to={`/work/${previous.slug}`} className="group text-left max-w-xs">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
                    Previous note
                  </span>
                  <span className="mt-2 block text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    {previous.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  to={`/work/${next.slug}`}
                  className="group text-left sm:text-right max-w-xs sm:ml-auto"
                >
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
                    Next note
                  </span>
                  <span className="mt-2 flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-primary transition-colors sm:justify-end">
                    {next.title}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              )}
            </Reveal>
          </div>
        </main>

        <Footer />
      </div>
    </TerminalProvider>
  );
};

export default Writeup;
