import { cn } from '@/shared/lib/cn';
import { useThemeStore } from '@/shared/theme/themeStore';

interface ThemeToggleProps {
  variant?: 'icon' | 'pill';
  className?: string;
}

/** A compact sun/moon switch styled after the reference preference controls. */
export function ThemeToggle({ variant = 'icon', className }: ThemeToggleProps) {
  const theme = useThemeStore((s) => s.theme);
  const toggle = useThemeStore((s) => s.toggle);
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggle}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={cn(
        'relative inline-flex cursor-pointer items-center justify-center transition',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40',
        variant === 'pill'
          ? 'h-9 gap-1.5 rounded-full border border-line-strong bg-surface px-3 text-xs font-semibold text-ink-soft hover:bg-surface-muted hover:text-ink'
          : 'h-10 w-10 rounded-full text-ink-soft hover:bg-line hover:text-ink',
        className,
      )}
    >
      <span className="relative flex h-[18px] w-[18px] items-center justify-center">
        <SunIcon
          className={cn(
            'absolute h-[18px] w-[18px] transition-all duration-300',
            isDark ? 'scale-0 -rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100',
          )}
        />
        <MoonIcon
          className={cn(
            'absolute h-[18px] w-[18px] transition-all duration-300',
            isDark ? 'scale-100 rotate-0 opacity-100' : 'scale-0 rotate-90 opacity-0',
          )}
        />
      </span>
      {variant === 'pill' && <span>{isDark ? 'Dark' : 'Light'}</span>}
    </button>
  );
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2.6v2.2M12 19.2v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.6 12h2.2M19.2 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
