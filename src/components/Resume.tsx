import { ArrowUpRight, Download, Eye } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeading } from './MotionPrimitives';

export function Resume() {
  return (
    <section
      id="resume"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        title="Resume"
        description={PORTFOLIO_DATA.resume.subtitle}
      />

      <div className="surface-card flex flex-col justify-between gap-8 rounded-3xl p-7 sm:p-10 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-emerald-400">
            {PORTFOLIO_DATA.resume.role}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            {PORTFOLIO_DATA.personal.name} — Curriculum Vitae
          </h3>
          <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
            {PORTFOLIO_DATA.resume.description}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <a
            href={PORTFOLIO_DATA.resume.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>View Resume</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={PORTFOLIO_DATA.resume.pdfUrl}
            download={PORTFOLIO_DATA.resume.pdfFileName}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#232836] bg-[#0a0c10] px-6 py-3 text-base font-semibold text-white transition hover:border-[#363e52] hover:bg-[#151922]"
          >
            <Download
              className="h-4 w-4 text-emerald-400"
              aria-hidden="true"
            />
            <span>Download PDF</span>
          </a>
        </div>
      </div>
    </section>
  );
}
