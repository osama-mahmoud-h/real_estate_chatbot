import { useEffect, useRef } from 'react';
import { Spinner } from '@/shared/ui/Spinner';
import type { Message } from '../../domain/Message';
import { MessageBubble } from './MessageBubble';
import { ThinkingIndicator } from './ThinkingIndicator';
import { EmptyThread } from './EmptyThread';

interface MessageListProps {
  messages: Message[];
  isThreadLoading: boolean;
  isSending: boolean;
}

export function MessageList({ messages, isThreadLoading, isSending }: MessageListProps) {
  const endRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the newest message / thinking indicator.
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, isSending]);

  if (isThreadLoading) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 py-16 text-xs text-ink-soft">
        <Spinner className="h-5 w-5" />
        <span>Loading messages…</span>
      </div>
    );
  }

  if (messages.length === 0 && !isSending) {
    return <EmptyThread />;
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-end space-y-2.5 px-3 py-4 sm:px-6 lg:px-10">
      {messages.map((message) => (
        <MessageBubble key={message.messageId} message={message} />
      ))}
      {isSending && <ThinkingIndicator />}
      <div ref={endRef} />
    </div>
  );
}
