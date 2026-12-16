import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#232836] bg-[#0a0c10]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:justify-center lg:px-8">
        <span className="font-display text-base font-bold text-white lg:hidden">
          {PORTFOLIO_DATA.personal.name}
        </span>

        {/* Desktop Nav — clean centered navigation with no logo */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {PORTFOLIO_DATA.navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[40px] inline-flex items-center whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-500 font-semibold text-slate-950'
                    : 'text-slate-300 hover:bg-[#12151c] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={
            mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#232836] bg-[#12151c] text-slate-200 transition hover:border-[#363e52] hover:text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#232836] bg-[#0a0c10] lg:hidden"
        >
          <div className="flex flex-col gap-1 px-4 py-4">
            {PORTFOLIO_DATA.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleLinkClick}
                  className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-emerald-500 font-semibold text-slate-950'
                      : 'text-slate-300 hover:bg-[#12151c] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
