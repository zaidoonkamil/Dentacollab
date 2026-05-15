"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, CheckCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Contact() {
  const { t, isRTL } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1400);
  };

  const inputClass =
    "w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#1e2b2b] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0b7a6a]/20 focus:border-[#0b7a6a] transition bg-white";

  return (
    <section id="contact" className="bg-white py-24 md:py-32">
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
            {isRTL ? "تواصل معنا" : "Contact Us"}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#1e2b2b] mb-4">
            {t.contact.title}
          </h2>
          <p className="text-[#6a7a7a] text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

          {/* Form */}
          <motion.div
            className={`lg:col-span-3 ${isRTL ? "lg:order-last" : "lg:order-first"}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="bg-[#f8fafb] rounded-3xl p-8 md:p-10">
              <h3 className="text-2xl font-black text-[#1e2b2b] mb-8 text-center">
                {t.contact.form_title}
              </h3>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-20 h-20 rounded-full bg-[#0b7a6a]/10 flex items-center justify-center mb-5">
                    <CheckCircle size={40} className="text-[#0b7a6a]" strokeWidth={1.5} />
                  </div>
                  <p className="text-[#1e2b2b] font-black text-2xl mb-2">
                    {isRTL ? "شكراً لك!" : "Thank You!"}
                  </p>
                  <p className="text-[#6a7a7a] text-sm mb-6">{t.contact.success}</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-[#0b7a6a] text-sm font-semibold underline underline-offset-4"
                  >
                    {isRTL ? "إرسال رسالة أخرى" : "Send another message"}
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5">

                  {/* Name + Email row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-[#4a5a5a] mb-2">
                        {t.contact.name}
                      </label>
                      <input
                        name="name" value={form.name} onChange={onChange}
                        placeholder={t.contact.name_ph}
                        className={inputClass} required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4a5a5a] mb-2">
                        {t.contact.email}
                      </label>
                      <input
                        type="email" name="email" value={form.email} onChange={onChange}
                        placeholder={t.contact.email_ph}
                        className={inputClass} dir="ltr" required
                      />
                    </div>
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-xs font-bold text-[#4a5a5a] mb-2">
                      {t.contact.service}
                    </label>
                    <select
                      name="service" value={form.service} onChange={onChange}
                      className={inputClass}
                    >
                      <option value="" disabled>{t.contact.service_ph}</option>
                      {t.contact.service_options.map((opt, i) => (
                        <option key={i} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-[#4a5a5a] mb-2">
                      {t.contact.message}
                    </label>
                    <textarea
                      name="message" value={form.message} onChange={onChange}
                      placeholder={t.contact.message_ph}
                      rows={5} className={`${inputClass} resize-none`} required
                    />
                  </div>

                  <button
                    type="submit" disabled={loading}
                    className="w-full bg-[#0b7a6a] text-white py-4 rounded-xl font-black text-base hover:bg-[#095f52] transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {loading && (
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    )}
                    {loading ? t.contact.sending : t.contact.submit}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Info column */}
          <motion.div
            className={`lg:col-span-2 flex flex-col gap-4 ${isRTL ? "lg:order-first" : "lg:order-last"}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            viewport={{ once: true }}
          >
            {/* Dark navy contact card */}
            <div className="bg-[#0b2545] rounded-3xl p-7 text-white">
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-6">
                {isRTL ? "معلومات التواصل" : "Contact Information"}
              </p>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={17} className="text-[#c9a22a]" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs mb-0.5">{t.contact.email_label}</p>
                    <p className="text-white text-sm font-semibold" dir="ltr">info@dentacollab.com</p>
                  </div>
                </div>

                <div className="h-px bg-white/10" />

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={17} className="text-[#c9a22a]" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs mb-0.5">🇬🇧 {t.contact.phone_label}</p>
                    <p className="text-white text-sm font-semibold" dir="ltr">{t.contact.uk_phone}</p>
                  </div>
                </div>

                <div className="h-px bg-white/10" />

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={17} className="text-[#c9a22a]" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs mb-0.5">🇮🇶 {t.contact.phone_label}</p>
                    <p className="text-white text-sm font-semibold" dir="ltr">{t.contact.iraq_phone}</p>
                  </div>
                </div>

                <div className="h-px bg-white/10" />

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={17} className="text-[#c9a22a]" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs mb-0.5">{t.contact.location_label}</p>
                    <p className="text-white text-sm font-semibold">{t.contact.locations}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/447402823054"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] text-white rounded-2xl py-4 font-black text-base hover:bg-[#1da851] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              {t.contact.whatsapp_btn}
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
