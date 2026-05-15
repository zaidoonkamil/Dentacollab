"use client";

import { motion } from "framer-motion";
import { GraduationCap, Building2, Stethoscope, Handshake, ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ICONS = [GraduationCap, Building2, Stethoscope, Handshake];

export default function Services() {
  const { t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section id="services" className="bg-white py-24 md:py-32">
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
            {t.services.label}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#1e2b2b] mb-5">
            {t.services.title}
          </h2>
          <div className="flex justify-center mb-5">
            <div className="h-1.5 w-28 rounded-full" style={{ background: "linear-gradient(to left, #c9a22a, #0b7a6a)" }} />
          </div>
          <p className="text-[#6a7a7a] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {t.services.subtitle}
          </p>
        </motion.div>

        {/* Cards — full width 4-col on lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {t.services.items.map((item, index) => {
            const Icon = ICONS[index];
            return (
              <motion.div
                key={index}
                className="bg-white rounded-3xl p-7 card-shadow hover:shadow-xl transition-all duration-300 group flex flex-col border border-gray-50"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: item.color + "20" }}
                >
                  <Icon size={28} style={{ color: item.color }} />
                </div>

                <h3 className="text-lg font-black text-[#1e2b2b] mb-3 text-start">
                  {item.title}
                </h3>
                <p className="text-[#6a7a7a] text-sm leading-relaxed flex-1 mb-6 text-start">
                  {item.description}
                </p>

                {/* Bottom accent line animated */}
                <div
                  className="h-1 rounded-full transition-all duration-500 w-10 group-hover:w-full"
                  style={{ backgroundColor: item.color }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* CTA card */}
        <motion.div
          className="bg-[#0b2545] rounded-3xl p-10 md:p-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-white/50 text-sm font-bold uppercase tracking-widest mb-3">
            {isRTL ? "خدمة مخصصة" : "Custom Service"}
          </p>
          <h3 className="text-2xl md:text-3xl font-black text-white mb-3">
            {t.services.cta_title}
          </h3>
          <p className="text-white/60 text-base mb-7 max-w-xl mx-auto">
            {t.services.cta_sub}
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 bg-[#c9a22a] text-[#0b2545] px-8 py-3.5 rounded-xl font-black text-base hover:bg-[#e0b830] transition-colors"
          >
            {t.services.cta_btn}
            <ArrowIcon size={18} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
