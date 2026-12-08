"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, Heart } from "lucide-react";
import { HeroEditorialArt } from "./LookbookArtwork";

interface HeroSectionProps {
  onScrollToStudio: () => void;
  onOpenBooking: () => void;
}

export default function HeroSection({
  onScrollToStudio,
  onOpenBooking,
}: HeroSectionProps) {

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Ambient soft background blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#F4E1E0]/55 blur-3xl" />
      <div className="pointer-events-none absolute top-32 right-0 h-[28rem] w-[28rem] rounded-full bg-[#D8A7B1]/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D8A7B1]/35 bg-[#F4E1E0]/55 px-4 py-1.5 text-xs font-medium tracking-wide text-[#4A4240]">
            <Sparkles className="h-3.5 w-3.5 text-[#C28A96]" />
            <span>Private Nail Sanctuary • Steril Medis &amp; HEMA-Free</span>
          </div>

          <h1 className="font-serif text-4xl leading-[1.14] font-medium tracking-tight text-[#4A4240] sm:text-5xl lg:text-[3.5rem]">
            Keindahan Lembut di Setiap{" "}
            <span className="italic text-[#C28A96]">Sentuhan Ujung Jari</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#8C7A7B] sm:text-lg">
            Di Velvet &amp; Blush Nails, setiap helai kuku dirawat dengan presisi
            Russian manicure dan sentuhan seni gel Korea yang lembut, feminin,
            serta tahan lama — menghadirkan ketenangan mewah di setiap kunjungan.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={onScrollToStudio}
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D8A7B1] to-[#E3B7C0] px-7 py-3.5 text-sm font-semibold text-white soft-shadow-button transition-all duration-300 hover:from-[#C28A96] hover:to-[#D8A7B1] cursor-pointer"
            >
              <span>Coba Virtual Nail Studio</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8A7B1]/45 bg-white/75 px-6 py-3.5 text-sm font-medium text-[#4A4240] transition-colors duration-300 hover:bg-[#F4E1E0]/60 cursor-pointer"
            >
              <span>Reservasi Jadwal</span>
            </motion.button>
          </div>

          {/* Trust Micro-stats */}
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-[#D8A7B1]/20 pt-6">
            <div>
              <p className="font-serif text-2xl font-semibold text-[#4A4240]">
                4.9/5
              </p>
              <p className="mt-0.5 text-xs text-[#8C7A7B]">
                1.200+ Klien Puas
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-[#4A4240]">
                134°C
              </p>
              <p className="mt-0.5 text-xs text-[#8C7A7B]">
                Autoclave Steril
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-[#4A4240]">
                4+ Mgg
              </p>
              <p className="mt-0.5 text-xs text-[#8C7A7B]">
                Ketahanan Gel
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Floating Aesthetic Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative mx-auto max-w-md lg:max-w-lg">
            {/* Soft arch background frame */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative overflow-hidden rounded-[2rem] border border-[#D8A7B1]/30 bg-gradient-to-b from-[#F4E1E0]/70 to-[#FAF7F5] p-3 shadow-[0_28px_60px_-20px_rgba(74,66,64,0.16)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-[#F4E1E0]/40">
                <HeroEditorialArt />

                {/* Subtle glass overlay badge at bottom inside photo */}
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/50 bg-[#FAF7F5]/82 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#8C7A7B]">
                      Signature Look
                    </p>
                    <p className="font-serif text-sm font-semibold text-[#4A4240]">
                      Glazed Rosewater Almond
                    </p>
                  </div>
                  <div className="flex items-center -space-x-1.5">
                    <span className="h-5 w-5 rounded-full border-2 border-white bg-[#F4D6DA]" />
                    <span className="h-5 w-5 rounded-full border-2 border-white bg-[#FBF7F2]" />
                    <span className="h-5 w-5 rounded-full border-2 border-white bg-[#D8A7B1]" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating card top-left */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6,
              }}
              className="soft-card absolute -top-4 -left-4 hidden rounded-2xl px-4 py-3 sm:flex items-center gap-3 backdrop-blur-md"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4E1E0] text-[#C28A96]">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#4A4240]">
                  100% HEMA-Free
                </p>
                <p className="text-[11px] text-[#8C7A7B]">
                  Aman &amp; lembut di kuku
                </p>
              </div>
            </motion.div>

            {/* Floating card bottom-right */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.2,
              }}
              className="soft-card absolute -right-4 bottom-16 hidden rounded-2xl px-4 py-3 sm:flex items-center gap-3 backdrop-blur-md"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4E1E0] text-[#C28A96]">
                <Heart className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#4A4240]">
                  Custom Virtual Try-On
                </p>
                <p className="text-[11px] text-[#8C7A7B]">
                  Racik desain sebelum datang
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

