import { readMarkdownFolder } from "@/lib/content";

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface Article {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  category: string;
  image: string;
  sections: ArticleSection[];
}

/** Read all articles from content/articles/*.md, sorted by id ascending */
export function getAllArticles(): Article[] {
  const articles = readMarkdownFolder<Article>("articles");
  return articles.sort((a, b) => a.id - b.id);
}

export function getArticleById(id: number): Article | undefined {
  return getAllArticles().find((a) => a.id === id);
}

export function getRecommendedArticles(excludeId: number): Article[] {
  return getAllArticles().filter((a) => a.id !== excludeId);
}
