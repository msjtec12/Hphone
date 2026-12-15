"use client";

import React, { useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import {
  CATALOG_FILTERS,
  IPHONE_MODELS,
  type CatalogCategory,
  type IphoneModel,
} from "@/data/catalog";
import { buildWhatsAppUrl } from "@/lib/store-config";
import { PhoneView } from "@/components/PhoneView";
import { IphoneStudioRender } from "@/components/IphoneStudioRender";
import { Reveal } from "@/components/Reveal";

function IphoneShowcaseCard({ model }: { model: IphoneModel }) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedCapacity, setSelectedCapacity] = useState(
    model.capacities[0] ?? "128GB"
  );

  const activeColor = model.colors[selectedColorIdx] ?? model.colors[0];

  const whatsappMessage = `Olá, H PHONE! Tenho interesse no *${model.name}* (${model.badge}), capacidade *${selectedCapacity}* na cor *${activeColor.name}*. Gostaria de consultar a disponibilidade.`;

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  return (
    <article
      data-amostra="true"
      className="card-luxury group flex flex-col justify-between rounded-3xl p-5 sm:p-6"
    >
      <div>
        {/* Badge de status */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium tracking-wide ${
              model.conditionType === "sealed"
                ? "border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#F3E5AB]"
                : "border border-white/15 bg-white/[0.04] text-[#D4D4D8]"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                model.conditionType === "sealed"
                  ? "bg-[#D4AF37]"
                  : "bg-emerald-400"
              }`}
            />
            {model.badge}
          </span>
        </div>

        {/* Render de estúdio */}
        <PhoneView model={model} color={activeColor}>
          <IphoneStudioRender color={activeColor} cameraLayout={model.cameraLayout} modelName={model.name} />
        </PhoneView>

        {/* Título e especificações */}
        <div className="mt-5">
          <h3 className="text-xl font-semibold tracking-tight text-white">
            {model.name}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
            {model.subtitle}
          </p>
        </div>

        {/* Seletor de Cores */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#A1A1AA]">Acabamento</span>
            <span className="font-medium text-white">{activeColor.name}</span>
          </div>
          <div
            className="mt-2.5 flex flex-wrap items-center gap-2.5"
            role="radiogroup"
            aria-label={`Selecionar cor do ${model.name}`}
          >
            {model.colors.map((color, idx) => {
              const isSelected = idx === selectedColorIdx;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColorIdx(idx)}
                  aria-label={color.name}
                  aria-checked={isSelected}
                  role="radio"
                  title={color.name}
                  className={`relative flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    isSelected
                      ? "scale-110 ring-2 ring-[#D4AF37] ring-offset-2 ring-offset-[#1C1C1E]"
                      : "ring-1 ring-white/20 hover:scale-105"
                  }`}
                  style={{ backgroundColor: color.hex }}
                >
                  {isSelected && (
                    <Check
                      className="h-3.5 w-3.5 drop-shadow"
                      style={{
                        color:
                          color.hex.toLowerCase() === "#eaeae6" ||
                          color.hex.toLowerCase() === "#f2f2f0" ||
                          color.hex.toLowerCase() === "#e8e8e3" ||
                          color.hex.toLowerCase() === "#efece6" ||
                          color.hex.toLowerCase() === "#e4e5e7" ||
                          color.hex.toLowerCase() === "#ede5c3" ||
                          color.hex.toLowerCase() === "#e7d9b9"
                            ? "#0D0D0D"
                            : "#FFFFFF",
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Seletor de Capacidade */}
        <div className="mt-5">
          <span className="block text-xs text-[#A1A1AA]">Capacidade</span>
          <div
            className="mt-2 flex flex-wrap gap-2"
            role="radiogroup"
            aria-label={`Selecionar capacidade do ${model.name}`}
          >
            {model.capacities.map((capacity) => {
              const isSelected = capacity === selectedCapacity;
              return (
                <button
                  key={capacity}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedCapacity(capacity)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    isSelected
                      ? "border border-[#D4AF37]/70 bg-[#D4AF37]/15 text-[#F3E5AB]"
                      : "border border-white/10 bg-[#141414] text-[#A1A1AA] hover:border-white/25 hover:text-white"
                  }`}
                >
                  {capacity}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA sem preço / sem carrinho */}
      <div className="mt-6 border-t border-white/[0.06] pt-5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#141414] px-5 py-3 text-xs font-semibold tracking-wide text-[#F3E5AB] transition-all duration-300 hover:border-[#D4AF37] hover:bg-gold-gradient hover:text-[#0D0D0D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <MessageCircle className="h-4 w-4" />
          Consultar Disponibilidade
        </a>
      </div>
    </article>
  );
}

export function VitrineSection() {
  const [activeFilter, setActiveFilter] = useState<CatalogCategory>("todos");

  const filteredModels =
    activeFilter === "todos"
      ? IPHONE_MODELS
      : IPHONE_MODELS.filter((model) => model.category === activeFilter);

  return (
    <section
      id="iphones"
      className="scroll-mt-24 border-t border-white/[0.06] bg-[#141414] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#D4AF37]">
                Vitrine Digital
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Escolha o seu próximo iPhone.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Selecione o acabamento e a capacidade desejados para consultar
                a disponibilidade imediata com nossos consultores em Ribeirão
                Preto.
              </p>
            </div>

            {/* Filtros por categoria */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filtrar modelos de iPhone"
            >
              {CATALOG_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                      isActive
                        ? "bg-gold-gradient text-[#0D0D0D] shadow-gold-sm"
                        : "border border-white/10 bg-[#1C1C1E] text-[#A1A1AA] hover:border-[#D4AF37]/35 hover:text-white"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredModels.map((model) => (
            <IphoneShowcaseCard key={model.id} model={model} />
          ))}
        </div>
      </div>
    </section>
  );
}
