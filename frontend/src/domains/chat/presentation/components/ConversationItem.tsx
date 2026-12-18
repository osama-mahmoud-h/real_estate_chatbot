import { cn } from '@/shared/lib/cn';
import type { Conversation } from '../../domain/Conversation';

interface ConversationItemProps {
  conversation: Conversation;
  active: boolean;
  onSelect: () => void;
  onDelete: () => void;
}

export function ConversationItem({
  conversation,
  active,
  onSelect,
  onDelete,
}: ConversationItemProps) {
  return (
    <div
      className={cn(
        'group flex items-center gap-3 border-b border-line px-3.5 py-3 text-sm transition',
        active ? 'bg-surface-muted' : 'hover:bg-surface-subtle',
      )}
    >
      <button
        type="button"
        onClick={onSelect}
        className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left focus-visible:outline-none"
      >
        <span
          className={cn(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition',
            active ? 'bg-brand text-white' : 'bg-surface-muted text-ink-soft',
          )}
        >
          <ChatIcon />
        </span>
        <span
          className={cn(
            'truncate text-[14.5px]',
            active ? 'font-semibold text-ink' : 'font-normal text-ink',
          )}
        >
          {conversation.title || 'Untitled chat'}
        </span>
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        aria-label="Delete conversation"
        className="shrink-0 cursor-pointer rounded-full p-1.5 text-ink-faint opacity-0 transition hover:bg-danger-tint hover:text-danger focus:opacity-100 focus:outline-none group-hover:opacity-100"
      >
        <TrashIcon />
      </button>
    </div>
  );
}

function ChatIcon({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      className={cn('shrink-0', className)}
      aria-hidden="true"
    >
      <path
        d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.5A8 8 0 1 1 21 12z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-8 0v12a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
