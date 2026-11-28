import { AdSlot } from '../components/AdSlot';
import { ArticleCard } from '../components/ArticleCard';
import { NewsletterBox } from '../components/NewsletterBox';
import { getArticlesByCategory } from '../data/articles';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { SEO_CONTENT_PLAN } from '../data/playbookData';
import { SeoHead } from '../components/SeoHead';

interface CategoryPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function CategoryPage({ slug, onNavigate }: CategoryPageProps) {
  const category = getCategoryBySlug(slug);
  const articles = getArticlesByCategory(slug);
  const upcomingTopics = SEO_CONTENT_PLAN.filter((item) => item.category === slug);

  if (!category) {
    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="font-serif text-3xl font-semibold text-stone-900 dark:text-stone-100">
          Category Not Found
        </h1>
        <p className="mt-3 text-sm text-stone-600 dark:text-stone-300">
          Choose one of our five Nigerian personal finance topics below.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => onNavigate(`/category/${c.slug}`)}
              className="px-4 py-2 rounded-md border border-stone-300 dark:border-stone-700 text-sm text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            >
              {c.name}
            </button>
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-12">
      <SeoHead
        title={category.seoTitle}
        description={category.seoDescription}
        path={`/category/${category.slug}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: category.name, path: `/category/${category.slug}` },
        ]}
      />

      <AdSlot variant="header-leaderboard" slotId={`cat-${category.slug}-top`} />

      <nav aria-label="Breadcrumb" className="mt-4 text-xs text-stone-500 dark:text-stone-400">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="hover:underline"
        >
          Home
        </a>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-stone-800 dark:text-stone-200 font-medium">{category.name}</span>
      </nav>

      <header className="mt-4 pb-6 border-b border-stone-200 dark:border-stone-800">
        <p className="text-xs font-medium uppercase tracking-widest text-[#14532D] dark:text-emerald-400">
          Category Desk
        </p>
        <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100">
          {category.name}
        </h1>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-stone-600 dark:text-stone-300">
          {category.description}
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map((article) => (
              <ArticleCard
                key={article.slug}
                article={article}
                onSelect={(articleSlug) => onNavigate(`/article/${articleSlug}`)}
              />
            ))}
          </div>

          {/* Upcoming Editorial Queue for Topical Depth */}
          <section className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171916] p-6">
            <h2 className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
              Upcoming {category.shortName} Guides in Our Editorial Queue
            </h2>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              Planned low-competition search topics scheduled for this desk.
            </p>
            <ul className="mt-4 divide-y divide-stone-100 dark:divide-stone-800 text-sm">
              {upcomingTopics.map((topic) => (
                <li key={topic.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="font-medium text-stone-800 dark:text-stone-200">
                    {topic.title}
                  </span>
                  <span className="font-mono text-xs text-stone-500 dark:text-stone-400 whitespace-nowrap shrink-0">
                    {topic.difficulty} · {topic.intent}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-6">
          <NewsletterBox compact />
          <AdSlot variant="sidebar-sticky" slotId={`cat-${category.slug}-sidebar`} />
        </aside>
      </div>
    </main>
  );
}
