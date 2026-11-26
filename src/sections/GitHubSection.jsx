import { ArrowUpRight } from 'lucide-react';
import { GitHubIcon } from '../components/BrandIcons';
import { Button } from '../components/Button';
import { MotionSection } from '../components/MotionSection';
import { githubCtaData, socialLinks } from '../data/portfolioData';

export function GitHubSection() {
  return (
    <section className="border-b border-slate-200/70 bg-white py-16 sm:py-20 dark:border-slate-800/70 dark:bg-[#090d16]">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <MotionSection>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200/80 bg-[#f8fafc] p-6 surface-card sm:flex-row sm:items-center sm:p-8 dark:border-slate-800 dark:bg-[#0f1624]">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#1d4ed8] dark:text-[#60a5fa]">
                <GitHubIcon className="h-4 w-4" />
                <span>{githubCtaData.eyebrow}</span>
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9]">
                {githubCtaData.heading}
              </h2>
              <p className="mt-2 text-[15.5px] leading-relaxed text-[#475569] dark:text-[#94a3b8]">
                {githubCtaData.description}
              </p>
            </div>

            <Button variant="dark" href={socialLinks.github.url} external className="shrink-0 py-3">
              <GitHubIcon className="h-4 w-4" />
              <span>{githubCtaData.buttonLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
