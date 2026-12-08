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

// Single continuous outer contour of a relaxed, graceful feminine hand (420x520)
const UNIFIED_HAND_PATH = `
  M 164 520
  C 164 478, 161 446, 150 416
  C 138 384, 118 358, 108 326
  C 100 300, 93 272, 93 250
  C 93 236, 99 228, 107 228
  C 115 228, 121 236, 123 250
  C 126 268, 132 288, 141 300
  C 145 305, 149 302, 151 290
  C 153 272, 151 252, 150 232
  C 149 200, 149 162, 150 124
  C 150 108, 154 100, 161 100
  C 168 100, 172 108, 173 124
  C 175 158, 177 196, 181 224
  C 183 230, 188 230, 190 223
  C 192 192, 193 144, 195 106
  C 196 90, 200 82, 207 82
  C 214 82, 218 90, 219 106
  C 221 144, 222 192, 224 223
  C 226 230, 231 230, 233 224
  C 236 196, 239 154, 241 122
  C 242 106, 247 98, 253 98
  C 260 98, 264 106, 264 122
  C 265 156, 264 198, 265 232
  C 266 239, 271 240, 273 234
  C 277 208, 281 180, 284 162
  C 286 148, 291 142, 297 143
  C 303 144, 306 152, 305 166
  C 303 196, 299 232, 296 268
  C 293 318, 287 362, 272 400
  C 260 430, 255 468, 256 520
  Z
`;

interface NailAnchor {
  nx: number;
  ny: number;
  angle: number;
  sx: number;
  sy: number;
}

// Nail bed anchors aligned cleanly inside each rounded fingertip of UNIFIED_HAND_PATH
const NAIL_ANCHORS: NailAnchor[] = [
  // 0: Ibu Jari (Thumb)
  { nx: 108, ny: 244, angle: -11, sx: 0.72, sy: 0.74 },
  // 1: Telunjuk (Index)
  { nx: 161, ny: 114, angle: -2.2, sx: 0.74, sy: 0.8 },
  // 2: Tengah (Middle)
  { nx: 207, ny: 97, angle: 0, sx: 0.78, sy: 0.86 },
  // 3: Manis (Ring)
  { nx: 253, ny: 113, angle: 2.2, sx: 0.73, sy: 0.8 },
  // 4: Kelingking (Pinky)
  { nx: 294, ny: 156, angle: 6.2, sx: 0.64, sy: 0.7 },
];

function getNailShapePath(shape: NailShape): string {
  switch (shape) {
    case "Almond":
      return "M -11 16 C -11.5 1, -7.5 -14, 0 -20 C 7.5 -14, 11.5 1, 11 16 C 6.5 20.5, -6.5 20.5, -11 16 Z";
    case "Coffin":
      return "M -11 16 L -9.5 -6 L -6 -19.5 L 6 -19.5 L 9.5 -6 L 11 16 C 6.5 20.5, -6.5 20.5, -11 16 Z";
    case "Square":
      return "M -11 16 L -11 -16 Q -11 -18.5 -8 -18.5 L 8 -18.5 Q 11 -18.5 11 -16 L 11 16 C 6.5 20.5, -6.5 20.5, -11 16 Z";
    case "Stiletto":
      return "M -11 16 C -11 2, -6 -12, 0 -23.5 C 6 -12, 11 2, 11 16 C 6.5 20.5, -6.5 20.5, -11 16 Z";
    case "Round":
      return "M -11 16 L -11 -4 C -11 -14, -6 -17, 0 -17 C 6 -17, 11 -14, 11 -4 L 11 16 C 6.5 20.5, -6.5 20.5, -11 16 Z";
  }
}

