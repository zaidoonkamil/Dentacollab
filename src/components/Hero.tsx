"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Play, ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section id="home" className="bg-white min-h-screen pt-5 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Text column */}
          <motion.div
            className="text-start"
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Label badge */}
            <motion.div
              className="inline-flex items-center gap-2 bg-[#0b7a6a]/10 text-[#0b7a6a] text-xs font-bold px-4 py-1.5 rounded-full mb-1 tracking-widest uppercase"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#0b7a6a] animate-pulse" />
              {isRTL ? "منصة طب الأسنان المتكاملة" : "Integrated Dental Platform"}
            </motion.div>

<h1
  className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-[#1e2b2b] mb-5"
  style={{ lineHeight: "1.3" }}
>              {t.hero.title}
            </h1>

            {/* Gradient underline */}
            <div className="mb-5">
              <div
                className="h-1.5 w-36 rounded-full"
                style={{ background: "linear-gradient(to right, #0b7a6a, #c9a22a)" }}
              />
            </div>

            <p className="text-[#c9a22a] text-xl font-bold mb-5">
              {t.hero.subtitle}
            </p>
            <p className="text-[#6a7a7a] text-base md:text-lg leading-relaxed mb-10 max-w-lg">
              {t.hero.description}
            </p>

            {/* CTA buttons */}
            <div className="flex gap-4 flex-wrap">
              <a
                href="#contact"
                className="flex items-center gap-2 bg-[#0b7a6a] text-white px-7 py-4 rounded-xl font-black hover:bg-[#095f52] transition-colors text-sm shadow-lg shadow-[#0b7a6a]/25"
              >
                {t.hero.cta_primary}
                <ArrowIcon size={16} />
              </a>
              <a
                href="#about"
                className="flex items-center gap-2 border-2 border-[#0b7a6a] text-[#0b7a6a] px-7 py-4 rounded-xl font-black hover:bg-[#f0faf8] transition-colors text-sm"
              >
                {t.hero.cta_secondary}
                <ArrowIcon size={16} />
              </a>
            </div>

            {/* Quick stats */}
            <div className="flex items-center gap-8 mt-10 pt-8 border-t border-gray-100">
              {[
                { value: "100+", label: isRTL ? "عميل" : "Clients" },
                { value: "500+", label: isRTL ? "محترف" : "Professionals" },
                { value: "5+", label: isRTL ? "سنوات" : "Years" },
              ].map((s, i) => (
                <div key={i}>
                  <p className="text-2xl font-black text-[#0b7a6a]">{s.value}</p>
                  <p className="text-[#8a9a9a] text-xs font-medium">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card column */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="relative">
              {/* Outer gradient frame — tilted */}
              <div
                className="rounded-3xl p-3.5 shadow-2xl"
                style={{
                  background: "linear-gradient(145deg, #0b7a6a 0%, #c9a22a 100%)",
                  width: 380,
                  height: 380,
                  transform: "rotate(-6deg)",
                }}
              >
                {/* Inner white card */}
                <div className="bg-white rounded-2xl w-full h-full flex flex-col items-center justify-center gap-5 p-8">
                  <div className="relative w-28 h-28 rounded-2xl overflow-hidden border-2 border-gray-100 shadow-md">
                    <Image src="/logo.png" alt="Dentacollab" fill className="object-cover" />
                  </div>
                  <div className="w-16 h-16 rounded-full bg-[#0b7a6a] flex items-center justify-center shadow-xl cursor-pointer hover:bg-[#095f52] transition-colors shadow-[#0b7a6a]/30">
                    <Play size={22} className="text-white ms-1" fill="white" />
                  </div>
                  <div className="text-center">
                    <p className="font-black text-[#1e2b2b] text-base">{t.hero.card_label}</p>
                    <p className="text-[#8a9a9a] text-xs mt-1">{t.hero.card_sub}</p>
                  </div>
                </div>
              </div>

              {/* Flag badge */}
              <div
                className="absolute -bottom-4 -end-4 bg-white rounded-xl shadow-lg px-4 py-2.5 text-sm font-bold text-[#1e2b2b] border border-gray-100"
                style={{ transform: "rotate(6deg)" }}
              >
                🇬🇧 🇮🇶
              </div>

              {/* Top stat badge */}
              <div
                className="absolute -top-4 -start-4 bg-[#0b2545] rounded-xl shadow-lg px-4 py-2.5 border border-white/10"
                style={{ transform: "rotate(6deg)" }}
              >
                <p className="text-[#c9a22a] text-xs font-bold tabular-nums">24/7</p>
                <p className="text-white/60 text-xs">{isRTL ? "دعم" : "Support"}</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
