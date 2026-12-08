"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Calendar,
  Clock,
  Sparkles,
  CheckCircle2,
  UserCheck,
  MessageCircle,
} from "lucide-react";
import { NAIL_ARTISTS, TIME_SLOTS, formatRupiah } from "@/data/studioData";
import { CustomNailDesign } from "@/types/studio";
import { EstimatorSummary } from "./ServiceEstimatorSection";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  customDesign: CustomNailDesign;
  estimatorSummary: EstimatorSummary | null;
}

export default function BookingModal({
  isOpen,
  onClose,
  customDesign,
  estimatorSummary,
}: BookingModalProps) {
  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  });
  const [selectedSlot, setSelectedSlot] = useState("13:00");
  const [selectedArtistId, setSelectedArtistId] = useState(NAIL_ARTISTS[0].id);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
    }
  }, [isOpen]);

  const artist = NAIL_ARTISTS.find((a) => a.id === selectedArtistId) ?? NAIL_ARTISTS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Halo Velvet & Blush Nails! Saya ${
      customerName || "tamu"
    } ingin konfirmasi reservasi:\n` +
      `• Tanggal: ${selectedDate} (${selectedSlot})\n` +
      `• Nail Artist: ${artist.name}\n` +
      `• Desain Virtual Studio: ${customDesign.shape}, ${customDesign.color.name} (${customDesign.color.code}), ${customDesign.accent}\n` +
      (estimatorSummary && estimatorSummary.itemNames.length > 0
        ? `• Layanan: ${estimatorSummary.itemNames.join(", ")} (Est. ${formatRupiah(
            estimatorSummary.totalPrice
          )})`
        : "")
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#4A4240]/35 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-[#D8A7B1]/30 bg-[#FAF7F5] p-6 shadow-[0_32px_70px_-15px_rgba(74,66,64,0.28)] sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#D8A7B1]/20 pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4E1E0] px-3 py-1 text-[11px] font-medium text-[#4A4240]">
                  <Sparkles className="h-3 w-3 text-[#C28A96]" />
                  <span>Smart Studio Reservation</span>
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium text-[#4A4240]">
                  Book Your Nail Session
                </h3>
              </div>
              <button
                type="button"
                aria-label="Tutup modal"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4E1E0]/70 text-[#4A4240] transition-colors hover:bg-[#F4E1E0] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="mt-5 space-y-6">
                {/* Summary from Customizer & Estimator */}
                <div className="rounded-2xl border border-[#D8A7B1]/30 bg-white/80 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8C7A7B]">
                    Ringkasan Desain &amp; Layanan Anda
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-3">
                    <span
                      className="h-6 w-6 rounded-full border border-[#4A4240]/15 shadow-inner"
                      style={{ backgroundColor: customDesign.color.hex }}
                    />
                    <div className="text-xs text-[#4A4240]">
                      <span className="font-semibold">Virtual Studio:</span>{" "}
                      {customDesign.shape} • {customDesign.color.name} (
                      {customDesign.color.code}) • {customDesign.accent}
                    </div>
                  </div>
                  {estimatorSummary && estimatorSummary.itemNames.length > 0 && (
                    <div className="mt-3 border-t border-[#D8A7B1]/15 pt-2.5 text-xs text-[#4A4240]">
                      <span className="font-semibold">Estimasi Layanan:</span>{" "}
                      {estimatorSummary.itemNames.join(", ")} —{" "}
                      <span className="font-semibold text-[#C28A96]">
                        {formatRupiah(estimatorSummary.totalPrice)}
                      </span>{" "}
                      ({estimatorSummary.totalDurationMins} mnt)
                    </div>
                  )}
                </div>

                {/* Date & Time Slot */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#4A4240]"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#C28A96]" />
                      <span>Pilih Tanggal</span>
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      required
                      value={selectedDate}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-[#D8A7B1]/35 bg-white px-4 py-2.5 text-sm text-[#4A4240] focus:border-[#C28A96] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-[#4A4240]">
                      <Clock className="h-3.5 w-3.5 text-[#C28A96]" />
                      <span>Slot Jam Tersedia</span>
                    </label>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {TIME_SLOTS.map((slot) => {
                        const active = selectedSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                              active
                                ? "bg-[#D8A7B1] text-white shadow-xs"
                                : "border border-[#D8A7B1]/30 bg-white text-[#4A4240] hover:bg-[#F4E1E0]/60"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Nail Artist Selection */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-[#4A4240]">
                    <UserCheck className="h-3.5 w-3.5 text-[#C28A96]" />
                    <span>Pilih Nail Artist</span>
                  </label>
                  <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                    {NAIL_ARTISTS.map((art) => {
                      const active = selectedArtistId === art.id;
                      return (
                        <button
                          key={art.id}
                          type="button"
                          onClick={() => setSelectedArtistId(art.id)}
                          className={`flex flex-col rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                            active
                              ? "border-[#C28A96] bg-[#F4E1E0]/60 shadow-xs"
                              : "border-[#D8A7B1]/25 bg-white hover:border-[#D8A7B1]/60"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D8A7B1]/30 font-serif text-xs font-semibold text-[#4A4240]">
                              {art.avatarInitials}
                            </span>
                            <div>
                              <p className="text-xs font-semibold text-[#4A4240]">
                                {art.name}
                              </p>
                              <p className="text-[10px] text-[#8C7A7B]">
                                {art.experience}
                              </p>
                            </div>
                          </div>
                          <p className="mt-2 text-[11px] leading-snug text-[#8C7A7B]">
                            {art.specialty}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Guest Info */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="text-xs font-semibold text-[#4A4240]"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      required
                      placeholder="Misal: Clarissa Putri"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-1.5 w-full rounded-2xl border border-[#D8A7B1]/35 bg-white px-4 py-2.5 text-sm text-[#4A4240] placeholder:text-[#8C7A7B]/55 focus:border-[#C28A96] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="guest-wa"
                      className="text-xs font-semibold text-[#4A4240]"
                    >
                      Nomor WhatsApp
                    </label>
                    <input
                      id="guest-wa"
                      type="tel"
                      required
                      placeholder="0812-xxxx-xxxx"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-2xl border border-[#D8A7B1]/35 bg-white px-4 py-2.5 text-sm text-[#4A4240] placeholder:text-[#8C7A7B]/55 focus:border-[#C28A96] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="guest-notes"
                    className="text-xs font-semibold text-[#4A4240]"
                  >
                    Catatan Tambahan (Opsional)
                  </label>
                  <textarea
                    id="guest-notes"
                    rows={2}
                    placeholder="Contoh: Butuh soak-off gel lama atau request minuman teh chamomile hangat"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-[#D8A7B1]/35 bg-white px-4 py-2.5 text-sm text-[#4A4240] placeholder:text-[#8C7A7B]/55 focus:border-[#C28A96] focus:outline-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full rounded-full bg-gradient-to-r from-[#D8A7B1] to-[#C9939F] py-3.5 text-sm font-semibold text-white soft-shadow-button transition-all hover:from-[#C28A96] hover:to-[#D8A7B1] cursor-pointer"
                >
                  Konfirmasi Jadwal Reservasi
                </motion.button>
              </form>
            ) : (
              /* Confirmation State */
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-8 text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F4E1E0] text-[#C28A96]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h4 className="mt-4 font-serif text-2xl font-medium text-[#4A4240]">
                  Reservasi Anda Telah Terjadwal!
                </h4>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#8C7A7B]">
                  Terima kasih,{" "}
                  <span className="font-semibold text-[#4A4240]">
                    {customerName}
                  </span>
                  . Sesi Anda bersama{" "}
                  <span className="font-semibold text-[#4A4240]">
                    {artist.name}
                  </span>{" "}
                  pada{" "}
                  <span className="font-semibold text-[#4A4240]">
                    {selectedDate} pukul {selectedSlot}
                  </span>{" "}
                  telah kami catat beserta racikan desain Anda.
                </p>

                <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[#D8A7B1]/25 bg-white p-4 text-left text-xs text-[#4A4240] space-y-1.5">
                  <p>
                    <span className="text-[#8C7A7B]">Desain Kuku:</span>{" "}
                    {customDesign.shape} • {customDesign.color.name} •{" "}
                    {customDesign.accent}
                  </p>
                  {estimatorSummary && estimatorSummary.itemNames.length > 0 && (
                    <p>
                      <span className="text-[#8C7A7B]">Layanan:</span>{" "}
                      {estimatorSummary.itemNames.join(", ")} (
                      {formatRupiah(estimatorSummary.totalPrice)})
                    </p>
                  )}
                  <p>
                    <span className="text-[#8C7A7B]">WhatsApp:</span>{" "}
                    {customerPhone}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={`https://wa.me/6281234567890?text=${whatsappText}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D8A7B1] to-[#C9939F] px-6 py-2.5 text-xs font-semibold text-white soft-shadow-button"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Kirim Salinan ke WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full border border-[#D8A7B1]/40 bg-white px-6 py-2.5 text-xs font-medium text-[#4A4240] hover:bg-[#F4E1E0]/50 cursor-pointer"
                  >
                    Selesai
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
