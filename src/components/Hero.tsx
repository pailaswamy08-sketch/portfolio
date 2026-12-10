import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Download,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA, type PlaceholderLink } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { HighlightedText } from './HighlightedText';
import { SmartLink } from './SmartLink';

const HERO_TEXT_HIGHLIGHTS = [
  {
    phrase: 'KL University',
    className: 'font-semibold text-white',
  },
  {
    phrase: 'Python Development',
    className: 'font-semibold text-violet-300',
  },
  {
    phrase: 'Artificial Intelligence',
    className: 'font-semibold text-blue-300',
  },
  {
    phrase: 'Machine Learning',
    className: 'font-semibold text-cyan-300',
  },
  {
    phrase: 'Generative AI',
    className: 'font-semibold text-violet-300',
  },
] as const;

interface HeroProps {
  onPlaceholderClick: (link: PlaceholderLink) => void;
}

const HERO_HIGHLIGHTS = [
  {
    label: 'Software Developer',
    icon: Code2,
    classes:
      'border-blue-400/35 bg-blue-500/12 text-blue-200 shadow-sm shadow-blue-500/15',
  },
  {
    label: 'Python Developer',
    icon: Terminal,
    classes:
      'border-violet-400/40 bg-violet-500/15 text-violet-200 shadow-sm shadow-violet-500/20',
  },
  {
    label: 'AI / ML',
    icon: BrainCircuit,
    classes:
      'border-cyan-400/35 bg-cyan-500/12 text-cyan-200 shadow-sm shadow-cyan-500/15',
  },
  {
    label: 'Generative AI',
    icon: Sparkles,
    classes:
      'border-fuchsia-400/35 bg-fuchsia-500/12 text-fuchsia-200 shadow-sm shadow-fuchsia-500/15',
  },
] as const;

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
      className="relative mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-7xl items-center px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24 lg:px-8"
    >
      <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-6">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 lg:col-span-6"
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
          <div className="mt-3.5 flex min-h-[2.25rem] items-center gap-2 font-mono text-sm sm:text-base">
            <span className="text-violet-400">&gt;</span>
            <span className="text-gradient-accent font-semibold">
              {typedRole}
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-5 w-0.5 animate-pulse bg-blue-400"
            />
          </div>

          {/* Highlighted Core Focus Badges */}
          <div className="mt-5 flex flex-wrap gap-2.5">
            {HERO_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <span
                  key={item.label}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide backdrop-blur-md transition duration-200 hover:-translate-y-0.5 ${item.classes}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </span>
              );
            })}
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
            <HighlightedText
              text={PORTFOLIO_DATA.personal.heroIntroduction}
              rules={HERO_TEXT_HIGHLIGHTS}
            />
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
              ariaLabel={
                PORTFOLIO_DATA.socials.linkedin.isPlaceholder
                  ? 'LinkedIn Profile Placeholder'
                  : 'LinkedIn Profile'
              }
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-blue-400/50 hover:bg-slate-800/80 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4 text-blue-400" />
              <span>LinkedIn</span>
              {PORTFOLIO_DATA.socials.linkedin.isPlaceholder ? (
                <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                  Placeholder
                </span>
              ) : null}
            </SmartLink>

            <SmartLink
              link={PORTFOLIO_DATA.socials.email}
              onPlaceholderClick={onPlaceholderClick}
              ariaLabel={
                PORTFOLIO_DATA.socials.email.isPlaceholder
                  ? 'Email Placeholder'
                  : 'Send Email'
              }
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:bg-slate-800/80 hover:text-white"
            >
              <Mail className="h-4 w-4 text-cyan-300" />
              <span>Email</span>
              {PORTFOLIO_DATA.socials.email.isPlaceholder ? (
                <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                  Placeholder
                </span>
              ) : null}
            </SmartLink>
          </div>
        </motion.div>

        {/* Right Portrait — Expanded Front-Page Presence with Soft Edge Shading */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex w-full max-w-xl items-center justify-center lg:col-span-6 lg:max-w-none lg:justify-end"
        >
          {/* Ambient back-glow aura behind portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-gradient-to-tr from-violet-600/30 via-blue-500/20 to-cyan-400/20 blur-[90px]"
          />

          <div className="relative w-full max-w-[540px] lg:w-[110%] lg:max-w-[640px] lg:-mr-8">
            <div
              className="relative"
              style={{
                maskImage:
                  'radial-gradient(ellipse 50% 50% at 50% 46%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.68) 76%, rgba(0,0,0,0.2) 90%, rgba(0,0,0,0) 99%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 50% 50% at 50% 46%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.68) 76%, rgba(0,0,0,0.2) 90%, rgba(0,0,0,0) 99%)',
              }}
            >
              <img
                src={PORTFOLIO_DATA.personal.profileImage.src}
                alt={PORTFOLIO_DATA.personal.profileImage.alt}
                className="aspect-square w-full object-cover object-top brightness-105 contrast-105"
              />
              {/* Soft radial vignette shading edges directly into #060810 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 52% 52% at 50% 46%, transparent 56%, rgba(6, 8, 16, 0.5) 80%, #060810 99%)',
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
