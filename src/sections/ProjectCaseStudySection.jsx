import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '../components/Button';
import { ProjectPresentation } from '../components/ProjectPresentation';

const easeApple = [0.22, 1, 0.36, 1];

export function ProjectCaseStudySection({ project, onBack }) {
  if (!project) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-[#0f1624]">
          <h1 className="text-xl font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
            Project not found
          </h1>
          <p className="mt-2 text-[15px] text-[#475569] dark:text-[#94a3b8]">
            The requested project case study is currently unavailable.
          </p>
          <div className="mt-6">
            <Button variant="primary" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: easeApple }}
      className="mx-auto max-w-5xl px-6 py-12 sm:py-16 lg:px-8"
    >
      <div className="mb-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-[14px] font-medium text-[#475569] transition-colors hover:bg-[#eff6ff] hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] dark:text-[#94a3b8] dark:hover:bg-slate-800 dark:hover:text-[#60a5fa]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </button>
      </div>

      <ProjectPresentation project={project} isStandalone />
    </motion.article>
  );
}
