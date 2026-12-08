"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { HYGIENE_PILLARS, TESTIMONIALS } from "@/data/studioData";

export default function TestimonialsHygieneSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section className="relative bg-gradient-to-b from-[#FAF7F5] via-[#F4E1E0]/35 to-[#FAF7F5] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Testimonials Slider */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl"
        >
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4E1E0]/85 px-3.5 py-1 text-xs font-medium text-[#4A4240]">
              <Sparkles className="h-3.5 w-3.5 text-[#C28A96]" />
              <span>Kind Words from Our Guests</span>
            </span>
            <h2 className="mt-4 font-serif text-3xl font-medium text-[#4A4240] sm:text-4xl">
              Cerita Ketenangan di Velvet &amp; Blush
            </h2>
          </div>

          <div className="soft-card relative mt-10 overflow-hidden rounded-[24px] p-7 sm:p-11">
            <Quote className="pointer-events-none absolute top-6 right-7 h-14 w-14 text-[#F4E1E0]" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
              >
                <div className="flex items-center gap-1">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#D8A7B1] text-[#D8A7B1]"
                    />
                  ))}
                </div>

                <p className="mt-5 font-serif text-lg leading-relaxed italic text-[#4A4240] sm:text-2xl">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#D8A7B1]/20 pt-5">
                  <div>
                    <p className="text-sm font-semibold text-[#4A4240]">
                      {current.name}
                    </p>
                    <p className="text-xs text-[#8C7A7B]">
                      {current.treatment} • {current.visitDate}
                    </p>
                  </div>

                  {/* Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Testimoni sebelumnya"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8A7B1]/40 bg-white text-[#4A4240] transition-colors hover:bg-[#F4E1E0] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Testimoni berikutnya"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8A7B1]/40 bg-white text-[#4A4240] transition-colors hover:bg-[#F4E1E0] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Indicator Dots */}
            <div className="mt-5 flex justify-center gap-2">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`Lihat testimoni ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? "w-7 bg-[#C28A96]"
                      : "w-2 bg-[#D8A7B1]/40 hover:bg-[#D8A7B1]"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Hygiene & Sterilization Standard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-medium text-[#4A4240] border border-[#D8A7B1]/30">
              <ShieldCheck className="h-3.5 w-3.5 text-[#C28A96]" />
              <span>Hospital-Grade Sterilization</span>
            </span>
            <h3 className="mt-3 font-serif text-2xl font-medium text-[#4A4240] sm:text-3xl">
              Standar Higienitas &amp; Keamanan Kuku
            </h3>
            <p className="mt-2 max-w-xl text-sm text-[#8C7A7B]">
              Keindahan sejati berawal dari kebersihan tanpa kompromi. Setiap
              sesi kami jalankan dengan protokol sterilisasi berlapis.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {HYGIENE_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="soft-card rounded-[20px] p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F4E1E0] font-serif text-base font-semibold text-[#C28A96]">
                  0{idx + 1}
                </div>
                <h4 className="mt-4 font-serif text-lg font-semibold text-[#4A4240]">
                  {pillar.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#8C7A7B] sm:text-sm">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
