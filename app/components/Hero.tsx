"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "./Navbar";

export interface GeneralSettings {
  site_name: string;
  hero_bio: string;
  cv_url: string;
}

export default function Hero({ general }: { general: GeneralSettings }) {
  return (
    <section
      id="home"
      className="relative mx-0 md:mx-5 my-0 md:my-10 min-h-screen md:min-h-[calc(100vh-160px)] md:rounded-[32px] lg:rounded-[48px] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-image.png"
          alt="Stethoscope Background"
          fill
          className="object-cover object-[65%_95%] md:object-center pointer-events-none"
          priority
        />
      </div>

      {/* Navbar — overlay variant, sits on top of the hero image */}
      <Navbar variant="overlay" siteName={general.site_name} />

      {/* Main Hero Content */}
      <main className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto mt-0 md:mt-20">
        <h1 className="text-4xl sm:text-5xl md:text-[60px]/13 font-bold text-blue-50 mb-4 md:mb-5 tracking-tight leading-tight">
          {general.site_name}
        </h1>

        <p className="text-[#f5f5f5] text-base mb-10 md:mb-7.5 max-w-3xl leading-relaxed md:px-0">
          {general.hero_bio}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">

          {/* Explore My Work Button */}
          <Link href="#works" className="flex gap-x-2.5 items-center w-full p-1 sm:w-auto rounded-full bg-[#333333]">
            <button className="flex-1 sm:flex-none bg-white text-[#333333] px-5 py-2.5 rounded-full text-lg font-medium hover:bg-gray-100 transition-colors">
              Explore My Work
            </button>
            <button className="w-10 h-10 shrink-0 flex items-center justify-center rounded-full bg-transparent text-white" aria-label="Explore My Work">
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>

          {/* Download CV Button */}
          <a href={general.cv_url} download className="w-full sm:w-auto px-6 py-2.5 rounded-full border border-[#f5f5f5] text-white text-base font-medium hover:bg-white/10 transition-colors text-center">
            Download CV
          </a>

        </div>
      </main>
    </section>
  );

}
