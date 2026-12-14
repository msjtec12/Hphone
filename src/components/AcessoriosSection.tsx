import React from "react";
import {
  Cable,
  Headphones,
  Layers,
  MessageCircle,
  Shield,
  Watch,
  Zap,
} from "lucide-react";
import { ACCESSORIES, type AccessoryItem } from "@/data/catalog";
import { buildWhatsAppUrl } from "@/lib/store-config";
import { Reveal } from "@/components/Reveal";

function AccessoryIcon({ name }: { name: AccessoryItem["iconName"] }) {
  const iconClass = "h-5 w-5 text-[#D4AF37]";
  switch (name) {
    case "shield":
      return <Shield className={iconClass} />;
    case "layers":
      return <Layers className={iconClass} />;
    case "zap":
      return <Zap className={iconClass} />;
    case "cable":
      return <Cable className={iconClass} />;
    case "watch":
      return <Watch className={iconClass} />;
    case "headphones":
      return <Headphones className={iconClass} />;
  }
}

export function AcessoriosSection() {
  const catalogUrl = buildWhatsAppUrl(
    "Olá, H PHONE! Gostaria de ver o catálogo completo de acessórios premium disponíveis."
  );

  return (
    <section
      id="acessorios"
      className="scroll-mt-24 border-t border-white/[0.06] bg-[#141414] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#D4AF37]">
                Acessórios Premium
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Proteção e ecossistema à altura do seu iPhone.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Seleção criteriosa de acessórios originais e homologados para
                elevar proteção, recarga e conectividade no dia a dia.
              </p>
            </div>

            <a
              href={catalogUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-amostra="true"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#1C1C1E] px-6 py-3 text-xs font-semibold tracking-wide text-[#F3E5AB] transition-all duration-300 hover:border-[#D4AF37] hover:bg-gold-gradient hover:text-[#0D0D0D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <MessageCircle className="h-4 w-4" />
              Ver Catálogo de Acessórios
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACCESSORIES.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 50}>
              <article className="card-luxury flex h-full flex-col justify-between rounded-3xl p-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D4AF37]/25 bg-[#141414]">
                      <AccessoryIcon name={item.iconName} />
                    </div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A1A1AA]">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4">
                  <a
                    href={buildWhatsAppUrl(
                      `Olá, H PHONE! Gostaria de consultar opções disponíveis de *${item.title}*.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-amostra="true"
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#D4AF37] transition-colors hover:text-[#F3E5AB]"
                  >
                    Consultar no WhatsApp
                    <span aria-hidden="true">-&gt;</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
