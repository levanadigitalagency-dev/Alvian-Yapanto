import Image from "next/image";
import Link from "next/link";
import { getAllArticles } from "@/lib/articles";

export default function Articles() {
  const ARTICLES = getAllArticles().slice(0, 3);
  return (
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
        {ARTICLES.map((article, i) => (
          <Link
            key={article.slug ?? String(i)}
            href={`/blog/${article.id}`}
            className="group flex flex-col items-start text-left bg-white rounded-2xl overflow-hidden hover:shadow-md transition-shadow duration-300"
          >
            {/* Image */}
            <div className="relative w-full aspect-[4/3]">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            {/* Content */}
            <div className="px-5 py-5 flex flex-col gap-2">
              <h3 className="text-lg font-semibold text-[#333333] leading-snug group-hover:text-zinc-500 transition-colors">
                {article.title}
              </h3>
              <p className="text-[#555555] text-sm md:text-base leading-relaxed">
                {article.description}
              </p>
              <span className="text-[#333333] font-medium text-base mt-1">
                {article.date}
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Link href="/blog" className="bg-[#333333] hover:bg-black text-white px-6 py-3 rounded-full font-medium transition-colors text-base">
          Read More Articles
        </Link>
      </div>

    </section>
  );
}
