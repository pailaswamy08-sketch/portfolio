import {
  Code2,
  GraduationCap,
  Layers,
  MapPin,
  Rocket,
  Star,
  Target,
  Zap,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { HighlightedText } from './HighlightedText';
import { Reveal } from './MotionPrimitives';

const ABOUT_ICONS = {
  graduation: GraduationCap,
  layers: Layers,
  target: Target,
  rocket: Rocket,
};

const ABOUT_HIGHLIGHT_RULES = [
  { phrase: 'Swamy Pyla', className: 'font-semibold text-white' },
  { phrase: 'KL University', className: 'font-medium text-slate-100' },
  { phrase: 'Python programming', className: 'font-semibold text-violet-300' },
  { phrase: 'Artificial Intelligence', className: 'font-semibold text-violet-300' },
  { phrase: 'Machine Learning', className: 'font-semibold text-violet-300' },
  { phrase: 'Generative AI', className: 'font-semibold text-violet-300' },
  { phrase: 'Software Developer', className: 'font-semibold text-violet-300' },
  { phrase: 'Software Engineering', className: 'font-semibold text-slate-100' },
  { phrase: 'scalable applications', className: 'font-medium text-violet-200' },
  { phrase: 'intelligent solutions', className: 'font-medium text-blue-200' },
] as const;

export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Heading matching screenshot */}
      <Reveal className="mx-auto mb-12 flex max-w-2xl flex-col items-center text-center">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          About <span className="text-violet-400">Me</span>
        </h2>
        <span
          aria-hidden="true"
          className="mt-2.5 h-1 w-14 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 shadow-sm shadow-violet-500/50"
        />
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          <HighlightedText
            text="Building strong foundations in Software Engineering while exploring Artificial Intelligence, Machine Learning, and Generative AI."
            rules={ABOUT_HIGHLIGHT_RULES}
          />
        </p>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left Narrative Card */}
        <Reveal className="lg:col-span-6">
          <div className="glass-card flex h-full flex-col justify-between rounded-3xl border-violet-500/35 p-6 shadow-[0_0_45px_-18px_rgba(139,92,246,0.32)] transition duration-300 hover:border-violet-400/60 sm:p-8">
            <div>
              <div className="mb-5 flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-xs text-violet-300">
                    <Code2 className="h-3.5 w-3.5 text-violet-400" />
                    <span>// profile_summary.md</span>
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                    {PORTFOLIO_DATA.personal.name}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {PORTFOLIO_DATA.personal.professionalStatus}
                </span>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {PORTFOLIO_DATA.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>
                    <HighlightedText
                      text={paragraph}
                      rules={ABOUT_HIGHLIGHT_RULES}
                    />
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-800/80 pt-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200">
                <GraduationCap className="h-3.5 w-3.5 text-blue-300" />
                <span>KL University</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200">
                <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                <span>Andhra Pradesh, India</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200">
                <Star className="h-3.5 w-3.5 text-violet-300" />
                <span>B.Tech CSE – 3rd Year</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/45 bg-violet-600/20 px-3.5 py-1.5 text-xs font-semibold text-violet-200 shadow-sm shadow-violet-600/20">
                <Zap className="h-3.5 w-3.5 text-violet-300" />
                <span>Passionate about Generative AI</span>
              </span>
            </div>
          </div>
        </Reveal>

        {/* Right 4 Highlight Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          {PORTFOLIO_DATA.about.cards.map((card, index) => {
            const Icon = ABOUT_ICONS[card.iconName];
            return (
              <Reveal key={card.title} delay={index * 0.07}>
                <div className="glass-card glass-card-hover flex h-full flex-col rounded-2xl border-slate-800/90 p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/25">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {card.title}
                  </h3>

                  {'bullets' in card && card.bullets ? (
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {card.bullets.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : 'description' in card ? (
                    <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      <HighlightedText
                        text={card.description}
                        rules={ABOUT_HIGHLIGHT_RULES}
                      />
                    </p>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
