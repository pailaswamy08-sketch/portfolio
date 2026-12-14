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
    <footer className="border-t border-slate-800/80 bg-[#05070e]/95 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-display text-sm font-semibold text-white">
              Designed &amp; Developed by {PORTFOLIO_DATA.personal.name}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              &copy; {CURRENT_YEAR} {PORTFOLIO_DATA.personal.name}. All rights
              reserved.
            </p>
          </div>

          <nav
            aria-label="Footer quick navigation"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400"
          >
            {PORTFOLIO_DATA.navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="py-1 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <SmartLink
              link={PORTFOLIO_DATA.socials.github}
              onPlaceholderClick={onPlaceholderClick}
              ariaLabel="GitHub Profile"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/75 text-slate-300 transition hover:border-violet-400/50 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </SmartLink>

            <SmartLink
              link={PORTFOLIO_DATA.socials.linkedin}
              onPlaceholderClick={onPlaceholderClick}
              ariaLabel="LinkedIn Profile"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/75 text-slate-300 transition hover:border-blue-400/50 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </SmartLink>

            <SmartLink
              link={PORTFOLIO_DATA.socials.email}
              onPlaceholderClick={onPlaceholderClick}
              ariaLabel="Email via Gmail"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/75 text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </SmartLink>

            <a
              href="#home"
              aria-label="Back to top"
              title="Back to top"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/75 text-slate-300 transition hover:border-violet-400/50 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
