import { useState } from 'react';
import { cn } from '@/shared/lib/cn';
import { Sidebar } from '../components/Sidebar';
import { MessageSection } from '../components/MessageSection';

export default function ChatPage() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-line-strong xl:px-6 xl:py-4">
      {/* Classic Top Emerald Backdrop Band on large screens */}
      <div className="absolute inset-x-0 top-0 z-0 hidden h-32 bg-brand xl:block" />

      <div className="relative z-10 flex h-full w-full max-w-[1600px] overflow-hidden bg-surface xl:rounded-xl xl:shadow-float">
        {/* Desktop sidebar */}
        <aside className="hidden md:flex md:shrink-0">
          <Sidebar />
        </aside>

        {/* Mobile drawer */}
        <div
          className={cn(
            'fixed inset-0 z-30 md:hidden',
            mobileOpen ? 'pointer-events-auto' : 'pointer-events-none',
          )}
        >
          <div
            className={cn(
              'absolute inset-0 bg-black/45 transition-opacity',
              mobileOpen ? 'opacity-100' : 'opacity-0',
            )}
            onClick={() => setMobileOpen(false)}
          />
          <div
            className={cn(
              'absolute left-0 top-0 h-full transition-transform duration-200',
              mobileOpen ? 'translate-x-0' : '-translate-x-full',
            )}
          >
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>

        <MessageSection onOpenSidebar={() => setMobileOpen(true)} />
      </div>
    </div>
  );
}
