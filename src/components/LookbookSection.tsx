"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Palette,
  Sparkles,
  SlidersHorizontal,
  ArrowUpRight,
} from "lucide-react";
import {
  LOOKBOOK_CATEGORIES,
  LOOKBOOK_ITEMS,
  formatRupiah,
} from "@/data/studioData";
import { LookbookCategory, LookbookItem } from "@/types/studio";
import { BeforeAfterArt, LookbookArt } from "./LookbookArtwork";

interface LookbookSectionProps {
  onTryLookInStudio: (item: LookbookItem) => void;
}

export default function LookbookSection({
  onTryLookInStudio,
}: LookbookSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<LookbookCategory>("Semua");
  const [sliderPos, setSliderPos] = useState(52);

  const filteredItems =
    activeCategory === "Semua"
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="lookbook"
      className="relative bg-gradient-to-b from-[#FAF7F5] via-[#F9EEED]/55 to-[#FAF7F5] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4E1E0]/85 px-3.5 py-1 text-xs font-medium tracking-wide text-[#4A4240]">
              <Sparkles className="h-3.5 w-3.5 text-[#C28A96]" />
              <span>Curated Inspiration</span>
            </span>
            <h2 className="mt-4 font-serif text-3xl font-medium text-[#4A4240] sm:text-4xl">
              Curated Lookbook
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#8C7A7B] sm:text-base">
              Arahkan kursor pada tiap karya untuk melihat estimasi harga,
              durasi pengerjaan, dan kode warna gel yang digunakan.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2">
            {LOOKBOOK_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "border border-[#D8A7B1]/30 bg-white/75 text-[#4A4240] hover:bg-[#F4E1E0]/60"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="lookbookFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D8A7B1] to-[#C9939F] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Asymmetric Masonry Grid */}
        <motion.div
          layout
          className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                className="group relative break-inside-avoid overflow-hidden rounded-[22px] border border-[#D8A7B1]/25 bg-white shadow-[0_14px_35px_-16px_rgba(74,66,64,0.12)]"
              >
                <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
                  <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                    <LookbookArt itemId={item.id} />
                  </div>

                  {/* Category Pill Top Left */}
                  <span className="absolute top-4 left-4 rounded-full border border-white/60 bg-[#FAF7F5]/85 px-3 py-1 text-[11px] font-medium text-[#4A4240] backdrop-blur-md">
                    {item.category}
                  </span>

                  {/* Hover Glass Details Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#4A4240]/88 via-[#4A4240]/35 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-within:opacity-100">
                    <div className="translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
                      <h3 className="font-serif text-xl font-medium text-[#FAF7F5]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#FAF7F5]/85">
                        {item.description}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#FAF7F5]">
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/18 px-2.5 py-1 backdrop-blur-sm">
                          <Clock className="h-3.5 w-3.5 text-[#F4E1E0]" />
                          {item.durationMins} mnt
                        </span>
                        <span className="font-semibold text-[#F4E1E0]">
                          {formatRupiah(item.price)}
                        </span>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                        <Palette className="h-3.5 w-3.5 text-[#F4E1E0]" />
                        {item.colorCodes.map((code) => (
                          <span
                            key={code}
                            className="rounded-md bg-white/15 px-2 py-0.5 text-[10px] text-[#FAF7F5]"
                          >
                            {code}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onTryLookInStudio(item)}
                        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#FAF7F5] px-4 py-2 text-xs font-semibold text-[#4A4240] transition-colors hover:bg-[#F4E1E0] cursor-pointer"
                      >
                        <span>Coba Warna Ini di Virtual Studio</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Mobile/Resting Caption Strip */}
                <div className="flex items-center justify-between px-5 py-4">
                  <div>
                    <h3 className="font-serif text-base font-semibold text-[#4A4240]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#8C7A7B]">
                      {item.durationMins} menit • {item.colorCodes[0]}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#F4E1E0]/75 px-3 py-1 text-xs font-semibold text-[#4A4240]">
                    {formatRupiah(item.price)}
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Interactive Before-After Transformation Slider */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="soft-card mt-16 overflow-hidden rounded-[24px] p-6 sm:p-8"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4E1E0] px-3 py-1 text-xs font-medium text-[#4A4240]">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#C28A96]" />
                <span>Before &amp; After Transformation</span>
              </span>
              <h3 className="mt-3 font-serif text-2xl font-medium text-[#4A4240] sm:text-3xl">
                Presisi Russian Manicure &amp; Soft Gel Extension
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#8C7A7B]">
                Geser pembanding untuk melihat perubahan nyata dari kuku alami
                yang belum dirapikan menuju hasil Russian dry manicure yang
                bersih, sehat, dan berujung Almond Pearl yang elegan.
              </p>

              <ul className="mt-5 space-y-2.5 text-xs text-[#4A4240] sm:text-sm">
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#D8A7B1]" />
                  Kutikula bersih tanpa rasa sakit atau pemotongan berlebih
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#D8A7B1]" />
                  Apex penguat seimbang agar kuku tidak mudah patah
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#D8A7B1]" />
                  Kilau glazed pearl tahan hingga 4 minggu
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-[#D8A7B1]/30 select-none">
                {/* Base Layer: AFTER */}
                <div className="absolute inset-0">
                  <BeforeAfterArt variant="after" />
                </div>

                {/* Clipped Top Layer: BEFORE */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <BeforeAfterArt variant="before" />
                </div>

                {/* Corner Labels */}
                <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#4A4240]/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  Before
                </span>
                <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#C28A96]/90 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  After • Russian Mani + Gel
                </span>

                {/* Vertical Divider Handle */}
                <div
                  className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_12px_rgba(74,66,64,0.25)]"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#D8A7B1] text-white shadow-md">
                    <SlidersHorizontal className="h-4 w-4" />
                  </div>
                </div>

                {/* Accessible Range Slider Overlay */}
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Geser untuk membandingkan Before dan After"
                  className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
