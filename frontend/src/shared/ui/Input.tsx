import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  /** Icon rendered inside the field, pinned to the left. */
  leading?: ReactNode;
  /** Node rendered inside the field, pinned to the right (e.g. a password toggle). */
  trailing?: ReactNode;
  /** Kept for API compatibility with existing forms. */
  variant?: 'default' | 'pill';
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, leading, trailing, variant = 'default', ...props }, ref) => {
    const inputId = id ?? props.name;
    const isPill = variant === 'pill';

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1.5 block text-xs font-semibold text-brand-ink"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {leading && (
            <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-ink-muted">
              {leading}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              'block w-full rounded-lg border border-transparent bg-surface-muted px-3.5 py-2.5 text-sm text-ink transition',
              'placeholder:text-ink-muted focus:border-brand focus:bg-surface focus:outline-none',
              isPill && 'py-3',
              leading && 'pl-11',
              trailing && 'pr-11',
              error && 'border-danger focus:border-danger',
              className,
            )}
            aria-invalid={!!error}
            {...props}
          />
          {trailing && (
            <div className="absolute inset-y-0 right-1.5 flex items-center">{trailing}</div>
          )}
        </div>
        {error && <p className="mt-1 text-xs font-medium text-danger">{error}</p>}
      </div>
    );
  },
);

Input.displayName = 'Input';
