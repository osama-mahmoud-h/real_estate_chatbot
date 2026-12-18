import { cn } from '@/shared/lib/cn';

interface AvatarProps {
  name: string;
  active?: boolean;
  className?: string;
}

/** Circular initials avatar matching the reference chat client style. */
export function Avatar({ name, active = true, className }: AvatarProps) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .filter(Boolean)
    .join('');

  return (
    <span
      className={cn(
        'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold',
        active ? 'bg-brand text-white' : 'bg-line-strong text-ink-soft',
        className,
      )}
      aria-hidden="true"
    >
      {initials || '?'}
    </span>
  );
}
