import { aboutData } from '../data/portfolioData';
import { MotionSection } from '../components/MotionSection';
import { SectionHeading } from '../components/SectionHeading';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-200/70 bg-[#f8fafc] py-16 sm:py-24 dark:border-slate-800/70 dark:bg-[#0d1320]"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <MotionSection>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <SectionHeading eyebrow={aboutData.eyebrow} title={aboutData.heading} />
            </div>

            <div className="md:col-span-8 md:flex md:items-center">
              <p className="text-[16.5px] leading-relaxed text-[#475569] sm:text-[18px] sm:leading-[1.7] dark:text-[#94a3b8]">
                {aboutData.description}
              </p>
            </div>
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
