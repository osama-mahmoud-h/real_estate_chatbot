import type { ReactNode } from 'react';
import { BrandMark } from '@/shared/ui/BrandMark';
import { ThemeToggle } from '@/shared/ui/ThemeToggle';

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

export function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center overflow-y-auto bg-canvas">
      {/* Classic Top Emerald Banner */}
      <header className="h-56 w-full shrink-0 bg-brand px-4 pt-7 sm:px-6">
        <div className="mx-auto flex max-w-4xl items-center gap-3 text-white">
          <div className="rounded-xl shadow-soft ring-2 ring-white/25">
            <BrandMark className="bg-brand-strong shadow-none" />
          </div>
          <span className="hidden text-sm font-semibold uppercase tracking-wide sm:inline">
            Dream Homes — Real Estate
          </span>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle variant="pill" />
          </div>
        </div>
      </header>

      {/* Overlapping Surface Card */}
      <main className="z-10 -mt-28 w-full max-w-4xl px-4 pb-12">
        <section className="grid grid-cols-1 overflow-hidden rounded-md bg-surface shadow-float md:grid-cols-12">
          {/* Left Instructions Column */}
          <div className="order-last flex flex-col justify-between border-b border-line bg-surface-muted p-6 sm:p-8 md:order-first md:col-span-5 md:border-b-0 md:border-r lg:p-10">
            <div>
              <h2 className="text-2xl font-light leading-snug text-ink-body">
                Find your next home with Sarah
              </h2>
              <p className="mt-3 text-sm font-semibold text-brand-ink">
                Dream Homes Real Estate Assistant
              </p>
              <ol className="mt-6 list-inside list-decimal space-y-3.5 text-sm leading-relaxed text-ink-body">
                <li>Sign in or create your Dream Homes account.</li>
                <li>Describe your preferred neighbourhood, budget, and rooms.</li>
                <li>Get instant matches from live property listings.</li>
              </ol>
            </div>

            <div className="mt-8 flex items-center gap-2 border-t border-line-strong pt-4 text-xs text-ink-muted">
              <span className="h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
              <span className="font-mono-num uppercase tracking-wider">
                Cairo · Alexandria · North Coast
              </span>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="p-5 sm:p-8 md:col-span-7 lg:p-10">
            <div className="mb-6 border-b border-line pb-4">
              <h1 className="text-xl font-bold text-ink">{title}</h1>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">{subtitle}</p>
            </div>

            <div>{children}</div>

            <p className="mt-6 text-center text-xs text-ink-muted">{footer}</p>
          </div>
        </section>
      </main>
    </div>
  );
}
