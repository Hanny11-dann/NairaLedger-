import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { ArticleCard } from '../components/ArticleCard';
import { NewsletterBox } from '../components/NewsletterBox';
import { SeoHead } from '../components/SeoHead';
import { ARTICLES, getArticleBySlug } from '../data/articles';

interface ArticlePageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ArticlePage({ slug, onNavigate }: ArticlePageProps) {
  const article = getArticleBySlug(slug);
  const [readProgress, setReadProgress] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    setOpenFaqIndex(0);
  }, [slug]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setReadProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!article) {
    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="font-serif text-3xl font-semibold text-stone-900 dark:text-stone-100">
          Article Not Found
        </h1>
        <p className="mt-3 text-sm text-stone-600 dark:text-stone-300">
          The guide you requested may have moved. Browse our latest analyses on the homepage.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="mt-6 px-5 py-2.5 rounded-md bg-[#14532D] text-white text-sm font-medium cursor-pointer"
        >
          Back to Homepage
        </button>
      </main>
    );
  }

  const relatedArticles = article.relatedSlugs
    .map((relSlug) => getArticleBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const fallbackRelated =
    relatedArticles.length > 0
      ? relatedArticles
      : ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      {/* Subtle top reading depth progress line */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-40 bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#14532D] dark:bg-emerald-500 transition-[width] duration-75"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-12">
        <SeoHead
          title={`${article.seoTitle} | NairaLedger`}
          description={article.seoDescription}
          path={`/article/${article.slug}`}
          type="article"
          breadcrumbs={[
            { name: 'Home', path: '/' },
            { name: article.categoryName, path: `/category/${article.category}` },
            { name: article.title, path: `/article/${article.slug}` },
          ]}
          articleSchema={{
            headline: article.title,
            description: article.seoDescription,
            datePublished: article.publishedAt,
            dateModified: article.updatedAt,
            authorName: article.author.name,
            image: article.image,
            wordCount: article.wordCount,
          }}
          faqs={article.faqs}
        />

        <AdSlot variant="header-leaderboard" slotId={`art-${article.slug}-top`} />

        <nav
          aria-label="Breadcrumb"
          className="mt-4 flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400"
        >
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
          <span aria-hidden="true">/</span>
          <a
            href={`/category/${article.category}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/category/${article.category}`);
            }}
            className="hover:underline"
          >
            {article.categoryName}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-stone-700 dark:text-stone-200 truncate max-w-[260px] sm:max-w-md">
            {article.title}
          </span>
        </nav>

        <article className="mt-6">
          {/* Article Header */}
          <header className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
              <a
                href={`/category/${article.category}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/category/${article.category}`);
                }}
                className="font-semibold uppercase tracking-widest text-[#14532D] dark:text-emerald-400 hover:underline"
              >
                {article.categoryName}
              </a>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.wordCount.toLocaleString()} words</span>
            </div>

            <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.15] text-stone-900 dark:text-stone-100 text-balance">
              {article.title}
            </h1>

            <p className="mt-4 text-lg leading-relaxed text-stone-600 dark:text-stone-300">
              {article.excerpt}
            </p>

            <div className="mt-5 pt-4 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-500 dark:text-stone-400">
              <div className="flex items-center gap-3">
                <img
                  src={article.author.avatar}
                  alt={article.author.name}
                  className="w-9 h-9 rounded-full object-cover border border-stone-200 dark:border-stone-700"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="font-medium text-stone-900 dark:text-stone-100">
                    {article.author.name}
                  </p>
                  <p>{article.author.role}</p>
                </div>
              </div>
              <div className="tabular-nums">
                <span>Published {article.publishedAt}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>Updated {article.updatedAt}</span>
              </div>
            </div>
          </header>

          {/* Hero Figure */}
          {article.image && !imgError && (
            <figure className="mt-8">
              <div className="aspect-[16/9] max-h-[460px] w-full overflow-hidden rounded-lg border border-stone-200 dark:border-stone-800 bg-[#EBE6DF] dark:bg-[#20231F]">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  loading="eager"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2 text-xs font-serif italic text-stone-500 dark:text-stone-400">
                {article.figureCaption}
              </figcaption>
            </figure>
          )}

          {/* Asymmetric 2-Column Reading Canvas (70% prose / 30% margin & ad rail) */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 max-w-prose">
              {/* Mobile Table of Contents */}
              <nav
                aria-label="In this article"
                className="lg:hidden mb-8 rounded-lg border border-stone-200 dark:border-stone-800 bg-[#F3EFE6]/60 dark:bg-[#171916] p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                  In This Guide
                </p>
                <ol className="mt-2.5 space-y-1.5 text-sm">
                  {article.sections.map((sec, i) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="text-stone-700 dark:text-stone-300 hover:text-[#14532D] dark:hover:text-emerald-400"
                      >
                        {i + 1}. {sec.heading}
                      </a>
                    </li>
                  ))}
                  {article.faqs.length > 0 && (
                    <li>
                      <a
                        href="#article-faqs"
                        className="text-stone-700 dark:text-stone-300 hover:text-[#14532D] dark:hover:text-emerald-400"
                      >
                        {article.sections.length + 1}. Frequently Asked Questions
                      </a>
                    </li>
                  )}
                </ol>
              </nav>

              {/* Article Sections */}
              <div className="space-y-9">
                {article.sections.map((section, sectionIdx) => (
                  <div key={section.id}>
                    <section id={section.id} className="scroll-mt-6">
                      <h2 className="font-serif text-2xl sm:text-[1.75rem] font-semibold leading-snug text-stone-900 dark:text-stone-100 text-balance">
                        {section.heading}
                      </h2>

                      <div className="mt-4 space-y-4 text-[16px] leading-[1.78] text-stone-800 dark:text-stone-200">
                        {section.paragraphs.map((para, pIdx) => (
                          <p
                            key={pIdx}
                            className={
                              sectionIdx === 0 && pIdx === 0
                                ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#14532D] dark:first-letter:text-emerald-400'
                                : ''
                            }
                          >
                            {para}
                          </p>
                        ))}
                      </div>

                      {section.subheading && (
                        <div className="mt-6">
                          <h3 className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
                            {section.subheading}
                          </h3>
                          <div className="mt-3 space-y-4 text-[16px] leading-[1.78] text-stone-800 dark:text-stone-200">
                            {section.subheadingParagraphs?.map((para, idx) => (
                              <p key={idx}>{para}</p>
                            ))}
                          </div>
                        </div>
                      )}

                      {section.bullets && (
                        <ul className="mt-4 space-y-2.5 pl-5 list-disc text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
                          {section.bullets.map((item, bIdx) => (
                            <li key={bIdx}>{item}</li>
                          ))}
                        </ul>
                      )}

                      {section.pullQuote && (
                        <blockquote className="my-8 py-5 border-y border-stone-300 dark:border-stone-700 font-serif italic text-xl sm:text-2xl leading-snug text-stone-900 dark:text-stone-100">
                          “{section.pullQuote}”
                        </blockquote>
                      )}

                      {section.table && (
                        <div className="my-7 overflow-x-auto rounded-lg border border-stone-200 dark:border-stone-800">
                          <table className="w-full text-left border-collapse text-sm">
                            <caption className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-stone-500 dark:text-stone-400 bg-[#F3EFE6]/70 dark:bg-[#191B18] border-b border-stone-200 dark:border-stone-800">
                              {section.table.caption}
                            </caption>
                            <thead>
                              <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-[#151714]">
                                {section.table.headers.map((header, hIdx) => (
                                  <th
                                    key={hIdx}
                                    className="px-4 py-3 font-semibold text-stone-900 dark:text-stone-100 whitespace-nowrap"
                                  >
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 dark:divide-stone-800 bg-white dark:bg-[#171916]">
                              {section.table.rows.map((row, rIdx) => (
                                <tr key={rIdx}>
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-4 py-3 text-stone-700 dark:text-stone-300 tabular-nums ${
                                        cIdx === 0 ? 'font-medium text-stone-900 dark:text-stone-100' : ''
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </section>

                    {/* Reserved In-Article Ad Slot after Section 2 */}
                    {sectionIdx === 1 && (
                      <AdSlot variant="in-article" slotId={`art-${article.slug}-incontent`} />
                    )}
                  </div>
                ))}
              </div>

              {/* Internal Cross-Links Box */}
              <div className="mt-10 rounded-lg border border-stone-200 dark:border-stone-800 bg-[#F3EFE6]/50 dark:bg-[#171916] p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                  Continue Reading on NairaLedger
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {fallbackRelated.map((rel) => (
                    <li key={rel.slug}>
                      <a
                        href={`/article/${rel.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/article/${rel.slug}`);
                        }}
                        className="font-medium text-[#14532D] dark:text-emerald-400 hover:underline"
                      >
                        {rel.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* FAQ Section (matches FAQPage Schema) */}
              {article.faqs.length > 0 && (
                <section id="article-faqs" className="mt-12 pt-8 border-t border-stone-200 dark:border-stone-800">
                  <h2 className="font-serif text-2xl font-semibold text-stone-900 dark:text-stone-100">
                    Frequently Asked Questions
                  </h2>
                  <div className="mt-4 divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
                    {article.faqs.map((faq, idx) => {
                      const isOpen = openFaqIndex === idx;
                      return (
                        <div key={idx} className="py-4">
                          <button
                            type="button"
                            onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-4 text-left font-medium text-base text-stone-900 dark:text-stone-100 cursor-pointer"
                          >
                            <span>{faq.question}</span>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 shrink-0 text-stone-500" />
                            ) : (
                              <ChevronDown className="w-4 h-4 shrink-0 text-stone-500" />
                            )}
                          </button>
                          {isOpen && (
                            <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                              {faq.answer}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Clear Call to Action + Newsletter */}
              <div id="article-cta" className="mt-10">
                <NewsletterBox
                  heading={article.cta.heading}
                  description={article.cta.body}
                />
              </div>

              {/* Author Box */}
              <div className="mt-8 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171916] p-5 flex flex-col sm:flex-row items-start gap-4">
                <img
                  src={article.author.avatar}
                  alt={article.author.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-full object-cover border border-stone-200 dark:border-stone-700 shrink-0"
                />
                <div>
                  <p className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
                    Written by
                  </p>
                  <h3 className="mt-0.5 font-serif text-lg font-semibold text-stone-900 dark:text-stone-100">
                    {article.author.name} · {article.author.role}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                    {article.author.bio}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-6">
              <nav
                aria-label="Table of contents"
                className="hidden lg:block rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171916] p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                  Table of Contents
                </p>
                <ol className="mt-3 space-y-2 text-xs leading-relaxed">
                  {article.sections.map((sec, i) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="text-stone-600 dark:text-stone-300 hover:text-[#14532D] dark:hover:text-emerald-400 transition-colors"
                      >
                        {i + 1}. {sec.heading}
                      </a>
                    </li>
                  ))}
                  {article.faqs.length > 0 && (
                    <li>
                      <a
                        href="#article-faqs"
                        className="text-stone-600 dark:text-stone-300 hover:text-[#14532D] dark:hover:text-emerald-400 transition-colors"
                      >
                        {article.sections.length + 1}. FAQs
                      </a>
                    </li>
                  )}
                </ol>
              </nav>

              <AdSlot variant="sidebar-sticky" slotId={`art-${article.slug}-sidebar`} />
              <NewsletterBox compact />
            </aside>
          </div>
        </article>

        {/* Related Posts Section */}
        <section
          aria-label="Related articles"
          className="mt-16 pt-10 border-t border-stone-200 dark:border-stone-800"
        >
          <h2 className="font-serif text-2xl font-semibold text-stone-900 dark:text-stone-100">
            Related Guides
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {fallbackRelated.map((rel) => (
              <ArticleCard
                key={rel.slug}
                article={rel}
                onSelect={(relSlug) => onNavigate(`/article/${relSlug}`)}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
