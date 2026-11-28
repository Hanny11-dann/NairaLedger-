import { useState } from 'react';
import { X } from 'lucide-react';

interface StickyFooterAdProps {
  onNavigatePlaybook: () => void;
}

export function StickyFooterAd({ onNavigatePlaybook }: StickyFooterAdProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Sticky Footer Advertisement"
      className="fixed bottom-0 inset-x-0 z-30 h-[52px] border-t border-stone-200 dark:border-stone-800 bg-[#FBF9F5]/95 dark:bg-[#141613]/95 backdrop-blur-sm px-4 flex items-center justify-between gap-4"
    >
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-[10px] font-medium uppercase tracking-widest text-stone-500 dark:text-stone-400 shrink-0">
            Ad
          </span>
          <p className="text-xs text-stone-700 dark:text-stone-200 truncate">
            Sticky Footer Anchor (320×50 / 728×90) —{' '}
            <button
              type="button"
              onClick={onNavigatePlaybook}
              className="underline underline-offset-2 font-medium text-[#14532D] dark:text-emerald-400 hover:opacity-80 cursor-pointer"
            >
              View AdSense &amp; Playbook Setup
            </button>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close sticky advertisement"
          className="h-8 w-8 inline-flex items-center justify-center rounded-md text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
