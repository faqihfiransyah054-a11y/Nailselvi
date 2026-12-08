"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  Instagram,
  MessageCircle,
  Sparkles,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#D8A7B1]/25 bg-[#F4E1E0]/35 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#F4E1E0] text-[#C28A96]">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="font-serif text-xl font-semibold text-[#4A4240]">
                  Velvet &amp; Blush Nails
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#8C7A7B]">
                  Soft Aesthetic Nail Atelier
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#8C7A7B]">
              Ruang perawatan kuku intim berstandar higienis medis dengan
              sentuhan seni gel Korea &amp; Jepang yang lembut, menenangkan, dan
              elegan.
            </p>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="https://wa.me/6281234567890?text=Halo%20Velvet%20%26%20Blush%20Nails%2C%20saya%20ingin%20bertanya%20mengenai%20jadwal%20appointment."
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D8A7B1] to-[#C9939F] px-5 py-2.5 text-xs font-semibold text-white soft-shadow-button transition-all"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat Cepat via WhatsApp</span>
            </motion.a>
          </div>

          {/* Location & Hours */}
          <div className="space-y-4 md:col-span-4">
            <h4 className="font-serif text-lg font-medium text-[#4A4240]">
              Lokasi &amp; Jam Operasional
            </h4>
            <div className="flex items-start gap-3 text-sm text-[#8C7A7B]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C28A96]" />
              <span>
                Jl. Senopati Raya No. 48, Lantai 2<br />
                Kebayoran Baru, Jakarta Selatan 12190
              </span>
            </div>
            <div className="flex items-start gap-3 text-sm text-[#8C7A7B]">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C28A96]" />
              <div>
                <p>Selasa – Minggu: 10.00 – 20.00 WIB</p>
                <p className="text-xs text-[#8C7A7B]/80">
                  Senin: Tutup (Deep Sterilization Day)
                </p>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-4 md:col-span-3">
            <h4 className="font-serif text-lg font-medium text-[#4A4240]">
              Terhubung Dengan Kami
            </h4>
            <div className="flex flex-col gap-2.5 text-sm text-[#4A4240]">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 text-[#8C7A7B] transition-colors hover:text-[#C28A96]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/80 text-[#C28A96]">
                  <Instagram className="h-4 w-4" />
                </span>
                <span>@velvetblush.nails</span>
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 text-[#8C7A7B] transition-colors hover:text-[#C28A96]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/80 text-[#C28A96] font-serif text-xs font-semibold">
                  TT
                </span>
                <span>@velvetblush.atelier</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#D8A7B1]/20 pt-6 text-xs text-[#8C7A7B] sm:flex-row">
          <p>
            © {new Date().getFullYear()} Velvet &amp; Blush Nails. Seluruh hak
            cipta dilindungi.
          </p>
          <p>Crafted with soft elegance in Warm Cream &amp; Dusty Rose.</p>
        </div>
      </div>
    </footer>
  );
}
