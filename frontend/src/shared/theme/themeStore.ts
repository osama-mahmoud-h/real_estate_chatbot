import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'estate.theme';

/** Defaults to light instead of system preference. */
function systemTheme(): Theme {
  return 'light'; // per user request: don't make default as dark
}

/** Toggles the `dark` class and `data-theme` attribute on <html>. */
export function applyTheme(theme: Theme): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
}

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggle: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: systemTheme(),
      setTheme: (theme) => {
        applyTheme(theme);
        set({ theme });
      },
      toggle: () => get().setTheme(get().theme === 'dark' ? 'light' : 'dark'),
    }),
    {
      name: STORAGE_KEY,
      onRehydrateStorage: () => (state) => {
        // Re-apply the persisted choice to <html> after hydration.
        if (state) applyTheme(state.theme);
      },
    },
  ),
);

/**
 * Applies the persisted (or system) theme to <html> as early as possible, before
 * React renders, to avoid a flash of the wrong theme.
 */
export function initTheme(): void {
  let theme: Theme = systemTheme();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { state?: { theme?: Theme } };
      if (parsed.state?.theme === 'light' || parsed.state?.theme === 'dark') {
        theme = parsed.state.theme;
      }
    }
  } catch {
    /* fall back to user preference */
  }
  applyTheme(theme);
}
