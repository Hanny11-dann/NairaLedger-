import { useEffect, useState } from 'react';

interface CookieConsentProps {
  onNavigatePrivacy: () => void;
}

const STORAGE_KEY = 'nairaledger_cookie_consent';

export function CookieConsent({ onNavigatePrivacy }: CookieConsentProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 600);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleChoice = (choice: 'all' | 'essential') => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent preferences"
      className="fixed bottom-16 right-4 left-4 sm:left-auto sm:max-w-md z-40 rounded-lg border border-stone-200 dark:border-stone-800 bg-[#FBF9F5] dark:bg-[#191B18] p-4 shadow-lg"
    >
      <p className="text-xs leading-relaxed text-stone-700 dark:text-stone-300">
        NairaLedger uses essential cookies for site preferences and Google AdSense /
        Analytics cookies to measure traffic and serve relevant ads. Read our{' '}
        <button
          type="button"
          onClick={onNavigatePrivacy}
          className="underline underline-offset-2 font-medium text-[#14532D] dark:text-emerald-400 cursor-pointer"
        >
          Privacy Policy
        </button>
        .
      </p>
      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          className="px-3 py-2 text-xs font-medium rounded-md border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => handleChoice('all')}
          className="px-4 py-2 text-xs font-medium rounded-md bg-[#14532D] hover:bg-[#166534] dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Accept All
        </button>
      </div>
    </div>
  );
}
