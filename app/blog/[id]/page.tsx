import { getArticleById, getRecommendedArticles } from "@/lib/articles";
import ArticleDetailClient from "./ArticleDetailClient";
import { notFound } from "next/navigation";
import { readMarkdown, getCategories } from "@/lib/content";
import { GeneralSettings } from "@/app/components/Hero";

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = getArticleById(Number(id));

  if (!article) {
    notFound();
  }

  const recommended = getRecommendedArticles(article.id);
  const { data: general } = readMarkdown<GeneralSettings>("settings/general.md");
  const categories = getCategories();

  return <ArticleDetailClient article={article} recommended={recommended} general={general} categories={categories} />;
}
