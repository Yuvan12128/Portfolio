import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import heroAbstractUrl from '../assets/hero-abstract.svg';
import { GitHubIcon } from '../components/BrandIcons';
import { Button } from '../components/Button';
import { personalInfo, socialLinks } from '../data/portfolioData';

const easeApple = [0.22, 1, 0.36, 1];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/70 bg-white dark:border-slate-800/70 dark:bg-[#090d16]"
    >
      {/* Subtle blue abstract shape behind hero content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-0 h-[400px] w-[760px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-gradient-to-b from-[#dbeafe]/60 via-[#eff6ff]/35 to-transparent blur-3xl dark:from-[#1e3a8a]/25 dark:via-[#172554]/15 dark:to-transparent" />
        <img
          src={heroAbstractUrl}
          alt=""
          loading="eager"
          decoding="async"
          className="absolute left-1/2 top-6 h-[380px] w-[760px] -translate-x-1/2 opacity-60 dark:opacity-25"
        />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 py-16 sm:py-24 lg:px-8 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: easeApple }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Current Company Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-xl border border-[#1d4ed8]/15 bg-[#eff6ff] px-3.5 py-1.5 text-[13px] font-medium text-[#1e40af] dark:border-[#60a5fa]/20 dark:bg-[#1e293b]/80 dark:text-[#93c5fd]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1d4ed8] dark:bg-[#60a5fa]" />
            <span>{personalInfo.currentCompanyLine}</span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-[#0f172a] sm:text-5xl lg:text-[56px] lg:leading-[1.08] dark:text-[#f1f5f9]">
            {personalInfo.name}
          </h1>

          <p className="mt-3 text-lg font-medium tracking-tight text-[#1d4ed8] sm:text-2xl dark:text-[#60a5fa]">
            {personalInfo.role}
          </p>

          <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-[#475569] sm:text-[18px] dark:text-[#94a3b8]">
            {personalInfo.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Button variant="primary" href="#project" className="px-6 py-3">
              <span>View Featured Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button variant="secondary" href={socialLinks.github.url} external className="py-3">
              <GitHubIcon className="h-4 w-4" />
              <span>{socialLinks.github.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#64748b] dark:text-slate-400" aria-hidden="true" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
