"use client";

import React from "react";

// Continuous, seamless feminine hand path for Hero Editorial Art (440x550 viewBox)
const HERO_HAND_PATH = `
  M 176 550
  C 176 508, 173 476, 162 446
  C 150 414, 130 388, 120 356
  C 112 330, 105 302, 105 280
  C 105 266, 111 258, 119 258
  C 127 258, 133 266, 135 280
  C 138 298, 144 318, 153 330
  C 157 335, 161 332, 163 320
  C 165 302, 163 282, 162 262
  C 161 230, 161 192, 162 154
  C 162 138, 166 130, 173 130
  C 180 130, 184 138, 185 154
  C 187 188, 189 226, 193 254
  C 195 260, 200 260, 202 253
  C 204 222, 205 174, 207 136
  C 208 120, 212 112, 219 112
  C 226 112, 230 120, 231 136
  C 233 174, 234 222, 236 253
  C 238 260, 243 260, 245 254
  C 248 226, 251 184, 253 152
  C 254 136, 259 128, 265 128
  C 272 128, 276 136, 276 152
  C 277 186, 276 228, 277 262
  C 278 269, 283 270, 285 264
  C 289 238, 293 210, 296 192
  C 298 178, 303 172, 309 173
  C 315 174, 318 182, 317 196
  C 315 226, 311 262, 308 298
  C 305 348, 299 392, 284 430
  C 272 460, 267 498, 268 550
  Z
`;

// Continuous 3-finger close-up silhouette for Lookbook cards (360x440 viewBox)
const LOOKBOOK_FINGERS_PATH = `
  M 74 445
  C 77 380, 81 312, 85 248
  C 87 212, 91 188, 102 186
  C 113 184, 121 206, 125 242
  C 130 284, 134 322, 139 348
  C 141 356, 146 356, 148 346
  C 152 296, 155 224, 158 174
  C 160 144, 168 134, 180 134
  C 192 134, 200 144, 202 174
  C 205 224, 208 296, 212 346
  C 214 356, 219 356, 221 348
  C 226 322, 230 286, 235 246
  C 239 212, 247 190, 258 192
  C 269 194, 273 218, 275 254
  C 279 316, 283 382, 286 445
  Z
`;

// Continuous 4-finger dorsal view silhouette for Before/After comparison (640x420 viewBox)
const BEFORE_AFTER_HAND_PATH = `
  M 152 425
  C 154 374, 153 324, 151 278
  C 149 236, 150 200, 153 174
  C 155 156, 162 148, 173 148
  C 184 148, 191 156, 194 174
  C 198 214, 202 268, 209 306
  C 212 316, 220 316, 223 305
  C 228 260, 232 192, 235 142
  C 237 120, 246 110, 258 110
  C 270 110, 279 120, 281 142
  C 284 192, 287 260, 291 305
  C 294 316, 302 316, 305 306
  C 311 268, 316 216, 321 174
  C 323 154, 331 144, 343 144
  C 355 144, 362 154, 363 174
  C 365 218, 366 276, 369 318
  C 371 328, 379 329, 383 319
  C 390 284, 398 242, 405 216
  C 409 198, 417 190, 428 192
  C 439 194, 444 204, 443 224
  C 441 268, 437 324, 434 378
  L 432 425
  Z
`;