function getFrenchTipPath(shape: NailShape): string {
  switch (shape) {
    case "Almond":
      return "M -9.5 -3.5 C -4 0.5, 4 0.5, 9.5 -3.5 C 7.5 -12.5, 3.2 -17.5, 0 -20 C -3.2 -17.5, -7.5 -12.5, -9.5 -3.5 Z";
    case "Coffin":
      return "M -9.5 -6.5 C -4 -2.5, 4 -2.5, 9.5 -6.5 L 6 -19.5 L -6 -19.5 Z";
    case "Square":
      return "M -11 -8 C -4.8 -4.5, 4.8 -4.5, 11 -8 L 11 -16 Q 11 -18.5 8 -18.5 L -8 -18.5 Q -11 -18.5 -11 -16 Z";
    case "Stiletto":
      return "M -8.5 -2.5 C -3.5 1.5, 3.5 1.5, 8.5 -2.5 C 5 -12.5, 1.8 -19, 0 -23.5 C -1.8 -19, -5 -12.5, -8.5 -2.5 Z";
    case "Round":
      return "M -11 -5.5 C -4.8 -2, 4.8 -2, 11 -5.5 C 11 -14, 6 -17, 0 -17 C -6 -17, -11 -14, -11 -5.5 Z";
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
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8A7B1]/15 pb-4">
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
              <div className="relative w-full max-w-[370px] rounded-[20px] bg-gradient-to-b from-[#FAF7F5] to-[#F4E1E0]/45 p-2">
                <svg
                  viewBox="0 0 420 520"
                  className="h-auto w-full select-none"
                  role="img"
                  aria-label="Ilustrasi Tangan Virtual Nail Customizer"
                >
                  <defs>
                    <clipPath id="unifiedHandClip">
                      <path d={UNIFIED_HAND_PATH} />
                    </clipPath>

                    {/* Soft outer shadow only around the seamless hand silhouette */}
                    <filter
                      id="handOuterShadow"
                      x="-20%"
                      y="-15%"
                      width="140%"
                      height="135%"
                    >
                      <feDropShadow
                        dx="0"
                        dy="14"
                        stdDeviation="15"
                        floodColor="#8C675E"
                        floodOpacity="0.16"
                      />
                    </filter>

                    {/* Soft blur for organic subsurface shading inside the hand */}
                    <filter id="skinBlur" x="-30%" y="-30%" width="160%" height="160%">
                      <feGaussianBlur stdDeviation="8" />
                    </filter>

                    {/* Warm natural ivory-peach skin base */}
                    <linearGradient
                      id="skinBaseGrad"
                      x1="0.2"
                      y1="0"
                      x2="0.85"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#FCE9DF" />
                      <stop offset="52%" stopColor="#F3D4C5" />
                      <stop offset="100%" stopColor="#E6BFAE" />
                    </linearGradient>

                    {/* Subtle radial flush at fingertips & knuckles */}
                    <radialGradient id="rosyFlush" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#E9B2A6" stopOpacity="0.42" />
                      <stop offset="100%" stopColor="#E9B2A6" stopOpacity="0" />
                    </radialGradient>

                    {/* Soft dorsal palm highlight */}
                    <radialGradient id="dorsalGlow" cx="48%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FFF5EE" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#FFF5EE" stopOpacity="0" />
                    </radialGradient>

                    {/* Pearl chrome iridescent sheen */}
                    <linearGradient id="pearlSheen" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
                      <stop offset="35%" stopColor="#FCEEF2" stopOpacity="0.35" />
                      <stop offset="70%" stopColor="#F4D4E0" stopOpacity="0.48" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.6" />
                    </linearGradient>

                    {/* Gloss highlight */}
                    <linearGradient id="glossShine" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Soft studio aura circle */}
                  <circle
                    cx="208"
                    cy="258"
                    r="175"
                    fill="#F4E1E0"
                    opacity="0.36"
                  />

                  {/* Slight natural resting tilt (~4 deg) for an effortless editorial pose */}
                  <g transform="rotate(-4, 210, 320)">
                    {/* Seamless Unified Hand Silhouette */}
                    <g filter="url(#handOuterShadow)">
                      <path d={UNIFIED_HAND_PATH} fill="url(#skinBaseGrad)" />
                    </g>

                    {/* Organic Subsurface Shading & Dimension Clipped Inside Hand */}
                    <g clipPath="url(#unifiedHandClip)">
                      {/* Soft light across back of palm */}
                      <ellipse
                        cx="212"
                        cy="325"
                        rx="68"
                        ry="82"
                        fill="url(#dorsalGlow)"
                      />

                      {/* Subtle edge shadow around outer contour for 3D roundness */}
                      <path
                        d={UNIFIED_HAND_PATH}
                        fill="none"
                        stroke="#C99280"
                        strokeWidth="11"
                        opacity="0.28"
                        filter="url(#skinBlur)"
                      />

                      {/* Soft blurred depth shadows in finger web valleys */}
                      <g
                        fill="#C88E7B"
                        opacity="0.32"
                        filter="url(#skinBlur)"
                      >
                        <ellipse cx="148" cy="292" rx="10" ry="16" />
                        <ellipse cx="186" cy="226" rx="8" ry="18" />
                        <ellipse cx="228" cy="226" rx="8" ry="18" />
                        <ellipse cx="269" cy="238" rx="7.5" ry="16" />
                      </g>

                      {/* Gentle rosy-peach warmth on fingertips & knuckles */}
                      <g>
                        <circle cx="108" cy="245" r="22" fill="url(#rosyFlush)" />
                        <circle cx="161" cy="118" r="20" fill="url(#rosyFlush)" />
                        <circle cx="207" cy="100" r="21" fill="url(#rosyFlush)" />
                        <circle cx="253" cy="116" r="20" fill="url(#rosyFlush)" />
                        <circle cx="294" cy="160" r="18" fill="url(#rosyFlush)" />
                        {/* Subtle MCP knuckle warmth */}
                        <ellipse
                          cx="218"
                          cy="245"
                          rx="65"
                          ry="18"
                          fill="url(#rosyFlush)"
                          opacity="0.7"
                        />
                      </g>

                      {/* Ultra-subtle anatomical joint crease lines */}
                      <g
                        fill="none"
                        stroke="#C8917F"
                        strokeWidth="0.95"
                        strokeLinecap="round"
                        opacity="0.26"
                      >
                        <path d="M 103 272 Q 110 270 117 272" />
                        <path d="M 155 182 Q 162 180 169 182" />
                        <path d="M 156 146 Q 161 144.5 167 146" />
                        <path d="M 200 172 Q 207 170 214 172" />
                        <path d="M 201 134 Q 207 132.5 213 134" />
                        <path d="M 245 180 Q 252 178 259 180" />
                        <path d="M 247 144 Q 252 142.5 258 144" />
                        <path d="M 284 202 Q 290 200 296 202" />
                        <path d="M 288 176 Q 293 175 298 176" />
                      </g>
                    </g>

                    {/* 5 Interactive Nails Seated Naturally in Fingertips */}
                    {NAIL_ANCHORS.map((anchor, idx) => {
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
                          transform={`translate(${anchor.nx}, ${anchor.ny}) rotate(${anchor.angle}) scale(${anchor.sx}, ${anchor.sy})`}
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
                              strokeWidth="3.8"
                              opacity="0.72"
                              transform="scale(1.16)"
                            />
                          )}

                          {/* Soft, delicate cuticle fold shadow */}
                          <path
                            d="M -10.5 15.5 C -6 21.5, 6 21.5, 10.5 15.5"
                            fill="none"
                            stroke="#D39B8B"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            opacity="0.48"
                          />

                          {/* Subtle side nail bed shadow */}
                          <path
                            d={nailPath}
                            fill="#C99180"
                            opacity="0.2"
                            transform="translate(0, 1.1)"
                          />

                          {/* Base Nail Polish */}
                          <path
                            d={nailPath}
                            fill={nailColor}
                            stroke="#E4B8AA"
                            strokeOpacity="0.4"
                            strokeWidth="0.65"
                            className="transition-all duration-300"
                          />

                          {/* Clipped Accents Layer */}
                          <g clipPath={`url(#${clipId})`}>
                            {/* Accent: Chrome / Pearl */}
                            {nailAccent === "Chrome / Pearl" && (
                              <>
                                <rect
                                  x="-18"
                                  y="-32"
                                  width="36"
                                  height="64"
                                  fill="url(#pearlSheen)"
                                />
                                <ellipse
                                  cx="-2.5"
                                  cy="-3"
                                  rx="5"
                                  ry="12"
                                  fill="#FFFFFF"
                                  opacity="0.46"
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
                                  x="-14"
                                  y="-28"
                                  width="28"
                                  height="23"
                                  fill="#FFFFFF"
                                  opacity="0.2"
                                />
                                {[
                                  [-5, -13, 1.15, "#FFFDF9"],
                                  [3.5, -15, 1.05, "#F9E3C6"],
                                  [0, -8.5, 1.3, "#FFFFFF"],
                                  [-5.5, -3.5, 0.95, "#F4D5DF"],
                                  [4.8, -5.5, 1.2, "#FFFDF9"],
                                  [-1.5, 1, 0.85, "#F9E3C6"],
                                  [3.8, 4, 1.05, "#FFFFFF"],
                                  [-3.8, 7.5, 0.8, "#FFFFFF"],
                                  [1.5, 11.5, 0.95, "#F9E3C6"],
                                ].map(([gx, gy, gr, gc], gIdx) => (
                                  <circle
                                    key={gIdx}
                                    cx={gx as number}
                                    cy={gy as number}
                                    r={gr as number}
                                    fill={gc as string}
                                    opacity="0.92"
                                  />
                                ))}
                              </g>
                            )}

                            {/* Accent: Minimalist Flower */}
                            {nailAccent === "Minimalist Flower" && (
                              <g transform="translate(1.5, 2)">
                                {[0, 72, 144, 216, 288].map((deg) => (
                                  <ellipse
                                    key={deg}
                                    cx="0"
                                    cy="-3.6"
                                    rx="1.9"
                                    ry="3"
                                    fill="#FFFDFB"
                                    opacity="0.94"
                                    transform={`rotate(${deg})`}
                                  />
                                ))}
                                <circle cx="0" cy="0" r="1.7" fill="#E6C280" />
                                <circle
                                  cx="-5.2"
                                  cy="-7.5"
                                  r="1.15"
                                  fill="#FFFDFB"
                                  opacity="0.85"
                                />
                              </g>
                            )}

                            {/* Subtle lunula near cuticle */}
                            <ellipse
                              cx="0"
                              cy="15.5"
                              rx="6.5"
                              ry="4"
                              fill="#FFFFFF"
                              opacity="0.24"
                            />

                            {/* Specular Gloss Reflection on every nail */}
                            <ellipse
                              cx="-3.8"
                              cy="-2"
                              rx="2"
                              ry="10.5"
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
                  </g>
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
