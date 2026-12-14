import React from "react";

interface BrandLogoProps {
  variant?: "horizontal" | "crest";
  compact?: boolean;
}

export function BrandLogo({
  variant = "horizontal",
  compact = false,
}: BrandLogoProps) {
  const uid = React.useId().replace(/:/g, "");

  if (variant === "crest") {
    return (
      <span className="inline-flex items-center gap-4 select-none">
        <img
          src="/images/logo-hphone.jpg"
          alt="Logo oficial H PHONE — iPhones • Assistência • Acessórios"
          className="h-24 w-24 rounded-2xl border border-[#D4AF37]/30 bg-[#141414] object-cover shadow-gold-sm sm:h-28 sm:w-28"
        />
        <span className="flex flex-col leading-none">
          <span className="text-base font-semibold tracking-[0.22em] text-gold-gradient">
            H PHONE
          </span>
          <span className="mt-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#D4AF37]/90">
            IPHONES • ASSISTÊNCIA • ACESSÓRIOS
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Ícone vetorial fiel ao símbolo oficial H PHONE */}
      <svg
        width="32"
        height="42"
        viewBox="0 0 64 84"
        fill="none"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_0_12px_rgba(212,175,55,0.35)]"
      >
        <defs>
          <linearGradient
            id={`gold-${uid}`}
            x1="8"
            y1="4"
            x2="56"
            y2="80"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F3E5AB" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9E7B1C" />
          </linearGradient>
          <linearGradient
            id={`platinum-${uid}`}
            x1="18"
            y1="20"
            x2="46"
            y2="64"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F4F4F5" />
            <stop offset="55%" stopColor="#A1A1AA" />
            <stop offset="100%" stopColor="#71717A" />
          </linearGradient>
        </defs>

        {/* Botões laterais do chassi */}
        <rect x="7" y="21" width="2.2" height="7" rx="1" fill={`url(#gold-${uid})`} />
        <rect x="7" y="31" width="2.2" height="10" rx="1" fill={`url(#gold-${uid})`} />
        <rect x="54.8" y="25" width="2.2" height="12" rx="1" fill={`url(#gold-${uid})`} />

        {/* Moldura externa do iPhone em ouro */}
        <rect
          x="10"
          y="4"
          width="44"
          height="76"
          rx="10"
          stroke={`url(#gold-${uid})`}
          strokeWidth="2.8"
          fill="#0D0D0D"
        />

        {/* Notch superior: speaker + câmera */}
        <rect x="25.5" y="9" width="9" height="2" rx="1" fill={`url(#gold-${uid})`} />
        <circle cx="37.5" cy="10" r="1.3" fill={`url(#gold-${uid})`} />

        {/* Chanfros diagonais dourados formando o H externo */}
        <path
          d="M11 17L21 27V37H43V27L53 17"
          stroke={`url(#gold-${uid})`}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 67L21 57V47H43V57L53 67"
          stroke={`url(#gold-${uid})`}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* H interno em prata/platina escovada */}
        <path
          d="M23.5 28.5V55.5M40.5 28.5V55.5M23.5 42H40.5"
          stroke={`url(#platinum-${uid})`}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Barra inferior (home indicator) */}
        <rect x="24" y="73" width="16" height="1.8" rx="0.9" fill={`url(#gold-${uid})`} />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-[0.22em] text-gold-gradient">
          H PHONE
        </span>
        {!compact && (
          <span className="mt-1 hidden text-[8.5px] font-medium uppercase tracking-[0.18em] text-[#D4AF37]/85 sm:block">
            IPHONES • ASSISTÊNCIA • ACESSÓRIOS
          </span>
        )}
      </span>
    </span>
  );
}
