import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  onSelect: (slug: string) => void;
  layout?: 'vertical' | 'compact';
}

export function ArticleCard({
  article,
  onSelect,
  layout = 'vertical',
}: ArticleCardProps) {
  const [imgError, setImgError] = useState(false);

  if (layout === 'compact') {
    return (
      <article className="py-5 border-b border-stone-200 dark:border-stone-800 last:border-b-0">
        <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
          <span className="font-medium text-[#14532D] dark:text-emerald-400">
            {article.categoryName}
          </span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.updatedAt}>{article.updatedAt}</time>
        </div>
        <h3 className="mt-1.5 font-serif text-lg font-semibold leading-snug text-stone-900 dark:text-stone-100 text-balance">
          <a
            href={`/article/${article.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onSelect(article.slug);
            }}
            className="hover:text-[#14532D] dark:hover:text-emerald-400 transition-colors"
          >
            {article.title}
          </a>
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300 line-clamp-2">
          {article.excerpt}
        </p>
      </article>
    );
  }

  return (
    <article className="group flex flex-col rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171916] overflow-hidden transition-colors hover:border-stone-300 dark:hover:border-stone-700">
      <a
        href={`/article/${article.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onSelect(article.slug);
        }}
        className="block aspect-[4/3] w-full overflow-hidden bg-[#EBE6DF] dark:bg-[#20231F]"
      >
        {article.image && !imgError ? (
          <img
            src={article.image}
            alt={article.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="h-full w-full flex flex-col justify-between p-6 bg-gradient-to-br from-[#EBE6DF] to-[#DED7CA] dark:from-[#20231F] dark:to-[#171916]">
            <div className="flex items-center justify-between text-xs uppercase tracking-widest text-stone-600 dark:text-stone-400">
              <span>{article.categoryName}</span>
              <BookOpen className="w-4 h-4" />
            </div>
            <p className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100 leading-snug">
              {article.title}
            </p>
          </div>
        )}
      </a>

      <div className="flex-1 flex flex-col p-5 md:p-6">
        <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
          <span className="font-medium text-[#14532D] dark:text-emerald-400">
            {article.categoryName}
          </span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.updatedAt}>{article.updatedAt}</time>
        </div>

        <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-stone-900 dark:text-stone-100 text-balance">
          <a
            href={`/article/${article.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onSelect(article.slug);
            }}
            className="hover:text-[#14532D] dark:hover:text-emerald-400 transition-colors"
          >
            {article.title}
          </a>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300 flex-1">
          {article.excerpt}
        </p>

        <div className="mt-4 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs">
          <span className="text-stone-500 dark:text-stone-400">
            By {article.author.name}
          </span>
          <a
            href={`/article/${article.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onSelect(article.slug);
            }}
            className="inline-flex items-center gap-1 font-medium text-[#14532D] dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
          >
            Read guide <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
