import { projectsData } from '../data/portfolioData';
import { MotionSection } from '../components/MotionSection';
import { ProjectPresentation } from '../components/ProjectPresentation';

export function ProjectSection() {
  return (
    <section
      id="project"
      className="border-b border-slate-200/70 bg-white py-16 sm:py-24 dark:border-slate-800/70 dark:bg-[#090d16]"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <MotionSection>
          {projectsData.map((project) => (
            <ProjectPresentation key={project.slug} project={project} />
          ))}
        </MotionSection>
      </div>
    </section>
  );
}
