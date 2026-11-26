import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  ClipboardCheck,
  Database,
  GitBranch,
  Layout,
  LayoutDashboard,
  Percent,
  Server,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { AttendanceMockup } from './AttendanceMockup';
import { GitHubIcon } from './BrandIcons';
import { Button } from './Button';
import { ScreenshotCard } from './ScreenshotCard';
import { isValidUrl } from '../utils/links';

const featureIcons = {
  rbac: ShieldCheck,
  'attendance-management': ClipboardCheck,
  'period-wise': CalendarCheck,
  percentage: Percent,
  'student-management': Users,
  dashboard: LayoutDashboard,
};

const techGroupIcons = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: GitBranch,
};

export function ProjectPresentation({ project, isStandalone = false }) {
  const [demoNotice, setDemoNotice] = useState(false);
  const hasLiveDemo = isValidUrl(project.liveUrl);
  const TitleTag = isStandalone ? 'h1' : 'h2';

  const handleDemoClick = () => {
    setDemoNotice(true);
    const previewEl = document.getElementById('project-preview');
    if (previewEl) {
      previewEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* 1. Project Header */}
      <header className="max-w-3xl">
        <span className="inline-flex items-center rounded-lg bg-[#eff6ff] px-3 py-1 text-[12px] font-semibold tracking-wide text-[#1d4ed8] dark:bg-[#1e293b] dark:text-[#60a5fa]">
          {project.eyebrow}
        </span>

        <TitleTag className="mt-4 text-3xl font-semibold tracking-tight text-[#0f172a] sm:text-4xl dark:text-[#f1f5f9]">
          {project.title}
        </TitleTag>

        <p className="mt-2.5 text-[15px] font-semibold tracking-tight text-[#1d4ed8] dark:text-[#60a5fa]">
          {project.techStack.join(' · ')}
        </p>

        <p className="mt-4 text-[16px] leading-relaxed text-[#475569] sm:text-[18px] dark:text-[#94a3b8]">
          {project.summary}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3.5">
          {hasLiveDemo ? (
            <Button variant="primary" href={project.liveUrl} external className="px-6 py-3">
              <span>View Live Demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button variant="primary" onClick={handleDemoClick} className="px-6 py-3">
              <span>View Live Demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}

          <Button variant="secondary" href={project.githubUrl} external className="py-3">
            <GitHubIcon className="h-4 w-4" />
            <span>View GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#64748b] dark:text-slate-400" aria-hidden="true" />
          </Button>
        </div>

        {demoNotice && !hasLiveDemo && (
          <p
            role="status"
            className="mt-3 text-[13px] font-medium text-[#1d4ed8] dark:text-[#60a5fa]"
          >
            Live deployment URL is not configured yet — viewing the dashboard UI preview below.
          </p>
        )}
      </header>

      {/* 2. Large Project Preview */}
      <AttendanceMockup />

      {/* 3. Project Story: The Problem & The Solution */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200/80 bg-[#f8fafc] p-6 surface-card sm:p-8 dark:border-slate-800 dark:bg-[#0f1624]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#1d4ed8] dark:text-[#60a5fa]">
            The Problem
          </p>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#475569] dark:text-[#94a3b8]">
            {project.problem}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200/80 bg-[#f8fafc] p-6 surface-card sm:p-8 dark:border-slate-800 dark:bg-[#0f1624]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#1d4ed8] dark:text-[#60a5fa]">
            The Solution
          </p>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#475569] dark:text-[#94a3b8]">
            {project.solution}
          </p>
        </section>
      </div>

      {/* 4. Key Features */}
      <div>
        <h3 className="text-xl font-semibold tracking-tight text-[#0f172a] sm:text-2xl dark:text-[#f1f5f9]">
          Key Features
        </h3>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {project.keyFeatures.map((feature) => {
            const Icon = featureIcons[feature.id] || Check;

            return (
              <div
                key={feature.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 surface-card dark:border-slate-800 dark:bg-[#0f1624]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#eff6ff] text-[#1d4ed8] dark:bg-[#1e293b] dark:text-[#60a5fa]">
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </div>
                <h4 className="mt-4 text-[15.5px] font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9]">
                  {feature.title}
                </h4>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#475569] dark:text-[#94a3b8]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Technology & 6. Minimal Architecture */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Technology Section */}
        <section className="rounded-2xl border border-slate-200/80 bg-[#f8fafc] p-6 surface-card sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-[#0f1624]">
          <h3 className="text-lg font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9]">
            Technology
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {project.technologyGroups.map((group) => {
              const Icon = techGroupIcons[group.id] || Layout;

              return (
                <div
                  key={group.id}
                  className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-[#090d16]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eff6ff] text-[#1d4ed8] dark:bg-[#1e293b] dark:text-[#60a5fa]">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#64748b] dark:text-slate-400">
                      {group.category}
                    </p>
                    <p className="mt-0.5 text-[15px] font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
                      {group.stack}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Simple Visual Architecture */}
        <section className="rounded-2xl border border-slate-200/80 bg-[#f8fafc] p-6 surface-card sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-[#0f1624]">
          <h3 className="text-lg font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9]">
            Architecture
          </h3>

          <ol className="mt-5 flex flex-col items-center space-y-2">
            {project.architectureSteps.map((step, index) => (
              <li key={step.label} className="flex w-full flex-col items-center">
                <div className="flex w-full items-center justify-between rounded-xl border border-slate-200/80 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-[#090d16]">
                  <span className="text-[14px] font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
                    {step.label}
                  </span>
                  <span className="text-[12px] text-[#64748b] dark:text-slate-400">
                    {step.detail}
                  </span>
                </div>
                {index < project.architectureSteps.length - 1 && (
                  <ArrowDown
                    className="my-1 h-4 w-4 text-[#1d4ed8] dark:text-[#60a5fa]"
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* 7. Screenshots Gallery */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-xl font-semibold tracking-tight text-[#0f172a] sm:text-2xl dark:text-[#f1f5f9]">
            Screenshots
          </h3>
          <span className="text-[13px] text-[#64748b] dark:text-slate-400">
            Core application screens
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {project.screenshots.map((shot) => (
            <ScreenshotCard key={shot.id} shot={shot} />
          ))}
        </div>
      </div>

      {/* 8. What I Built & Project Outcome */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <section className="rounded-2xl border border-slate-200/80 bg-[#f8fafc] p-6 surface-card sm:p-8 md:col-span-7 dark:border-slate-800 dark:bg-[#0f1624]">
          <h3 className="text-lg font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9]">
            What I Built
          </h3>
          <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {project.whatIBuilt.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[14.5px] text-[#475569] dark:text-slate-300"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8] dark:text-[#60a5fa]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#f8fafc] p-6 surface-card sm:p-8 md:col-span-5 dark:border-slate-800 dark:bg-[#0f1624]">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#1d4ed8] dark:text-[#60a5fa]">
              Project Outcome
            </p>
            <p className="mt-3 text-[17px] font-semibold leading-snug tracking-tight text-[#0f172a] dark:text-[#f1f5f9]">
              {project.outcome}
            </p>
          </div>
        </section>
      </div>

      {/* 9. Final Project CTA */}
      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#1d4ed8]/15 bg-[#eff6ff]/70 p-6 sm:flex-row sm:items-center sm:p-8 dark:border-slate-800 dark:bg-[#0f1624]">
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9]">
            Interested in the project?
          </h3>
          <p className="mt-1 text-[14.5px] text-[#475569] dark:text-[#94a3b8]">
            Explore the codebase on GitHub or try the application preview.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" href={project.githubUrl} external>
            <GitHubIcon className="h-4 w-4" />
            <span>View GitHub</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>

          {hasLiveDemo ? (
            <Button variant="secondary" href={project.liveUrl} external>
              <span>Try Live Demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button variant="secondary" onClick={handleDemoClick}>
              <span>Try Live Demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
