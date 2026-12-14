import React from "react";
import { Award, CalendarCheck, RefreshCw, ShieldCheck } from "lucide-react";
import { CREDIBILITY_PILLARS, type CredibilityPillar } from "@/data/catalog";
import { Reveal } from "@/components/Reveal";

function PillarIcon({ name }: { name: CredibilityPillar["iconName"] }) {
  const iconClass = "h-5 w-5 text-[#D4AF37]";
  switch (name) {
    case "shield-check":
      return <ShieldCheck className={iconClass} />;
    case "calendar-check":
      return <CalendarCheck className={iconClass} />;
    case "refresh-cw":
      return <RefreshCw className={iconClass} />;
    case "award":
      return <Award className={iconClass} />;
  }
}

export function DiferenciaisSection() {
  return (
    <section
      id="diferenciais"
      className="scroll-mt-24 border-t border-white/[0.06] bg-[#0D0D0D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#D4AF37]">
              Por que escolher a H PHONE
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Confiança construída em cada atendimento.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Mais do que aparelhos, entregamos segurança na procedência,
              clareza na negociação e suporte técnico próximo em Ribeirão Preto.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CREDIBILITY_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.id} delayMs={idx * 60}>
              <article className="card-luxury flex h-full flex-col rounded-3xl p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D4AF37]/25 bg-[#141414]">
                  <PillarIcon name={pillar.iconName} />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {pillar.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
