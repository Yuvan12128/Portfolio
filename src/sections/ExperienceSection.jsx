import { experienceData } from '../data/portfolioData';
import { MotionSection } from '../components/MotionSection';
import { SectionHeading } from '../components/SectionHeading';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-slate-200/70 bg-[#f8fafc] py-16 sm:py-24 dark:border-slate-800/70 dark:bg-[#0d1320]"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <MotionSection>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <SectionHeading
                eyebrow={experienceData.eyebrow}
                title={experienceData.heading}
              />
            </div>

            <div className="md:col-span-8">
              <ol className="relative border-l border-slate-200 pl-7 dark:border-slate-800">
                {experienceData.items.map((item) => (
                  <li key={item.company} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[33px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-[#1d4ed8] ring-4 ring-[#eff6ff] dark:bg-[#60a5fa] dark:ring-[#1e293b]"
                    />

                    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 surface-card sm:p-8 dark:border-slate-800 dark:bg-[#0f1624]">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-[18px] font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9]">
                          {item.company}
                        </h3>
                        <span className="rounded-lg bg-[#eff6ff] px-2.5 py-1 text-[12.5px] font-semibold text-[#1d4ed8] dark:bg-[#1e293b] dark:text-[#60a5fa]">
                          {item.period}
                        </span>
                      </div>

                      <p className="mt-1 text-[15px] font-medium text-[#334155] dark:text-slate-300">
                        {item.role}
                      </p>

                      <p className="mt-4 text-[15px] leading-relaxed text-[#475569] dark:text-[#94a3b8]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
