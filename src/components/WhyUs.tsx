"use client";

import { motion } from "framer-motion";
import { Target, Lightbulb, Search } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const CARD_ICONS = [Target, Lightbulb, Search];

export default function WhyUs() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#f0f4f8] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="inline-block bg-[#0b7a6a]/10 text-[#0b7a6a] text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-widest uppercase">
            {t.whyus.label}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#1e2b2b] mb-5 max-w-3xl mx-auto leading-tight">
            {t.whyus.title}
          </h2>
          <div className="flex justify-center">
            <div className="h-1 w-24 rounded-full" style={{ background: "linear-gradient(to left, #c9a22a, #0b7a6a)" }} />
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {t.whyus.cards.map((card, i) => {
            const Icon = CARD_ICONS[i];
            const num = String(i + 1).padStart(2, "0");
            return (
              <motion.div
                key={i}
                className="bg-white rounded-3xl p-9 card-shadow hover:shadow-xl transition-all duration-300 group relative overflow-hidden flex flex-col"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                viewport={{ once: true }}
              >
                {/* Ghost number */}
                <div className="absolute top-5 end-5 text-6xl font-black text-[#1e2b2b]/[0.05] leading-none select-none pointer-events-none">
                  {num}
                </div>

                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 flex-shrink-0"
                  style={{ backgroundColor: card.accent }}
                >
                  <Icon size={28} className="text-white" />
                </div>

                <h3 className="text-xl font-black text-[#1e2b2b] mb-3">
                  {card.title}
                </h3>
                <p className="text-[#6a7a7a] text-sm leading-relaxed flex-1 mb-7">
                  {card.description}
                </p>

                {/* Animated bottom bar */}
                <div
                  className="h-1 rounded-full transition-all duration-500 w-12 group-hover:w-full"
                  style={{ backgroundColor: card.accent }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Stats bar */}
        <motion.div
          className="bg-[#0b2545] rounded-3xl px-8 py-10 md:py-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {t.whyus.stats.map((stat, i) => (
              <div key={i} className="relative">
                {i > 0 && (
                  <div className="hidden md:block absolute start-0 top-1/2 -translate-y-1/2 h-10 w-px bg-white/15" />
                )}
                <p className="text-4xl md:text-5xl font-black text-[#c9a22a] mb-2 tabular-nums">
                  {stat.value}
                </p>
                <p className="text-white/60 text-sm font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
