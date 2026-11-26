import { skillsData } from '../data/portfolioData';
import { MotionSection } from '../components/MotionSection';
import { SectionHeading } from '../components/SectionHeading';
import { SkillCard } from '../components/SkillCard';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-slate-200/70 bg-white py-16 sm:py-24 dark:border-slate-800/70 dark:bg-[#090d16]"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <MotionSection>
          <SectionHeading eyebrow={skillsData.eyebrow} title={skillsData.heading} />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {skillsData.groups.map((group, index) => (
              <SkillCard
                key={group.id}
                title={group.title}
                items={group.items}
                className={index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}
              />
            ))}
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
