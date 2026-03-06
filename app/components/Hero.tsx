"use client";

import React, { useState } from 'react';
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";

export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="container mx-auto w-full p-0 md:p-8 lg:py-10">
      <section id="home" className="relative w-full min-h-screen md:min-h-[calc(100vh-160px)] md:rounded-[32px] lg:rounded-[48px] flex flex-col items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-image.png"
            alt="Stethoscope Background"
            fill
            className="object-cover object-center pointer-events-none"
            priority
          />
        </div>

        {/* Header / Navbar - always stays a pill */}
        <header className="absolute top-4 md:top-6 left-1/2 -translate-x-1/2 w-full max-w-[calc(100%-32px)] md:max-w-[calc(100%-40px)] z-30 flex flex-col items-stretch">

          {/* Pill bar */}
          <div className="flex items-center justify-between w-full px-4 md:pl-8.75 py-2.5 md:py-3 border border-white/40 backdrop-blur-[3px] bg-transparent rounded-full">
            <div className="text-[#f5f5f5] font-medium">
              Alvian Yapanto
            </div>

            <div className="flex items-center gap-3 md:gap-6.75">
              <nav className="hidden md:flex items-center gap-6 text-[#f5f5f5] text-base font-medium">
                <Link href="#home">Home</Link>
                <Link href="#about">About</Link>
                <Link href="#works">Works</Link>
                <Link href="#blog">Blog</Link>
              </nav>

              <Link href="#contact" className="hidden sm:block bg-[#f5f5f5] text-black md:px-8 md:py-2.5 rounded-full text-base font-medium transition-colors hover:bg-white">
                Contact
              </Link>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-white p-1 hover:bg-white/10 rounded-full transition-colors flex items-center justify-center -mr-1">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer — slides down below the pill */}
          <div className={`md:hidden grid transition-all duration-300 ease-in-out ${isMenuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
            <div className="overflow-hidden">
              <div className="mt-2 bg-black/80 backdrop-blur-md rounded-3xl px-5 py-6 flex flex-col gap-5">
                <nav className="flex flex-col items-center gap-5 text-[15px]">
                  <Link href="#home" className="text-white font-semibold" onClick={() => setIsMenuOpen(false)}>Home</Link>
                  <Link href="#about" className="text-gray-300 hover:text-white transition-colors" onClick={() => setIsMenuOpen(false)}>About</Link>
                  <Link href="#works" className="text-gray-300 hover:text-white transition-colors" onClick={() => setIsMenuOpen(false)}>Works</Link>
                  <Link href="#blog" className="text-gray-300 hover:text-white transition-colors" onClick={() => setIsMenuOpen(false)}>Blog</Link>
                </nav>
                <Link href="#contact" scroll={true} className="w-full text-center bg-white text-black px-5 py-3.5 rounded-full text-[15px] font-semibold hover:bg-gray-100 transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Contact
                </Link>
              </div>
            </div>
          </div>

        </header>


        {/* Main Hero Content */}
        <main className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto mt-0 md:mt-20">
          <h1 className="text-4xl sm:text-5xl md:text-[60px]/13 font-bold text-blue-50 mb-4 md:mb-5 tracking-tight leading-tight">
            Alvian Yapanto
          </h1>

          <p className="text-[#f5f5f5] text-base mb-10 md:mb-7.5 max-w-3xl leading-relaxed md:px-0">
            Medical graduate with strong academic performance, extensive research experience,
            and active leadership roles in national and international medical communities.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">

            {/* Explore My Work Button group */}
            <Link href="#works" className="flex gap-x-2.5 items-center w-full p-1 sm:w-auto rounded-full bg-[#333333]">
              <button className="flex-1 sm:flex-none bg-white text-gray-600 px-5 py-2.5 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors">
                Explore My Work
              </button>
              <button className="w-10 h-10 shrink-0 flex items-center justify-center rounded-full bg-transparent text-white" aria-label="Explore My Work">
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>

            {/* Download CV Button */}
            <a href="/cv/alvian-yapanto-cv.pdf" download className="w-full sm:w-auto px-6 py-2.5 rounded-full border border-[#f5f5f5] text-white text-base font-medium hover:bg-white/10 transition-colors text-center">
              Download CV
            </a>

          </div>
        </main>
      </section>
    </div>
  );
}
