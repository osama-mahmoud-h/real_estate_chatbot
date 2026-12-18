import { cn } from '@/shared/lib/cn';
import { formatTime } from '@/shared/lib/formatTime';
import { Markdown } from '@/shared/ui/Markdown';
import { isUserRole } from '../../domain/MessageRole';
import type { Message } from '../../domain/Message';

export function MessageBubble({ message }: { message: Message }) {
  const isUser = isUserRole(message.role);
  const time = formatTime(message.createdAt);

  return (
    <div
      className={cn(
        'flex',
        isUser ? 'justify-end animate-enter-right' : 'justify-start animate-enter-left',
      )}
    >
      <div
        className={cn(
          'relative max-w-[85%] break-words rounded-lg px-3.5 pb-2 pt-2 text-[14.2px] leading-[1.55] text-ink shadow-soft sm:max-w-[72%] lg:max-w-[65%]',
          isUser ? 'rounded-tr-none bg-brand-soft' : 'rounded-tl-none bg-surface',
        )}
      >
        <div dir="auto">
          {isUser ? (
            <span className="whitespace-pre-wrap">{message.content}</span>
          ) : (
            <Markdown>{message.content}</Markdown>
          )}
        </div>
        {time && (
          <div className="mt-1 flex justify-end">
            <span className="font-mono-num select-none text-[11px] text-ink-muted">{time}</span>
          </div>
        )}
      </div>
    </div>
  );
}
