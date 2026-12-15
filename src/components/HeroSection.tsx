"use client";

import React, { useState } from "react";
import { ArrowDownRight, CalendarCheck2, ShieldCheck } from "lucide-react";
import { PhoneView } from "@/components/PhoneView";
import { IPHONE_MODELS } from "@/data/catalog";
import { buildWhatsAppUrl } from "@/lib/store-config";

export function HeroSection() {
  const [heroImageError, setHeroImageError] = useState(false);

  const featured = IPHONE_MODELS[0];
  const evaluationUrl = buildWhatsAppUrl(
    "Olá, H PHONE! Gostaria de agendar uma avaliação técnica para o meu iPhone."
  );

  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-[#0D0D0D] pt-32 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Iluminação ambiente dourada sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(212,175,55,0.28) 0%, rgba(212,175,55,0.06) 45%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Coluna Editorial */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#141414] px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#F3E5AB]">
              Boutique Apple • Ribeirão Preto
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[56px]">
            A excelência Apple em{" "}
            <span className="text-gold-gradient">cada detalhe.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Venda de iPhones novos e seminovos certificados, assistência técnica
            especializada e acessórios selecionados em Ribeirão Preto.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#iphones"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 text-sm font-semibold tracking-wide text-[#0D0D0D] shadow-gold transition-all duration-300 hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
            >
              Explorar Vitrine
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={evaluationUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-amostra="true"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#141414] px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-all duration-300 hover:border-[#D4AF37]/70 hover:bg-[#1C1C1E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <CalendarCheck2 className="h-4 w-4 text-[#D4AF37]" />
              Agendar Avaliação Técnica
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.07] pt-6 text-xs tracking-wide text-[#A1A1AA]">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
              Procedência e IMEI verificados
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]/70" />
              Atendimento exclusivo com hora marcada
            </span>
          </div>
        </div>

        {/* Coluna Visual Estúdio */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-[#141414] shadow-[0_30px_80px_-25px_rgba(0,0,0,0.95)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(212,175,55,0.16),transparent_60%)]"
              />

              <PhoneView model={featured} color={featured.colors[0]} hero>
              {!heroImageError ? (
                <img
                  src="/images/hero-iphone-luxury.jpg"
                  alt="iPhone flagship em acabamento titânio escuro sob iluminação dourada de estúdio"
                  className="aspect-[4/3] w-full object-cover object-center sm:aspect-[16/12]"
                  onError={() => setHeroImageError(true)}
                />
              ) : (
                <div className="flex aspect-[4/3] w-full items-center justify-center bg-gradient-to-br from-[#1C1C1E] via-[#121214] to-[#0D0D0D] p-10">
                  <div className="text-center">
                    <p className="text-xs uppercase tracking-[0.28em] text-[#D4AF37]">
                      H PHONE
                    </p>
                    <p className="mt-2 text-lg font-medium text-white/90">
                      Curadoria Apple Premium
                    </p>
                  </div>
                </div>
              )}

              </PhoneView>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-[#141414]/90 px-5 py-3.5 backdrop-blur-md">
                <span className="text-xs font-medium text-white">
                  Lacrados &amp; Seminovos Certificados
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#D4AF37]">
                  Consultoria via WhatsApp
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
