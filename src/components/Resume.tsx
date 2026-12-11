import { Download, ExternalLink, FileText } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

export function Resume() {
  return (
    <section
      id="resume"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Resume"
        title={PORTFOLIO_DATA.resume.heading}
        description={PORTFOLIO_DATA.resume.subtitle}
      />

      <Reveal className="mx-auto max-w-2xl">
        <div className="glass-card glass-card-hover relative overflow-hidden rounded-3xl border-violet-500/30 p-7 text-center shadow-[0_0_45px_-18px_rgba(139,92,246,0.35)] sm:p-10">
          {/* Subtle purple and blue ambient highlights */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600/20 via-blue-600/15 to-cyan-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent"
          />

          <div className="relative flex flex-col items-center">
            {/* Resume Icon */}
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/35 bg-gradient-to-br from-violet-600/30 to-blue-600/25 text-violet-200 shadow-lg shadow-violet-600/20">
              <FileText className="h-7 w-7" />
            </div>

            <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {PORTFOLIO_DATA.personal.name}
            </h3>

            <p className="mt-2 bg-gradient-to-r from-violet-300 via-blue-300 to-cyan-300 bg-clip-text text-sm font-semibold text-transparent sm:text-base">
              {PORTFOLIO_DATA.resume.role}
            </p>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
              {PORTFOLIO_DATA.resume.description}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex w-full flex-col justify-center gap-3.5 sm:w-auto sm:flex-row">
              <a
                href={PORTFOLIO_DATA.resume.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-blue-400/60 hover:bg-slate-800/90 hover:text-white"
              >
                <ExternalLink className="h-4 w-4 text-blue-400" />
                <span>View Resume</span>
              </a>

              <a
                href={PORTFOLIO_DATA.resume.pdfUrl}
                download={PORTFOLIO_DATA.resume.pdfFileName}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"
          />
        </div>
      </Reveal>
    </section>
  );
}
