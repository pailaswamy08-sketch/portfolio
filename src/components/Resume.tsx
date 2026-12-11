import {
  ArrowUpRight,
  Briefcase,
  Download,
  Eye,
  FileText,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';

function ResumeIllustration() {
  return (
    <div className="relative flex items-center justify-center py-2">
      {/* Ambient purple-blue glow behind illustration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-44 w-44 rounded-full bg-gradient-to-tr from-violet-600/45 via-indigo-500/30 to-cyan-400/30 blur-2xl"
      />

      <svg
        viewBox="0 0 220 200"
        fill="none"
        aria-hidden="true"
        className="relative h-44 w-48 drop-shadow-[0_18px_35px_rgba(99,102,241,0.38)] sm:h-48 sm:w-52"
      >
        <defs>
          <linearGradient id="docGrad" x1="36" y1="24" x2="162" y2="168" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#818CF8" />
            <stop offset="55%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#4338CA" />
          </linearGradient>
          <linearGradient id="badgeGrad" x1="126" y1="112" x2="174" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id="orbitGrad" x1="20" y1="70" x2="195" y2="135" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Orbit ring back */}
        <ellipse
          cx="106"
          cy="104"
          rx="86"
          ry="30"
          transform="rotate(-14 106 104)"
          stroke="url(#orbitGrad)"
          strokeWidth="1.6"
        />

        {/* Tilted 3D Resume Card */}
        <g transform="rotate(-7 104 98)">
          <rect
            x="52"
            y="30"
            width="104"
            height="134"
            rx="16"
            fill="url(#docGrad)"
            stroke="#C7D2FE"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />

          {/* Avatar box */}
          <rect
            x="66"
            y="46"
            width="32"
            height="34"
            rx="8"
            fill="#1E1B4B"
            fillOpacity="0.35"
          />
          <circle cx="82" cy="58" r="6" fill="#E0E7FF" />
          <path
            d="M71 75 C71 69 75.5 66.5 82 66.5 C88.5 66.5 93 69 93 75"
            fill="#E0E7FF"
          />

          {/* Top-right lines next to avatar */}
          <rect x="106" y="50" width="36" height="6" rx="3" fill="#C7D2FE" fillOpacity="0.8" />
          <rect x="106" y="62" width="26" height="5" rx="2.5" fill="#C7D2FE" fillOpacity="0.5" />
          <rect x="106" y="72" width="32" height="5" rx="2.5" fill="#C7D2FE" fillOpacity="0.5" />

          {/* Body lines */}
          <rect x="66" y="94" width="76" height="6" rx="3" fill="#E0E7FF" fillOpacity="0.78" />
          <rect x="66" y="108" width="64" height="6" rx="3" fill="#C7D2FE" fillOpacity="0.55" />
          <rect x="66" y="122" width="70" height="6" rx="3" fill="#C7D2FE" fillOpacity="0.55" />
          <rect x="66" y="136" width="44" height="6" rx="3" fill="#C7D2FE" fillOpacity="0.45" />
        </g>

        {/* Glowing orbit dots */}
        <circle cx="29" cy="120" r="3.5" fill="#E0E7FF" />
        <circle cx="182" cy="78" r="2.5" fill="#7DD3FC" />

        {/* Circular Download Badge */}
        <g>
          <circle
            cx="150"
            cy="136"
            r="24"
            fill="url(#badgeGrad)"
            stroke="#E9D5FF"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <path
            d="M150 126 V142 M143 136 L150 143 L157 136 M142 147 H158"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}

export function Resume() {
  return (
    <section
      id="resume"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Header matching pic */}
      <Reveal className="mx-auto mb-12 flex max-w-2xl flex-col items-center text-center">
        <div className="flex w-full max-w-xs items-center justify-center gap-3">
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-500/60 to-violet-400"
          />
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/35 bg-violet-500/12 px-4 py-1 text-xs font-medium text-slate-100 shadow-[0_0_20px_-6px_rgba(139,92,246,0.5)]">
            <FileText className="h-3.5 w-3.5 text-violet-300" />
            <span>Resume</span>
          </span>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-l from-transparent via-cyan-500/60 to-blue-400"
          />
        </div>

        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          My{' '}
          <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Resume
          </span>
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          {PORTFOLIO_DATA.resume.subtitle}
        </p>

        <span
          aria-hidden="true"
          className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-400 shadow-sm shadow-violet-500/50"
        />
      </Reveal>

      {/* Horizontal Neon-Bordered Glass Card */}
      <Reveal className="mx-auto max-w-4xl">
        <div className="relative rounded-3xl bg-gradient-to-r from-violet-500/80 via-indigo-500/45 to-cyan-400/80 p-[1.5px] shadow-[0_0_55px_-16px_rgba(99,102,241,0.45)] transition-transform duration-300 hover:-translate-y-1">
          <div className="glass-card relative overflow-hidden rounded-[calc(1.5rem-1.5px)] border-0 bg-[#080d1c]/95 px-6 py-8 sm:px-10 sm:py-10">
            {/* Subtle diagonal dark-blue ambient highlights */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-16 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -bottom-24 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl"
            />

            <div className="relative flex flex-col items-center gap-8 md:flex-row md:items-center md:gap-10">
              {/* Left 3D Resume Illustration */}
              <div className="shrink-0 md:w-56">
                <ResumeIllustration />
              </div>

              {/* Vertical Divider */}
              <div
                aria-hidden="true"
                className="hidden h-44 w-px shrink-0 bg-gradient-to-b from-transparent via-slate-700/80 to-transparent md:block"
              />

              {/* Right Content */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {PORTFOLIO_DATA.personal.name}
                </h3>

                <p className="mt-2 inline-flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-slate-200 sm:text-sm md:justify-start">
                  <Briefcase className="h-4 w-4 shrink-0 text-violet-400" />
                  <span>{PORTFOLIO_DATA.resume.role}</span>
                </p>

                <div
                  aria-hidden="true"
                  className="mx-auto my-4 h-[1.5px] w-full max-w-md bg-gradient-to-r from-violet-500/80 via-blue-500/50 to-transparent md:mx-0"
                />

                <p className="max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
                  {PORTFOLIO_DATA.resume.description}
                </p>

                {/* Two Pill Action Buttons */}
                <div className="mt-7 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row md:justify-start">
                  <a
                    href={PORTFOLIO_DATA.resume.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-4px_rgba(99,102,241,0.65)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Resume</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <a
                    href={PORTFOLIO_DATA.resume.pdfUrl}
                    download={PORTFOLIO_DATA.resume.pdfFileName}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-400/45 bg-slate-900/75 px-6 py-3 text-sm font-semibold text-slate-100 shadow-[0_0_20px_-6px_rgba(56,189,248,0.4)] transition duration-200 hover:-translate-y-0.5 hover:border-cyan-300/80 hover:bg-slate-800/90 hover:text-white"
                  >
                    <Download className="h-4 w-4 text-cyan-300" />
                    <span>Download Resume</span>
                    <Download className="h-3.5 w-3.5 text-slate-400" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
