import {
  BarChart3,
  Boxes,
  Brain,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  MessageSquareText,
  Network,
  Settings,
  Sparkles,
  Terminal,
  TrendingUp,
  Triangle,
  Wrench,
} from 'lucide-react';
import type { CSSProperties, ComponentType } from 'react';
import {
  SiC,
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
import { SectionHeading } from './MotionPrimitives';

type IconComponent = ComponentType<{ className?: string; style?: CSSProperties }>;

interface SkillVisual {
  icon: IconComponent;
  iconColor: string;
}

const DEFAULT_SKILL_VISUAL: SkillVisual = {
  icon: Code2,
  iconColor: '#94a3b8',
};

const SKILL_VISUALS: Record<string, SkillVisual> = {
  Python: { icon: SiPython, iconColor: '#ffd43b' },
  C: { icon: SiC, iconColor: '#60a5fa' },
  FastAPI: { icon: SiFastapi, iconColor: '#2dd4bf' },
  Django: { icon: SiDjango, iconColor: '#34d399' },
  Flask: { icon: SiFlask, iconColor: '#e2e8f0' },
  SQL: { icon: Database, iconColor: '#38bdf8' },
  MySQL: { icon: SiMysql, iconColor: '#38bdf8' },
  PostgreSQL: { icon: SiPostgresql, iconColor: '#60a5fa' },
  DSA: { icon: TrendingUp, iconColor: '#4ade80' },
  OOP: { icon: Boxes, iconColor: '#93c5fd' },
  DBMS: { icon: Database, iconColor: '#38bdf8' },
  'Operating Systems': { icon: Settings, iconColor: '#94a3b8' },
  'Computer Networks': { icon: Network, iconColor: '#38bdf8' },
  Git: { icon: SiGit, iconColor: '#fb923c' },
  GitHub: { icon: SiGithub, iconColor: '#f8fafc' },
  'VS Code': { icon: VscVscode, iconColor: '#38bdf8' },
  'Google Colab': { icon: SiGooglecolab, iconColor: '#fbbf24' },
  Swagger: { icon: SiSwagger, iconColor: '#4ade80' },
  Postman: { icon: SiPostman, iconColor: '#fb923c' },
  'Antigravity IDE': { icon: Triangle, iconColor: '#4ade80' },
  'Generative AI': { icon: Sparkles, iconColor: '#4ade80' },
  'Machine Learning': { icon: BarChart3, iconColor: '#38bdf8' },
  NLP: { icon: MessageSquareText, iconColor: '#60a5fa' },
  LLMs: { icon: Brain, iconColor: '#4ade80' },
  NumPy: { icon: SiNumpy, iconColor: '#38bdf8' },
  Pandas: { icon: SiPandas, iconColor: '#cbd5e1' },
  'Prompt Engineering': { icon: Terminal, iconColor: '#4ade80' },
};

const CATEGORY_ICONS: Record<SkillCategory['id'], IconComponent> = {
  languages: SiPython,
  backend: SiFastapi,
  database: Database,
  fundamentals: Cpu,
  tools: Wrench,
  interests: BrainCircuit,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        title="Technical Skills"
        accentWord="Skills"
        description={PORTFOLIO_DATA.skills.subheading}
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PORTFOLIO_DATA.skills.categories.map((category) => {
          const CategoryIcon = CATEGORY_ICONS[category.id] ?? Code2;

          return (
            <div
              key={category.id}
              className="surface-card surface-card-hover flex h-full flex-col rounded-3xl p-6"
            >
              <div className="mb-5 flex items-center gap-3.5 border-b border-[#232836] pb-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#232836] bg-[#0a0c10] text-emerald-400">
                  <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-white">
                    {category.title}
                  </h3>
                  <p className="text-sm text-slate-400">{category.subtitle}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.items.map((skill) => {
                  const visual =
                    SKILL_VISUALS[skill.name] ?? DEFAULT_SKILL_VISUAL;
                  const SkillIcon = visual.icon;
                  const sublabel =
                    'sublabel' in skill ? skill.sublabel : undefined;

                  return (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#232836] bg-[#0a0c10] px-3.5 py-2 text-slate-100"
                    >
                      <SkillIcon
                        className="h-4 w-4 shrink-0"
                        style={{ color: visual.iconColor }}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium">{skill.name}</span>
                      {sublabel ? (
                        <span className="text-xs text-slate-400">
                          {sublabel.replace(/[()]/g, '')}
                        </span>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
