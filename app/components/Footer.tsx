import { ArrowRight } from "lucide-react";

import Link from 'next/link';

export interface GeneralSettings {
  site_name: string;
  hero_bio: string;
  cv_url: string;
}

const linkItem = (arrow: number, href: string, label: string, white = false) => (
  <li key={href} className={`group flex items-center gap-1 cursor-pointer transition-all duration-200 hover:translate-x-1 ${white ? 'text-white font-medium' : 'text-[#969696] hover:text-[#f5f5f5]'}`}>
    <span className={`inline-flex overflow-hidden transition-all duration-200 max-w-0 group-hover:max-w-[${arrow + 4}px]`}>
      <ArrowRight size={arrow} className="shrink-0" />
    </span>
    <Link href={href} scroll={true}>{label}</Link>
  </li>
);

export default function Footer({ general, categories = [] }: { general: GeneralSettings, categories?: string[] }) {
  const displayCategories = categories.slice(0, 4);

  return (
    <div className="w-full py-8 px-4 md:py-15">

      {/* Mobile Layout */}
      <div className="md:hidden">
        <footer className="w-full bg-[#333333] text-[#f5f5f5] py-8 px-6 rounded-3xl">
          <h2 className="text-lg font-bold mb-2">{general.site_name}</h2>
          <p className="text-sm text-[#c0c0c0] leading-relaxed mb-6">
            {general.hero_bio}
          </p>

          <div className="flex flex-col gap-3 mb-8">
            <a href={general.cv_url} download className="flex items-center w-full p-1 rounded-full bg-black">
              <div className="flex-1 bg-[#f5f5f5] text-[#333333] px-5 py-2.5 rounded-full text-base font-medium text-center">
                Download CV
              </div>
              <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-full text-white">
                <ArrowRight className="w-5 h-5" />
              </div>
            </a>
            <Link href="/#contact" scroll={true} className="w-full text-center border border-[#f5f5f5] text-[#f5f5f5] py-3 rounded-full text-base font-medium hover:bg-white/10 transition">
              Contact me
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-2">
            <div>
              <h3 className="text-base font-bold mb-4">Quick Links</h3>
              <ul className="flex flex-col gap-4 text-base">
                <li className="group flex items-center gap-1 text-[#f5f5f5] font-medium cursor-pointer transition-all duration-200 hover:translate-x-1">
                  <span className="inline-flex overflow-hidden max-w-0 group-hover:max-w-[18px] transition-all duration-200"><ArrowRight size={14} className="shrink-0" /></span>
                  <Link href="/#home" scroll={true}>Home</Link>
                </li>
                <li className="group flex items-center gap-1 text-[#969696] hover:text-[#f5f5f5] cursor-pointer transition-all duration-200 hover:translate-x-1">
                  <span className="inline-flex overflow-hidden max-w-0 group-hover:max-w-[18px] transition-all duration-200"><ArrowRight size={14} className="shrink-0" /></span>
                  <Link href="/#about" scroll={true}>About</Link>
                </li>
                <li className="group flex items-center gap-1 text-[#969696] hover:text-[#f5f5f5] cursor-pointer transition-all duration-200 hover:translate-x-1">
                  <span className="inline-flex overflow-hidden max-w-0 group-hover:max-w-[18px] transition-all duration-200"><ArrowRight size={14} className="shrink-0" /></span>
                  <Link href="/#works" scroll={true}>Portfolio</Link>
                </li>
                <li className="group flex items-center gap-1 text-[#969696] hover:text-[#f5f5f5] cursor-pointer transition-all duration-200 hover:translate-x-1">
                  <span className="inline-flex overflow-hidden max-w-0 group-hover:max-w-[18px] transition-all duration-200"><ArrowRight size={14} className="shrink-0" /></span>
                  <Link href="/blog">Blog</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-base font-bold mb-4">Resources</h3>
              <ul className="flex flex-col gap-4 text-[#969696] text-base">
                {displayCategories.length > 0 ? (
                  displayCategories.map((cat, i) => (
                    <li key={i} className="hover:text-[#f5f5f5] cursor-pointer transition">
                      <Link href={`/blog?category=${encodeURIComponent(cat)}`} scroll={true}>{cat}</Link>
                    </li>
                  ))
                ) : (
                  <>
                    <li className="hover:text-[#f5f5f5] cursor-pointer transition">Medical Research</li>
                    <li className="hover:text-[#f5f5f5] cursor-pointer transition">Academic Writing</li>
                    <li className="hover:text-[#f5f5f5] cursor-pointer transition">Research Ethics</li>
                    <li className="hover:text-[#f5f5f5] cursor-pointer transition">Scientific Communication</li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </footer>
      </div>

      {/* Desktop Layout */}
      <footer className="hidden md:block w-full bg-[#333333] text-[#f5f5f5] py-15 px-20 rounded-4xl">
        <div className="grid grid-cols-12 gap-16">

          <div className="col-span-6 flex flex-col items-start text-left">
            <h2 className="text-lg font-bold mb-3">{general.site_name}</h2>
            <p className="text-base leading-relaxed mb-5 max-w-lg text-[#c0c0c0]">
              {general.hero_bio}
            </p>
            <div className="flex flex-row items-center gap-4">
              <a href={general.cv_url} download className="flex gap-x-2.5 items-center p-1 rounded-full bg-black hover:bg-zinc-900 transition">
                <div className="bg-[#f5f5f5] text-[#333333] px-5 py-2.5 rounded-full text-base font-medium hover:bg-gray-100 transition-colors">
                  Download CV
                </div>
                <div className="w-8 h-8 shrink-0 flex items-center justify-center rounded-full text-white">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </a>
              <Link href="/#contact" scroll={true} className="bg-transparent border border-[#f5f5f5] text-[#f5f5f5] px-6 py-2.5 rounded-full text-base font-medium transition hover:bg-white/10">
                Contact me
              </Link>
            </div>
          </div>

          <div className="col-span-3 flex flex-col justify-self-end">
            <h3 className="text-lg font-semibold mb-7">Quick Links</h3>
            <ul className="flex flex-col gap-5 text-base font-medium">
              <li className="group flex items-center gap-1 text-white font-medium cursor-pointer transition-all duration-200 hover:translate-x-1">
                <span className="inline-flex overflow-hidden max-w-0 group-hover:max-w-[20px] transition-all duration-200"><ArrowRight size={16} className="shrink-0" /></span>
                <Link href="#home" scroll={true}>Home</Link>
              </li>
              <li className="group flex items-center gap-1 text-[#969696] hover:text-[#f5f5f5] cursor-pointer transition-all duration-200 hover:translate-x-1">
                <span className="inline-flex overflow-hidden max-w-0 group-hover:max-w-[20px] transition-all duration-200"><ArrowRight size={16} className="shrink-0" /></span>
                <Link href="#about" scroll={true}>About</Link>
              </li>
              <li className="group flex items-center gap-1 text-[#969696] hover:text-[#f5f5f5] cursor-pointer transition-all duration-200 hover:translate-x-1">
                <span className="inline-flex overflow-hidden max-w-0 group-hover:max-w-[20px] transition-all duration-200"><ArrowRight size={16} className="shrink-0" /></span>
                <Link href="#works" scroll={true}>Portfolio</Link>
              </li>
              <li className="group flex items-center gap-1 text-[#969696] hover:text-[#f5f5f5] cursor-pointer transition-all duration-200 hover:translate-x-1">
                <span className="inline-flex overflow-hidden max-w-0 group-hover:max-w-[20px] transition-all duration-200"><ArrowRight size={16} className="shrink-0" /></span>
                <Link href="/blog">Blog</Link>
              </li>
            </ul>
          </div>

          <div className="col-span-3 flex flex-col justify-self-end">
            <h3 className="text-lg font-semibold mb-7">Resources</h3>
            <ul className="flex flex-col gap-5 text-[#969696] text-base font-medium">
              {displayCategories.length > 0 ? (
                displayCategories.map((cat, i) => (
                  <li key={i} className="hover:text-[#f5f5f5] cursor-pointer transition">
                    <Link href={`/blog?category=${encodeURIComponent(cat)}`} scroll={true}>{cat}</Link>
                  </li>
                ))
              ) : (
                <>
                  <li className="hover:text-[#f5f5f5] cursor-pointer transition">Medical Research</li>
                  <li className="hover:text-[#f5f5f5] cursor-pointer transition">Academic Writing</li>
                  <li className="hover:text-[#f5f5f5] cursor-pointer transition">Research Ethics</li>
                  <li className="hover:text-[#f5f5f5] cursor-pointer transition">Scientific Communication</li>
                </>
              )}
            </ul>
          </div>

        </div>
      </footer>

    </div>
  );
}
