import Image from 'next/image';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HeroKeyVisualProps {
  className?: string;
}

function CrystalGem({
  className,
  idSuffix,
}: {
  className?: string;
  idSuffix: string;
}) {
  return (
    <svg
      viewBox="0 0 64 76"
      fill="none"
      aria-hidden="true"
      className={cn('drop-shadow-[0_8px_18px_rgba(34,211,238,0.45)]', className)}
    >
      <defs>
        <linearGradient id={`gem-left-${idSuffix}`} x1="8" y1="8" x2="32" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="55%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id={`gem-right-${idSuffix}`} x1="32" y1="8" x2="56" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E879F9" />
          <stop offset="55%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>
        <linearGradient id={`gem-core-${idSuffix}`} x1="32" y1="14" x2="32" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#A5F3FC" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#C084FC" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <polygon points="32,4 54,24 46,58 32,72 18,58 10,24" fill={`url(#gem-left-${idSuffix})`} />
      <polygon points="32,4 54,24 46,58 32,72" fill={`url(#gem-right-${idSuffix})`} />
      <polygon points="32,14 44,27 39,53 32,62 25,53 20,27" fill={`url(#gem-core-${idSuffix})`} />
      <path d="M32 4V72M10 24L32 32L54 24M18 58L32 48L46 58" stroke="white" strokeOpacity="0.45" strokeWidth="1.2" />
    </svg>
  );
}

function DigitalCoin({
  className,
  idSuffix,
}: {
  className?: string;
  idSuffix: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn('drop-shadow-[0_10px_20px_rgba(99,102,241,0.45)]', className)}
    >
      <defs>
        <linearGradient id={`coin-rim-${idSuffix}`} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="50%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#C026D3" />
        </linearGradient>
        <linearGradient id={`coin-face-${idSuffix}`} x1="14" y1="12" x2="50" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="55%" stopColor="#312E81" />
          <stop offset="100%" stopColor="#164E63" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="34" r="26" fill="#312E81" fillOpacity="0.65" />
      <circle cx="32" cy="30" r="26" fill={`url(#coin-rim-${idSuffix})`} />
      <circle cx="32" cy="30" r="21" fill={`url(#coin-face-${idSuffix})`} stroke="white" strokeOpacity="0.3" strokeWidth="1.2" />
      <polygon points="32,17 42,30 32,43 22,30" fill={`url(#coin-rim-${idSuffix})`} />
      <polygon points="32,20 38,30 32,40 26,30" fill="white" fillOpacity="0.35" />
    </svg>
  );
}

function FloatingController({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 140"
      fill="none"
      aria-hidden="true"
      className={cn(
        'drop-shadow-[0_18px_28px_rgba(2,6,23,0.9)] filter',
        className
      )}
    >
      <defs>
        <linearGradient id="ctrl-body" x1="25" y1="18" x2="175" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="45%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="ctrl-grip" x1="20" y1="45" x2="180" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#475569" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#020617" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="ctrl-touchpad" x1="74" y1="26" x2="126" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#C084FC" />
        </linearGradient>
        <linearGradient id="ctrl-rim" x1="30" y1="20" x2="170" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#A78BFA" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#E879F9" stopOpacity="0.8" />
        </linearGradient>
      </defs>

      {/* Subtle shadow under controller */}
      <ellipse cx="100" cy="126" rx="68" ry="10" fill="#020617" fillOpacity="0.65" />

      {/* Controller main silhouette */}
      <path
        d="M58 24 H142 C164 24 180 42 184 74 C187 96 179 116 164 118 C152 120 142 108 134 94 H66 C58 108 48 120 36 118 C21 116 13 96 16 74 C20 42 36 24 58 24 Z"
        fill="url(#ctrl-body)"
        stroke="url(#ctrl-rim)"
        strokeWidth="2"
      />

      {/* Inner grip shading */}
      <path
        d="M58 28 H142 C161 28 175 45 178 74 C180 93 174 110 162 112 C152 113 144 102 136 89 H64 C56 102 48 113 38 112 C26 110 20 93 22 74 C25 45 39 28 58 28 Z"
        fill="url(#ctrl-grip)"
      />

      {/* Glowing Center Touchpad */}
      <rect
        x="75"
        y="30"
        width="50"
        height="30"
        rx="7"
        fill="url(#ctrl-touchpad)"
        stroke="#E0F2FE"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      <rect x="78" y="33" width="44" height="24" rx="5" fill="#0F172A" fillOpacity="0.22" />

      {/* D-Pad (Left) */}
      <g transform="translate(36, 46)">
        <circle cx="16" cy="16" r="15" fill="#0F172A" fillOpacity="0.6" stroke="#334155" strokeWidth="1" />
        <path
          d="M12 5 H20 V12 H27 V20 H20 V27 H12 V20 H5 V12 H12 Z"
          fill="#64748B"
          stroke="#94A3B8"
          strokeWidth="0.8"
        />
      </g>

      {/* Analog Sticks */}
      <g>
        <circle cx="72" cy="79" r="13" fill="#090D16" stroke="#334155" strokeWidth="1.5" />
        <circle cx="72" cy="78" r="9.5" fill="#334155" />
        <circle cx="70" cy="76" r="4" fill="#64748B" fillOpacity="0.55" />

        <circle cx="128" cy="79" r="13" fill="#090D16" stroke="#334155" strokeWidth="1.5" />
        <circle cx="128" cy="78" r="9.5" fill="#334155" />
        <circle cx="126" cy="76" r="4" fill="#64748B" fillOpacity="0.55" />
      </g>

      {/* Action Buttons (Right) */}
      <g>
        <circle cx="148" cy="46" r="5" fill="#38BDF8" />
        <circle cx="160" cy="57" r="5" fill="#F472B6" />
        <circle cx="136" cy="57" r="5" fill="#A78BFA" />
        <circle cx="148" cy="68" r="5" fill="#34D399" />
      </g>

      {/* Home button */}
      <circle cx="100" cy="74" r="4.5" fill="#1E293B" stroke="#38BDF8" strokeOpacity="0.7" strokeWidth="1.2" />
    </svg>
  );
}

