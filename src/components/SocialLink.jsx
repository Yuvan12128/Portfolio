import { isValidUrl } from '../utils/links';

export function SocialLink({
  href,
  label,
  icon: Icon,
  external = true,
  className = '',
  iconClassName = 'h-4 w-4',
}) {
  const valid = isValidUrl(href);

  if (!valid) {
    return (
      <span
        aria-disabled="true"
        title={`${label} link unavailable`}
        className={`inline-flex cursor-not-allowed items-center gap-2 opacity-50 ${className}`}
      >
        {Icon && <Icon className={iconClassName} aria-hidden="true" />}
        <span>{label}</span>
      </span>
    );
  }

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={className}
    >
      {Icon && <Icon className={iconClassName} aria-hidden="true" />}
      <span>{label}</span>
    </a>
  );
}
