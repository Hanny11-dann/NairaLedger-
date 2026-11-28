interface AdSlotProps {
  variant: 'header-leaderboard' | 'in-article' | 'sidebar-sticky';
  slotId?: string;
}

export function AdSlot({ variant, slotId }: AdSlotProps) {
  const config = {
    'header-leaderboard': {
      minHeight: 'min-h-[90px]',
      dimensions: '728 × 90 Leaderboard · Mobile 320 × 50',
      label: 'Header Display Slot',
      containerClass: 'w-full max-w-[728px] mx-auto my-4',
    },
    'in-article': {
      minHeight: 'min-h-[250px]',
      dimensions: '336 × 280 / Responsive In-Article Unit',
      label: 'In-Article Ad Slot',
      containerClass: 'w-full my-8',
    },
    'sidebar-sticky': {
      minHeight: 'min-h-[250px] lg:min-h-[320px]',
      dimensions: '300 × 250 / 300 × 600 Half-Page Slot',
      label: 'Sidebar Sticky Slot',
      containerClass: 'w-full',
    },
  }[variant];

  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={slotId || variant}
      className={`${config.containerClass} ${config.minHeight} flex flex-col items-center justify-center rounded-lg border border-dashed border-stone-300/90 dark:border-stone-700/80 bg-[#F3EFE6]/60 dark:bg-[#191B18] px-4 py-3 text-center`}
    >
      <span className="text-[11px] font-medium uppercase tracking-widest text-stone-500 dark:text-stone-400">
        Advertisement
      </span>
      <p className="mt-1 text-xs font-medium text-stone-600 dark:text-stone-300">
        {config.label}
      </p>
      <p className="mt-0.5 font-mono text-[11px] text-stone-500 dark:text-stone-400 tabular-nums">
        {config.dimensions} · CLS-Reserved
      </p>
    </aside>
  );
}
