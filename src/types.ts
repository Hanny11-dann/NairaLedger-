export type CategorySlug =
  | 'investing'
  | 'savings'
  | 'income'
  | 'budgeting'
  | 'taxes';

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export interface ArticleTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  subheading?: string;
  subheadingParagraphs?: string[];
  bullets?: string[];
  table?: ArticleTable;
  pullQuote?: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface Article {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  category: CategorySlug;
  categoryName: string;
  author: {
    name: string;
    role: string;
    bio: string;
    avatar: string;
  };
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  wordCount: number;
  featured?: boolean;
  isFlagshipDeepDive?: boolean;
  image: string | null;
  imageAlt: string;
  figureCaption: string;
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  cta: {
    heading: string;
    body: string;
    buttonLabel: string;
  };
  relatedSlugs: string[];
}

export interface SeoKeywordIdea {
  id: number;
  title: string;
  keyword: string;
  category: CategorySlug;
  intent: 'Informational' | 'Comparison' | 'Transactional' | 'Calculator';
  difficulty: 'Very Low' | 'Low' | 'Low-Medium';
  format: string;
}

export interface WeeklyScheduleItem {
  day: string;
  task: string;
  channel: string;
  goal: string;
}

export interface ChecklistItem {
  id: string;
  group: 'Structure' | 'Content' | 'Technical' | 'Compliance';
  label: string;
  detail: string;
}

export interface RoadmapPhase {
  phase: string;
  days: string;
  focus: string;
  milestones: string[];
}

export interface TrafficChannel {
  channel: string;
  cadence: string;
  hook: string;
  tactics: string[];
}
