import { ArrowUp, Mail } from 'lucide-react';
import { PORTFOLIO_DATA, type PlaceholderLink } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { SmartLink } from './SmartLink';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onPlaceholderClick: (link: PlaceholderLink) => void;
}

export function Footer({ onPlaceholderClick }: FooterProps) {
  return (
    <footer className="border-t border-[#232836] bg-[#0a0c10]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-display text-base font-semibold text-white">
              {PORTFOLIO_DATA.personal.name}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              &copy; {CURRENT_YEAR} {PORTFOLIO_DATA.personal.name}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <SmartLink
              link={PORTFOLIO_DATA.socials.github}
              onPlaceholderClick={onPlaceholderClick}
              ariaLabel="GitHub Profile"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#232836] bg-[#12151c] text-slate-300 transition hover:border-emerald-400/60 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </SmartLink>

            <SmartLink
              link={PORTFOLIO_DATA.socials.linkedin}
              onPlaceholderClick={onPlaceholderClick}
              ariaLabel="LinkedIn Profile"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#232836] bg-[#12151c] text-slate-300 transition hover:border-sky-400/60 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </SmartLink>

            <SmartLink
              link={PORTFOLIO_DATA.socials.email}
              onPlaceholderClick={onPlaceholderClick}
              ariaLabel="Email via Gmail"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#232836] bg-[#12151c] text-slate-300 transition hover:border-emerald-400/60 hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </SmartLink>

            <a
              href="#home"
              aria-label="Back to top"
              title="Back to top"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#232836] bg-[#12151c] text-slate-300 transition hover:border-emerald-400/60 hover:text-emerald-300"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
