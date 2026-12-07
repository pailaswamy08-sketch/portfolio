import { Download, Eye, FileCode2, FileText } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

interface ResumeProps {
  onOpenPreview: () => void;
}

export function Resume({ onOpenPreview }: ResumeProps) {
  return (
    <section
      id="resume"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Curriculum Vitae"
        title={PORTFOLIO_DATA.resume.heading}
        description={PORTFOLIO_DATA.resume.description}
      />

      <Reveal className="mx-auto max-w-4xl">
        <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-violet-600/15 blur-3xl"
          />

          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 font-mono text-xs text-blue-200">
                <FileText className="h-3.5 w-3.5 text-blue-300" />
                <span>Fresher Resume · Software &amp; Python Developer</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-white">
                {PORTFOLIO_DATA.personal.name} — Academic &amp; Technical Resume
              </h3>

              <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Structured for entry-level Software Developer and Python Developer
                placement interviews — highlighting B.Tech CSE education at KL
                University, core computer science fundamentals, technical skills,
                academic projects, and Generative AI interests.
              </p>

              <div className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2 font-mono text-xs text-slate-400">
                <FileCode2 className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                <span>
                  Editable PDF link:{' '}
                  <code className="text-slate-200">
                    {PORTFOLIO_DATA.resume.pdfUrl}
                  </code>
                </span>
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">
              <a
                href={PORTFOLIO_DATA.resume.pdfUrl}
                download={PORTFOLIO_DATA.resume.pdfFileName}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={onOpenPreview}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-700/80 bg-slate-900/75 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-slate-800/80"
              >
                <Eye className="h-4 w-4 text-blue-400" />
                <span>View Resume</span>
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
