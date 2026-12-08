"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  RotateCcw,
  CalendarHeart,
  Hand,
  Check,
  Wand2,
} from "lucide-react";
import {
  NAIL_ACCENTS,
  NAIL_COLORS,
  NAIL_SHAPES,
} from "@/data/studioData";
import {
  CustomNailDesign,
  NailAccent,
  NailColorOption,
  NailShape,
} from "@/types/studio";

interface VirtualNailStudioProps {
  design: CustomNailDesign;
  onChangeDesign: (design: CustomNailDesign) => void;
  onSaveAndBook: (design: CustomNailDesign) => void;
}

const FINGER_NAMES = ["Ibu Jari", "Telunjuk", "Tengah", "Manis", "Kelingking"];

interface FingerGeometry {
  cx: number;
  cy: number;
  angle: number;
  scaleX: number;
  scaleY: number;
}

// Finger tip positions aligned neatly to our SVG hand illustration
const FINGER_GEOMETRIES: FingerGeometry[] = [
  { cx: 98, cy: 258, angle: -34, scaleX: 0.92, scaleY: 0.88 },
  { cx: 162, cy: 138, angle: -5, scaleX: 0.94, scaleY: 0.96 },
  { cx: 215, cy: 112, angle: 1, scaleX: 1.0, scaleY: 1.05 },
  { cx: 267, cy: 130, angle: 6, scaleX: 0.94, scaleY: 0.96 },
  { cx: 314, cy: 180, angle: 15, scaleX: 0.82, scaleY: 0.84 },
];

function getNailShapePath(shape: NailShape): string {
  switch (shape) {
    case "Almond":
      return "M -13 20 C -14 2, -9 -18, 0 -24 C 9 -18, 14 2, 13 20 C 8 25, -8 25, -13 20 Z";
    case "Coffin":
      return "M -13 20 L -11 -8 L -7 -23 L 7 -23 L 11 -8 L 13 20 C 8 25, -8 25, -13 20 Z";
    case "Square":
      return "M -13 20 L -13 -19 Q -13 -22 -10 -22 L 10 -22 Q 13 -22 13 -19 L 13 20 C 8 25, -8 25, -13 20 Z";
    case "Stiletto":
      return "M -13 20 C -13 3, -7 -14, 0 -28 C 7 -14, 13 3, 13 20 C 8 25, -8 25, -13 20 Z";
    case "Round":
      return "M -13 20 L -13 -6 C -13 -18, -7 -21, 0 -21 C 7 -21, 13 -18, 13 -6 L 13 20 C 8 25, -8 25, -13 20 Z";
  }
}

function getFrenchTipPath(shape: NailShape): string {
  switch (shape) {
    case "Almond":
      return "M -11 -4 C -5 1, 5 1, 11 -4 C 9 -15, 4 -21, 0 -24 C -4 -21, -9 -15, -11 -4 Z";
    case "Coffin":
      return "M -11 -7 C -5 -3, 5 -3, 11 -7 L 7 -23 L -7 -23 Z";
    case "Square":
      return "M -13 -9 C -6 -5, 6 -5, 13 -9 L 13 -19 Q 13 -22 10 -22 L -10 -22 Q -13 -22 -13 -19 Z";
    case "Stiletto":
      return "M -10 -3 C -4 2, 4 2, 10 -3 C 6 -15, 2 -23, 0 -28 C -2 -23, -6 -15, -10 -3 Z";
    case "Round":
      return "M -13 -7 C -6 -3, 6 -3, 13 -7 C 13 -18, 7 -21, 0 -21 C -7 -21, -13 -18, -13 -7 Z";
  }
}

