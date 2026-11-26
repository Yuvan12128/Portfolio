import { isValidUrl } from '../utils/links';

const variantStyles = {
  primary:
    'bg-[#1d4ed8] text-white shadow-xs hover:bg-[#1e40af] dark:bg-[#2563eb] dark:hover:bg-[#1d4ed8]',
  secondary:
    'border border-slate-200 bg-white text-[#0f172a] hover:border-[#1d4ed8]/30 hover:bg-[#f8fafc] dark:border-slate-700 dark:bg-[#0f1624] dark:text-[#f1f5f9] dark:hover:border-[#60a5fa]/40 dark:hover:bg-slate-800/80',
  dark:
    'bg-[#0f172a] text-white hover:bg-[#1e293b] dark:bg-[#f1f5f9] dark:text-[#0f172a] dark:hover:bg-white',
};

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-[14px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55';

export function Button({
  variant = 'primary',
  href,
  external = false,
  onClick,
  children,
  className = '',
  disabled = false,
  type = 'button',
  ...rest
}) {
  const combinedClass = `${baseStyles} ${variantStyles[variant] || variantStyles.primary} ${className}`;

  if (href !== undefined) {
    const valid = href.startsWith('#') || isValidUrl(href);
    if (!valid || disabled) {
      return (
        <span
          aria-disabled="true"
          className={`${combinedClass} cursor-not-allowed opacity-55`}
          {...rest}
        >
          {children}
        </span>
      );
    }

    return (
      <a
        href={href}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={combinedClass}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClass}
      {...rest}
    >
      {children}
    </button>
  );
}
