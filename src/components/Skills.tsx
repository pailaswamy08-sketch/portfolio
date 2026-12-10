import {
  Bot,
  Boxes,
  Braces,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Network,
  Rocket,
  Sparkles,
  TableProperties,
} from 'lucide-react';
import type { CSSProperties, ComponentType } from 'react';
import {
  SiC,
  SiDjango,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGithub,
  SiJupyter,
  SiMysql,
  SiNumpy,
  SiOverleaf,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiScikitlearn,
  SiSwagger,
} from 'react-icons/si';
import { PORTFOLIO_DATA, type SkillCategory } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';

type IconComponent = ComponentType<{ className?: string; style?: CSSProperties }>;

interface BrandVisual {
  icon: IconComponent;
  rgb: string;
  iconColor: string;
}

function makeBrandStyle(visual: BrandVisual): CSSProperties {
  return {
    '--pill-bg': `rgba(${visual.rgb}, 0.12)`,
    '--pill-bg-hover': `rgba(${visual.rgb}, 0.24)`,
    '--pill-border': `rgba(${visual.rgb}, 0.38)`,
    '--pill-border-hover': `rgba(${visual.rgb}, 0.78)`,
    '--pill-glow': `rgba(${visual.rgb}, 0.38)`,
    '--pill-glow-hover': `rgba(${visual.rgb}, 0.68)`,
  } as CSSProperties;
}

const DEFAULT_SKILL_VISUAL: BrandVisual = {
  icon: Code2,
  rgb: '139, 92, 246',
  iconColor: '#c4b5fd',
};

const SKILL_VISUALS: Record<string, BrandVisual> = {
  Python: {
    icon: SiPython,
    rgb: '56, 189, 248',
    iconColor: '#ffd43b',
  },
  C: {
    icon: SiC,
    rgb: '59, 130, 246',
    iconColor: '#60a5fa',
  },
  FastAPI: {
    icon: SiFastapi,
    rgb: '20, 184, 166',
    iconColor: '#2dd4bf',
  },
  Flask: {
    icon: SiFlask,
    rgb: '148, 163, 184',
    iconColor: '#f1f5f9',
  },
  Django: {
    icon: SiDjango,
    rgb: '16, 185, 129',
    iconColor: '#34d399',
  },
  'REST APIs': {
    icon: Network,
    rgb: '6, 182, 212',
    iconColor: '#22d3ee',
  },
  'Data Structures and Algorithms': {
    icon: Braces,
    rgb: '59, 130, 246',
    iconColor: '#60a5fa',
  },
  'Object-Oriented Programming': {
    icon: Boxes,
    rgb: '139, 92, 246',
    iconColor: '#c4b5fd',
  },
  'Microservices Architecture': {
    icon: Network,
    rgb: '20, 184, 166',
    iconColor: '#2dd4bf',
  },
  SQL: {
    icon: Database,
    rgb: '59, 130, 246',
    iconColor: '#60a5fa',
  },
  DBMS: {
    icon: TableProperties,
    rgb: '99, 102, 241',
    iconColor: '#a5b4fc',
  },
  MySQL: {
    icon: SiMysql,
    rgb: '6, 182, 212',
    iconColor: '#38bdf8',
  },
  PostgreSQL: {
    icon: SiPostgresql,
    rgb: '59, 130, 246',
    iconColor: '#60a5fa',
  },
  Git: {
    icon: SiGit,
    rgb: '249, 115, 22',
    iconColor: '#fb923c',
  },
  GitHub: {
    icon: SiGithub,
    rgb: '148, 163, 184',
    iconColor: '#f8fafc',
  },
  'Jupyter Notebook': {
    icon: SiJupyter,
    rgb: '249, 115, 22',
    iconColor: '#fb923c',
  },
  Swagger: {
    icon: SiSwagger,
    rgb: '34, 197, 94',
    iconColor: '#4ade80',
  },
  Overleaf: {
    icon: SiOverleaf,
    rgb: '34, 197, 94',
    iconColor: '#4ade80',
  },
  'VS Code': {
    icon: Code2,
    rgb: '59, 130, 246',
    iconColor: '#38bdf8',
  },
  NumPy: {
    icon: SiNumpy,
    rgb: '56, 189, 248',
    iconColor: '#38bdf8',
  },
  Pandas: {
    icon: SiPandas,
    rgb: '168, 85, 247',
    iconColor: '#c084fc',
  },
  'Scikit-learn': {
    icon: SiScikitlearn,
    rgb: '249, 115, 22',
    iconColor: '#fb923c',
  },
  'Artificial Intelligence': {
    icon: BrainCircuit,
    rgb: '168, 85, 247',
    iconColor: '#c084fc',
  },
  'Machine Learning': {
    icon: Bot,
    rgb: '6, 182, 212',
    iconColor: '#22d3ee',
  },
  'Generative AI': {
    icon: Sparkles,
    rgb: '192, 132, 252',
    iconColor: '#e879f9',
  },
};

const CATEGORY_VISUALS: Record<
  SkillCategory['id'],
  {
    icon: IconComponent;
    iconColor: string;
    iconBg: string;
    cardBorder: string;
    bottomGlow: string;
  }
