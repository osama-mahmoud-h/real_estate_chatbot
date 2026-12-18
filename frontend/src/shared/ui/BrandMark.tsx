import { cn } from '@/shared/lib/cn';

/** The Dream Homes roof mark on a brand emerald tile. */
export function BrandMark({
  className,
  iconClassName,
}: {
  className?: string;
  iconClassName?: string;
}) {
  return (
    <span
      className={cn(
        'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-soft',
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={cn('h-5 w-5 text-current', iconClassName)}
        aria-hidden="true"
      >
        <path
          d="M3.5 10.6 12 4l8.5 6.6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.6 10.2V19a1 1 0 0 0 1 1h10.8a1 1 0 0 0 1-1v-8.8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 20v-5.2h4V20"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/** Wordmark used beside the roof tile. */
export function BrandLockup({
  tone = 'surface',
  className,
}: {
  tone?: 'surface' | 'banner' | 'forest' | 'paper';
  className?: string;
}) {
  const isBanner = tone === 'banner';
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <BrandMark className={isBanner ? 'bg-brand-strong ring-2 ring-white/25' : undefined} />
      <div className="flex min-w-0 flex-col gap-0.5 leading-none">
        <span
          className={cn(
            'text-[16px] font-bold tracking-tight',
            isBanner ? 'text-white' : 'text-ink',
          )}
        >
          Dream Homes
        </span>
        <span
          className={cn(
            'text-[10px] font-semibold uppercase tracking-wider',
            isBanner ? 'text-white/80' : 'text-brand-ink',
          )}
        >
          Real Estate
        </span>
      </div>
    </div>
  );
}
