import { useNewChat } from '../../application/useNewChat';

export function NewChatButton({ onDone }: { onDone?: () => void }) {
  const newChat = useNewChat();

  return (
    <button
      type="button"
      onClick={() => {
        newChat();
        onDone?.();
      }}
      className="flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand text-xs font-semibold text-white shadow-soft transition hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 5.5v13M5.5 12h13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      New conversation
    </button>
  );
}
