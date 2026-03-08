"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChevronDown, ChevronUp } from "lucide-react";
import { Article } from "@/lib/articles";
import Footer from "@/app/components/Footer";

import { GeneralSettings } from "@/app/components/Hero";

export default function ArticleDetailClient({
  article,
  recommended,
  general,
  categories,
}: {
  article: Article;
  recommended: Article[];
  general: GeneralSettings;
  categories: string[];
}) {
  const [tocOpen, setTocOpen] = useState(true);

  return (
    <div className="min-h-screen  bg-[#f5f5f5]">
      <div className="container mx-auto px-4">

        {/* Breadcrumb */}
        <div className="py-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[#555555] hover:text-[#333333] transition-colors text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Journal
          </Link>
        </div>

        {/* Hero Image */}
        <div className="relative w-full aspect-[4/5] sm:aspect-[16/9] md:aspect-auto md:h-[900px] rounded-[24px] md:rounded-[32px] overflow-hidden mb-8">
          <Image src={article.image} alt={article.title} fill className="object-cover object-center" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-3 md:mb-4">{article.title}</h1>
            <p className="text-white/90 text-base md:text-lg mb-3 md:mb-5 leading-relaxed md:max-w-3xl">{article.subtitle}</p>
            <p className="text-white/80 text-[15px] md:text-base font-medium">{article.date}</p>
          </div>
        </div>

        {/* Table of Contents */}
        <div className="border border-[#e0e0e0] rounded-2xl mb-10 overflow-hidden">
          <button
            onClick={() => setTocOpen(!tocOpen)}
            className="w-full flex items-center justify-between px-6 py-4 text-left"
          >
            <span className="font-semibold text-[#333333] text-base">Table of contents</span>
            {tocOpen ? <ChevronUp className="w-5 h-5 text-[#555]" /> : <ChevronDown className="w-5 h-5 text-[#555]" />}
          </button>
          {tocOpen && (
            <div className="px-6 pb-5 flex flex-col gap-2 border-t border-[#f0f0f0] pt-4">
              {article.sections.map((section, i) => (
                <a key={i} href={`#section-${i}`} className="text-[#333333] text-sm hover:text-black transition-colors">
                  {i + 1}. {section.heading}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Article Body */}
        <article className="max-w-3xl mb-16">
          {article.sections.map((section, i) => (
            <div key={i} id={`section-${i}`} className="mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-[#333333] mb-3 leading-snug">{section.heading}</h2>
              {section.paragraphs.map((para, j) => (
                <p key={j} className="text-[#555555] text-base leading-relaxed mb-3">{para}</p>
              ))}
            </div>
          ))}
        </article>

        {/* Recommended Articles */}
        {recommended.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[#333333] mb-8">Recomended Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommended.map((rec) => (
                <Link key={rec.id} href={`/blog/${rec.id}`} className="group flex flex-col bg-white rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative w-full aspect-[4/3]">
                    <Image src={rec.image} alt={rec.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5 flex flex-col gap-2">
                    <h3 className="font-bold text-[#333333] text-base leading-snug group-hover:text-zinc-500 transition-colors">{rec.title}</h3>
                    <p className="text-[#555555] text-sm leading-relaxed">{rec.description}</p>
                    <span className="text-[#333333] font-semibold text-sm mt-1">{rec.date}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
      <div className="md:px-13">
        <Footer general={general} categories={categories} />
      </div>
    </div>
  );
}
