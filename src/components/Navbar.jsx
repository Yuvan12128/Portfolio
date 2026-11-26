import { useState, useEffect } from 'react';
import { ArrowRight, Moon, Sun, Menu, X } from 'lucide-react';
import { LinkedInIcon } from './BrandIcons';
import { navLinks, personalInfo, socialLinks } from '../data/portfolioData';
import { isValidUrl } from '../utils/links';

export function Navbar({ theme, toggleTheme, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
    setMobileOpen(false);
  };

  const hasLinkedIn = isValidUrl(socialLinks.linkedin.url);

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-3 sm:px-6 sm:pt-4">
      <a
        href="#home"
        onClick={(e) => handleLinkClick(e, '#home')}
        className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#1d4ed8] focus:px-3 focus:py-1.5 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex h-14 max-w-5xl items-center justify-between rounded-2xl border px-4 transition-all duration-200 sm:px-6 ${
          scrolled
            ? 'border-slate-200/90 bg-white/95 shadow-[0_4px_20px_-6px_rgba(15,23,42,0.08)] backdrop-blur-md dark:border-slate-800/90 dark:bg-[#0f1624]/95'
            : 'border-slate-200/75 bg-white/90 backdrop-blur-sm dark:border-slate-800/75 dark:bg-[#0f1624]/90'
        }`}
      >
        {/* Left: YS Monogram */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          aria-label={`${personalInfo.name} — Home`}
          className="inline-flex items-center gap-2 text-[15px] font-bold tracking-tight text-[#0f172a] transition-colors hover:text-[#1d4ed8] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d4ed8] dark:text-[#f1f5f9] dark:hover:text-[#60a5fa]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#eff6ff] text-[12px] font-bold tracking-tight text-[#1d4ed8] ring-1 ring-[#1d4ed8]/15 dark:bg-[#1e293b] dark:text-[#60a5fa] dark:ring-[#60a5fa]/20">
            {personalInfo.monogram}
          </span>
        </a>

        {/* Center Navigation Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link, idx) => (
            <li key={link.href} className="flex items-center">
              <a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="rounded-lg px-2.5 py-1.5 text-[13.5px] font-medium text-[#475569] transition-colors duration-150 hover:bg-[#eff6ff] hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] dark:text-[#94a3b8] dark:hover:bg-slate-800/70 dark:hover:text-[#60a5fa]"
              >
                {link.label}
              </a>
              {idx < navLinks.length - 1 && (
                <span aria-hidden="true" className="ml-1 text-[11px] text-slate-300 dark:text-slate-700">
                  ·
                </span>
              )}
            </li>
          ))}
        </ul>

        {/* Right: View Project CTA + LinkedIn + Theme Toggle + Mobile Menu */}
        <div className="flex items-center gap-2">
          <a
            href="#project"
            onClick={(e) => handleLinkClick(e, '#project')}
            className="hidden items-center gap-1 rounded-lg bg-[#1d4ed8] px-3.5 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-[#1e40af] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] md:inline-flex dark:bg-[#2563eb] dark:hover:bg-[#1d4ed8]"
          >
            <span>View Project</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {hasLinkedIn && (
            <a
              href={socialLinks.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className="hidden h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 bg-[#f8fafc] text-[#334155] transition-colors hover:border-[#1d4ed8]/30 hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] sm:inline-flex dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-[#60a5fa]/40 dark:hover:text-[#60a5fa]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 bg-[#f8fafc] text-[#334155] transition-colors hover:border-[#1d4ed8]/30 hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-[#60a5fa]/40 dark:hover:text-[#60a5fa]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 bg-[#f8fafc] text-[#334155] transition-colors hover:border-[#1d4ed8]/30 hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] md:hidden dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-navigation-menu"
          className="mx-auto mt-2 max-w-5xl rounded-2xl border border-slate-200/90 bg-white p-3 shadow-lg md:hidden dark:border-slate-800 dark:bg-[#0f1624]"
        >
          <ul className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block rounded-xl px-3.5 py-2.5 text-[14.5px] font-medium text-[#0f172a] transition-colors hover:bg-[#eff6ff] hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-[#1d4ed8] dark:text-[#f1f5f9] dark:hover:bg-slate-800 dark:hover:text-[#60a5fa]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex flex-col gap-2 border-t border-slate-200/80 pt-2.5 dark:border-slate-800">
            <a
              href="#project"
              onClick={(e) => handleLinkClick(e, '#project')}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1d4ed8] px-3.5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#1e40af]"
            >
              <span>View Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
