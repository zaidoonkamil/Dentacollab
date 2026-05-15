"use client";

import { motion } from "framer-motion";
import { Target, Lightbulb, TrendingUp, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const FEATURE_ICONS = [Target, Users, TrendingUp, Lightbulb];

export default function About() {
  const { t, isRTL } = useLanguage();

  return (
    <section id="about" className="bg-[#f8fafb] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Text column */}
          <motion.div
            className="text-start"
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="inline-block bg-[#c9a22a]/15 text-[#c9a22a] text-xs font-bold px-4 py-1.5 rounded-full mb-5 tracking-widest uppercase">
              {t.about.label}
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#1e2b2b] mb-5 leading-tight">
              {t.about.title}
            </h2>
            <div className="mb-7">
              <div
                className="h-1.5 w-32 rounded-full"
                style={{ background: "linear-gradient(to right, #0b7a6a, #c9a22a)" }}
              />
            </div>
            <p className="text-[#6a7a7a] text-base md:text-lg leading-relaxed mb-10">
              {t.about.description}
            </p>

            {/* Features 2×2 grid */}
            <div className="grid grid-cols-2 gap-4">
              {t.about.features.map((feat, i) => {
                const Icon = FEATURE_ICONS[i];
                return (
                  <div
                    key={i}
                    className="flex items-center gap-3.5 bg-white rounded-2xl p-4 card-shadow hover:shadow-md transition-shadow"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#f0faf8] flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-[#0b7a6a]" />
                    </div>
                    <div className="text-start">
                      <p className="font-black text-[#1e2b2b] text-sm">{feat.title}</p>
                      <p className="text-[#8a9a9a] text-xs mt-0.5">{feat.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Teal Card column */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="relative w-full max-w-md">
              {/* Main teal card */}
              <div className="bg-[#0b2545] rounded-3xl p-7 text-white shadow-2xl shadow-[#0b2545]/20">

                {/* Mission */}
                <div className="bg-white/10 rounded-2xl p-6 mb-4 text-start">
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-[#0b7a6a] flex items-center justify-center border border-white/20 flex-shrink-0">
                      <Target size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="font-black text-base">{t.about.mission_title}</p>
                      <p className="text-white/50 text-xs">{t.about.mission_label}</p>
                    </div>
                  </div>
                  <p className="text-white/75 text-sm leading-relaxed">{t.about.mission_text}</p>
                </div>

                {/* Vision */}
                <div className="bg-white/10 rounded-2xl p-6 text-start">
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-[#c9a22a] flex items-center justify-center flex-shrink-0">
                      <Lightbulb size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="font-black text-base">{t.about.vision_title}</p>
                      <p className="text-white/50 text-xs">{t.about.vision_label}</p>
                    </div>
                  </div>
                  <p className="text-white/75 text-sm leading-relaxed">{t.about.vision_text}</p>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-5 -end-5 w-16 h-16 rounded-2xl bg-[#c9a22a] flex items-center justify-center shadow-xl shadow-[#c9a22a]/30">
                <TrendingUp size={24} className="text-white" />
              </div>
              <div className="absolute -bottom-5 -start-5 w-16 h-16 rounded-2xl bg-white border-2 border-gray-100 flex items-center justify-center shadow-xl">
                <Users size={22} className="text-[#0b7a6a]" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
