import { Compass, GraduationCap, Layers, Target } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

const ABOUT_ICONS = {
  graduation: GraduationCap,
  layers: Layers,
  target: Target,
  compass: Compass,
};

export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Background"
        title={PORTFOLIO_DATA.about.heading}
        description="Building strong fundamentals in software engineering while exploring backend architecture and Generative AI."
      />

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Narrative Card */}
        <Reveal className="lg:col-span-6">
          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <div className="mb-5 flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div>
                <p className="font-mono text-xs text-violet-300">
                  // profile_summary.md
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  {PORTFOLIO_DATA.personal.name}
                </h3>
              </div>
              <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-300">
                {PORTFOLIO_DATA.personal.professionalStatus}
              </span>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              {PORTFOLIO_DATA.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/80 pt-5">
              <span className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300">
                KL University
              </span>
              <span className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300">
                B.Tech CSE · 3rd Year
              </span>
              <span className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-200">
                Python &amp; Generative AI Focus
              </span>
            </div>
          </div>
        </Reveal>

        {/* 4 Highlight Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          {PORTFOLIO_DATA.about.cards.map((card, index) => {
            const Icon = ABOUT_ICONS[card.iconName];
            return (
              <Reveal key={card.title} delay={index * 0.08}>
                <div className="glass-card glass-card-hover h-full rounded-2xl p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/25 bg-gradient-to-br from-violet-600/20 to-blue-600/20 text-violet-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {card.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
