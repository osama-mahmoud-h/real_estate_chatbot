import { BrandLockup } from '@/shared/ui/BrandMark';
import { NewChatButton } from './NewChatButton';
import { ConversationList } from './ConversationList';
import { UserProfileButton } from './UserProfileButton';

/** Left panel: brand + new chat + history (top), user profile pinned bottom. */
export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full w-72 flex-col border-r border-line-strong bg-surface lg:w-80">
      <div className="flex h-[60px] shrink-0 items-center justify-between border-b border-line bg-surface px-4">
        <BrandLockup tone="surface" />
      </div>

      <div className="shrink-0 border-b border-line px-3 py-2.5">
        <NewChatButton onDone={onNavigate} />
      </div>

      <div className="flex-1 overflow-y-auto bg-surface">
        <p className="border-b border-line bg-surface-subtle px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-brand-ink">
          Recent conversations
        </p>
        <ConversationList onSelect={onNavigate} />
      </div>

      <div className="shrink-0 border-t border-line-strong bg-surface-muted p-2.5">
        <UserProfileButton />
      </div>
    </div>
  );
}
