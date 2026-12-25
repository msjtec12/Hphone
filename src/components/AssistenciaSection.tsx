"use client";

import React, { useState } from "react";
import {
  Activity,
  BatteryCharging,
  CheckCircle2,
  Cpu,
  MessageCircle,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { REPAIR_SERVICES, TRUST_SEALS, type RepairService } from "@/data/catalog";
import { HAS_WHATSAPP, buildWhatsAppLink } from "@/lib/store-config";
import { Reveal } from "@/components/Reveal";

function ServiceIcon({ name }: { name: RepairService["iconName"] }) {
  const iconClass = "h-5 w-5 text-[#D4AF37]";
  switch (name) {
    case "smartphone":
      return <Smartphone className={iconClass} />;
    case "battery":
      return <BatteryCharging className={iconClass} />;
    case "cpu":
      return <Cpu className={iconClass} />;
    case "sparkles":
      return <Sparkles className={iconClass} />;
    case "activity":
      return <Activity className={iconClass} />;
  }
}

export function AssistenciaSection() {
  const [labImageError, setLabImageError] = useState(false);

  const repairQuoteUrl = buildWhatsAppLink(
    "Olá, H PHONE! Gostaria de solicitar um orçamento de reparo na assistência técnica especializada."
  );

  return (
    <section
      id="assistencia"
      className="scroll-mt-24 border-t border-white/[0.06] bg-[#0D0D0D] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Coluna 1: Laboratório e Selos de Confiança */}
        <div className="lg:col-span-6">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-[#141414]">
              {!labImageError ? (
                <img
                  src="/images/lab-assistencia.jpg"
                  alt="Imagem ilustrativa de bancada de assistência técnica"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/11] w-full object-cover object-center"
                  onError={() => setLabImageError(true)}
                />
              ) : (
                <div className="flex aspect-[16/11] w-full items-center justify-center bg-gradient-to-br from-[#1C1C1E] to-[#0D0D0D] p-10">
                  <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
                    Imagem ilustrativa de assistência
                  </span>
                </div>
              )}

              <div className="border-t border-white/[0.06] bg-[#141414] p-6">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D4AF37]">
                  Pontos a confirmar • Imagem ilustrativa
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {TRUST_SEALS.map((seal) => (
                    <div
                      key={seal}
                      className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-[#1C1C1E] px-3.5 py-2.5"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <span className="text-xs font-medium text-white">
                        {seal}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Coluna 2: Lista de Serviços Especializados */}
        <div className="lg:col-span-6">
          <Reveal delayMs={80}>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#D4AF37]">
              Assistência Técnica Especializada
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Precisão cirúrgica para o seu dispositivo Apple.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Conheça as opções de assistência técnica para iPhone. A indicação de reparo,
              tipo de peça, prazo e garantia dependem da avaliação do aparelho e da
              confirmação do serviço.
            </p>

            <ul className="mt-8 space-y-3.5">
              {REPAIR_SERVICES.map((service) => (
                <li
                  key={service.id}
                  className="flex items-start gap-4 rounded-2xl border border-[#D4AF37]/15 bg-[#1C1C1E]/75 p-4 transition-colors duration-300 hover:border-[#D4AF37]/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#141414]">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white sm:text-base">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                      {service.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                {...repairQuoteUrl}
                data-amostra="true"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 text-sm font-semibold tracking-wide text-[#0D0D0D] shadow-gold transition-all duration-300 hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
              >
                <MessageCircle className="h-4 w-4" />
                {HAS_WHATSAPP ? "Solicitar Orçamento de Reparo" : "Informações de Atendimento"}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
