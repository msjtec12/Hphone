"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { BatteryCharging, Camera, RotateCcw, Smartphone } from "lucide-react";
import { usePhoneViews } from "./PhoneView";
import { buildWhatsAppUrl } from "@/lib/store-config";
import type { createPhoneScene } from "./phone-scene";

const parts = [
  { title: "Tela", icon: Smartphone, angle: -.34, detail: "Trincou, manchou ou perdeu o toque? Conte o que aconteceu para avaliarmos a tela." },
  { title: "Câmera", icon: Camera, angle: Math.PI + .30, detail: "Imagem embaçada, foco instável ou câmera que não abre? A avaliação ajuda a identificar a causa." },
  { title: "Bateria", icon: BatteryCharging, angle: Math.PI - .40, detail: "A carga acaba rápido ou o aparelho desliga sozinho? Podemos avaliar a bateria antes de indicar a troca." },
];
const controls = "inline-flex min-h-11 items-center justify-center rounded-full border px-4 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3E5AB]";
const start = parts[0].angle;
type Model = ReturnType<typeof createPhoneScene>;

export function PhonePilot() {
  const view = usePhoneViews();
  const pilotId = "repair-pilot";
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "fallback">("idle");
  const [active, setActive] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const hot = useRef<(HTMLButtonElement | null)[]>([]);
  const model = useRef<Model | null>(null);
  const angle = useRef(start);
  const drag = useRef<{ id: number; x: number; y: number; base: number; horizontal: boolean } | null>(null);
  const requested = view.current === pilotId;
  const mode = requested ? status : "idle";
  const part = parts[active];
  const quote = buildWhatsAppUrl("Olá, H PHONE! Gostaria de avaliar " + ["a tela", "a câmera", "a bateria"][active] + " do meu aparelho.");
  function paint() {
    model.current?.draw(angle.current).forEach((point, i) => {
      const marker = hot.current[i];
      if (!marker) return;
      marker.hidden = !point;
      if (point) {
        marker.style.left = point.x + "%";
        marker.style.top = point.y + "%";
      }
    });
  }
  useEffect(() => {
    if (!requested || !canvas.current || !surface.current) return;
    const target = canvas.current;
    const box = surface.current;
    let cancelled = false;
    let observer: ResizeObserver | undefined;
    let scene: Model | undefined;
    import("./phone-scene").then(({ createPhoneScene }) => {
      if (cancelled) return;
      scene = createPhoneScene(target, { layout: "pro-triple", wide: true, hasNotch: false, markers: true }, () => setStatus("fallback"));
      model.current = scene;
      observer = new ResizeObserver(paint);
      observer.observe(box);
      paint();
      setStatus("ready");
    }).catch(() => { if (!cancelled) setStatus("fallback"); });
    return () => { cancelled = true; observer?.disconnect(); model.current = null; scene?.dispose(); };
  }, [requested]);

  function choose(index: number) {
    setActive(index);
    angle.current = parts[index].angle;
    paint();
  }
  function onDown(e: PointerEvent<HTMLDivElement>) {
    if (mode !== "ready" || !e.isPrimary || e.button !== 0 || (e.target as HTMLElement).closest("button")) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, base: angle.current, horizontal: false };
  }
  function onMove(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.horizontal) {
      if (Math.abs(dy) > 9 && Math.abs(dy) > Math.abs(dx)) { drag.current = null; return; }
      if (Math.abs(dx) < 7) return;
      d.horizontal = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    angle.current = d.base + dx * .017;
    paint();
  }
  function clearDrag(e: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id === e.pointerId) drag.current = null;
  }
  return (
    <section id="reparos-3d" aria-labelledby="explore-heading" className="border-y border-white/10 bg-[#101014] py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm font-medium uppercase tracking-[.24em] text-[#E5CA8D]">Laboratório H Phone RP</p>
          <h2 id="explore-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">O reparo, por todos<br className="hidden sm:inline" /> os ângulos.</h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-zinc-300">Gire o aparelho ou escolha uma peça para saber o que pode ser avaliado na assistência.</p>
          <div role="group" aria-label="Partes do aparelho" className="mt-6 flex flex-wrap gap-2">
            {parts.map(({title, icon: Icon}, i) => (
              <button key={title} type="button" aria-pressed={active === i} onClick={() => choose(i)}
                className={controls + " gap-2 " + (active === i ? "border-[#E5CA8D] bg-[#292317] text-[#F3E5AB]" : "border-zinc-600 text-white")}>
                <Icon aria-hidden="true" size={17} />{title}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="mt-5 min-h-[5.5rem] max-w-lg rounded-2xl border border-white/10 bg-white/[.035] p-4">
            <h3 className="font-semibold text-[#F3E5AB]">{part.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-zinc-300">{part.detail}</p>
          </div>
          <a className={controls + " mt-5 border-[#D4AF37] bg-gold-gradient text-[#0D0D0D]"} href={quote} target="_blank" rel="noopener noreferrer" data-amostra="true">Pedir orçamento</a>
        </div>
        <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/25 bg-[#17171c]">
          <div ref={surface} className="relative h-[340px] touch-pan-y select-none overflow-hidden bg-[radial-gradient(ellipse_at_55%_46%,#3a332b_0%,#181a22_52%,#101014_85%)] sm:h-[410px]"
            onPointerDown={onDown} onPointerMove={onMove} onPointerUp={clearDrag} onPointerCancel={clearDrag} onLostPointerCapture={e => { if (e.target === e.currentTarget) clearDrag(e); }}>
            {mode !== "ready" && (
              <div className="absolute inset-0 z-10 grid place-items-center">
                <div className="grid justify-items-center gap-4 px-4 text-center">
                  <div aria-hidden="true" className="h-36 w-20 -rotate-12 rounded-[22px] border-2 border-[#c5aa6e] bg-gradient-to-br from-[#323c55] to-[#0f101b] shadow-[0_16px_44px_#0009]" />
                  {mode === "idle" ? (
                    <button type="button" className={controls + " border-[#D4AF37] bg-[#17171c] text-[#F3E5AB]"} onClick={() => {setStatus("loading");view.open(pilotId);}}>Explore em 3D</button>
                  ) : <p role="status" className="max-w-xs text-sm text-zinc-200">{mode === "loading" ? "Carregando o modelo…" : "3D indisponível neste aparelho. Os serviços continuam disponíveis nos botões."}</p>}
                </div>
              </div>
            )}
            {requested && <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing" />}
            <div className={mode === "ready" ? "pointer-events-none absolute inset-0" : "hidden"}>
              {parts.map(({title, icon: Icon}, i) => (
                <button key={title} ref={el=>{hot.current[i]=el;}} hidden type="button" aria-label={"Explorar " + title.toLowerCase()} onClick={() => choose(i)}
                  className="pointer-events-auto absolute h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F3E5AB] bg-[#151217] text-[#F3E5AB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  <Icon size={19} aria-hidden="true" className="mx-auto" />
                </button>
              ))}
            </div>
          </div>
          <div className="flex min-h-[64px] flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-2 text-sm text-zinc-300">
            <span>{mode === "ready" ? "Arraste para girar · Modelo ilustrativo" : "Modelo ilustrativo · 3D sob demanda"}</span>
            {mode === "ready" && <button type="button" className={controls + " gap-2 border-zinc-600 text-white"} onClick={() => choose(0)}><RotateCcw size={16} aria-hidden="true" /> Voltar à frente</button>}
          </div>
        </div>
      </div>
    </section>
  );
}
