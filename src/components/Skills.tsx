import {
  BarChart3,
  Boxes,
  Brain,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  MessageSquareText,
  Network,
  Rocket,
  Settings,
  Sparkles,
  Terminal,
  TrendingUp,
  Triangle,
  Wrench,
} from 'lucide-react';
import type { CSSProperties, ComponentType } from 'react';
import {
  SiDjango,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGithub,
  SiGooglecolab,
  SiMysql,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiSwagger,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { PORTFOLIO_DATA, type SkillCategory } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';

type IconComponent = ComponentType<{ className?: string; style?: CSSProperties }>;

interface BrandVisual {
  icon: IconComponent;
  rgb: string;
  iconColor: string;
  featured?: boolean;
}

function makeBrandStyle(visual: BrandVisual): CSSProperties {
  return {
    '--pill-bg': visual.featured
      ? `linear-gradient(135deg, rgba(${visual.rgb}, 0.28), rgba(59, 130, 246, 0.22))`
      : `rgba(${visual.rgb}, 0.11)`,
    '--pill-bg-hover': visual.featured
      ? `linear-gradient(135deg, rgba(${visual.rgb}, 0.4), rgba(59, 130, 246, 0.34))`
      : `rgba(${visual.rgb}, 0.22)`,
    '--pill-border': visual.featured
      ? `rgba(${visual.rgb}, 0.72)`
      : `rgba(${visual.rgb}, 0.42)`,
    '--pill-border-hover': `rgba(${visual.rgb}, 0.85)`,
    '--pill-glow': visual.featured
      ? `rgba(${visual.rgb}, 0.55)`
      : `rgba(${visual.rgb}, 0.32)`,
    '--pill-glow-hover': `rgba(${visual.rgb}, 0.72)`,
  } as CSSProperties;
}

const DEFAULT_SKILL_VISUAL: BrandVisual = {
  icon: Code2,
  rgb: '139, 92, 246',
  iconColor: '#c4b5fd',
};

const SKILL_VISUALS: Record<string, BrandVisual> = {
  Python: {
    icon: CheckCircle2,
    rgb: '139, 92, 246',
    iconColor: '#e9d5ff',
    featured: true,
  },
  C: {
    icon: CheckCircle2,
    rgb: '99, 102, 241',
    iconColor: '#93c5fd',
  },
  FastAPI: {
    icon: SiFastapi,
    rgb: '20, 184, 166',
    iconColor: '#2dd4bf',
    featured: true,
  },
  Django: {
    icon: SiDjango,
    rgb: '16, 185, 129',
    iconColor: '#34d399',
  },
  Flask: {
    icon: SiFlask,
    rgb: '148, 163, 184',
    iconColor: '#f8fafc',
  },
  SQL: {
    icon: Database,
    rgb: '139, 92, 246',
    iconColor: '#c4b5fd',
    featured: true,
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
  DSA: {
    icon: TrendingUp,
    rgb: '59, 130, 246',
    iconColor: '#60a5fa',
  },
  OOP: {
    icon: Boxes,
    rgb: '99, 102, 241',
    iconColor: '#93c5fd',
  },
  DBMS: {
    icon: Database,
    rgb: '56, 189, 248',
    iconColor: '#38bdf8',
  },
  'Operating Systems': {
    icon: Settings,
    rgb: '59, 130, 246',
    iconColor: '#60a5fa',
  },
  'Computer Networks': {
    icon: Network,
    rgb: '6, 182, 212',
    iconColor: '#22d3ee',
  },
  Git: {
    icon: SiGit,
    rgb: '249, 115, 22',
    iconColor: '#fb923c',
  },
  GitHub: {
    icon: SiGithub,
    rgb: '148, 163, 184',
    iconColor: '#ffffff',
  },
  'VS Code': {
    icon: VscVscode,
    rgb: '56, 189, 248',
    iconColor: '#38bdf8',
  },
  'Google Colab': {
    icon: SiGooglecolab,
    rgb: '245, 158, 11',
    iconColor: '#fbbf24',
  },
  Swagger: {
    icon: SiSwagger,
    rgb: '34, 197, 94',
    iconColor: '#4ade80',
  },
  Postman: {
    icon: SiPostman,
    rgb: '249, 115, 22',
    iconColor: '#fb923c',
  },
  'Antigravity IDE': {
    icon: Triangle,
    rgb: '168, 85, 247',
    iconColor: '#c084fc',
  },
  'Generative AI': {
    icon: Sparkles,
    rgb: '168, 85, 247',
    iconColor: '#d8b4fe',
  },
  'Machine Learning': {
    icon: BarChart3,
    rgb: '6, 182, 212',
    iconColor: '#22d3ee',
  },
  NLP: {
    icon: MessageSquareText,
    rgb: '59, 130, 246',
    iconColor: '#60a5fa',
  },
  LLMs: {
    icon: Brain,
    rgb: '168, 85, 247',
    iconColor: '#c084fc',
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
  'Prompt Engineering': {
    icon: Terminal,
    rgb: '59, 130, 246',
    iconColor: '#60a5fa',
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
      'border-violet-400/40 bg-gradient-to-br from-blue-600/35 via-indigo-600/25 to-violet-600/30 shadow-[0_0_24px_-6px_rgba(139,92,246,0.55)]',
    cardBorder:
      'border-violet-500/35 hover:border-violet-400/65 shadow-[0_0_38px_-18px_rgba(139,92,246,0.35)]',
    bottomGlow: 'from-transparent via-violet-500/65 to-transparent',
  },
  backend: {
    icon: SiDjango,
    iconColor: '#34d399',
    iconBg:
      'border-teal-400/40 bg-gradient-to-br from-emerald-600/35 to-teal-500/25 shadow-[0_0_24px_-6px_rgba(20,184,166,0.55)]',
    cardBorder:
      'border-teal-500/35 hover:border-teal-400/65 shadow-[0_0_38px_-18px_rgba(20,184,166,0.35)]',
    bottomGlow: 'from-transparent via-teal-400/65 to-transparent',
  },
  database: {
    icon: Database,
    iconColor: '#38bdf8',
    iconBg:
      'border-blue-400/40 bg-gradient-to-br from-blue-600/35 to-cyan-500/25 shadow-[0_0_24px_-6px_rgba(59,130,246,0.55)]',
    cardBorder:
      'border-blue-500/35 hover:border-blue-400/65 shadow-[0_0_38px_-18px_rgba(59,130,246,0.35)]',
    bottomGlow: 'from-transparent via-blue-400/65 to-transparent',
  },
  fundamentals: {
    icon: Cpu,
    iconColor: '#22d3ee',
    iconBg:
      'border-cyan-400/40 bg-gradient-to-br from-cyan-600/35 to-blue-600/25 shadow-[0_0_24px_-6px_rgba(6,182,212,0.55)]',
    cardBorder:
      'border-cyan-500/35 hover:border-cyan-400/65 shadow-[0_0_38px_-18px_rgba(6,182,212,0.35)]',
    bottomGlow: 'from-transparent via-cyan-400/65 to-transparent',
  },
  tools: {
    icon: Wrench,
    iconColor: '#fbbf24',
    iconBg:
      'border-orange-400/40 bg-gradient-to-br from-orange-600/35 to-amber-500/25 shadow-[0_0_24px_-6px_rgba(249,115,22,0.5)]',
    cardBorder:
      'border-orange-500/35 hover:border-orange-400/65 shadow-[0_0_38px_-18px_rgba(249,115,22,0.3)]',
    bottomGlow: 'from-transparent via-orange-400/65 to-transparent',
  },
  interests: {
    icon: BrainCircuit,
    iconColor: '#c084fc',
    iconBg:
      'border-purple-400/40 bg-gradient-to-br from-purple-600/35 to-fuchsia-600/25 shadow-[0_0_24px_-6px_rgba(168,85,247,0.55)]',
    cardBorder:
      'border-purple-500/35 hover:border-purple-400/65 shadow-[0_0_38px_-18px_rgba(168,85,247,0.35)]',
    bottomGlow: 'from-transparent via-purple-400/65 to-transparent',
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
          className="mt-2.5 h-1 w-14 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 shadow-sm shadow-violet-500/50"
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
                    <h3 className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400">{category.subtitle}</p>
                  </div>
                </div>

                {/* Glowing Pill Badges */}
                <div className="flex flex-wrap items-center gap-2.5">
                  {category.items.map((skill) => {
                    const visual =
                      SKILL_VISUALS[skill.name] ?? DEFAULT_SKILL_VISUAL;
                    const SkillIcon = visual.icon;
                    const sublabel =
                      'sublabel' in skill ? skill.sublabel : undefined;

                    return (
                      <div
                        key={skill.name}
                        style={makeBrandStyle(visual)}
                        className={`skill-pill inline-flex cursor-default items-center gap-2 rounded-full ${
                          sublabel ? 'px-4 py-2' : 'px-3.5 py-1.5'
                        }`}
                      >
                        <SkillIcon
                          className="h-4 w-4 shrink-0"
                          style={{ color: visual.iconColor }}
                        />
                        {sublabel ? (
                          <div className="flex flex-col leading-tight">
                            <span className="text-xs font-semibold text-white sm:text-sm">
                              {skill.name}
                            </span>
                            <span className="text-[11px] font-medium text-slate-300">
                              {sublabel}
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs font-semibold text-slate-100 sm:text-sm">
                            {skill.name}
                          </span>
                        )}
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

      {/* Footer tagline matching screenshot */}
      <Reveal delay={0.2} className="mt-10 flex items-center justify-center">
        <div className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-300">
          <Rocket className="h-4 w-4 text-violet-400" />
          <span>
            Always learning.{' '}
            <span className="font-semibold text-violet-400">
              Always building.
            </span>
          </span>
        </div>
      </Reveal>
    </section>
  );
}
