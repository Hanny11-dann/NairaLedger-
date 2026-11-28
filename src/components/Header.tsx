import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { FormEvent, useState } from 'react';

interface HeaderProps {
  currentPath: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  onNavigate: (path: string) => void;
  onOpenSubscribe: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Investing', path: '/category/investing' },
  { label: 'Savings', path: '/category/savings' },
  { label: 'Income', path: '/category/income' },
  { label: 'Budgeting', path: '/category/budgeting' },
  { label: 'Playbook', path: '/playbook' },
];

export function Header({
  currentPath,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onNavigate,
  onOpenSubscribe,
  isDark,
  onToggleTheme,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit(searchQuery);
  };

  return (
    <div className="border-b border-stone-200 dark:border-stone-800 bg-[#FBF9F5] dark:bg-[#111210]">
      {/* Top Bar Contract: Zone 1 Brand Wordmark — Zone 2 5 single-line nav links — Zone 3 1 Primary CTA */}
      <header className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
            setMobileMenuOpen(false);
          }}
          className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100 whitespace-nowrap shrink-0"
        >
          NairaLedger
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600 dark:text-stone-300"
        >
          {NAV_LINKS.map((item) => {
            const active = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.path);
                }}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-stone-900 dark:hover:text-white ${
                  active
                    ? 'text-[#14532D] dark:text-emerald-400 underline underline-offset-4'
                    : ''
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSubscribe}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium rounded-md bg-[#14532D] hover:bg-[#166534] dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Subscribe
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden h-10 w-10 inline-flex items-center justify-center rounded-md border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-200 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Secondary Editorial Utility Strip: Search, Taxes quick link, and Light/Dark Mode */}
      <div className="border-t border-stone-200/70 dark:border-stone-800/70 bg-[#F5F1E8]/70 dark:bg-[#161815]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <form onSubmit={handleSearch} className="relative flex-1 min-w-[200px] max-w-md">
            <label htmlFor="site-search" className="sr-only">
              Search articles
            </label>
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="site-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search T-Bills, USD savings, PAYE tax..."
              className="w-full h-9 pl-9 pr-3 rounded-md border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#111210] text-xs sm:text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#14532D] dark:focus:ring-emerald-500"
            />
          </form>

          <div className="flex items-center gap-4 text-xs">
            <a
              href="/category/taxes"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/category/taxes');
              }}
              className={`whitespace-nowrap shrink-0 hover:underline ${
                currentPath === '/category/taxes'
                  ? 'font-semibold text-[#14532D] dark:text-emerald-400'
                  : 'text-stone-600 dark:text-stone-300'
              }`}
            >
              Taxes &amp; Compliance
            </a>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about');
              }}
              className="hidden sm:inline whitespace-nowrap shrink-0 text-stone-600 dark:text-stone-300 hover:underline"
            >
              About
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#111210] text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{isDark ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-stone-200 dark:border-stone-800 bg-[#FBF9F5] dark:bg-[#111210] px-4 py-4 space-y-2"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.path);
                setMobileMenuOpen(false);
              }}
              className="block py-2 text-sm font-medium text-stone-800 dark:text-stone-200 border-b border-stone-100 dark:border-stone-800"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/category/taxes"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/category/taxes');
              setMobileMenuOpen(false);
            }}
            className="block py-2 text-sm font-medium text-stone-800 dark:text-stone-200 border-b border-stone-100 dark:border-stone-800"
          >
            Taxes &amp; Compliance
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSubscribe();
            }}
            className="w-full mt-2 py-2.5 px-4 rounded-md bg-[#14532D] text-white text-sm font-medium cursor-pointer"
          >
            Subscribe Free
          </button>
        </nav>
      )}
    </div>
  );
}
