import { trustStack } from '../data/portfolioData';

export function TrustBarSection() {
  return (
    <section
      aria-label="Core Technical Stack"
      className="border-b border-slate-200/70 bg-[#f8fafc] py-5 dark:border-slate-800/70 dark:bg-[#0d1320]"
    >
      <h2 className="sr-only">Core Technical Stack</h2>
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 sm:flex-row lg:px-8">
        <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#475569] dark:text-slate-400">
          Core Stack
        </span>

        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {trustStack.map((tech) => (
            <li
              key={tech}
              className="text-[14px] font-semibold tracking-tight text-[#0f172a] dark:text-[#e2e8f0]"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
