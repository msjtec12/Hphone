import React from "react";

interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#141414] border border-[#D4AF37]/40 shadow-[0_0_20px_-6px_rgba(212,175,55,0.45)]">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="hphoneGold"
              x1="2"
              y1="2"
              x2="22"
              y2="22"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#F3E5AB" />
              <stop offset="55%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#AA8220" />
            </linearGradient>
          </defs>
          <path
            d="M6.5 4.5V19.5M17.5 4.5V19.5M6.5 12H17.5"
            stroke="url(#hphoneGold)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="17.5" cy="6.5" r="1.15" fill="#F3E5AB" />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-[0.22em] text-white">
          H <span className="text-gold-gradient">PHONE</span>
        </span>
        {!compact && (
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.26em] text-[#A1A1AA]">
            Ribeirão Preto
          </span>
        )}
      </span>
    </span>
  );
}