function TopUpVoucher({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 132 76"
      fill="none"
      aria-hidden="true"
      className={cn('drop-shadow-[0_14px_26px_rgba(139,92,246,0.45)]', className)}
    >
      <defs>
        <linearGradient id="voucher-bg" x1="6" y1="6" x2="126" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="48%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#C026D3" />
        </linearGradient>
        <linearGradient id="voucher-sheen" x1="12" y1="8" x2="90" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Ticket body with side notches */}
      <path
        d="M16 8 H116 C121.5 8 126 12.5 126 18 V29 C121 29 117 33 117 38 C117 43 121 47 126 47 V58 C126 63.5 121.5 68 116 68 H16 C10.5 68 6 63.5 6 58 V47 C11 47 15 43 15 38 C15 33 11 29 6 29 V18 C6 12.5 10.5 8 16 8 Z"
        fill="url(#voucher-bg)"
        stroke="white"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      {/* Specular glare */}
      <path
        d="M16 10 H88 L42 66 H16 C11.5 66 8 62.5 8 58 V48 C13.5 47 17 42.8 17 38 C17 33.2 13.5 29 8 28 V18 C8 13.5 11.5 10 16 10 Z"
        fill="url(#voucher-sheen)"
      />
      {/* Perforation line */}
      <line x1="92" y1="14" x2="92" y2="62" stroke="white" strokeOpacity="0.45" strokeWidth="1.8" strokeDasharray="4 4" />
      {/* Center emblem */}
      <path d="M36 27 L52 46 L52 54 L36 35 Z" fill="white" fillOpacity="0.92" />
      <path d="M68 27 L56 42 L61 48 L68 39 Z" fill="white" fillOpacity="0.92" />
    </svg>
  );
}

