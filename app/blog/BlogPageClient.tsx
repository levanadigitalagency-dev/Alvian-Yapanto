"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Article } from "@/lib/articles";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

import { GeneralSettings } from "@/app/components/Hero";

const ARTICLES_PER_PAGE = 6;

export default function BlogPageClient({
  articles,
  categories,
  general,
  initialCategory,
}: {
  articles: Article[];
  categories: string[];
  general: GeneralSettings;
  initialCategory: string;
}) {
  const ALL_CATEGORIES = ["All Categories", ...categories];
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    if (activeCategory === "All Categories") return articles;
    return articles.filter((a) => a.category === activeCategory);
  }, [activeCategory, articles]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ARTICLES_PER_PAGE));
  const paginated = filtered.slice(
    (currentPage - 1) * ARTICLES_PER_PAGE,
    currentPage * ARTICLES_PER_PAGE
  );

  const handleCategory = (cat: string) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5]">

      {/* Hero Banner */}
      <div className="relative w-full overflow-hidden flex flex-col justify-end" style={{ minHeight: 360 }}>
        <Image
          src="/hero-image.png"
          alt="Blog Hero"
          fill
          className="object-cover object-center brightness-[0.35]"
          priority
        />
        <Navbar variant="overlay" siteName={general.site_name} />
        <div className="relative z-10 container mx-auto px-4 md:px-[80px] pb-12 pt-32 md:pt-40 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-white/70 font-semibold text-sm mb-2 uppercase tracking-widest">Blog</p>
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight max-w-lg">
              Academic Journal<br />
              Notes on Medical Research, Writing,<br className="hidden md:block" />
              and Scientific Thinking
            </h1>
          </div>
          <p className="text-white/70 text-base md:text-right max-w-xs leading-relaxed">
            A personal collection of written reflections on medical research, academic writing,
            research ethics, and scientific communication.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-[80px] py-10">
        <div className="flex flex-col md:flex-row gap-8 md:gap-16">

          {/* Sidebar / Categories */}
          <aside className="md:w-52 shrink-0">
            <p className="font-bold text-[#333333] text-sm mb-4">Browse by Categories</p>
            
            {/* Mobile: Horizontal scrollable pills */}
            <div className="md:hidden flex overflow-x-auto gap-3 pb-2 -mx-4 px-4 scrollbar-hide">
              {ALL_CATEGORIES.map((cat) => {
                const isActive = cat === activeCategory;
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategory(cat)}
                    className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[#333333] text-white"
                        : "bg-[#e5e7eb] text-[#4b5563] hover:bg-[#d1d5db]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Desktop: Vertical list */}
            <ul className="hidden md:flex flex-col gap-3">
              {ALL_CATEGORIES.map((cat) => {
                const isActive = cat === activeCategory;
                return (
                  <li key={cat}>
                    <button
                      onClick={() => handleCategory(cat)}
                      className={`flex items-center gap-2 text-sm text-left transition-colors ${
                        isActive ? "font-bold text-[#333333]" : "text-[#888] hover:text-[#333333]"
                      }`}
                    >
                      {isActive && <ArrowRight className="w-3.5 h-3.5 shrink-0" />}
                      {cat}
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Article Grid */}
          <div className="flex-1">
            {paginated.length === 0 ? (
              <p className="text-[#888] text-base">No articles in this category yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                {paginated.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/blog/${article.id}`}
                    className="group flex flex-col bg-white rounded-2xl overflow-hidden hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="relative w-full aspect-[4/3]">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex flex-col gap-2">
                      <h2 className="font-bold text-[#333333] text-base leading-snug group-hover:text-zinc-500 transition-colors">
                        {article.title}
                      </h2>
                      <p className="text-[#555555] text-sm leading-relaxed">{article.description}</p>
                      <span className="text-[#333333] font-semibold text-sm mt-1">{article.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="mt-12 border-t border-[#e0e0e0] pt-6 flex items-center justify-between">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="flex items-center gap-2 text-sm font-medium text-[#333333] disabled:opacity-40 hover:opacity-70 transition border border-[#d0d0d0] px-4 py-2 rounded-full"
                >
                  <ArrowLeft className="w-4 h-4" /> Previous
                </button>
                <span className="text-sm text-[#555555]">Page {currentPage} of {totalPages}</span>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-2 text-sm font-medium text-[#333333] disabled:opacity-40 hover:opacity-70 transition border border-[#d0d0d0] px-4 py-2 rounded-full"
                >
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

        </div>
      </div>

      <Footer general={general} categories={categories} />
    </div>
  );
}
