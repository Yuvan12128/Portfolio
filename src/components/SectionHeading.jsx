export function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const centered = align === 'center';

  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <p className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#1d4ed8] dark:text-[#60a5fa]">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0f172a] sm:text-3xl dark:text-[#f1f5f9]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-[16px] leading-relaxed text-[#475569] dark:text-[#94a3b8]">
          {description}
        </p>
      )}
    </div>
  );
}
