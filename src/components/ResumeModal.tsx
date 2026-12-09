import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-700/80 bg-[#0b101d] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#090d18] px-5 py-4">
              <div>
                <h3
                  id="resume-modal-title"
                  className="font-display text-lg font-bold text-white"
                >
                  Swamy Pyla — Fresher Resume Preview
                </h3>
                <p className="text-xs text-slate-400">
                  Tailored for Software Developer &amp; Python Developer roles
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={PORTFOLIO_DATA.resume.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-blue-400/50 hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open PDF</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.resume.pdfUrl}
                  download={PORTFOLIO_DATA.resume.pdfFileName}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="hidden items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-violet-400/50 sm:inline-flex"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="rounded-xl p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Paper Resume Preview */}
            <div className="overflow-y-auto bg-slate-950/80 p-4 sm:p-8">
              <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 text-slate-900 shadow-xl sm:p-10">
                {/* Resume Header */}
                <div className="border-b-2 border-slate-900 pb-4">
                  <h4 className="font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                    SWAMY PYLA
                  </h4>
                  <p className="mt-1 text-sm font-semibold text-violet-700">
                    Aspiring Software Developer / Python Developer (Fresher)
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                    <span>KL University, Andhra Pradesh, India</span>
                    <span>•</span>
                    <span>
                      GitHub:{' '}
                      <a
                        href={PORTFOLIO_DATA.socials.github.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 underline"
                      >
                        github.com/pailaswamy08-sketch
                      </a>
                    </span>
                    <span>•</span>
                    <span>
                      Email:{' '}
                      {PORTFOLIO_DATA.socials.email.isPlaceholder ? (
                        '[Editable Placeholder]'
                      ) : (
                        <a
                          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                            PORTFOLIO_DATA.socials.email.placeholderDisplay
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-700 underline"
                        >
                          {PORTFOLIO_DATA.socials.email.placeholderDisplay}
                        </a>
                      )}
                    </span>
                    <span>•</span>
                    <span>
                      LinkedIn:{' '}
                      {PORTFOLIO_DATA.socials.linkedin.isPlaceholder ? (
                        '[Editable Placeholder]'
                      ) : (
                        <a
                          href={PORTFOLIO_DATA.socials.linkedin.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-700 underline"
                        >
                          {PORTFOLIO_DATA.socials.linkedin.placeholderDisplay}
                        </a>
                      )}
                    </span>
                  </div>
                </div>

                {/* Career Objective */}
                <div className="mt-5">
                  <h5 className="font-display border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
                    Career Objective
                  </h5>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    Third-year B.Tech Computer Science and Engineering student at
                    KL University seeking an entry-level Software Developer or
                    Python Developer role. Strong foundation in Python,
                    Object-Oriented Programming, Data Structures &amp;
                    Algorithms, SQL/DBMS, and backend APIs, with a keen interest
                    in Artificial Intelligence, Machine Learning, and Generative
                    AI.
                  </p>
                </div>

                {/* Education */}
                <div className="mt-5">
                  <h5 className="font-display border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
                    Education
                  </h5>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        B.Tech – Computer Science and Engineering
                      </p>
                      <p className="text-xs text-slate-700">
                        KL University, Andhra Pradesh, India
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-600">
                      Currently Pursuing – 3rd Year
                    </span>
                  </div>
                </div>

                {/* Technical Skills */}
                <div className="mt-5">
                  <h5 className="font-display border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
                    Technical Skills
                  </h5>
                  <div className="mt-2 grid gap-1.5 text-xs text-slate-700 sm:text-sm">
                    <p>
                      <strong className="text-slate-900">
                        Programming Language:
                      </strong>{' '}
                      Python
                    </p>
                    <p>
                      <strong className="text-slate-900">
                        Python Web &amp; Backend:
                      </strong>{' '}
                      FastAPI, Flask, Django (Learning), REST APIs, Microservices Architecture
                    </p>
                    <p>
                      <strong className="text-slate-900">
                        Python AI &amp; Data Ecosystem:
                      </strong>{' '}
                      NumPy, Pandas, Scikit-learn, Jupyter Notebook
                    </p>
                    <p>
                      <strong className="text-slate-900">
                        CS Fundamentals:
                      </strong>{' '}
                      Data Structures and Algorithms, Object-Oriented Programming
                    </p>
                    <p>
                      <strong className="text-slate-900">Database:</strong> SQL,
                      DBMS
                    </p>
                    <p>
                      <strong className="text-slate-900">
                        Development Tools:
                      </strong>{' '}
                      Git, GitHub, Jupyter Notebook, Swagger, Overleaf
                    </p>
                    <p>
                      <strong className="text-slate-900">
                        Areas of Interest:
                      </strong>{' '}
                      Artificial Intelligence, Machine Learning, Generative AI
                    </p>
                  </div>
                </div>

                {/* Academic Projects */}
                <div className="mt-5">
                  <h5 className="font-display border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
                    Academic Projects
                  </h5>

                  <div className="mt-2.5 space-y-4">
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-bold text-slate-900">
                          PrecisionAuto Care – Vehicle Service and Garage
                          Management System
                        </p>
                        <span className="text-xs font-medium text-blue-700">
                          Role: Admin Portal Development
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">
                        Automotive Fleet Maintenance and Service Operations
                        Platform designed to simplify vehicle servicing, automated
                        bay allocation, collision-free slot reservation,
                        maintenance history tracking, technician workbench, and
                        dynamic invoicing.
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        <strong className="text-slate-800">Tech:</strong> Java,
                        Spring Boot, Microservices, Eureka Server, API Gateway,
                        JWT Authentication, REST APIs, SQL Databases |{' '}
                        <a
                          href="https://precisionauto-care.vercel.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-700 underline"
                        >
                          Live Demo
                        </a>
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-bold text-slate-900">
                          Course Enrollment and Scheduling Platform
                        </p>
                        <span className="text-xs font-medium text-slate-600">
                          Team: Swamy Pyla, Pavan, Akshith
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">
                        Centralized academic platform designed to simplify student
                        course enrollment, manage course registration, and
                        organize academic schedules efficiently.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
