import { getAllArticles } from "@/lib/articles";
import { getCategories, readMarkdown } from "@/lib/content";
import BlogPageClient from "./BlogPageClient";
import { GeneralSettings } from "@/app/components/Hero";

export default async function BlogPage(props: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const searchParams = await props.searchParams;
  const initialCategory = typeof searchParams?.category === "string" ? searchParams.category : "All Categories";
  
  const articles = getAllArticles();
  const categories = getCategories();
  const { data: general } = readMarkdown<GeneralSettings>("settings/general.md");

  return (
    <BlogPageClient 
      articles={articles} 
      categories={categories} 
      general={general} 
      initialCategory={initialCategory} 
    />
  );
}
