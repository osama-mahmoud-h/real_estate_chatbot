import { ThemeToggle } from '@/shared/ui/ThemeToggle';
import { cn } from '@/shared/lib/cn';
import { useChatStore } from '../../application/chatStore';
import { MessageList } from './MessageList';
import { MessageComposer } from './MessageComposer';

interface MessageSectionProps {
  onOpenSidebar: () => void;
}

export function MessageSection({ onOpenSidebar }: MessageSectionProps) {
  const thread = useChatStore((s) => s.thread);
  const isThreadLoading = useChatStore((s) => s.isThreadLoading);
  const isSending = useChatStore((s) => s.isSending);
  const error = useChatStore((s) => s.error);

  return (
    <section className="relative flex h-full min-w-0 flex-1 flex-col overflow-hidden bg-wallpaper">
      {/* Classic Chat Header */}
      <header className="z-10 flex h-[60px] shrink-0 items-center justify-between gap-2 border-b border-line-strong bg-surface-muted px-2 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSidebar}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-soft transition hover:bg-line hover:text-ink md:hidden"
            aria-label="Open conversations"
          >
            <MenuIcon />
          </button>

          <AgentAvatar />
          <div className="min-w-0">
            <h1 className="truncate text-[16px] font-medium leading-tight text-ink">Sarah</h1>
            <p className="mt-0.5 truncate text-[13px] leading-tight text-ink-muted">
              {isSending ? (
                <span className="font-medium text-brand">looking up listings…</span>
              ) : (
                'Real estate agent · online'
              )}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-semibold text-brand-ink sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            Live listings
          </span>
          <ThemeToggle />
        </div>
      </header>

      <div className="chat-surface flex flex-1 flex-col overflow-y-auto">
        <MessageList messages={thread} isThreadLoading={isThreadLoading} isSending={isSending} />
      </div>

      <div className="shrink-0 bg-surface-muted">
        {error && (
          <div className="mx-auto w-full max-w-3xl px-4 pt-2.5">
            <div
              role="alert"
              className="rounded-lg border border-danger-line bg-danger-tint p-2.5 text-center text-xs font-semibold text-danger"
            >
              {error}
            </div>
          </div>
        )}
        <MessageComposer />
      </div>
    </section>
  );
}

/** Sarah's circular monogram with an emerald online dot. */
export function AgentAvatar({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white',
        className,
      )}
    >
      <span>S</span>
      <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-surface-muted bg-brand" />
    </div>
  );
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 6.5h16M4 12h16M4 17.5h16"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}