export default function VirtualNailStudio({
  design,
  onChangeDesign,
  onSaveAndBook,
}: VirtualNailStudioProps) {
  const [selectedFinger, setSelectedFinger] = useState<number | "all">("all");
  const [savedToast, setSavedToast] = useState(false);

  const handleSelectColor = (colorOption: NailColorOption) => {
    if (selectedFinger === "all") {
      onChangeDesign({
        ...design,
        color: colorOption,
        fingerColors: [null, null, null, null, null],
      });
    } else {
      const nextFingers = [...design.fingerColors];
      nextFingers[selectedFinger] = colorOption.hex;
      onChangeDesign({
        ...design,
        fingerColors: nextFingers,
      });
    }
  };

  const handleSelectShape = (shape: NailShape) => {
    onChangeDesign({ ...design, shape });
  };

  const handleSelectAccent = (accent: NailAccent) => {
    if (selectedFinger === "all") {
      onChangeDesign({
        ...design,
        accent,
        fingerAccents: [null, null, null, null, null],
      });
    } else {
      const nextAccents = [...design.fingerAccents];
      nextAccents[selectedFinger] = accent;
      onChangeDesign({
        ...design,
        fingerAccents: nextAccents,
      });
    }
  };

  const handleReset = () => {
    setSelectedFinger("all");
    onChangeDesign({
      color: NAIL_COLORS[0],
      shape: "Almond",
      accent: "Chrome / Pearl",
      fingerColors: [null, null, null, null, null],
      fingerAccents: [null, null, null, null, null],
    });
  };

  const handleBookClick = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2200);
    onSaveAndBook(design);
  };

  const hasPerFingerCustom =
    design.fingerColors.some(Boolean) || design.fingerAccents.some(Boolean);

  return (
    <section id="virtual-studio" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4E1E0]/80 px-3.5 py-1 text-xs font-medium tracking-wide text-[#4A4240]">
            <Wand2 className="h-3.5 w-3.5 text-[#C28A96]" />
            <span>Interactive Virtual Try-On</span>
          </span>
          <h2 className="mt-4 font-serif text-3xl font-medium text-[#4A4240] sm:text-4xl">
            Virtual Nail Studio
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#8C7A7B] sm:text-base">
            Padu padankan warna kuteks lembut, bentuk kuku favorit, serta
            hiasan artistik secara langsung. Klik tiap jari pada ilustrasi jika
            ingin membuat kombinasi aksen berbeda.
          </p>
        </motion.div>

        {/* Studio Main Grid */}
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Interactive SVG Hand Canvas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="soft-card relative overflow-hidden rounded-[24px] p-5 sm:p-8 lg:col-span-5"
          >
            {/* Top Mode Selector */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D8A7B1]/15">
              <div className="flex items-center gap-2">
                <Hand className="h-4 w-4 text-[#C28A96]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8C7A7B]">
                  Mode Target:
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedFinger("all")}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
                    selectedFinger === "all"
                      ? "bg-[#D8A7B1] text-white shadow-sm"
                      : "bg-[#F4E1E0]/60 text-[#4A4240] hover:bg-[#F4E1E0]"
                  }`}
                >
                  Semua Jari
                </button>
                {selectedFinger !== "all" && (
                  <span className="rounded-full bg-[#4A4240] px-3 py-1 text-xs font-medium text-[#FAF7F5]">
                    {FINGER_NAMES[selectedFinger]}
                  </span>
                )}
              </div>
            </div>

            {/* Hand Canvas */}
            <div className="relative mx-auto mt-3 flex flex-col items-center">
              <div className="relative w-full max-w-[360px] rounded-[20px] bg-gradient-to-b from-[#FAF7F5] to-[#F4E1E0]/45 p-2">
                <svg
                  viewBox="0 0 400 440"
                  className="h-auto w-full select-none drop-shadow-[0_14px_24px_rgba(74,66,64,0.08)]"
                  role="img"
                  aria-label="Ilustrasi Tangan Virtual Nail Customizer"
                >
                  <defs>
                    {/* Soft studio skin gradient */}
                    <linearGradient id="handSkin" x1="0.2" y1="0" x2="0.8" y2="1">
                      <stop offset="0%" stopColor="#F6DDD3" />
                      <stop offset="60%" stopColor="#EBCAB9" />
                      <stop offset="100%" stopColor="#E1BBA8" />
                    </linearGradient>
                    {/* Subtle knuckle shading */}
                    <linearGradient id="fingerShade" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#D6A896" stopOpacity="0.25" />
                      <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#C89683" stopOpacity="0.22" />
                    </linearGradient>
                    {/* Pearl chrome iridescent sheen */}
                    <linearGradient id="pearlSheen" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
                      <stop offset="35%" stopColor="#FCEEF2" stopOpacity="0.35" />
                      <stop offset="70%" stopColor="#F4D4E0" stopOpacity="0.48" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.6" />
                    </linearGradient>
                    {/* Gloss highlight */}
                    <linearGradient id="glossShine" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Soft background aura circle */}
                  <circle
                    cx="200"
                    cy="210"
                    r="165"
                    fill="#F4E1E0"
                    opacity="0.35"
                  />

                  {/* Hand & Fingers Vector Silhouette */}
                  <g>
                    {/* Wrist & Palm */}
                    <path
                      d="M 122 440 L 128 315 C 122 292, 96 274, 82 256 C 72 243, 89 228, 106 244 L 138 272 L 144 150 C 145 130, 179 130, 179 152 L 182 246 L 197 122 C 199 102, 232 102, 232 124 L 231 244 L 250 140 C 253 121, 285 124, 283 145 L 274 256 L 301 186 C 306 168, 333 175, 327 195 L 296 304 L 284 440 Z"
                      fill="url(#handSkin)"
                    />
                    {/* Soft subtle finger contour shading */}
                    <path
                      d="M 144 150 C 145 130, 179 130, 179 152 L 182 246 L 197 122 C 199 102, 232 102, 232 124 L 231 244 L 250 140 C 253 121, 285 124, 283 145 L 274 256 L 301 186 C 306 168, 333 175, 327 195 L 296 304 L 284 440 L 122 440 Z"
                      fill="url(#fingerShade)"
                      opacity="0.45"
                    />
                    {/* Delicate knuckle lines */}
                    <path
                      d="M 152 195 Q 162 192 172 195 M 204 176 Q 214 173 224 176 M 256 190 Q 266 187 276 190 M 300 226 Q 308 224 316 227"
                      stroke="#C99B88"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      fill="none"
                      opacity="0.45"
                    />
                  </g>

                  {/* 5 Interactive Nails */}
                  {FINGER_GEOMETRIES.map((geo, idx) => {
                    const nailColor =
                      design.fingerColors[idx] ?? design.color.hex;
                    const nailAccent =
                      design.fingerAccents[idx] ?? design.accent;
                    const isFocused = selectedFinger === idx;
                    const nailPath = getNailShapePath(design.shape);
                    const frenchPath = getFrenchTipPath(design.shape);
                    const clipId = `nail-clip-${idx}`;

                    return (
                      <g
                        key={idx}
                        transform={`translate(${geo.cx}, ${geo.cy}) rotate(${geo.angle}) scale(${geo.scaleX}, ${geo.scaleY})`}
                        onClick={() =>
                          setSelectedFinger(isFocused ? "all" : idx)
                        }
                        className="cursor-pointer group"
                      >
                        <defs>
                          <clipPath id={clipId}>
                            <path d={nailPath} />
                          </clipPath>
                        </defs>

                        {/* Selection halo ring */}
                        {isFocused && (
                          <path
                            d={nailPath}
                            fill="none"
                            stroke="#C28A96"
                            strokeWidth="4.5"
                            opacity="0.65"
                            transform="scale(1.16)"
                          />
                        )}

                        {/* Cuticle bed shadow */}
                        <path
                          d={nailPath}
                          fill="#D4A393"
                          opacity="0.35"
                          transform="translate(0, 1.8)"
                        />

                        {/* Base Nail Polish */}
                        <path
                          d={nailPath}
                          fill={nailColor}
                          stroke="#FFFFFF"
                          strokeOpacity="0.65"
                          strokeWidth="0.9"
                          className="transition-all duration-300"
                        />

                        {/* Clipped Accents Layer */}
                        <g clipPath={`url(#${clipId})`}>
                          {/* Accent: Chrome / Pearl */}
                          {nailAccent === "Chrome / Pearl" && (
                            <>
                              <rect
                                x="-20"
                                y="-35"
                                width="40"
                                height="70"
                                fill="url(#pearlSheen)"
                              />
                              <ellipse
                                cx="-3"
                                cy="-3"
                                rx="6"
                                ry="14"
                                fill="#FFFFFF"
                                opacity="0.48"
                              />
                            </>
                          )}

                          {/* Accent: French Tip */}
                          {nailAccent === "French Tip" && (
                            <path
                              d={frenchPath}
                              fill={
                                nailColor.toLowerCase() === "#fbf7f2"
                                  ? "#D8A7B1"
                                  : "#FFFDFB"
                              }
                              opacity="0.94"
                            />
                          )}

                          {/* Accent: Glitter */}
                          {nailAccent === "Glitter" && (
                            <g>
                              <rect
                                x="-15"
                                y="-30"
                                width="30"
                                height="25"
                                fill="#FFFFFF"
                                opacity="0.22"
                              />
                              {[
                                [-6, -15, 1.4, "#FFFDF9"],
                                [4, -18, 1.2, "#F9E3C6"],
                                [0, -10, 1.6, "#FFFFFF"],
                                [-7, -5, 1.1, "#F4D5DF"],
                                [6, -7, 1.5, "#FFFDF9"],
                                [-2, 1, 1.0, "#F9E3C6"],
                                [5, 4, 1.2, "#FFFFFF"],
                                [-5, 9, 0.9, "#FFFFFF"],
                                [2, 13, 1.1, "#F9E3C6"],
                              ].map(([gx, gy, gr, gc], gIdx) => (
                                <circle
                                  key={gIdx}
                                  cx={gx as number}
                                  cy={gy as number}
                                  r={gr as number}
                                  fill={gc as string}
                                  opacity="0.9"
                                />
                              ))}
                            </g>
                          )}

                          {/* Accent: Minimalist Flower */}
                          {nailAccent === "Minimalist Flower" && (
                            <g transform="translate(2, 2)">
                              {[0, 72, 144, 216, 288].map((deg) => (
                                <ellipse
                                  key={deg}
                                  cx="0"
                                  cy="-4.2"
                                  rx="2.3"
                                  ry="3.6"
                                  fill="#FFFDFB"
                                  opacity="0.94"
                                  transform={`rotate(${deg})`}
                                />
                              ))}
                              <circle cx="0" cy="0" r="2" fill="#E6C280" />
                              {/* tiny second bud */}
                              <circle
                                cx="-6.5"
                                cy="-9"
                                r="1.4"
                                fill="#FFFDFB"
                                opacity="0.85"
                              />
                            </g>
                          )}

                          {/* Specular Gloss Reflection on every nail */}
                          <ellipse
                            cx="-4.5"
                            cy="-2"
                            rx="2.6"
                            ry="13"
                            fill="url(#glossShine)"
                            transform="rotate(-4)"
                          />
                        </g>

                        {/* Hover invisible hit helper */}
                        <path
                          d={nailPath}
                          fill="transparent"
                          className="hover:stroke-[#C28A96] hover:stroke-[1.5]"
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Finger Quick Pills below SVG */}
              <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                {FINGER_NAMES.map((fName, idx) => (
                  <button
                    key={fName}
                    type="button"
                    onClick={() =>
                      setSelectedFinger(selectedFinger === idx ? "all" : idx)
                    }
                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-all cursor-pointer ${
                      selectedFinger === idx
                        ? "bg-[#4A4240] text-white"
                        : "bg-[#F4E1E0]/55 text-[#8C7A7B] hover:bg-[#F4E1E0] hover:text-[#4A4240]"
                    }`}
                  >
                    {fName}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-center text-[11px] text-[#8C7A7B]">
                Tips: Klik jari tertentu di gambar untuk kustomisasi per jari.
              </p>
            </div>
          </motion.div>

          {/* Right: Controls Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="soft-card flex flex-col gap-7 rounded-[24px] p-6 sm:p-8 lg:col-span-7"
          >
            {/* 1. Base Color Palette */}
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#4A4240]">
                    1. Pilih Warna Dasar Kuteks
                  </h3>
                  <p className="text-xs text-[#8C7A7B]">
                    {selectedFinger === "all"
                      ? "Mengubah warna untuk semua jari"
                      : `Mengubah warna khusus ${FINGER_NAMES[selectedFinger]}`}
                  </p>
                </div>
                <span className="rounded-full bg-[#F4E1E0]/75 px-3 py-1 text-xs font-medium text-[#4A4240]">
                  {design.color.code} • {design.color.name}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {NAIL_COLORS.map((c) => {
                  const activeHex =
                    selectedFinger === "all"
                      ? design.color.hex
                      : design.fingerColors[selectedFinger] ?? design.color.hex;
                  const isActive = activeHex === c.hex;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleSelectColor(c)}
                      className={`flex items-center gap-2.5 rounded-2xl border p-2.5 text-left transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "border-[#C28A96] bg-[#F4E1E0]/55 shadow-sm"
                          : "border-[#D8A7B1]/20 bg-white/70 hover:border-[#D8A7B1]/60"
                      }`}
                    >
                      <span
                        className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#4A4240]/10 shadow-inner"
                        style={{ backgroundColor: c.hex }}
                      >
                        {isActive && (
                          <Check className="h-3.5 w-3.5 text-[#4A4240]" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#4A4240]">
                          {c.name}
                        </p>
                        <p className="truncate text-[10px] text-[#8C7A7B]">
                          {c.category}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Nail Shape */}
            <div>
              <h3 className="font-serif text-xl font-medium text-[#4A4240]">
                2. Bentuk Kuku
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {NAIL_SHAPES.map((shape) => {
                  const isActive = design.shape === shape.id;
                  return (
                    <button
                      key={shape.id}
                      type="button"
                      onClick={() => handleSelectShape(shape.id)}
                      className={`flex flex-col items-center rounded-2xl border px-3 py-3 text-center transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "border-[#C28A96] bg-[#F4E1E0]/65 shadow-sm"
                          : "border-[#D8A7B1]/20 bg-white/70 hover:border-[#D8A7B1]/60"
                      }`}
                    >
                      <svg viewBox="0 0 36 52" className="mb-1.5 h-8 w-6">
                        <g transform="translate(18, 28)">
                          <path
                            d={getNailShapePath(shape.id)}
                            fill={isActive ? "#D8A7B1" : "#F4E1E0"}
                            stroke="#8C7A7B"
                            strokeOpacity="0.35"
                            strokeWidth="1"
                            transform="scale(0.82)"
                          />
                        </g>
                      </svg>
                      <span className="text-xs font-semibold text-[#4A4240]">
                        {shape.label}
                      </span>
                      <span className="mt-0.5 text-[10px] text-[#8C7A7B]">
                        {shape.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Accents & Finishes */}
            <div>
              <h3 className="font-serif text-xl font-medium text-[#4A4240]">
                3. Tambah Aksen &amp; Hiasan
              </h3>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {NAIL_ACCENTS.map((item) => {
                  const currentAccent =
                    selectedFinger === "all"
                      ? design.accent
                      : design.fingerAccents[selectedFinger] ?? design.accent;
                  const isActive = currentAccent === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectAccent(item.id)}
                      className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "border-[#C28A96] bg-[#F4E1E0]/65 shadow-sm"
                          : "border-[#D8A7B1]/20 bg-white/70 hover:border-[#D8A7B1]/60"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#4A4240]">
                          {item.label}
                        </span>
                        <span className="rounded-full bg-[#FAF7F5] px-2 py-0.5 text-[10px] font-medium text-[#C28A96]">
                          {item.badge}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[11px] leading-snug text-[#8C7A7B]">
                        {item.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Summary + Action Footer */}
            <div className="flex flex-col gap-4 rounded-2xl border border-[#D8A7B1]/30 bg-[#FAF7F5]/90 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8C7A7B]">
                  Racikan Desain Anda
                </p>
                <p className="mt-0.5 font-serif text-base font-medium text-[#4A4240]">
                  {design.shape} • {design.color.name} • {design.accent}
                </p>
                {hasPerFingerCustom && (
                  <p className="mt-0.5 text-xs text-[#C28A96]">
                    + Termasuk variasi custom per jari
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D8A7B1]/40 bg-white px-4 py-2.5 text-xs font-medium text-[#4A4240] transition-colors hover:bg-[#F4E1E0]/50 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={handleBookClick}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D8A7B1] to-[#C9939F] px-5 py-2.5 text-xs font-semibold text-white soft-shadow-button transition-all duration-300 hover:from-[#C28A96] hover:to-[#D8A7B1] sm:text-sm cursor-pointer"
                >
                  <CalendarHeart className="h-4 w-4" />
                  <span>Simpan Desain &amp; Booking</span>
                </motion.button>
              </div>
            </div>

            <AnimatePresence>
              {savedToast && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 rounded-xl bg-[#F4E1E0] px-4 py-2.5 text-xs font-medium text-[#4A4240]"
                >
                  <Sparkles className="h-4 w-4 text-[#C28A96]" />
                  <span>
                    Desain tersimpan otomatis ke formulir reservasi Anda!
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
