import { GraduationCap, Rocket, Target } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeading } from './MotionPrimitives';

export function About() {
  const [educationCard, , objectiveCard, exploringCard] =
    PORTFOLIO_DATA.about.cards;

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        title="About Me"
        accentWord="Me"
        description="A closer look at my background, education, and what I enjoy building."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Human Story */}
        <div className="surface-card rounded-3xl p-7 sm:p-9 lg:col-span-7">
          <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
            {PORTFOLIO_DATA.personal.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-emerald-400">
            {PORTFOLIO_DATA.personal.location}
          </p>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-200 sm:text-lg">
            {PORTFOLIO_DATA.about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Education, Objective & Exploring */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          {educationCard && 'bullets' in educationCard && educationCard.bullets ? (
            <div className="surface-card rounded-3xl p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#232836] bg-[#0a0c10] text-emerald-400">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {educationCard.title}
                </h3>
              </div>
              <ul className="space-y-2 text-base text-slate-300">
                {educationCard.bullets.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {objectiveCard && 'description' in objectiveCard ? (
            <div className="surface-card rounded-3xl p-6 sm:p-7">
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#232836] bg-[#0a0c10] text-sky-400">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {objectiveCard.title}
                </h3>
              </div>
              <p className="text-base leading-relaxed text-slate-300">
                {objectiveCard.description}
              </p>
            </div>
          ) : null}

          {exploringCard && 'bullets' in exploringCard && exploringCard.bullets ? (
            <div className="surface-card rounded-3xl p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#232836] bg-[#0a0c10] text-emerald-400">
                  <Rocket className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {exploringCard.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {exploringCard.bullets.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[#232836] bg-[#0a0c10] px-3 py-1.5 text-sm font-medium text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
