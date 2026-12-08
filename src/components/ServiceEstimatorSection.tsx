"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Calculator,
  Check,
  Clock,
  Minus,
  Plus,
  Sparkles,
  CalendarHeart,
} from "lucide-react";
import {
  ESTIMATOR_OPTIONS,
  SERVICE_MENU,
  formatRupiah,
} from "@/data/studioData";

export interface EstimatorSummary {
  selectedIds: string[];
  artFingerCount: number;
  totalPrice: number;
  totalDurationMins: number;
  itemNames: string[];
}

interface ServiceEstimatorSectionProps {
  onBookWithEstimate: (summary: EstimatorSummary) => void;
}

const SERVICE_TABS = ["Manicure", "Gel & Extensions", "Art & Care"] as const;

export default function ServiceEstimatorSection({
  onBookWithEstimate,
}: ServiceEstimatorSectionProps) {
  const [activeTab, setActiveTab] =
    useState<(typeof SERVICE_TABS)[number]>("Manicure");

  // Default pre-checked popular combo: Russian Manicure + Gel Polish
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "est-russian",
    "est-gel",
  ]);
  const [artFingerCount, setArtFingerCount] = useState<number>(2);

  const toggleOption = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const summary = useMemo<EstimatorSummary>(() => {
    let totalPrice = 0;
    let totalDurationMins = 0;
    const itemNames: string[] = [];

    ESTIMATOR_OPTIONS.forEach((opt) => {
      if (!selectedIds.includes(opt.id)) return;
      if (opt.perUnitLabel) {
        const qty = Math.max(1, artFingerCount);
        totalPrice += opt.price * qty;
        totalDurationMins += opt.durationMins * qty;
        itemNames.push(`${opt.name} (${qty} ${opt.perUnitLabel})`);
      } else {
        totalPrice += opt.price;
        totalDurationMins += opt.durationMins;
        itemNames.push(opt.name);
      }
    });

    return {
      selectedIds,
      artFingerCount,
      totalPrice,
      totalDurationMins,
      itemNames,
    };
  }, [selectedIds, artFingerCount]);

  const filteredServices = SERVICE_MENU.filter(
    (s) => s.category === activeTab
  );

  const formatDuration = (mins: number) => {
    if (mins <= 0) return "0 menit";
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    if (hrs === 0) return `${rem} menit`;
    if (rem === 0) return `${hrs} jam`;
    return `${hrs} jam ${rem} mnt`;
  };

  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4E1E0]/85 px-3.5 py-1 text-xs font-medium tracking-wide text-[#4A4240]">
            <Sparkles className="h-3.5 w-3.5 text-[#C28A96]" />
            <span>Menu &amp; Transparansi Harga</span>
          </span>
          <h2 className="mt-4 font-serif text-3xl font-medium text-[#4A4240] sm:text-4xl">
            Service Menu &amp; Estimator
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#8C7A7B] sm:text-base">
            Jelajahi daftar perawatan kami dan gunakan kalkulator interaktif di
            sebelah kanan untuk menghitung estimasi biaya dan waktu kunjungan
            Anda secara real-time.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Service Menu with Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="soft-card rounded-[24px] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap gap-2 border-b border-[#D8A7B1]/20 pb-5">
              {SERVICE_TABS.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm cursor-pointer ${
                      isActive
                        ? "bg-[#D8A7B1] text-white shadow-sm"
                        : "bg-[#F4E1E0]/55 text-[#4A4240] hover:bg-[#F4E1E0]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-4">
              {filteredServices.map((srv) => (
                <div
                  key={srv.id}
                  className="group rounded-2xl border border-[#D8A7B1]/18 bg-[#FAF7F5]/75 p-4 transition-all duration-200 hover:border-[#D8A7B1]/45 hover:bg-white sm:p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-lg font-medium text-[#4A4240]">
                        {srv.name}
                      </h3>
                      {srv.popular && (
                        <span className="rounded-full bg-[#F4E1E0] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#C28A96]">
                          Favorit
                        </span>
                      )}
                    </div>
                    <span className="font-semibold text-[#4A4240]">
                      {formatRupiah(srv.price)}
                      {srv.id === "srv-custom-art" && (
                        <span className="text-xs font-normal text-[#8C7A7B]">
                          {" "}
                          / jari
                        </span>
                      )}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#8C7A7B] sm:text-sm">
                    {srv.description}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#C28A96]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Estimasi {srv.durationMins} menit</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Interactive Price & Duration Calculator */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="soft-card rounded-[24px] bg-gradient-to-b from-white/90 to-[#F9EEED]/75 p-6 sm:p-8 lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F4E1E0] text-[#C28A96]">
                <Calculator className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-[#4A4240]">
                  Kalkulator Layanan
                </h3>
                <p className="text-xs text-[#8C7A7B]">
                  Centang perawatan untuk estimasi real-time
                </p>
              </div>
            </div>

            {/* Base Services */}
            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8C7A7B]">
                Layanan Dasar
              </p>
              <div className="mt-2.5 space-y-2.5">
                {ESTIMATOR_OPTIONS.filter((o) => o.group === "base").map(
                  (opt) => {
                    const checked = selectedIds.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleOption(opt.id)}
                        className={`flex w-full items-start justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                          checked
                            ? "border-[#C28A96] bg-[#F4E1E0]/55"
                            : "border-[#D8A7B1]/20 bg-white/80 hover:border-[#D8A7B1]/50"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                              checked
                                ? "border-[#C28A96] bg-[#C28A96] text-white"
                                : "border-[#D8A7B1]/50 bg-white"
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5" />}
                          </span>
                          <div>
                            <p className="text-xs font-semibold text-[#4A4240] sm:text-sm">
                              {opt.name}
                            </p>
                            {opt.note && (
                              <p className="mt-0.5 text-[11px] text-[#8C7A7B]">
                                {opt.note}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-xs font-semibold text-[#4A4240]">
                            {formatRupiah(opt.price)}
                          </p>
                          <p className="text-[10px] text-[#8C7A7B]">
                            {opt.durationMins} mnt
                          </p>
                        </div>
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* Add-ons */}
            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8C7A7B]">
                Tambahan (Add-Ons)
              </p>
              <div className="mt-2.5 space-y-2.5">
                {ESTIMATOR_OPTIONS.filter((o) => o.group === "addon").map(
                  (opt) => {
                    const checked = selectedIds.includes(opt.id);
                    return (
                      <div
                        key={opt.id}
                        className={`rounded-2xl border p-3.5 transition-all ${
                          checked
                            ? "border-[#C28A96] bg-[#F4E1E0]/55"
                            : "border-[#D8A7B1]/20 bg-white/80 hover:border-[#D8A7B1]/50"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleOption(opt.id)}
                          className="flex w-full items-start justify-between gap-3 text-left cursor-pointer"
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                checked
                                  ? "border-[#C28A96] bg-[#C28A96] text-white"
                                  : "border-[#D8A7B1]/50 bg-white"
                              }`}
                            >
                              {checked && <Check className="h-3.5 w-3.5" />}
                            </span>
                            <div>
                              <p className="text-xs font-semibold text-[#4A4240] sm:text-sm">
                                {opt.name}
                              </p>
                              {opt.note && (
                                <p className="mt-0.5 text-[11px] text-[#8C7A7B]">
                                  {opt.note}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-xs font-semibold text-[#4A4240]">
                              {formatRupiah(opt.price)}
                              {opt.perUnitLabel && `/${opt.perUnitLabel}`}
                            </p>
                            <p className="text-[10px] text-[#8C7A7B]">
                              +{opt.durationMins} mnt
                              {opt.perUnitLabel && `/${opt.perUnitLabel}`}
                            </p>
                          </div>
                        </button>

                        {/* Stepper for Custom Art per Jari */}
                        {opt.perUnitLabel && checked && (
                          <div className="mt-3 flex items-center justify-between border-t border-[#D8A7B1]/20 pt-2.5 pl-8">
                            <span className="text-xs text-[#4A4240]">
                              Jumlah jari berhias:
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                aria-label="Kurangi jumlah jari"
                                onClick={() =>
                                  setArtFingerCount((c) => Math.max(1, c - 1))
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#4A4240] shadow-xs hover:bg-[#FAF7F5] cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-6 text-center text-xs font-semibold text-[#4A4240]">
                                {artFingerCount}
                              </span>
                              <button
                                type="button"
                                aria-label="Tambah jumlah jari"
                                onClick={() =>
                                  setArtFingerCount((c) =>
                                    Math.min(opt.maxQty ?? 10, c + 1)
                                  )
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#4A4240] shadow-xs hover:bg-[#FAF7F5] cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  }
                )}
              </div>
            </div>

            {/* Real-time Totals Box */}
            <div className="mt-6 rounded-2xl border border-[#D8A7B1]/35 bg-white/90 p-4">
              <div className="flex items-center justify-between text-xs text-[#8C7A7B]">
                <span>Estimasi Durasi</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#4A4240]">
                  <Clock className="h-3.5 w-3.5 text-[#C28A96]" />
                  {formatDuration(summary.totalDurationMins)}
                </span>
              </div>
              <div className="mt-2 flex items-baseline justify-between border-t border-[#D8A7B1]/15 pt-2.5">
                <span className="text-sm font-medium text-[#4A4240]">
                  Estimasi Total
                </span>
                <span className="font-serif text-2xl font-semibold text-[#C28A96]">
                  {formatRupiah(summary.totalPrice)}
                </span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              disabled={selectedIds.length === 0}
              onClick={() => onBookWithEstimate(summary)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D8A7B1] to-[#C9939F] px-6 py-3.5 text-sm font-semibold text-white soft-shadow-button transition-all duration-300 hover:from-[#C28A96] hover:to-[#D8A7B1] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              <CalendarHeart className="h-4 w-4" />
              <span>Booking Dengan Estimasi Ini</span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
