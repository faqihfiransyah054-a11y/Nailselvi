"use client";

import React from "react";

export function HeroEditorialArt() {
  return (
    <svg
      viewBox="0 0 440 550"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Editorial nail art Velvet and Blush"
    >
      <defs>
        <linearGradient id="heroBgGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBF6F3" />
          <stop offset="50%" stopColor="#F4E1E0" />
          <stop offset="100%" stopColor="#EAD0D3" />
        </linearGradient>
        <radialGradient id="heroSun" cx="30%" cy="22%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="heroSkin" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#F7DFD5" />
          <stop offset="65%" stopColor="#EBC6B7" />
          <stop offset="100%" stopColor="#DFB4A3" />
        </linearGradient>
        <linearGradient id="heroPearl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF9F8" />
          <stop offset="48%" stopColor="#F5D4DB" />
          <stop offset="100%" stopColor="#DFB0BB" />
        </linearGradient>
        <linearGradient id="silkFold" x1="0" y1="0" x2="1" y2="0.5">
          <stop offset="0%" stopColor="#FAF7F5" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#F0D8DA" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      <rect width="440" height="550" fill="url(#heroBgGrad)" />
      <rect width="440" height="550" fill="url(#heroSun)" />

      {/* Organic arch frame motif */}
      <path
        d="M 55 550 L 55 215 A 165 165 0 0 1 385 215 L 385 550 Z"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />

      {/* Draped soft silk cloth */}
      <path
        d="M -10 420 C 95 355, 195 450, 315 375 C 375 338, 415 355, 450 332 L 450 560 L -10 560 Z"
        fill="url(#silkFold)"
      />
      <path
        d="M -10 465 C 125 405, 220 485, 345 415 C 390 390, 425 400, 450 390"
        fill="none"
        stroke="#D8A7B1"
        strokeWidth="1.4"
        opacity="0.45"
      />

      {/* Minimalist pearl beads scattered on silk */}
      <g>
        <circle cx="88" cy="430" r="7" fill="#FFFDFB" />
        <circle cx="86" cy="428" r="2.2" fill="#FFFFFF" opacity="0.9" />
        <circle cx="110" cy="444" r="4.5" fill="#F9EFEA" />
        <circle cx="342" cy="410" r="6" fill="#FFFDFB" />
        <circle cx="340" cy="408" r="1.8" fill="#FFFFFF" opacity="0.9" />
      </g>

      {/* Graceful hand holding delicate ribbon curve */}
      <g transform="translate(65, 82)">
        <path
          d="M 105 470 L 114 295 C 108 265, 84 244, 65 224 C 54 211, 69 196, 84 210 L 122 242 L 124 134 C 124 117, 150 117, 150 135 L 153 224 L 166 106 C 168 89, 194 89, 194 108 L 192 224 L 210 126 C 213 109, 237 112, 236 130 L 227 234 L 250 165 C 255 149, 276 155, 271 173 L 245 292 L 230 470 Z"
          fill="url(#heroSkin)"
        />
        {/* Almond Pearl Nails */}
        {[
          { x: 69, y: 202, r: -38, sx: 0.9, sy: 0.9 },
          { x: 137, y: 118, r: -3, sx: 0.96, sy: 0.98 },
          { x: 180, y: 92, r: 1, sx: 1.02, sy: 1.04 },
          { x: 223, y: 112, r: 5, sx: 0.96, sy: 0.98 },
          { x: 262, y: 152, r: 15, sx: 0.84, sy: 0.86 },
        ].map((n, idx) => (
          <g
            key={idx}
            transform={`translate(${n.x}, ${n.y}) rotate(${n.r}) scale(${n.sx}, ${n.sy})`}
          >
            <path
              d="M -10 19 C -11 4, -7 -16, 0 -20 C 7 -16, 11 4, 10 19 C 5 23, -5 23, -10 19 Z"
              fill="url(#heroPearl)"
              stroke="#FFFFFF"
              strokeWidth="0.9"
            />
            <ellipse
              cx="-3"
              cy="-2"
              rx="2.3"
              ry="8.5"
              fill="#FFFFFF"
              opacity="0.72"
            />
          </g>
        ))}
      </g>

      {/* Subtle botanical sparkle */}
      <g fill="#FFFFFF" opacity="0.85">
        <path d="M 105 110 Q 108 122 120 125 Q 108 128 105 140 Q 102 128 90 125 Q 102 122 105 110 Z" />
        <path
          d="M 355 155 Q 357 163 365 165 Q 357 167 355 175 Q 353 167 345 165 Q 353 163 355 155 Z"
          opacity="0.7"
        />
      </g>
    </svg>
  );
}

