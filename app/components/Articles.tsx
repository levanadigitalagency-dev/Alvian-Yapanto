"use client";

import React, { useState } from 'react';
import Image from "next/image";

const ARTICLES = [
  {
    id: 1,
    title: "How to Structure a Medical Thesis Properly",
    description: "A practical guide for medical students on organizing chapters, aligning objectives, and avoiding common faculty revisions.",
    date: "20 October 2025",
    image: "/img/assets/asset-2.png",
    content: "Writing a medical thesis is a rigorous process that requires careful planning, deep research, and clear communication. Medical students often face challenges when structuring their final paper because faculty guidelines can be strict and expectations for scientific rigor are high. In this comprehensive guide, we walk you through the standard structure of a medical thesis, from the abstract to the bibliography. We discuss aligning your objectives, presenting literature coherently, and analyzing your findings critically. Avoiding common faculty revisions starts with a strong structure!"
  },
  {
    id: 2,
    title: "How to Structure a Medical Thesis Properly",
    description: "A practical guide for medical students on organizing chapters, aligning objectives, and avoiding common faculty revisions.",
    date: "20 October 2025",
    image: "/img/assets/asset-2.png",
    content: "Writing a medical thesis involves multiple rounds of editing. Ensure that your literature review addresses current gaps in the research, and your methodology is sound. Faculty reviewers search for clarity, statistical significance, and thorough discussion. This article highlights best practices to prevent setbacks during your defense."
  },
  {
    id: 3,
    title: "How to Structure a Medical Thesis Properly",
    description: "A practical guide for medical students on organizing chapters, aligning objectives, and avoiding common faculty revisions.",
    date: "20 October 2025",
    image: "/img/assets/asset-2.png",
    content: "This article is an essential reading for medical students embarking on their clinical thesis journey. Finding a novel angle and backing it up with compelling data is exactly what examiners look for."
  }
];

export default function Articles() {
  const [selectedArticle, setSelectedArticle] = useState<{ id: number, title: string, description: string, date: string, image: string, content: string } | null>(null);

  return (
    <>
      <section id="blog" className="relative w-full py-10 px-5">

        {/* Header row */}
        <div className="text-[#333333] flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <h2 className="text-4xl md:text-[44px]/12.5 font-semibold">
            Articles
          </h2>
          <div className="md:max-w-prose">
            <p className="text-[#555555] text-base leading-relaxed md:text-right">
              Short articles about thesis writing, academic research, and common mistakes made by medical students.
            </p>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {ARTICLES.map((article) => (
            <div
              key={article.id}
              className="group cursor-pointer flex flex-col items-start text-left bg-white rounded-2xl overflow-hidden"
              onClick={() => setSelectedArticle(article)}
            >
              {/* Image */}
              <div className="relative w-full aspect-[4/3] mb-4">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              {/* Content */}
              <div className='px-5 py-5'>
                <h3 className="text-lg font-semibold text-[#333333] mb-2.5 leading-snug group-hover:text-zinc-500 transition-colors">
                  {article.title}
                </h3>
                <p className="text-[#333333] text-sm md:text-base leading-relaxed mb-3.75 flex-grow">
                  {article.description}
                </p>
                <span className="text-[#333333] font-medium text-base">
                  {article.date}
                </span>
              </div>

            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button className="bg-[#333333] hover:bg-black text-white px-6 py-3 rounded-full font-medium transition-colors text-base">
            Read More Articles
          </button>
        </div>

      </section>

      {/* Blog Modal Overlay */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedArticle(null)}
          />
          <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            <div className="relative w-full h-48 md:h-64 flex-shrink-0 bg-zinc-200">
              <Image
                src={selectedArticle.image}
                alt={selectedArticle.title}
                fill
                className="object-cover"
              />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 bg-black/40 hover:bg-black/80 text-white rounded-full p-2 backdrop-blur transition"
              >
                <span className="sr-only">Close</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
            <div className="p-5 md:p-8 overflow-y-auto">
              <span className="text-zinc-500 font-semibold text-sm mb-3 block">{selectedArticle.date}</span>
              <h3 className="text-xl md:text-3xl font-bold text-[#333333] mb-4 leading-tight">{selectedArticle.title}</h3>
              <div className="text-[#555555] text-base leading-relaxed flex flex-col gap-4">
                <p>{selectedArticle.content}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
