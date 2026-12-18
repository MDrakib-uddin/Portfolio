import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import ProjectCard from './ProjectCard';
import ProjectQuickModal from './ProjectQuickModal';
import SectionHeading from './motion/SectionHeading';
import { staggerContainer, viewportOnce } from './motion/variants';
import { featuredProjects, projects, type Project, type Track } from '../data/projects';
import { FILTER_PROJECTS_EVENT, matchProjectsByQuery } from '../lib/skillProjectMatch';

type Filter = Track | 'all';

const filters: { label: string; value: Filter }[] = [
  { label: 'All Projects', value: 'all' },
  { label: 'Research', value: 'research' },
  { label: 'Engineering', value: 'engineering' },
];

const Projects = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [quickProject, setQuickProject] = useState<Project | null>(null);

  useEffect(() => {
    const onFilterEvent = (event: Event) => {
      const custom = event as CustomEvent<{ query?: string }>;
      if (typeof custom.detail?.query === 'string') {
        setFilter('all');
        setQuery(custom.detail.query);
      }
    };
    window.addEventListener(FILTER_PROJECTS_EVENT, onFilterEvent);
    return () => window.removeEventListener(FILTER_PROJECTS_EVENT, onFilterEvent);
  }, []);

  const visible = useMemo(() => {
    const byTrack =
      filter === 'all' ? featuredProjects : featuredProjects.filter((p) => p.track === filter);
    if (!query.trim()) return byTrack;
    const matched = new Set(matchProjectsByQuery(query).map((p) => p.slug));
    return byTrack.filter((p) => matched.has(p.slug));
  }, [filter, query]);

  return (
    <section id="projects" className="py-20 bg-surface/30 border-t border-border font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Projects"
          title="Research experiments & ML engineering systems"
          description="All research experiments and production ML applications unified in one place, complete with reproducible notebooks, model cards, and technical notes."
          className="mb-8"
        />

        <div
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8"
          role="group"
          aria-label="Filter projects by track or keyword"
        >
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((option) => {
              const isActive = filter === option.value;
              const count =
                option.value === 'all'
                  ? featuredProjects.length
                  : featuredProjects.filter((project) => project.track === option.value).length;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFilter(option.value)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                    isActive
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-surface text-muted-foreground border-border hover:text-foreground hover:border-primary/40'
                  }`}
                >
                  {option.label}
                  <span className="ml-2 opacity-75">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial sm:w-64">
              <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by tool, tag, topic..."
                className="w-full bg-surface border border-border rounded-lg pl-8 pr-8 py-1.5 text-xs font-mono text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary/60"
                aria-label="Search or filter projects"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label="Clear filter"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors shrink-0"
            >
              Full archive ({projects.length})
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="rounded-xl border border-border bg-surface p-8 text-center space-y-3">
            <p className="text-sm text-muted-foreground">
              No projects matched <span className="font-mono text-foreground">&quot;{query}&quot;</span> in this track.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setQuery('');
              }}
              className="px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/25 text-xs font-mono text-primary hover:bg-primary/15"
            >
              Reset filters
            </button>
          </div>
        ) : (
          /* Balanced 2-column grid across All (10), Research (6), and Engineering (4) */
          <motion.div
            key={`${filter}-${query}`}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {visible.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                onQuickView={(proj) => setQuickProject(proj)}
                onTagClick={(tag) => setQuery(tag)}
              />
            ))}
          </motion.div>
        )}
      </div>

      <ProjectQuickModal
        project={quickProject}
        open={Boolean(quickProject)}
        onOpenChange={(open) => {
          if (!open) setQuickProject(null);
        }}
      />
    </section>
  );
};

export default Projects;
