import { Mail } from 'lucide-react';
import { PORTFOLIO_DATA, type PlaceholderLink } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { SmartLink } from './SmartLink';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onPlaceholderClick: (link: PlaceholderLink) => void;
  onEmailClick: (emailAddress: string) => void;
}

export function Footer({ onPlaceholderClick, onEmailClick }: FooterProps) {
  return (
    <footer className="border-t border-slate-800/80 bg-[#05070e]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-white">
            Designed &amp; Developed by {PORTFOLIO_DATA.personal.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            &copy; {CURRENT_YEAR} {PORTFOLIO_DATA.personal.name}. All rights
            reserved.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <SmartLink
            link={PORTFOLIO_DATA.socials.github}
            onPlaceholderClick={onPlaceholderClick}
            ariaLabel="GitHub Profile"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition hover:border-violet-400/50 hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
          </SmartLink>

          <SmartLink
            link={PORTFOLIO_DATA.socials.linkedin}
            onPlaceholderClick={onPlaceholderClick}
            ariaLabel="LinkedIn Profile Placeholder"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition hover:border-blue-400/50 hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" />
          </SmartLink>

          <SmartLink
            link={PORTFOLIO_DATA.socials.email}
            onPlaceholderClick={onPlaceholderClick}
            onEmailClick={onEmailClick}
            ariaLabel="Email Swamy Pyla"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </SmartLink>
        </div>
      </div>
    </footer>
  );
}
