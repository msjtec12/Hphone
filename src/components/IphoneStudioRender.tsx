import React from "react";
import type { CameraLayout, IphoneColorOption } from "@/data/catalog";

interface IphoneStudioRenderProps {
  color: IphoneColorOption;
  cameraLayout: CameraLayout;
  modelName: string;
}

function CameraLens({ cx, cy, r = 10.5 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#141416" stroke="#3A3A3E" strokeWidth="1.4" />
      <circle cx={cx} cy={cy} r={r - 2.6} fill="#070709" />
      <circle cx={cx} cy={cy} r={r - 5.2} fill="#162133" />
      <circle cx={cx - 2.2} cy={cy - 2.2} r={1.8} fill="rgba(243,229,171,0.45)" />
    </g>
  );
}

export function IphoneStudioRender({
  color,
  cameraLayout,
  modelName,
}: IphoneStudioRenderProps) {
  const uid = React.useId().replace(/:/g, "");

  return (
    <div className="relative flex h-56 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#151517] via-[#101012] to-[#0B0B0C] border border-white/[0.05]">
      {/* Halo de iluminação dourada sutil atrás do aparelho */}
      <div
        className="pointer-events-none absolute h-36 w-36 rounded-full opacity-35 blur-2xl transition-colors duration-500"
        style={{
          background: `radial-gradient(circle, ${color.hex}55 0%, rgba(212,175,55,0.18) 55%, transparent 75%)`,
        }}
      />

      <svg
        viewBox="0 0 180 260"
        className="relative z-10 h-48 w-auto drop-shadow-[0_22px_28px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:scale-[1.03]"
        role="img"
        aria-label={`Ilustração de ${modelName} na cor ${color.name}`}
      >
        <defs>
          <linearGradient id={`body-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={color.hex} />
            <stop offset="60%" stopColor={color.hex} />
            <stop offset="100%" stopColor={color.frameHex} />
          </linearGradient>
          <linearGradient id={`sheen-${uid}`} x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
            <stop offset="45%" stopColor="rgba(255,255,255,0.03)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.22)" />
          </linearGradient>
        </defs>

        {/* Botões laterais */}
        <rect x="28" y="66" width="2.5" height="16" rx="1" fill={color.frameHex} />
        <rect x="28" y="90" width="2.5" height="22" rx="1" fill={color.frameHex} />
        <rect x="149.5" y="78" width="2.5" height="28" rx="1" fill={color.frameHex} />

        {/* Chassi externo */}
        <rect
          x="30"
          y="16"
          width="120"
          height="228"
          rx="24"
          fill={color.frameHex}
        />
        {/* Vidro traseiro */}
        <rect
          x="33"
          y="19"
          width="114"
          height="222"
          rx="21.5"
          fill={`url(#body-${uid})`}
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="0.75"
        />
        {/* Reflexo acetinado */}
        <rect
          x="33"
          y="19"
          width="114"
          height="222"
          rx="21.5"
          fill={`url(#sheen-${uid})`}
        />

        {/* Ilha de câmera */}
        {cameraLayout === "pro-triple" && (
          <g>
            <rect
              x="42"
              y="28"
              width="54"
              height="56"
              rx="14"
              fill={color.frameHex}
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="0.9"
            />
            <CameraLens cx={56} cy={43} r={10.2} />
            <CameraLens cx={56} cy={69} r={10.2} />
            <CameraLens cx={81} cy={56} r={10.2} />
            {/* Flash e LiDAR */}
            <circle cx={81} cy={38} r={3.6} fill="#F3E5AB" opacity="0.82" />
            <circle cx={81} cy={73} r={3.8} fill="#141416" stroke="#2D2D30" strokeWidth="0.8" />
          </g>
        )}

        {cameraLayout === "vertical-dual" && (
          <g>
            <rect
              x="43"
              y="28"
              width="28"
              height="54"
              rx="14"
              fill={color.frameHex}
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="0.9"
            />
            <CameraLens cx={57} cy={42} r={9.8} />
            <CameraLens cx={57} cy={67} r={9.8} />
            <circle cx={81} cy={42} r={3.5} fill="#F3E5AB" opacity="0.82" />
          </g>
        )}

        {cameraLayout === "diagonal-dual" && (
          <g>
            <rect
              x="42"
              y="28"
              width="50"
              height="50"
              rx="13"
              fill={color.frameHex}
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="0.9"
            />
            <CameraLens cx={55} cy={41} r={9.6} />
            <CameraLens cx={79} cy={65} r={9.6} />
            <circle cx={79} cy={41} r={3.4} fill="#F3E5AB" opacity="0.82" />
            <circle cx={55} cy={65} r={1.8} fill="#141416" />
          </g>
        )}

        {/* Emblema minimalista central */}
        <circle
          cx="90"
          cy="132"
          r="9"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
        <circle cx="90" cy="132" r="2.2" fill="rgba(212,175,55,0.4)" />
      </svg>
    </div>
  );
}
