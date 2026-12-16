import { Briefcase, Calendar, Cloud, Download, Eye } from 'lucide-react';
import { useState } from 'react';
import {
  PORTFOLIO_DATA,
  type CertificateItem,
} from '../data/portfolio';
import { CertificatePreviewModal } from './CertificatePreviewModal';
import { SectionHeading } from './MotionPrimitives';

function CertificateCard({
  certificate,
  onView,
}: {
  certificate: CertificateItem;
  onView: (item: CertificateItem) => void;
}) {
  const isInternship = certificate.category === 'Internship';

  return (
    <article className="surface-card surface-card-hover group flex h-full flex-col overflow-hidden rounded-3xl p-5 sm:p-6">
      {/* Preview Image */}
      <button
        type="button"
        onClick={() => onView(certificate)}
        aria-label={`Preview ${certificate.title}`}
        className="group/img relative mb-5 block w-full overflow-hidden rounded-2xl border border-[#232836] bg-[#0a0c10] p-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
      >
        <div className="relative flex aspect-[16/11] items-center justify-center overflow-hidden rounded-xl bg-[#07090c]">
          <img
            src={certificate.previewImage}
            alt={`${certificate.title} preview`}
            loading="lazy"
            className="h-full w-full rounded-xl object-contain transition-transform duration-300 group-hover/img:scale-[1.02]"
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity duration-200 group-hover/img:opacity-100">
            <span className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/50 bg-[#12151c] px-4 py-2 text-xs font-semibold text-white">
              <Eye className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>Preview &amp; Zoom</span>
            </span>
          </div>
        </div>
      </button>

      {/* Category + Date */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${
            isInternship
              ? 'border-sky-500/35 bg-[#10202e] text-sky-300'
              : 'border-emerald-500/35 bg-[#12261c] text-emerald-300'
          }`}
        >
          {isInternship ? (
            <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{certificate.category}</span>
        </span>

        {certificate.issueDate ? (
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{certificate.issueDate}</span>
          </span>
        ) : null}
      </div>

      {/* Title & Issuer */}
      <h3 className="font-display text-xl font-bold tracking-tight text-white">
        {certificate.title}
      </h3>
      <p className="mt-1.5 text-sm text-slate-300">
        <span className="text-slate-400">
          {certificate.issuerLabel ?? 'Issued by'}:{' '}
        </span>
        <span className="font-semibold text-slate-100">
          {certificate.issuer}
        </span>
      </p>

      {/* Skills Covered */}
      <div className="mt-4 flex flex-wrap gap-2">
        {certificate.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-[#232836] bg-[#0a0c10] px-3 py-1 text-xs font-medium text-slate-300"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="mt-auto flex flex-wrap gap-3 border-t border-[#232836] pt-5 mt-6">
        <button
          type="button"
          onClick={() => onView(certificate)}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
          <span>View</span>
        </button>

        <a
          href={certificate.pdfUrl}
          download={certificate.pdfFileName}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#232836] bg-[#0a0c10] px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-[#363e52] hover:text-white"
        >
          <Download className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span>Download</span>
        </a>
      </div>
    </article>
  );
}

export function Certifications() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateItem | null>(null);

  const allCredentials: CertificateItem[] = [
    ...PORTFOLIO_DATA.certifications.courses,
    PORTFOLIO_DATA.certifications.internship,
  ];

  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        title="Certifications & Internship"
        accentWord="Internship"
        description={PORTFOLIO_DATA.certifications.subtitle}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {allCredentials.map((certificate) => (
          <CertificateCard
            key={certificate.id}
            certificate={certificate}
            onView={setSelectedCertificate}
          />
        ))}
      </div>

      <CertificatePreviewModal
        key={selectedCertificate?.id ?? 'closed'}
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
