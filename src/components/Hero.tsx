import { ArrowRight, Download, Mail } from 'lucide-react';
import { PORTFOLIO_DATA, type PlaceholderLink } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { SmartLink } from './SmartLink';

interface HeroProps {
  onPlaceholderClick: (link: PlaceholderLink) => void;
}

export function Hero({ onPlaceholderClick }: HeroProps) {
  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24 lg:px-8"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Human Intro */}
        <div className="lg:col-span-6">
          <p className="text-sm font-medium tracking-wide text-emerald-400 sm:text-base">
            {PORTFOLIO_DATA.personal.degree} · {PORTFOLIO_DATA.personal.college}
          </p>

          <h1 className="mt-4 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
            {PORTFOLIO_DATA.personal.heroHeading}
            <span className="text-emerald-400">.</span>
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-slate-200 sm:text-xl">
            {PORTFOLIO_DATA.personal.heroIntroduction}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              <span>See My Work</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={PORTFOLIO_DATA.resume.pdfUrl}
              download={PORTFOLIO_DATA.resume.pdfFileName}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#232836] bg-[#12151c] px-6 py-3 text-base font-semibold text-white transition hover:border-[#363e52] hover:bg-[#181c26]"
            >
              <Download
                className="h-4 w-4 text-emerald-400"
                aria-hidden="true"
              />
              <span>Resume</span>
            </a>
          </div>

          {/* Direct Links */}
          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#1e2330] pt-6">
            <SmartLink
              link={PORTFOLIO_DATA.socials.github}
              onPlaceholderClick={onPlaceholderClick}
              ariaLabel="GitHub Profile"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </SmartLink>

            <SmartLink
              link={PORTFOLIO_DATA.socials.linkedin}
              onPlaceholderClick={onPlaceholderClick}
              ariaLabel="LinkedIn Profile"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4 text-sky-400" />
              <span>LinkedIn</span>
            </SmartLink>

            <SmartLink
              link={PORTFOLIO_DATA.socials.email}
              onPlaceholderClick={onPlaceholderClick}
              ariaLabel="Email via Gmail"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
            >
              <Mail className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>Email</span>
            </SmartLink>
          </div>
        </div>

        {/* Right Portrait — Big, Clean, Unobscured */}
        <div className="lg:col-span-6">
          <div className="surface-card overflow-hidden rounded-3xl p-2.5">
            <img
              src={PORTFOLIO_DATA.personal.profileImage.src}
              alt={PORTFOLIO_DATA.personal.profileImage.alt}
              className="aspect-[4/4.4] w-full rounded-2xl object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
