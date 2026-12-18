export function ThinkingIndicator() {
  return (
    <div className="flex animate-enter-left items-center gap-2">
      <div className="flex items-center gap-1.5 rounded-lg rounded-tl-none bg-surface px-3.5 py-2.5 shadow-soft">
        <span className="sr-only">Sarah is looking</span>
        <Dot delay="0s" />
        <Dot delay="0.18s" />
        <Dot delay="0.36s" />
      </div>
      <span className="text-xs font-medium text-brand">Sarah is looking…</span>
    </div>
  );
}

function Dot({ delay }: { delay: string }) {
  return (
    <span
      className="h-[7px] w-[7px] animate-bounce-dot rounded-full bg-brand"
      style={{ animationDelay: delay }}
    />
  );
}
