export function SkillCard({ title, items, className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/80 bg-[#f8fafc] p-6 surface-card dark:border-slate-800 dark:bg-[#0f1624] ${className}`}
    >
      <h3 className="text-[13.5px] font-semibold uppercase tracking-[0.06em] text-[#1d4ed8] dark:text-[#60a5fa]">
        {title}
      </h3>

      <p className="mt-3 text-[15.5px] font-medium leading-relaxed text-[#0f172a] dark:text-[#f1f5f9]">
        {items.join(' · ')}
      </p>
    </div>
  );
}
