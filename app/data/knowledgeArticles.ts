import { internalArticles, publishedArticles, type ArticleLink } from "./articles";
import { docArticles } from "./docArticles";
import { topicFor } from "./knowledgeTopics";

const withSlash = (href: string) => (href.startsWith("http") || href.endsWith("/") ? href : `${href}/`);

const docArticleLinks: ArticleLink[] = docArticles.map((article) => ({
  title: article.title,
  description: article.description,
  href: `/knowledge/${article.slug}`,
  category: article.category,
  language: article.language,
}));

// Some articles appear in more than one list; keep one of each, preferring the article's own data.
export const knowledgeArticles = Array.from(
  new Map(
    [...internalArticles, ...publishedArticles, ...docArticleLinks].map((a) => [withSlash(a.href), { ...a, href: withSlash(a.href) }]),
  ).values(),
);

export const directoryArticles = knowledgeArticles.map((a) => ({
  href: a.href,
  title: a.title,
  search: `${a.title} ${a.description} ${a.category}`.toLowerCase(),
  category: a.category,
  language: a.language,
  topic: topicFor(a.href, a.category),
  isExternal: a.isExternal,
}));
