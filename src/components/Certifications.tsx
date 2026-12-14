import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Calendar,
  Cloud,
  Download,
  Eye,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  PORTFOLIO_DATA,
  type CertificateItem,
} from '../data/portfolio';
import { CertificatePreviewModal } from './CertificatePreviewModal';
import { Reveal } from './MotionPrimitives';

function AnimatedStatCounter({
  target,
  label,
  delay = 0,
}: {
  target: number;
  label: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;

    let rafId = 0;
    const duration = 900;
    const start = performance.now() + delay;

    const tick = (now: number) => {
      if (now < start) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [delay, inView, prefersReducedMotion, target]);

  const displayCount = prefersReducedMotion && inView ? target : count;
  const formatted = String(displayCount).padStart(2, '0');

  return (
    <div
      ref={ref}
      className="glass-card glass-card-hover relative overflow-hidden rounded-2xl border-violet-500/25 px-6 py-5 text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent"
      />
      <p className="text-gradient-accent tabular-nums font-mono text-3xl font-extrabold tracking-tight sm:text-4xl">
        {formatted}
      </p>
      <p className="mt-1.5 text-xs font-medium tracking-wide text-slate-300 sm:text-sm">
        {label}
      </p>
    </div>
  );
}

function CertificateCard({
  certificate,
  onView,
  variant = 'course',
}: {
  certificate: CertificateItem;
  onView: (item: CertificateItem) => void;
  variant?: 'course' | 'internship';
}) {
  const isInternship = variant === 'internship';

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl p-[1px] transition-transform duration-300 hover:-translate-y-1.5 ${
        isInternship
          ? 'bg-gradient-to-br from-cyan-500/45 via-blue-500/30 to-violet-500/45 shadow-[0_0_50px_-16px_rgba(59,130,246,0.38)]'
          : 'bg-gradient-to-br from-violet-500/45 via-indigo-500/25 to-blue-500/45 shadow-[0_0_42px_-16px_rgba(139,92,246,0.35)]'
      }`}
    >
      <div className="glass-card flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] border-0 bg-[#080d1a]/95 p-5 sm:p-6">
        {/* Actual PDF-Rendered Preview Image */}
        <button
          type="button"
          onClick={() => onView(certificate)}
          aria-label={`Preview ${certificate.title}`}
          className="group/img relative mb-5 block w-full overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-950/90 p-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          <div className="relative flex items-center justify-center overflow-hidden rounded-xl bg-white/5">
            <img
              src={certificate.previewImage}
              alt={`${certificate.title} preview`}
              loading="lazy"
              className="max-h-64 w-full rounded-xl object-contain transition-transform duration-500 group-hover/img:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-950/55 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover/img:opacity-100">
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/50 bg-slate-900/90 px-4 py-2 text-xs font-semibold text-white shadow-lg">
                <Eye className="h-3.5 w-3.5 text-violet-300" />
                <span>Click to Preview &amp; Zoom</span>
              </span>
            </div>
          </div>
        </button>

        {/* Category + Issuer Row */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
              isInternship
                ? 'border-cyan-400/35 bg-cyan-500/12 text-cyan-200'
                : 'border-violet-400/35 bg-violet-500/12 text-violet-200'
            }`}
          >
            {isInternship ? (
              <Briefcase className="h-3 w-3 text-cyan-300" />
            ) : (
              <Cloud className="h-3 w-3 text-violet-300" />
            )}
            <span>{certificate.category}</span>
          </span>

          {certificate.issueDate ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <Calendar className="h-3.5 w-3.5 text-blue-400" />
              <span>{certificate.issueDate}</span>
            </span>
          ) : null}
        </div>

        {/* Title & Issuer */}
        <h4 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
          {certificate.title}
        </h4>
        <p className="mt-1.5 text-xs font-medium text-slate-300 sm:text-sm">
          <span className="text-slate-400">
            {certificate.issuerLabel ?? 'Issued by'}:{' '}
          </span>
          <span
            className={
              isInternship
                ? 'font-semibold text-cyan-300'
                : 'font-semibold text-blue-300'
            }
          >
            {certificate.issuer}
          </span>
        </p>

        {/* Skills Learned */}
        <div className="mt-5">
          <p className="mb-2 font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            {isInternship ? 'Skills Learned' : 'Skills Covered'}
          </p>
          <div className="flex flex-wrap gap-2">
            {certificate.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 text-xs font-medium text-slate-200 transition hover:border-violet-400/50 hover:text-white"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-auto flex flex-wrap gap-3 border-t border-slate-800/80 pt-5 mt-6">
          <button
            type="button"
            onClick={() => onView(certificate)}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:brightness-110 sm:text-sm"
          >
            <Eye className="h-4 w-4" />
            <span>View Certificate</span>
          </button>

          <a
            href={certificate.pdfUrl}
            download={certificate.pdfFileName}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-blue-400/50 hover:text-white sm:text-sm"
          >
            <Download className="h-4 w-4 text-blue-400" />
            <span>Download Certificate</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function Certifications() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Cloud Computing'>(
    'All'
  );
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateItem | null>(null);

  const filteredCourses =
    activeFilter === 'All'
      ? PORTFOLIO_DATA.certifications.courses
      : PORTFOLIO_DATA.certifications.courses.filter(
          (cert) => cert.category === activeFilter
        );

  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Section Heading */}
      <Reveal className="mx-auto mb-10 flex max-w-3xl flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1 font-mono text-xs font-medium tracking-wider text-violet-300 uppercase">
          <Award className="h-3.5 w-3.5 text-violet-400" />
          <span>Credentials</span>
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {PORTFOLIO_DATA.certifications.heading}
        </h2>
        <span
          aria-hidden="true"
          className="mt-2.5 h-1 w-16 rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 shadow-sm shadow-violet-500/50"
        />
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {PORTFOLIO_DATA.certifications.subtitle}
        </p>
      </Reveal>

      {/* Animated Counters */}
      <Reveal className="mx-auto mb-14 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
        {PORTFOLIO_DATA.certifications.stats.map((stat, idx) => (
          <AnimatedStatCounter
            key={stat.label}
            target={stat.value}
            label={stat.label}
            delay={idx * 100}
          />
        ))}
      </Reveal>

      {/* Subsection 1: Course Certifications */}
      <div className="mb-16">
        <Reveal className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-500/15 text-violet-300">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                Course Certifications
              </h3>
              <p className="text-xs text-slate-400 sm:text-sm">
                Industry-verified cloud architecture and foundational credentials
              </p>
            </div>
          </div>

          {/* Category Filters */}
          <div
            role="group"
            aria-label="Filter course certifications"
            className="inline-flex items-center gap-1 rounded-full border border-slate-800 bg-slate-900/75 p-1"
          >
            {PORTFOLIO_DATA.certifications.courseCategories.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`relative min-h-[40px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="cert-filter-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-violet-400/40 bg-gradient-to-r from-violet-600/40 to-blue-600/40"
                    />
                  ) : null}
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {filteredCourses.map((certificate, idx) => (
            <Reveal key={certificate.id} delay={idx * 0.08}>
              <CertificateCard
                certificate={certificate}
                onView={setSelectedCertificate}
                variant="course"
              />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Subsection 2: Internship Certifications */}
      <div>
        <Reveal className="mb-7 flex flex-col items-center text-center">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
            <Layers className="h-5 w-5" />
          </div>
          <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
            Internship Certifications
          </h3>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400 sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
            <span>Hands-on virtual internship credential</span>
          </p>
        </Reveal>

        <Reveal className="mx-auto max-w-2xl">
          <CertificateCard
            certificate={PORTFOLIO_DATA.certifications.internship}
            onView={setSelectedCertificate}
            variant="internship"
          />
        </Reveal>
      </div>

      <CertificatePreviewModal
        key={selectedCertificate?.id ?? 'closed'}
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
