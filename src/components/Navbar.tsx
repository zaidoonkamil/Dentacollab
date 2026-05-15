"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const NAV_KEYS = ["home", "about", "services", "contact"] as const;
const NAV_HREFS: Record<string, string> = {
  home: "#home",
  about: "#about",
  services: "#services",
  contact: "#contact",
};

export default function Navbar() {
  const { t, language, setLanguage, isRTL } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-sm border-b border-gray-100"
          : "bg-white/80 backdrop-blur-lg"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group flex-shrink-0">
            <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-gray-100 group-hover:border-[#0b7a6a]/30 transition-colors">
              <Image src="/logo.png" alt="Dentacollab" fill className="object-cover" />
            </div>
            <span className="text-[#1e2b2b] font-black text-lg tracking-wide hidden sm:block">
              Dentacollab
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_KEYS.map((key) => (
              <a
                key={key}
                href={NAV_HREFS[key]}
                className="text-[#5a6a6a] hover:text-[#0b7a6a] transition-colors duration-200 text-sm font-semibold relative group pb-1"
              >
                {t.nav[key]}
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0b7a6a] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center rounded-full" />
              </a>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLanguage(language === "en" ? "ar" : "en")}
              className="flex items-center gap-2 bg-[#0b7a6a] text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-[#095f52] transition-all duration-200 shadow-sm shadow-[#0b7a6a]/20"
            >
              <Globe size={14} />
              {language === "en" ? "عربي" : "English"}
            </button>

            <button
              className="md:hidden text-[#1e2b2b] p-2 hover:text-[#0b7a6a] transition-colors rounded-lg hover:bg-gray-50"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            menuOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white rounded-2xl mb-4 py-3 border border-gray-100 shadow-lg">
            {NAV_KEYS.map((key) => (
              <a
                key={key}
                href={NAV_HREFS[key]}
                className={`block py-3 px-6 text-[#5a6a6a] hover:text-[#0b7a6a] hover:bg-[#f0faf8] transition-colors text-sm font-semibold ${
                  isRTL ? "text-right" : "text-left"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {t.nav[key]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