> = {
  languages: {
    icon: SiPython,
    iconColor: '#ffd43b',
    iconBg:
      'border-blue-400/40 bg-gradient-to-br from-blue-600/30 via-indigo-600/20 to-amber-500/20 shadow-[0_0_24px_-6px_rgba(56,189,248,0.5)]',
    cardBorder:
      'border-violet-500/30 hover:border-violet-400/60 shadow-[0_0_38px_-18px_rgba(139,92,246,0.35)]',
    bottomGlow: 'from-transparent via-violet-500/60 to-transparent',
  },
  backend: {
    icon: SiDjango,
    iconColor: '#34d399',
    iconBg:
      'border-teal-400/40 bg-gradient-to-br from-emerald-600/30 to-teal-500/20 shadow-[0_0_24px_-6px_rgba(20,184,166,0.5)]',
    cardBorder:
      'border-teal-500/30 hover:border-teal-400/60 shadow-[0_0_38px_-18px_rgba(20,184,166,0.32)]',
    bottomGlow: 'from-transparent via-teal-400/60 to-transparent',
  },
  fundamentals: {
    icon: Cpu,
    iconColor: '#22d3ee',
    iconBg:
      'border-cyan-400/40 bg-gradient-to-br from-cyan-600/30 to-blue-600/20 shadow-[0_0_24px_-6px_rgba(6,182,212,0.5)]',
    cardBorder:
      'border-cyan-500/30 hover:border-cyan-400/60 shadow-[0_0_38px_-18px_rgba(6,182,212,0.32)]',
    bottomGlow: 'from-transparent via-cyan-400/60 to-transparent',
  },
  database: {
    icon: SiPostgresql,
    iconColor: '#60a5fa',
    iconBg:
      'border-blue-400/40 bg-gradient-to-br from-blue-600/30 to-indigo-600/20 shadow-[0_0_24px_-6px_rgba(59,130,246,0.5)]',
    cardBorder:
      'border-blue-500/30 hover:border-blue-400/60 shadow-[0_0_38px_-18px_rgba(59,130,246,0.32)]',
    bottomGlow: 'from-transparent via-blue-400/60 to-transparent',
  },
  tools: {
    icon: SiGit,
    iconColor: '#fb923c',
    iconBg:
      'border-orange-400/40 bg-gradient-to-br from-orange-600/30 to-amber-500/20 shadow-[0_0_24px_-6px_rgba(249,115,22,0.5)]',
    cardBorder:
      'border-orange-500/30 hover:border-orange-400/60 shadow-[0_0_38px_-18px_rgba(249,115,22,0.28)]',
    bottomGlow: 'from-transparent via-orange-400/60 to-transparent',
  },
  interests: {
    icon: BrainCircuit,
    iconColor: '#c084fc',
    iconBg:
      'border-purple-400/40 bg-gradient-to-br from-purple-600/30 to-fuchsia-600/20 shadow-[0_0_24px_-6px_rgba(168,85,247,0.5)]',
    cardBorder:
      'border-purple-500/30 hover:border-purple-400/60 shadow-[0_0_38px_-18px_rgba(168,85,247,0.35)]',
    bottomGlow: 'from-transparent via-purple-400/60 to-transparent',
  },
};

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Section Heading */}
      <Reveal className="mx-auto mb-12 flex max-w-2xl flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1 font-mono text-xs font-medium tracking-wider text-violet-300 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
          Skills
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Technical <span className="text-violet-400">Skills</span>
        </h2>
        <span
          aria-hidden="true"
          className="mt-2.5 h-1 w-14 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 shadow-sm shadow-violet-500/50"
        />
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {PORTFOLIO_DATA.skills.subheading}
        </p>
      </Reveal>

      {/* 6 Skill Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PORTFOLIO_DATA.skills.categories.map((category, index) => {
          const catVisual =
            CATEGORY_VISUALS[category.id] ?? CATEGORY_VISUALS.languages;
          const CategoryIcon = catVisual.icon;

          return (
            <Reveal key={category.id} delay={index * 0.06}>
              <div
                className={`glass-card glass-card-hover relative flex h-full flex-col overflow-hidden rounded-3xl p-6 ${catVisual.cardBorder}`}
              >
                {/* Category Header */}
                <div className="mb-5 flex items-center gap-3.5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${catVisual.iconBg}`}
                  >
                    <CategoryIcon
                      className="h-6 w-6 shrink-0"
                      style={{ color: catVisual.iconColor }}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold tracking-tight text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400">{category.subtitle}</p>
                  </div>
                </div>

                {/* Glowing Pill Badges */}
                <div className="flex flex-wrap gap-2.5">
                  {category.items.map((skill) => {
                    const visual =
                      SKILL_VISUALS[skill.name] ?? DEFAULT_SKILL_VISUAL;
                    const SkillIcon = visual.icon;

                    return (
                      <div
                        key={skill.name}
                        style={makeBrandStyle(visual)}
                        className="skill-pill inline-flex cursor-default items-center gap-2 rounded-full px-3.5 py-2"
                      >
                        <SkillIcon
                          className="h-4 w-4 shrink-0"
                          style={{ color: visual.iconColor }}
                        />
                        <span className="text-xs font-semibold tracking-wide text-slate-100 sm:text-sm">
                          {skill.name}
                        </span>
                        <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-200/90">
                          {skill.status}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Subtle bottom neon accent edge */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r ${catVisual.bottomGlow}`}
                />
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Subtle footer tagline */}
      <Reveal delay={0.2} className="mt-10 flex items-center justify-center">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-800/80 bg-slate-950/60 px-5 py-2 text-xs text-slate-300 backdrop-blur-md sm:text-sm">
          <Rocket className="h-4 w-4 text-violet-400" />
          <span>
            Always learning.{' '}
            <span className="font-semibold text-violet-300">
              Always building.
            </span>
          </span>
        </div>
      </Reveal>
    </section>
  );
}