export function LookbookArt({ itemId }: { itemId: string }) {
  switch (itemId) {
    case "lb-1":
      return (
        <LookbookBaseScene
          bgTop="#FBF3EE"
          bgBottom="#F3D6CC"
          nailFill="#F2C6B8"
          accentType="dewdrop"
          tipColor="#FFF9F5"
        />
      );
    case "lb-2":
      return (
        <LookbookBaseScene
          bgTop="#FCF9F6"
          bgBottom="#EDE3DF"
          nailFill="#FBF7F2"
          accentType="bridal"
          tipColor="#FFFFFF"
        />
      );
    case "lb-3":
      return (
        <LookbookBaseScene
          bgTop="#F7ECE9"
          bgBottom="#E7CFD3"
          nailFill="#E6CBBF"
          accentType="french"
          tipColor="#D8A7B1"
        />
      );
    case "lb-4":
      return (
        <LookbookBaseScene
          bgTop="#F4F5F0"
          bgBottom="#DEE5DA"
          nailFill="#BCC9B8"
          accentType="minimal"
          tipColor="#FAF7F5"
        />
      );
    case "lb-5":
      return (
        <LookbookBaseScene
          bgTop="#FAF2F5"
          bgBottom="#EBD2DA"
          nailFill="#F4D6DA"
          accentType="3d"
          tipColor="#FFFFFF"
        />
      );
    default:
      return (
        <LookbookBaseScene
          bgTop="#FAF4F2"
          bgBottom="#EED7DA"
          nailFill="#F4D6DA"
          accentType="pearl"
          tipColor="#FFFFFF"
        />
      );
  }
}

