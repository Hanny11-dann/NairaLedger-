import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { ArticleCard } from '../components/ArticleCard';
import { NewsletterBox } from '../components/NewsletterBox';
import { SeoHead } from '../components/SeoHead';
import { ARTICLES } from '../data/articles';
import { CATEGORIES } from '../data/categories';
import { SEO_CONTENT_PLAN } from '../data/playbookData';

interface HomePageProps {
  searchQuery: string;
  onClearSearch: () => void;
  onNavigate: (path: string) => void;
}

export function HomePage({
  searchQuery,
  onClearSearch,
  onNavigate,
}: HomePageProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredArticles = normalizedQuery
    ? ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(normalizedQuery) ||
          a.excerpt.toLowerCase().includes(normalizedQuery) ||
          a.categoryName.toLowerCase().includes(normalizedQuery) ||
          a.sections.some(
            (s) =>
              s.heading.toLowerCase().includes(normalizedQuery) ||
              s.paragraphs.some((p) => p.toLowerCase().includes(normalizedQuery))
          )
      )
    : [];

  const leadArticle = ARTICLES[0];
  const secondaryFeatures = ARTICLES.slice(1, 3);
  const archiveArticles = ARTICLES.slice(3);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-12">
      <SeoHead
        title="NairaLedger – Smart Personal Finance, T-Bills & Wealth Guides for Nigerians"
        description="Practical personal finance guides for Nigerians: Treasury Bills vs Money Market Funds, legal USD savings, remote worker taxes, and smart budgeting."
        path="/"
        breadcrumbs={[{ name: 'Home', path: '/' }]}
      />

      {/* Reserved Header Leaderboard Ad Slot */}
      <AdSlot variant="header-leaderboard" slotId="home-top-leaderboard" />

      {normalizedQuery ? (
        <section aria-label="Search results" className="py-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-stone-200 dark:border-stone-800">
            <div>
              <p className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
                Search Results
              </p>
              <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100">
                {filteredArticles.length}{' '}
                {filteredArticles.length === 1 ? 'article' : 'articles'} matching “{searchQuery}”
              </h1>
            </div>
            <button
              type="button"
              onClick={onClearSearch}
              className="px-4 py-2 text-xs font-medium rounded-md border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            >
              Clear Search
            </button>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <ArticleCard
                  key={article.slug}
                  article={article}
                  onSelect={(slug) => onNavigate(`/article/${slug}`)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171916] p-8 text-center">
              <p className="font-serif text-xl text-stone-900 dark:text-stone-100">
                No published guides match “{searchQuery}” yet.
              </p>
              <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">
                Check our 30-article SEO content plan or browse one of our core personal finance categories.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/playbook')}
                className="mt-5 px-5 py-2.5 rounded-md bg-[#14532D] text-white text-sm font-medium hover:bg-[#166534] cursor-pointer"
              >
                Explore 30-Article Content Plan
              </button>
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Tier 1: Lead Story (Asymmetric 2-Column Editorial Hero) */}
          <section
            aria-label="Lead editorial analysis"
            className="mt-6 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171916] overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                    <span className="font-semibold uppercase tracking-widest text-[#14532D] dark:text-emerald-400">
                      Lead Analysis
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.categoryName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.readTime}</span>
                  </div>

                  <h1 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold leading-[1.15] text-stone-900 dark:text-stone-100 text-balance">
                    {leadArticle.title}
                  </h1>

                  <p className="mt-4 text-base leading-relaxed text-stone-600 dark:text-stone-300">
                    {leadArticle.excerpt}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-stone-100 dark:border-stone-800 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-stone-500 dark:text-stone-400">
                    By <span className="font-medium text-stone-800 dark:text-stone-200">{leadArticle.author.name}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <time dateTime={leadArticle.updatedAt}>Updated {leadArticle.updatedAt}</time>
                  </div>

                  <a
                    href={`/article/${leadArticle.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/article/${leadArticle.slug}`);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#14532D] hover:bg-[#166534] dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    Read Full Analysis <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 min-h-[260px] lg:min-h-[420px] bg-[#EBE6DF] dark:bg-[#20231F] relative">
                {!heroImgError ? (
                  <img
                    src="/src/assets/images/hero_lagos_finance_1795909311128.jpg"
                    alt="Nigerian financial planner reviewing yield charts beside Lagos skyline at golden hour"
                    loading="eager"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full lg:absolute lg:inset-0 object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 text-stone-600 dark:text-stone-300">
                    <BookOpen className="w-8 h-8 mr-3" />
                    <span className="font-serif text-lg">NairaLedger Editorial Feature</span>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Tier 2: Flagship 1,300+ Word Guides */}
          <section aria-label="Featured deep-dive guides" className="mt-12">
            <div className="flex items-end justify-between gap-4 pb-4 border-b border-stone-200 dark:border-stone-800">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-stone-500 dark:text-stone-400">
                  Flagship Deep Dives
                </p>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100">
                  Essential Money Playbooks
                </h2>
              </div>
              <a
                href="/category/investing"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/category/investing');
                }}
                className="text-xs sm:text-sm font-medium text-[#14532D] dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
              >
                Browse all guides
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {secondaryFeatures.map((article) => (
                <ArticleCard
                  key={article.slug}
                  article={article}
                  onSelect={(slug) => onNavigate(`/article/${slug}`)}
                />
              ))}
            </div>
          </section>

          {/* Tier 3: Department Archive + Monetization Sidebar */}
          <section
            aria-label="Recent briefs and editorial sidebar"
            className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-8">
              <div className="pb-4 border-b border-stone-200 dark:border-stone-800 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-widest text-stone-500 dark:text-stone-400">
                    Latest Briefs &amp; Tutorials
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-stone-900 dark:text-stone-100">
                    Budgeting, Taxes &amp; Bonds
                  </h2>
                </div>
              </div>

              <div className="mt-2 divide-y divide-stone-200 dark:divide-stone-800">
                {archiveArticles.map((article) => (
                  <ArticleCard
                    key={article.slug}
                    article={article}
                    layout="compact"
                    onSelect={(slug) => onNavigate(`/article/${slug}`)}
                  />
                ))}
              </div>

              {/* Category Directory Grid */}
              <div className="mt-10 pt-8 border-t border-stone-200 dark:border-stone-800">
                <h3 className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
                  Browse by Topic
                </h3>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {CATEGORIES.map((cat) => (
                    <a
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/category/${cat.slug}`);
                      }}
                      className="block rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171916] p-4 hover:border-[#14532D] dark:hover:border-emerald-600 transition-colors"
                    >
                      <h4 className="font-serif text-base font-semibold text-stone-900 dark:text-stone-100">
                        {cat.name}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                        {cat.description}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-6">
              <NewsletterBox compact />
              <AdSlot variant="sidebar-sticky" slotId="home-sidebar-300x600" />
            </aside>
          </section>

          {/* Publisher Playbook Callout */}
          <section
            aria-label="SEO and Monetization Playbook"
            className="mt-14 rounded-lg border border-stone-200 dark:border-stone-800 bg-[#F3EFE6] dark:bg-[#181A17] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-widest text-[#14532D] dark:text-emerald-400">
                Publisher Blueprint Included
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-stone-900 dark:text-stone-100 text-balance">
                30 Low-Competition Keywords, AdSense Checklist &amp; 90-Day Launch Plan
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                Inspect the complete editorial calendar ({SEO_CONTENT_PLAN.length} researched Nigerian finance keywords), weekly Mon–Sat publishing cadence, GA4 &amp; Search Console snippets, and Vercel/Netlify deployment steps.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/playbook')}
              className="px-5 py-3 rounded-md bg-[#14532D] hover:bg-[#166534] dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Growth Playbook
            </button>
          </section>
        </>
      )}
    </main>
  );
}
