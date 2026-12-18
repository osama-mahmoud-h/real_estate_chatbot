import { useRef, useState, type KeyboardEvent } from 'react';
import { cn } from '@/shared/lib/cn';
import { useMediaQuery } from '@/shared/lib/useMediaQuery';
import { useSendMessage } from '../../application/useSendMessage';

export function MessageComposer() {
  const { send, stop, isSending } = useSendMessage();
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  // The full prompt wraps out of a single-row textarea on a phone.
  const isNarrow = useMediaQuery('(max-width: 640px)');

  const submit = async () => {
    const trimmed = value.trim();
    if (!trimmed || isSending) return;
    setValue(''); // clear optimistically
    const ok = await send(trimmed);
    if (!ok) {
      setValue(trimmed); // restore so the user can resume/retry
      textareaRef.current?.focus();
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void submit();
    }
  };

  return (
    <div className="shrink-0 px-2.5 py-2.5 sm:px-4">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-1.5">
        <div className="flex items-end gap-2 sm:gap-3">
          <div className="flex flex-1 items-end rounded-lg bg-surface px-3.5 py-1 shadow-soft focus-within:ring-1 focus-within:ring-brand/40">
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              disabled={isSending}
              rows={1}
              dir="auto"
              placeholder={
                isSending
                  ? 'Waiting for Sarah…'
                  : isNarrow
                    ? 'Ask about a listing…'
                    : 'Ask about a listing, a neighbourhood or a price range…'
              }
              className={cn(
                'max-h-36 min-h-[36px] flex-1 resize-none bg-transparent py-2 text-sm leading-snug',
                'text-ink placeholder:text-ink-muted focus:outline-none disabled:opacity-70',
              )}
            />
          </div>

          {isSending ? (
            <button
              type="button"
              onClick={stop}
              aria-label="Stop generating"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-danger text-white shadow-soft transition hover:opacity-90"
            >
              <StopIcon />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void submit()}
              disabled={!value.trim()}
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand text-white transition hover:bg-brand-strong disabled:cursor-default disabled:bg-transparent disabled:text-ink-faint"
            >
              <SendIcon />
            </button>
          )}
        </div>

        <p className="pr-1 text-right font-mono-num text-[10.5px] text-ink-faint">
          {isSending ? 'Sending · click to stop' : 'Enter to send · Shift + Enter for a new line'}
        </p>
      </div>
    </div>
  );
}

function SendIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 12l16-8-6 16-2.5-6.5L4 12z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StopIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="2.5" />
    </svg>
  );
}