function LookbookBaseScene({
  bgTop,
  bgBottom,
  nailFill,
  accentType,
  tipColor,
}: {
  bgTop: string;
  bgBottom: string;
  nailFill: string;
  accentType: "dewdrop" | "bridal" | "french" | "minimal" | "3d" | "pearl";
  tipColor: string;
}) {
  const gradId = `lb-${accentType}`;
  return (
    <svg
      viewBox="0 0 360 440"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={bgTop} />
          <stop offset="100%" stopColor={bgBottom} />
        </linearGradient>
        <linearGradient id={`${gradId}-skin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F6DDD2" />
          <stop offset="100%" stopColor="#E4BDB0" />
        </linearGradient>
      </defs>
      <rect width="360" height="440" fill={`url(#${gradId})`} />
      {/* Soft circular studio backdrop prop */}
      <circle cx="285" cy="105" r="78" fill="#FFFFFF" opacity="0.32" />
      <circle cx="80" cy="340" r="95" fill="#FFFFFF" opacity="0.22" />

      {/* Trio of close-up manicured fingers */}
      {[
        { x: 96, y: 235, r: -14, h: 215 },
        { x: 180, y: 195, r: 0, h: 255 },
        { x: 262, y: 242, r: 13, h: 210 },
      ].map((f, idx) => (
        <g key={idx} transform={`translate(${f.x}, ${f.y}) rotate(${f.r})`}>
          {/* Finger */}
          <rect
            x="-27"
            y="0"
            width="54"
            height={f.h}
            rx="27"
            fill={`url(#${gradId}-skin)`}
          />
          {/* Nail bed */}
          <g transform="translate(0, 6)">
            <path
              d="M -19 34 C -20 8, -13 -24, 0 -32 C 13 -24, 20 8, 19 34 C 11 41, -11 41, -19 34 Z"
              fill={nailFill}
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
            {accentType === "french" && (
              <path
                d="M -16 -6 C -7 2, 7 2, 16 -6 C 12 -22, 5 -29, 0 -32 C -5 -29, -12 -22, -16 -6 Z"
                fill={tipColor}
              />
            )}
            {accentType === "bridal" && idx === 1 && (
              <g transform="translate(0, 5)">
                {[0, 72, 144, 216, 288].map((deg) => (
                  <ellipse
                    key={deg}
                    cx="0"
                    cy="-6"
                    rx="3.4"
                    ry="5.5"
                    fill="#FFFFFF"
                    opacity="0.95"
                    transform={`rotate(${deg})`}
                  />
                ))}
                <circle cx="0" cy="0" r="2.8" fill="#E8C991" />
              </g>
            )}
            {accentType === "dewdrop" && (
              <g>
                <ellipse
                  cx="4"
                  cy="-4"
                  rx="5.5"
                  ry="8"
                  fill="#FFFFFF"
                  opacity="0.48"
                />
                <circle cx="2" cy="-7" r="2" fill="#FFFFFF" opacity="0.9" />
              </g>
            )}
            {accentType === "minimal" && (
              <path
                d="M -12 18 Q 0 5 12 18"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.9"
              />
            )}
            {accentType === "3d" && (
              <g opacity="0.72">
                <path
                  d="M -12 -10 Q 0 -17 12 -10"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M -14 6 Q 0 -1 14 6"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </g>
            )}
            {/* Gloss reflection */}
            <ellipse
              cx="-6"
              cy="-2"
              rx="3.4"
              ry="15"
              fill="#FFFFFF"
              opacity="0.58"
            />
          </g>
        </g>
      ))}
    </svg>
  );
}

export function BeforeAfterArt({ variant }: { variant: "before" | "after" }) {
  const isAfter = variant === "after";
  return (
    <svg
      viewBox="0 0 640 420"
      className="h-full w-full select-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`ba-bg-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isAfter ? "#FAF5F3" : "#F3EFEA"} />
          <stop offset="100%" stopColor={isAfter ? "#F4E1E0" : "#E9E3DC"} />
        </linearGradient>
        <linearGradient id={`ba-skin-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F6DDD2" />
          <stop offset="100%" stopColor="#E4BDB0" />
        </linearGradient>
        <linearGradient id="ba-after-nail" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF9F8" />
          <stop offset="50%" stopColor="#F4D6DA" />
          <stop offset="100%" stopColor="#DFB3BE" />
        </linearGradient>
      </defs>

      <rect width="640" height="420" fill={`url(#ba-bg-${variant})`} />

      {/* Decorative studio cloth */}
      <path
        d="M 0 330 Q 220 290 420 340 T 640 315 L 640 420 L 0 420 Z"
        fill="#FFFFFF"
        opacity={isAfter ? "0.55" : "0.35"}
      />

      {/* Four centered fingers in identical pose */}
      {[
        { x: 165, y: 165, r: -7, h: 270 },
        { x: 265, y: 125, r: -2, h: 310 },
        { x: 375, y: 130, r: 2, h: 305 },
        { x: 475, y: 175, r: 8, h: 260 },
      ].map((f, idx) => (
        <g key={idx} transform={`translate(${f.x}, ${f.y}) rotate(${f.r})`}>
          <rect
            x="-32"
            y="0"
            width="64"
            height={f.h}
            rx="32"
            fill={`url(#ba-skin-${variant})`}
          />
          {!isAfter ? (
            /* BEFORE: Short, dry/uneven natural nails */
            <g transform="translate(0, 14)">
              <path
                d="M -20 22 L -20 4 C -20 -6, -12 -11, 0 -10 C 12 -9, 20 -5, 20 4 L 20 22 C 12 27, -12 27, -20 22 Z"
                fill="#EBD2C7"
                stroke="#C9A89B"
                strokeWidth="1.1"
              />
              {/* Uneven dry cuticle line */}
              <path
                d="M -18 22 Q -6 26 0 23 Q 8 27 18 22"
                fill="none"
                stroke="#C49A8B"
                strokeWidth="1.6"
                strokeDasharray="3 2"
              />
              {/* Slight natural ridges */}
              <line
                x1="-5"
                y1="-4"
                x2="-5"
                y2="16"
                stroke="#D9B9AC"
                strokeWidth="1"
              />
              <line
                x1="6"
                y1="-3"
                x2="6"
                y2="15"
                stroke="#D9B9AC"
                strokeWidth="1"
              />
            </g>
          ) : (
            /* AFTER: Russian manicure clean cuticle + glossy almond pearl gel extension */
            <g transform="translate(0, -10)">
              <path
                d="M -21 44 C -22 14, -14 -24, 0 -34 C 14 -24, 22 14, 21 44 C 12 51, -12 51, -21 44 Z"
                fill="url(#ba-after-nail)"
                stroke="#FFFFFF"
                strokeWidth="1.2"
              />
              {/* Clean Russian cuticle shadow */}
              <path
                d="M -19 44 C -10 50, 10 50, 19 44"
                fill="none"
                stroke="#D8A7B1"
                strokeWidth="1.2"
                opacity="0.6"
              />
              {/* Gloss reflection */}
              <ellipse
                cx="-6.5"
                cy="2"
                rx="3.8"
                ry="18"
                fill="#FFFFFF"
                opacity="0.72"
              />
              {idx === 2 && (
                <g transform="translate(3, 18)">
                  <circle cx="0" cy="0" r="2.4" fill="#FFFDFB" />
                  <circle cx="-5" cy="-4" r="1.4" fill="#FFFDFB" opacity="0.85" />
                </g>
              )}
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}