export function HeroEditorialArt() {
  const nails = [
    { nx: 120, ny: 274, angle: -11, sx: 0.72, sy: 0.74 },
    { nx: 173, ny: 144, angle: -2.2, sx: 0.74, sy: 0.8 },
    { nx: 219, ny: 127, angle: 0, sx: 0.78, sy: 0.86 },
    { nx: 265, ny: 143, angle: 2.2, sx: 0.73, sy: 0.8 },
    { nx: 306, ny: 186, angle: 6.2, sx: 0.64, sy: 0.7 },
  ];

  return (
    <svg
      viewBox="0 0 440 550"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Editorial nail art Viinails"
    >
      <defs>
        <clipPath id="heroHandClip">
          <path d={HERO_HAND_PATH} />
        </clipPath>
        <linearGradient id="heroBgGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBF6F3" />
          <stop offset="50%" stopColor="#F4E1E0" />
          <stop offset="100%" stopColor="#EAD0D3" />
        </linearGradient>
        <radialGradient id="heroSun" cx="30%" cy="22%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <filter id="heroHandShadow" x="-20%" y="-15%" width="140%" height="135%">
          <feDropShadow
            dx="0"
            dy="14"
            stdDeviation="15"
            floodColor="#8C675E"
            floodOpacity="0.16"
          />
        </filter>
        <filter id="heroSkinBlur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <linearGradient id="heroSkin" x1="0.2" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#FCE9DF" />
          <stop offset="52%" stopColor="#F3D4C5" />
          <stop offset="100%" stopColor="#E6BFAE" />
        </linearGradient>
        <radialGradient id="heroFlush" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E9B2A6" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#E9B2A6" stopOpacity="0" />
        </radialGradient>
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

      {/* Seamless Graceful Hand tilted softly */}
      <g transform="rotate(-5, 220, 320)">
        <g filter="url(#heroHandShadow)">
          <path d={HERO_HAND_PATH} fill="url(#heroSkin)" />
        </g>

        <g clipPath="url(#heroHandClip)">
          <path
            d={HERO_HAND_PATH}
            fill="none"
            stroke="#C99280"
            strokeWidth="11"
            opacity="0.26"
            filter="url(#heroSkinBlur)"
          />
          <g fill="#C88E7B" opacity="0.3" filter="url(#heroSkinBlur)">
            <ellipse cx="160" cy="322" rx="10" ry="16" />
            <ellipse cx="198" cy="256" rx="8" ry="18" />
            <ellipse cx="240" cy="256" rx="8" ry="18" />
            <ellipse cx="281" cy="268" rx="7.5" ry="16" />
          </g>
          {nails.map((n, idx) => (
            <circle key={idx} cx={n.nx} cy={n.ny + 3} r="20" fill="url(#heroFlush)" />
          ))}
        </g>

        {/* Embedded Almond Pearl Nails */}
        {nails.map((n, idx) => (
          <g
            key={idx}
            transform={`translate(${n.nx}, ${n.ny}) rotate(${n.angle}) scale(${n.sx}, ${n.sy})`}
          >
            <path
              d="M -10.5 15.5 C -6 21.5, 6 21.5, 10.5 15.5"
              fill="none"
              stroke="#D39B8B"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.48"
            />
            <path
              d="M -11 16 C -11.5 1, -7.5 -14, 0 -20 C 7.5 -14, 11.5 1, 11 16 C 6.5 20.5, -6.5 20.5, -11 16 Z"
              fill="url(#heroPearl)"
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="0.7"
            />
            <ellipse
              cx="-3.2"
              cy="-2"
              rx="2"
              ry="9.5"
              fill="#FFFFFF"
              opacity="0.72"
            />
          </g>
        ))}
      </g>

      {/* Draped soft silk cloth overlapping wrist */}
      <path
        d="M -10 432 C 95 375, 195 458, 315 392 C 375 360, 415 372, 450 352 L 450 560 L -10 560 Z"
        fill="url(#silkFold)"
      />
      <path
        d="M -10 472 C 125 415, 220 490, 345 426 C 390 402, 425 412, 450 402"
        fill="none"
        stroke="#D8A7B1"
        strokeWidth="1.4"
        opacity="0.45"
      />

      {/* Minimalist pearl beads scattered on silk */}
      <g>
        <circle cx="88" cy="438" r="6.5" fill="#FFFDFB" />
        <circle cx="86" cy="436" r="2" fill="#FFFFFF" opacity="0.9" />
        <circle cx="110" cy="452" r="4.2" fill="#F9EFEA" />
        <circle cx="348" cy="418" r="5.8" fill="#FFFDFB" />
        <circle cx="346" cy="416" r="1.8" fill="#FFFFFF" opacity="0.9" />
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
  const nailPositions = [
    { nx: 105, ny: 205, angle: -5, sx: 1.38, sy: 1.42 },
    { nx: 180, ny: 156, angle: 0, sx: 1.48, sy: 1.54 },
    { nx: 255, ny: 210, angle: 5, sx: 1.36, sy: 1.4 },
  ];

  return (
    <svg
      viewBox="0 0 360 440"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id={`${gradId}-clip`}>
          <path d={LOOKBOOK_FINGERS_PATH} />
        </clipPath>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={bgTop} />
          <stop offset="100%" stopColor={bgBottom} />
        </linearGradient>
        <linearGradient id={`${gradId}-skin`} x1="0.2" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#FCE9DF" />
          <stop offset="55%" stopColor="#F2D2C3" />
          <stop offset="100%" stopColor="#E4BCA9" />
        </linearGradient>
        <filter id={`${gradId}-blur`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id={`${gradId}-shadow`} x="-20%" y="-15%" width="140%" height="135%">
          <feDropShadow
            dx="0"
            dy="10"
            stdDeviation="12"
            floodColor="#8C675E"
            floodOpacity="0.16"
          />
        </filter>
      </defs>
      <rect width="360" height="440" fill={`url(#${gradId})`} />
      <circle cx="285" cy="105" r="78" fill="#FFFFFF" opacity="0.32" />
      <circle cx="80" cy="340" r="95" fill="#FFFFFF" opacity="0.22" />

      {/* Unified Seamless Close-Up Hand */}
      <g transform="rotate(-3, 180, 320)">
        <g filter={`url(#${gradId}-shadow)`}>
          <path d={LOOKBOOK_FINGERS_PATH} fill={`url(#${gradId}-skin)`} />
        </g>

        <g clipPath={`url(#${gradId}-clip)`}>
          <path
            d={LOOKBOOK_FINGERS_PATH}
            fill="none"
            stroke="#C99280"
            strokeWidth="12"
            opacity="0.26"
            filter={`url(#${gradId}-blur)`}
          />
          <g fill="#C88E7B" opacity="0.3" filter={`url(#${gradId}-blur)`}>
            <ellipse cx="143" cy="354" rx="10" ry="22" />
            <ellipse cx="217" cy="354" rx="10" ry="22" />
          </g>
        </g>

        {nailPositions.map((f, idx) => (
          <g
            key={idx}
            transform={`translate(${f.nx}, ${f.ny}) rotate(${f.angle}) scale(${f.sx}, ${f.sy})`}
          >
            <path
              d="M -10.5 15.5 C -6 21.5, 6 21.5, 10.5 15.5"
              fill="none"
              stroke="#D39B8B"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.46"
            />
            <path
              d="M -11 16 C -11.5 1, -7.5 -14, 0 -20 C 7.5 -14, 11.5 1, 11 16 C 6.5 20.5, -6.5 20.5, -11 16 Z"
              fill={nailFill}
              stroke="#FFFFFF"
              strokeOpacity="0.6"
              strokeWidth="0.7"
            />
            {accentType === "french" && (
              <path
                d="M -9.5 -3.5 C -4 0.5, 4 0.5, 9.5 -3.5 C 7.5 -12.5, 3.2 -17.5, 0 -20 C -3.2 -17.5, -7.5 -12.5, -9.5 -3.5 Z"
                fill={tipColor}
              />
            )}
            {accentType === "bridal" && idx === 1 && (
              <g transform="translate(0, 3)">
                {[0, 72, 144, 216, 288].map((deg) => (
                  <ellipse
                    key={deg}
                    cx="0"
                    cy="-3.6"
                    rx="1.9"
                    ry="3"
                    fill="#FFFFFF"
                    opacity="0.95"
                    transform={`rotate(${deg})`}
                  />
                ))}
                <circle cx="0" cy="0" r="1.6" fill="#E8C991" />
              </g>
            )}
            {accentType === "dewdrop" && (
              <g>
                <ellipse
                  cx="2.5"
                  cy="-3"
                  rx="3"
                  ry="4.5"
                  fill="#FFFFFF"
                  opacity="0.48"
                />
                <circle cx="1.2" cy="-5" r="1.15" fill="#FFFFFF" opacity="0.92" />
              </g>
            )}
            {accentType === "minimal" && (
              <path
                d="M -6.8 10 Q 0 2 6.8 10"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.35"
                strokeLinecap="round"
                opacity="0.9"
              />
            )}
            {accentType === "3d" && (
              <g opacity="0.72">
                <path
                  d="M -7 -6.5 Q 0 -10.5 7 -6.5"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <path
                  d="M -8 4 Q 0 -0.5 8 4"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </g>
            )}
            <ellipse
              cx="-3.5"
              cy="-2"
              rx="1.9"
              ry="9.2"
              fill="#FFFFFF"
              opacity="0.58"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function BeforeAfterArt({ variant }: { variant: "before" | "after" }) {
  const isAfter = variant === "after";
  const nails = [
    { nx: 173, ny: 168, angle: -2.5, sx: 1.32, sy: 1.36 },
    { nx: 258, ny: 132, angle: 0, sx: 1.4, sy: 1.48 },
    { nx: 343, ny: 166, angle: 2, sx: 1.32, sy: 1.36 },
    { nx: 424, ny: 212, angle: 5, sx: 1.15, sy: 1.2 },
  ];

  return (
    <svg
      viewBox="0 0 640 420"
      className="h-full w-full select-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id={`ba-clip-${variant}`}>
          <path d={BEFORE_AFTER_HAND_PATH} />
        </clipPath>
        <linearGradient id={`ba-bg-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isAfter ? "#FAF5F3" : "#F3EFEA"} />
          <stop offset="100%" stopColor={isAfter ? "#F4E1E0" : "#E9E3DC"} />
        </linearGradient>
        <linearGradient id={`ba-skin-${variant}`} x1="0.2" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#FCE9DF" />
          <stop offset="55%" stopColor="#F2D2C3" />
          <stop offset="100%" stopColor="#E4BCA9" />
        </linearGradient>
        <linearGradient id="ba-after-nail" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF9F8" />
          <stop offset="50%" stopColor="#F4D6DA" />
          <stop offset="100%" stopColor="#DFB3BE" />
        </linearGradient>
        <filter id={`ba-blur-${variant}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id={`ba-shadow-${variant}`} x="-20%" y="-15%" width="140%" height="135%">
          <feDropShadow
            dx="0"
            dy="12"
            stdDeviation="13"
            floodColor="#8C675E"
            floodOpacity="0.16"
          />
        </filter>
      </defs>

      <rect width="640" height="420" fill={`url(#ba-bg-${variant})`} />

      <path
        d="M 0 330 Q 220 290 420 340 T 640 315 L 640 420 L 0 420 Z"
        fill="#FFFFFF"
        opacity={isAfter ? "0.55" : "0.35"}
      />

      <g transform="translate(26, 0) rotate(-3, 300, 320)">
        <g filter={`url(#ba-shadow-${variant})`}>
          <path d={BEFORE_AFTER_HAND_PATH} fill={`url(#ba-skin-${variant})`} />
        </g>

        <g clipPath={`url(#ba-clip-${variant})`}>
          <path
            d={BEFORE_AFTER_HAND_PATH}
            fill="none"
            stroke="#C99280"
            strokeWidth="12"
            opacity="0.26"
            filter={`url(#ba-blur-${variant})`}
          />
          <g fill="#C88E7B" opacity="0.3" filter={`url(#ba-blur-${variant})`}>
            <ellipse cx="216" cy="312" rx="10" ry="20" />
            <ellipse cx="298" cy="312" rx="10" ry="20" />
            <ellipse cx="376" cy="322" rx="9" ry="18" />
          </g>
        </g>

        {nails.map((f, idx) => (
          <g
            key={idx}
            transform={`translate(${f.nx}, ${f.ny}) rotate(${f.angle}) scale(${f.sx}, ${f.sy})`}
          >
            {!isAfter ? (
              <g transform="translate(0, 6)">
                <path
                  d="M -10 12 L -10 1 C -10 -5, -6 -8, 0 -7.5 C 6 -7, 10 -4.5, 10 1 L 10 12 C 6 15, -6 15, -10 12 Z"
                  fill="#EBD2C7"
                  stroke="#C9A89B"
                  strokeWidth="0.9"
                />
                <path
                  d="M -9.5 12 Q -3 15 0 13 Q 4 15.5 9.5 12"
                  fill="none"
                  stroke="#C49A8B"
                  strokeWidth="1.2"
                  strokeDasharray="2 1.5"
                />
                <line
                  x1="-3"
                  y1="-3"
                  x2="-3"
                  y2="9"
                  stroke="#D9B9AC"
                  strokeWidth="0.8"
                />
                <line
                  x1="3.5"
                  y1="-2"
                  x2="3.5"
                  y2="8"
                  stroke="#D9B9AC"
                  strokeWidth="0.8"
                />
              </g>
            ) : (
              <g transform="translate(0, -3)">
                <path
                  d="M -10.5 15.5 C -6 21.5, 6 21.5, 10.5 15.5"
                  fill="none"
                  stroke="#D39B8B"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity="0.48"
                />
                <path
                  d="M -11 16 C -11.5 1, -7.5 -14, 0 -20 C 7.5 -14, 11.5 1, 11 16 C 6.5 20.5, -6.5 20.5, -11 16 Z"
                  fill="url(#ba-after-nail)"
                  stroke="#FFFFFF"
                  strokeOpacity="0.65"
                  strokeWidth="0.7"
                />
                <ellipse
                  cx="-3.2"
                  cy="-2"
                  rx="2"
                  ry="9.5"
                  fill="#FFFFFF"
                  opacity="0.72"
                />
                {idx === 2 && (
                  <g transform="translate(2, 6)">
                    <circle cx="0" cy="0" r="1.4" fill="#FFFDFB" />
                    <circle cx="-3" cy="-2.5" r="0.9" fill="#FFFDFB" opacity="0.85" />
                  </g>
                )}
              </g>
            )}
          </g>
        ))}
      </g>
    </svg>
  );
}
