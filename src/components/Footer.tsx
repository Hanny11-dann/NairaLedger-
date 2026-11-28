import { CATEGORIES } from '../data/categories';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const linkProps = (path: string) => ({
    href: path,
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      onNavigate(path);
    },
  });

  return (
    <footer className="mt-16 pb-20 border-t border-stone-200 dark:border-stone-800 bg-[#F3EFE6]/70 dark:bg-[#141613]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <a
            {...linkProps('/')}
            className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100"
          >
            NairaLedger
          </a>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-600 dark:text-stone-300">
            Independent personal finance education for Nigerians—covering Treasury
            Bills, SEC-regulated funds, legal dollar savings, remote worker payouts,
            and Personal Income Tax compliance.
          </p>
          <p className="mt-4 text-xs text-stone-500 dark:text-stone-400">
            Lagos &amp; Abuja · Educational content only, not licensed financial advice.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
            Categories
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            {CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <a
                  {...linkProps(`/category/${cat.slug}`)}
                  className="text-stone-700 dark:text-stone-300 hover:text-[#14532D] dark:hover:text-emerald-400 transition-colors"
                >
                  {cat.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
            Publication &amp; Legal
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                {...linkProps('/playbook')}
                className="text-stone-700 dark:text-stone-300 hover:text-[#14532D] dark:hover:text-emerald-400 transition-colors"
              >
                SEO &amp; Growth Playbook
              </a>
            </li>
            <li>
              <a
                {...linkProps('/about')}
                className="text-stone-700 dark:text-stone-300 hover:text-[#14532D] dark:hover:text-emerald-400 transition-colors"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                {...linkProps('/contact')}
                className="text-stone-700 dark:text-stone-300 hover:text-[#14532D] dark:hover:text-emerald-400 transition-colors"
              >
                Contact
              </a>
            </li>
            <li>
              <a
                {...linkProps('/privacy-policy')}
                className="text-stone-700 dark:text-stone-300 hover:text-[#14532D] dark:hover:text-emerald-400 transition-colors"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                {...linkProps('/terms')}
                className="text-stone-700 dark:text-stone-300 hover:text-[#14532D] dark:hover:text-emerald-400 transition-colors"
              >
                Terms of Use
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-200 dark:border-stone-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500 dark:text-stone-400">
          <p>© {new Date().getFullYear()} NairaLedger Media. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="/sitemap.xml" className="hover:underline">
              Sitemap XML
            </a>
            <a href="/robots.txt" className="hover:underline">
              Robots.txt
            </a>
            <a href="/ads.txt" className="hover:underline">
              Ads.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
