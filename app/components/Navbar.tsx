"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  /**
   * "overlay" — absolute positioned on top of hero image (transparent, white text)
   * "solid"   — normal flow, white background, dark text (for inner pages)
   */
  variant?: "overlay" | "solid";
  siteName?: string;
  containerClass?: string;
}

const NAV_LINKS = [
  { label: "Home",  href: "/#home"   },
  { label: "About", href: "/#about"  },
  { label: "Works", href: "/#works"  },
  { label: "Blog",  href: "/blog"    },
];

export default function Navbar({
  variant = "overlay",
  siteName = "Alvian Yapanto",
  containerClass = "max-w-[calc(100%-32px)] md:max-w-[calc(100%-40px)]",
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isOverlay = variant === "overlay";

  /* ── text / border colour depending on variant ── */
  const textColor   = isOverlay ? "text-[#f5f5f5]"  : "text-[#333333]";
  const borderColor = isOverlay ? "border-white/40"  : "border-[#333333]/20";
  const bgPill      = isOverlay ? "bg-transparent"   : "bg-white/90";
  const backdropCls = isOverlay ? "" : "backdrop-blur-sm shadow-sm";

  /* ── positioning ── */
  const positionCls = isOverlay
    ? "absolute top-4 md:top-6 left-1/2 -translate-x-1/2 z-30"
    : "sticky top-4 left-0 right-0 z-50 px-5 md:px-8";

  return (
    <header className={`${positionCls} w-full ${containerClass} ${isOverlay ? "" : "mx-auto"} flex flex-col items-stretch`}>

      {/* ── Pill bar ── */}
      <div className={`flex items-center justify-between w-full px-4 md:pl-8 md:pr-4 py-2.5 md:py-3 border ${borderColor} ${backdropCls} ${bgPill} rounded-full`}>

        {/* Logo / Name */}
        <Link href="/" className={`${textColor} font-medium hover:opacity-80 transition-opacity`}>
          {siteName}
        </Link>

        <div className="flex items-center gap-3 md:gap-6">
          {/* Desktop nav links */}
          <nav className={`hidden md:flex items-center gap-6 ${textColor} text-base font-medium`}>
            {NAV_LINKS.map(({ label, href }) => (
              <Link key={label} href={href} className="hover:opacity-70 transition-opacity">
                {label}
              </Link>
            ))}
          </nav>

          {/* Contact button */}
          <Link
            href="/#contact"
            className={`hidden sm:block text-base font-medium rounded-full transition-colors px-6 py-2 md:py-2.5
              ${isOverlay
                ? "bg-[#f5f5f5] text-black hover:bg-white"
                : "bg-[#333333] text-white hover:bg-black"
              }`}
          >
            Contact
          </Link>

          {/* Hamburger (mobile) */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-1 rounded-full transition-colors flex items-center justify-center -mr-1
              ${isOverlay ? "text-white hover:bg-white/10" : `${textColor} hover:bg-black/5`}`}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* ── Mobile Drawer ── */}
      <div className={`md:hidden grid transition-all duration-300 ease-in-out ${isMenuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="mt-2 bg-black/80 backdrop-blur-md rounded-3xl px-5 py-6 flex flex-col gap-5">
            <nav className="flex flex-col items-center gap-5 text-[15px]">
              {NAV_LINKS.map(({ label, href }, i) => (
                <Link
                  key={label}
                  href={href}
                  className={i === 0 ? "text-white font-semibold" : "text-gray-300 hover:text-white transition-colors"}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                </Link>
              ))}
            </nav>
            <Link
              href="/#contact"
              className="w-full text-center bg-white text-black px-5 py-3.5 rounded-full text-[15px] font-semibold hover:bg-gray-100 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      </div>

    </header>
  );
}
