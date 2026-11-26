import { personalInfo, socialLinks } from '../data/portfolioData';
import { formatMailto } from '../utils/links';
import { SocialLink } from './SocialLink';

export function Footer() {
  const emailHref = formatMailto(socialLinks.email.address);

  return (
    <footer className="border-t border-slate-200/80 bg-white py-10 dark:border-slate-800 dark:bg-[#090d16]">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left lg:px-8">
        <div>
          <p className="text-[14px] font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9]">
            {personalInfo.name}
          </p>
          <p className="mt-0.5 text-[13px] text-[#475569] dark:text-slate-400">
            {personalInfo.role}
          </p>
        </div>

        <div className="flex flex-col items-center gap-1.5 sm:items-end">
          <nav
            aria-label="Footer Links"
            className="flex flex-wrap items-center justify-center gap-2 text-[13.5px] font-medium text-[#475569] dark:text-slate-300"
          >
            <SocialLink
              href={socialLinks.github.url}
              label={socialLinks.github.label}
              className="rounded transition-colors hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] dark:hover:text-[#60a5fa]"
            />
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
              ·
            </span>
            <SocialLink
              href={socialLinks.linkedin.url}
              label={socialLinks.linkedin.label}
              className="rounded transition-colors hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] dark:hover:text-[#60a5fa]"
            />
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
              ·
            </span>
            <SocialLink
              href={emailHref}
              label={socialLinks.email.shortLabel}
              external={false}
              className="rounded transition-colors hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] dark:hover:text-[#60a5fa]"
            />
          </nav>

          <p className="text-[12.5px] text-[#475569] dark:text-slate-400">
            © {personalInfo.copyrightYear} {personalInfo.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
