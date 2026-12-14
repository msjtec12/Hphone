import React from "react";

interface BrandLogoProps {
  variant?: "horizontal" | "crest";
  compact?: boolean;
}

export function BrandLogo({ variant = "horizontal" }: BrandLogoProps) {
  if (variant === "crest") {
    return (
      <span className="inline-flex items-center select-none">
        <img
          src="/images/logo-hphone-exact.png"
          alt="H PHONE — iPhones • Assistência • Acessórios"
          className="h-28 w-auto object-contain sm:h-36"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center select-none">
      <img
        src="/images/logo-hphone-exact.png"
        alt="H PHONE — iPhones • Assistência • Acessórios"
        className="h-[72px] w-auto object-contain sm:h-[78px]"
      />
    </span>
  );
}
