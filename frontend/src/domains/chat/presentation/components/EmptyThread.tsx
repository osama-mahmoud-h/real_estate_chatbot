import { BrandMark } from '@/shared/ui/BrandMark';
import { useSendMessage } from '../../application/useSendMessage';

const SUGGESTIONS = [
  {
    label: 'Villas',
    prompt: 'Show me luxury villas for sale in New Cairo with a private pool',
  },
  {
    label: 'Apartments',
    prompt: 'Find me 3-bedroom apartments in Zamalek under 5 million EGP',
  },
  {
    label: 'Townhouses',
    prompt: "I'm looking for a townhouse or villa for sale in Maadi or October Gardens",
  },
  {
    label: 'New listings',
    prompt: 'What are the most recently listed properties in Cairo?',
  },
];

export function EmptyThread() {
  const { send, isSending } = useSendMessage();

  return (
    <div className="flex flex-1 flex-col px-4 py-6 sm:justify-center sm:px-6">
      <div className="mx-auto flex w-full max-w-2xl animate-fade-up flex-col items-center gap-6 text-center">
        <div className="flex flex-col items-center gap-3">
          <BrandMark className="h-14 w-14 rounded-2xl shadow-float" iconClassName="h-7 w-7" />
          <h2 className="text-2xl font-light text-ink-body sm:text-[30px]">
            What kind of home are you looking for?
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Describe it the way you would to an agent — neighbourhood, budget, number of rooms.
            Sarah searches the live listings and answers with what actually matches.
          </p>
        </div>

        <div className="w-full space-y-3">
          <div className="inline-flex items-center rounded-lg bg-notice px-3.5 py-1.5 text-xs text-ink-soft shadow-soft">
            Or start with one of these
          </div>

          <div className="grid gap-2.5 text-left sm:grid-cols-2">
            {SUGGESTIONS.map(({ label, prompt }) => (
              <button
                key={prompt}
                type="button"
                disabled={isSending}
                onClick={() => void send(prompt)}
                className="flex cursor-pointer flex-col gap-2 rounded-lg border border-line bg-surface p-3.5 text-left shadow-soft transition hover:border-brand hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span className="inline-flex w-fit rounded-full bg-brand-tint px-2.5 py-0.5 text-[11px] font-semibold text-brand-ink">
                  {label}
                </span>
                <span className="text-[13.5px] leading-snug text-ink-body">{prompt}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
