import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA, type PlaceholderLink } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { SmartLink } from './SmartLink';

interface HeroProps {
  onPlaceholderClick: (link: PlaceholderLink) => void;
}

function useTypingEffect(words: readonly string[]) {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || words.length === 0) return;

    const currentWord = words[wordIndex % words.length];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex < currentWord.length) {
      timeoutId = setTimeout(() => setCharIndex((c) => c + 1), 65);
    } else if (!isDeleting && charIndex === currentWord.length) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && charIndex > 0) {
      timeoutId = setTimeout(() => setCharIndex((c) => c - 1), 35);
    } else {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((w) => (w + 1) % words.length);
      }, 240);
    }

    return () => clearTimeout(timeoutId);
  }, [charIndex, isDeleting, prefersReducedMotion, wordIndex, words]);

  if (prefersReducedMotion) {
    return words[0] ?? '';
  }

  const currentWord = words[wordIndex % words.length] ?? '';
  return currentWord.slice(0, charIndex);
}

export function Hero({ onPlaceholderClick }: HeroProps) {
  const typedRole = useTypingEffect(PORTFOLIO_DATA.personal.animatedRoles);

  return (
    <section
      id="home"
      className="relative mx-auto max-w-6xl px-4 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-28 lg:px-8"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Status badge */}
          <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-200 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>
              3rd Year B.Tech CSE · KL University · Open to Fresher Roles
            </span>
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="text-gradient">
              {PORTFOLIO_DATA.personal.heroHeading}
            </span>
          </h1>

          <p className="mt-4 text-lg font-semibold text-slate-200 sm:text-xl">
            {PORTFOLIO_DATA.personal.professionalTitle}
          </p>

          {/* Animated Typing Role */}
          <div className="mt-4 flex min-h-[2.25rem] items-center gap-2 font-mono text-sm sm:text-base">
            <span className="text-violet-400">&gt;</span>
            <span className="text-gradient-accent font-semibold">
              {typedRole}
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-5 w-0.5 animate-pulse bg-blue-400"
            />
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
            {PORTFOLIO_DATA.personal.heroIntroduction}
          </p>

          {/* Primary Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <span>View My Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={PORTFOLIO_DATA.resume.pdfUrl}
              download={PORTFOLIO_DATA.resume.pdfFileName}
              className="group inline-flex items-center gap-2.5 rounded-xl border border-slate-700/80 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-slate-800/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Download className="h-4 w-4 text-blue-400 transition-transform group-hover:translate-y-0.5" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="mr-1 font-mono text-xs text-slate-400">
              Connect:
            </span>

            <SmartLink
              link={PORTFOLIO_DATA.socials.github}
              onPlaceholderClick={onPlaceholderClick}
              ariaLabel="GitHub Profile"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-violet-400/50 hover:bg-slate-800/80 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4 text-violet-300" />
              <span>GitHub</span>
            </SmartLink>

            <SmartLink
              link={PORTFOLIO_DATA.socials.linkedin}
              onPlaceholderClick={onPlaceholderClick}
              ariaLabel="LinkedIn Profile Placeholder"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-400/50 hover:bg-slate-800/80 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4 text-blue-400" />
              <span>LinkedIn</span>
              <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                Placeholder
              </span>
            </SmartLink>

            <SmartLink
              link={PORTFOLIO_DATA.socials.email}
              onPlaceholderClick={onPlaceholderClick}
              ariaLabel="Email Placeholder"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:bg-slate-800/80 hover:text-white"
            >
              <Mail className="h-4 w-4 text-cyan-300" />
              <span>Email</span>
              <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                Placeholder
              </span>
            </SmartLink>
          </div>
        </motion.div>

        {/* Right Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:col-span-5"
        >
          {/* Glow behind card */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-violet-600/25 via-blue-600/15 to-cyan-500/20 blur-2xl"
          />

          <div className="glass-card relative overflow-hidden rounded-3xl p-4 sm:p-5">
            <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-[#080b14]">
              <img
                src={PORTFOLIO_DATA.personal.profileImage.src}
                alt={PORTFOLIO_DATA.personal.profileImage.alt}
                className="aspect-[5/5.4] w-full object-cover"
              />

              {/* Subtle top-left editable badge */}
              {PORTFOLIO_DATA.personal.profileImage.isPlaceholder ? (
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-950/85 px-3 py-1 font-mono text-[11px] text-slate-300 backdrop-blur-md">
                  <Sparkles className="h-3 w-3 text-violet-400" />
                  <span>Editable Profile Image</span>
                </div>
              ) : null}
            </div>

            {/* Bottom info strip */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3">
                <p className="font-mono text-[11px] text-slate-400">
                  Career Goal
                </p>
                <p className="mt-0.5 text-xs font-semibold text-white sm:text-sm">
                  Software / Python Dev
                </p>
              </div>
              <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3">
                <p className="font-mono text-[11px] text-slate-400">
                  Specialization
                </p>
                <p className="mt-0.5 text-xs font-semibold text-violet-300 sm:text-sm">
                  AI / ML &amp; GenAI
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