export function HeroKeyVisual({ className }: HeroKeyVisualProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative mx-auto flex h-77.5 w-full max-w-85 items-center justify-center select-none sm:h-95 sm:max-w-107.5 lg:h-107.5 lg:max-w-122.5',
        className
      )}
    >
      {/* Stage */}
      <div className="relative h-full w-full">
        {/* Square Game Card 1 (Mobile Legends) */}
        <div className="hero-float-slow absolute top-4 left-[15%] z-10 w-31 sm:top-5 sm:left-[15%] sm:w-38.5 lg:w-43">
          <div className="overflow-hidden rounded-2xl border border-cyan-300/35 bg-surface-elevated p-1.5 shadow-lg -rotate-6">
            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-900">
              <Image
                src="/images/games/mobile-legends.webp"
                alt=""
                fill
                sizes="(max-width: 640px) 260px, 344px"
                unoptimized
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* Square Game Card 2 (PUBG Mobile) */}
        <div className="hero-float-reverse absolute top-6 right-[15%] z-10 w-31 sm:top-7 sm:right-[15%] sm:w-38.5 lg:w-43">
          <div className="overflow-hidden rounded-2xl border border-amber-300/30 bg-surface-elevated p-1.5 shadow-lg rotate-6">
            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-900">
              <Image
                src="/images/games/pubg-mobile.webp"
                alt=""
                fill
                sizes="(max-width: 640px) 260px, 344px"
                unoptimized
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* Square Game Card 3 (Free Fire) */}
        <div className="hero-float-medium absolute top-28 left-[16%] z-20 w-31 sm:top-35 sm:left-[16%] sm:w-39 lg:top-39.5 lg:w-43.5">
          <div className="overflow-hidden rounded-2xl border border-orange-300/35 bg-surface-elevated p-1.5 shadow-xl -rotate-3">
            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-900">
              <Image
                src="/images/games/free-fire.webp"
                alt=""
                fill
                sizes="(max-width: 640px) 260px, 348px"
                unoptimized
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* Floating Mini Checkout Card (Bottom Right) */}
        <div className="hero-float-reverse absolute right-6 bottom-3 z-10 w-31 sm:right-8 sm:bottom-5 sm:w-39 lg:w-43">
          <div className="rounded-2xl border border-indigo-400/25 bg-surface p-2.5 shadow-lg rotate-6 sm:p-3.5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 rounded-lg border border-border/80 bg-background/70 px-2.5 py-1.5">
                <span className="h-2 w-12 rounded-full bg-slate-700" />
                <span className="text-[10px] font-bold text-emerald-400 sm:text-xs">IDR</span>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-lg border border-border/80 bg-background/70 px-2.5 py-1.5">
                <span className="h-2 w-16 rounded-full bg-slate-700/80" />
                <span className="h-2.5 w-2.5 rounded-full border border-slate-500" />
              </div>
              <div className="flex h-6 items-center justify-center rounded-lg bg-linear-to-r from-indigo-500 via-violet-500 to-purple-500 sm:h-7">
                <Check className="h-3.5 w-3.5 text-white" strokeWidth={2.75} />
              </div>
              <p className="text-center text-[9px] font-medium text-slate-400 sm:text-[10px]">
                Validasi Aman &amp; Terpantau
              </p>
            </div>
          </div>
        </div>

        {/* Square Game Card 4 (Valorant) */}
        <div className="hero-float-slow absolute top-25.5 right-[16%] z-20 w-31.5 sm:top-32 sm:right-[16%] sm:w-39.5 lg:top-36.5 lg:w-44">
          <div className="overflow-hidden rounded-2xl border border-violet-300/40 bg-surface-elevated p-1.5 shadow-xl rotate-3">
            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-900">
              <Image
                src="/images/games/valorant.webp"
                alt=""
                fill
                sizes="(max-width: 640px) 260px, 352px"
                unoptimized
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* Floating 3D Voucher / Top-Up Ticket (Top Right) */}
        <div className="hero-float-slow absolute top-1 right-4 z-30 w-20 sm:top-2 sm:right-6 sm:w-24 lg:w-28 [animation-delay:0.6s]">
          <TopUpVoucher className="w-full rotate-12" />
        </div>

        {/* Floating 3D Controller (Bottom Left Foreground) */}
        <div className="hero-float-medium absolute bottom-2 left-4 z-30 w-32 sm:bottom-3 sm:left-6 sm:w-40 lg:w-44 [animation-delay:0.35s]">
          <FloatingController className="w-full -rotate-12" />
        </div>

        {/* Floating 3D Crystals & Coins */}
        <div className="hero-float-reverse absolute -top-1 left-1/2 z-30 w-8 -translate-x-1/2 sm:w-10 [animation-delay:0.2s]">
          <CrystalGem idSuffix="top" className="w-full rotate-12" />
        </div>

        <div className="hero-float-slow absolute bottom-1 left-[44%] z-30 w-7 sm:bottom-2 sm:w-9 [animation-delay:1.1s]">
          <CrystalGem idSuffix="bottom" className="w-full -rotate-12" />
        </div>

        <div className="hero-float-medium absolute top-[40%] left-0 z-30 w-10 sm:w-12 [animation-delay:0.8s]">
          <DigitalCoin idSuffix="left" className="w-full -rotate-12" />
        </div>

        <div className="hero-float-reverse absolute top-[35%] right-0 z-30 w-9 sm:w-11 [animation-delay:0.4s]">
          <DigitalCoin idSuffix="right" className="w-full rotate-12" />
        </div>

        {/* Neon Ambient Particles & Sparkles */}
        <span className="hero-float-slow absolute top-[18%] left-[44%] z-30 text-sm font-bold text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.9)]">
          ✦
        </span>
        <span className="hero-float-reverse absolute bottom-[28%] left-[39%] z-30 text-xs font-bold text-violet-300 drop-shadow-[0_0_8px_rgba(167,139,250,0.9)]">
          ✦
        </span>
        <span className="hero-float-medium absolute top-[26%] left-5 z-20 h-2 w-2 rotate-45 rounded-xs border border-cyan-300/80 bg-cyan-400/20 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
        <span className="hero-float-slow absolute top-[54%] right-3 z-20 h-2.5 w-2.5 rotate-12 border border-fuchsia-400/80 bg-fuchsia-400/20 shadow-[0_0_10px_rgba(232,121,249,0.8)]" />
        <span className="absolute top-[12%] right-[24%] z-20 h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9]" />
        <span className="absolute bottom-[18%] right-[32%] z-20 h-1.5 w-1.5 rounded-full bg-violet-300 shadow-[0_0_10px_#c4b5fd]" />
      </div>
    </div>
  );
}
