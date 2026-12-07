import {
  Code2,
  Cpu,
  Database,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { PORTFOLIO_DATA, type SkillCategory } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

const SKILL_ICONS: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  database: Database,
  cpu: Cpu,
  server: Server,
  wrench: Wrench,
  sparkles: Sparkles,
};

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  { iconBox: string; badge: string }
> = {
  violet: {
    iconBox:
      'border-violet-400/30 bg-violet-500/15 text-violet-300',
    badge:
      'border-violet-400/25 bg-violet-500/10 text-violet-200',
  },
  blue: {
    iconBox: 'border-blue-400/30 bg-blue-500/15 text-blue-300',
    badge: 'border-blue-400/25 bg-blue-500/10 text-blue-200',
  },
  cyan: {
    iconBox: 'border-cyan-400/30 bg-cyan-500/15 text-cyan-300',
    badge: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-200',
  },
  indigo: {
    iconBox:
      'border-indigo-400/30 bg-indigo-500/15 text-indigo-300',
    badge:
      'border-indigo-400/25 bg-indigo-500/10 text-indigo-200',
  },
};

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Capabilities"
        title={PORTFOLIO_DATA.skills.heading}
        description={PORTFOLIO_DATA.skills.subheading}
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PORTFOLIO_DATA.skills.categories.map((category, index) => {
          const Icon = SKILL_ICONS[category.iconName];
          const styles = ACCENT_STYLES[category.accent];

          return (
            <Reveal key={category.id} delay={index * 0.06}>
              <div className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-6">
                <div className="mb-5 flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${styles.iconBox}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400">{category.subtitle}</p>
                  </div>
                </div>

                <ul className="mt-auto space-y-2.5">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-slate-950/60 px-3.5 py-2.5 transition hover:border-slate-700"
                    >
                      <span className="text-sm font-medium text-slate-100">
                        {skill.name}
                      </span>
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${styles.badge}`}
                      >
                        {skill.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
