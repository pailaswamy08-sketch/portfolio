import { CalendarClock, GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

export function Education() {
  return (
    <section
      id="education"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Academic Timeline"
        title={PORTFOLIO_DATA.education.heading}
        description={PORTFOLIO_DATA.education.subheading}
      />

      <div className="mx-auto max-w-4xl">
        <div className="relative pl-8 sm:pl-12">
          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-0.5 bg-gradient-to-b from-violet-500 via-blue-500 to-transparent sm:left-4"
          />

          {PORTFOLIO_DATA.education.entries.map((entry) => (
            <Reveal key={entry.degree} className="relative pb-4">
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute top-6 -left-8 flex h-7 w-7 items-center justify-center rounded-full border border-violet-400/60 bg-[#0b1120] shadow-lg shadow-violet-600/30 sm:-left-11 sm:h-8 sm:w-8"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-violet-400 to-blue-400" />
              </span>

              <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-600/20 to-blue-600/20 text-violet-300">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {entry.degree}
                      </h3>
                      <p className="mt-1 text-base font-medium text-blue-300">
                        {entry.institution}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400 sm:text-sm">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" />
                          {entry.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarClock className="h-3.5 w-3.5 text-violet-400" />
                          {entry.timelineLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {entry.status}
                  </span>
                </div>

                {/* Progress bar across 4-year B.Tech */}
                <div className="mt-6 rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4">
                  <div className="mb-2 flex items-center justify-between font-mono text-xs text-slate-400">
                    <span>Undergraduate Progression</span>
                    <span className="text-violet-300">3rd Year Active</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { label: 'Year 1', state: 'completed' },
                      { label: 'Year 2', state: 'completed' },
                      { label: 'Year 3', state: 'active' },
                      { label: 'Year 4', state: 'upcoming' },
                    ].map((yr) => (
                      <div key={yr.label} className="space-y-1.5">
                        <div
                          className={`h-2 rounded-full ${
                            yr.state === 'completed'
                              ? 'bg-gradient-to-r from-violet-500 to-blue-500'
                              : yr.state === 'active'
                                ? 'bg-gradient-to-r from-blue-400 to-cyan-400 shadow-sm shadow-blue-400/40'
                                : 'bg-slate-800'
                          }`}
                        />
                        <p
                          className={`text-center font-mono text-[11px] ${
                            yr.state === 'active'
                              ? 'font-semibold text-blue-300'
                              : yr.state === 'completed'
                                ? 'text-slate-300'
                                : 'text-slate-500'
                          }`}
                        >
                          {yr.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Focus Areas */}
                <div className="mt-6">
                  <p className="mb-2.5 font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    Key Academic &amp; Technical Focus
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {entry.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-lg border border-slate-800 bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-slate-300"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
