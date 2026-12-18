import { useEffect, useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { useInView } from 'react-intersection-observer';
import { GitHubCalendar } from 'react-github-calendar';
import SectionHeading from './motion/SectionHeading';
import Reveal from './motion/Reveal';

import codeforcesLogo from '../assets/images/codeforces-logo.png';
import codechefLogo from '../assets/images/codechef-logo.jpeg';
import leetcodeLogo from '../assets/images/leetcode-logo.png';
import hackerrankLogo from '../assets/images/hackerrank-logo.jpeg';
import atcoderLogo from '../assets/images/atcode-logo.jpeg';
import lightojLogo from '../assets/images/lightoj-logo.jpeg';

const platforms = [
  {
    name: 'Codeforces',
    logo: codeforcesLogo,
    username: '@Rakib731',
    rating: 1294,
    status: 'Pupil',
    solved: 900,
    profile: 'https://codeforces.com/profile/Rakib731',
  },
  {
    name: 'CodeChef',
    logo: codechefLogo,
    username: '@rakib730',
    rating: 1707,
    status: '3★',
    solved: 64,
    profile: 'https://www.codechef.com/users/rakib730',
  },
  {
    name: 'LeetCode',
    logo: leetcodeLogo,
    username: '@rakib730',
    rating: 1538,
    status: 'Top 20%',
    solved: 200,
    profile: 'https://leetcode.com/u/rakib730/',
  },
  {
    name: 'HackerRank',
    logo: hackerrankLogo,
    username: '@rakibuddinraki11',
    rating: 0,
    status: 'Problem Solver',
    solved: 50,
    profile: 'https://www.hackerrank.com/rakibuddinraki11',
  },
  {
    name: 'AtCoder',
    logo: atcoderLogo,
    username: '@rakib730',
    rating: 48,
    status: 'Gray',
    solved: 20,
    profile: 'https://atcoder.jp/users/rakib730',
  },
  {
    name: 'LightOJ',
    logo: lightojLogo,
    username: '@rakib730',
    rating: 0,
    status: 'Intermediate',
    solved: 30,
    profile: 'https://lightoj.com/user/rakib730',
  },
];

const PlatformCard = ({ platform, index }: { platform: (typeof platforms)[0]; index: number }) => {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <a
        href={platform.profile}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-xl bg-surface border border-border p-5 flex flex-col h-full group hover:border-primary/45 transition-colors"
      >
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg border border-border bg-muted p-1 flex-shrink-0 overflow-hidden">
              <img
                src={platform.logo}
                alt={platform.name}
                className="w-full h-full object-cover rounded"
              />
            </div>
            <div>
              <h3 className="font-display text-foreground font-semibold text-base group-hover:text-primary transition-colors">
                {platform.name}
              </h3>
              <div className="text-muted-foreground font-mono text-xs">{platform.username}</div>
            </div>
          </div>
          <FiArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>

        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border/70 font-mono text-xs">
          <div>
            <span className="text-muted-foreground block text-[10px]">Rating</span>
            <span className="text-foreground font-medium">{platform.rating || 'N/A'}</span>
          </div>
          <div>
            <span className="text-muted-foreground block text-[10px]">Rank</span>
            <span className="text-primary font-medium">{platform.status}</span>
          </div>
          <div className="text-right">
            <span className="text-muted-foreground block text-[10px]">Solved</span>
            <span className="text-foreground font-medium">{platform.solved}+</span>
          </div>
        </div>
      </a>
    </div>
  );
};

const CompetitiveProgramming = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const sync = () => setIsDark(document.documentElement.classList.contains('dark'));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="competitive-programming"
      className="py-20 bg-background border-t border-border font-sans"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Algorithmic Rigor"
          title="Competitive programming & open source"
          description="1,200+ algorithmic problems solved across competitive judges alongside consistent open-source development."
          className="mb-10"
        />

        {/* Balanced 3x2 Platform Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {platforms.map((p, i) => (
            <PlatformCard key={p.name} platform={p} index={i} />
          ))}
        </div>

        {/* Open Source Contributions */}
        <div>
          <Reveal className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-base font-semibold text-foreground">
              Open Source Contributions
            </h3>
            <a
              href="https://github.com/MDrakib-uddin"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
            >
              @MDrakib-uddin
            </a>
          </Reveal>
          <div className="rounded-xl border border-border p-5 sm:p-6 bg-surface overflow-x-auto flex justify-center">
            <GitHubCalendar
              username="MDrakib-uddin"
              colorScheme={isDark ? 'dark' : 'light'}
              blockSize={13}
              blockMargin={4}
              fontSize={12}
              theme={{
                light: ['#ebedf0', '#c7d2fe', '#818cf8', '#6366f1', '#4338ca'],
                dark: ['#0f172a', '#1e1b4b', '#3730a3', '#6366f1', '#22d3ee'],
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompetitiveProgramming;
