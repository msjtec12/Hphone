import React from "react";
import { Clock, Instagram, MapPin, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Reveal } from "@/components/Reveal";
import { STORE_CONFIG, HAS_WHATSAPP, buildWhatsAppLink } from "@/lib/store-config";

const FOOTER_LINKS = [
  { href: "#iphones", label: "iPhones" },
  { href: "#assistencia", label: "Assistência Técnica" },
  { href: "#acessorios", label: "Acessórios" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#perguntas", label: "Perguntas frequentes" },
];

export function LocalizacaoFooter() {
  const visitLink = buildWhatsAppLink(
    "Olá, H PHONE! Gostaria de agendar um horário para atendimento presencial em Ribeirão Preto."
  );

  return (
    <footer
      id="localizacao"
      className="scroll-mt-24 border-t border-white/[0.06] bg-[#141414] pt-20 pb-24 sm:pt-24 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Informações da Unidade Ribeirão Preto - SP */}
            <div className="card-luxury flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#D4AF37]">
                  Localização &amp; Atendimento
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {STORE_CONFIG.city}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  Endereço, horários e modalidade de atendimento em Ribeirão Preto
                  estão em confirmação.
                </p>

                <div className="mt-7 space-y-5 border-t border-white/[0.06] pt-6">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                    <div data-amostra="true">
                      <p className="text-sm font-medium text-white">
                        {STORE_CONFIG.addressLine || "Endereço em confirmação"}
                      </p>
                      <p className="mt-0.5 text-xs text-[#A1A1AA]">
                        {STORE_CONFIG.addressDetail || "Localização exata não informada"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                    <div data-amostra="true" className="text-xs leading-relaxed text-[#A1A1AA]">
                      <p className="text-sm font-medium text-white">
                        Horário de Funcionamento
                      </p>
                      <p className="mt-1">{STORE_CONFIG.hoursWeekday || "Horários em confirmação"}</p>
                      {STORE_CONFIG.hoursSaturday && <p>{STORE_CONFIG.hoursSaturday}</p>}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {HAS_WHATSAPP ? <a
                  {...visitLink}
                  data-amostra="true"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-xs font-semibold tracking-wide text-[#0D0D0D] transition-all hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Agendar Horário
                </a> : <p className="rounded-2xl border border-[#D4AF37]/25 bg-[#141414] px-5 py-3 text-xs leading-relaxed text-[#F3E5AB]" role="status">
                  Canal oficial de atendimento em confirmação. Esta vitrine não recebe pedidos.
                </p>}
                {STORE_CONFIG.instagramUrl && <a
                  href={STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-amostra="true"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#141414] px-5 py-3 text-xs font-medium text-white transition-colors hover:border-[#D4AF37] hover:text-[#F3E5AB]"
                >
                  <Instagram className="h-4 w-4 text-[#D4AF37]" />
                  {STORE_CONFIG.instagramHandle}
                </a>}
              </div>
            </div>

            {/* Mapa Dark Mode Estilizado */}
            <div className="relative min-h-[320px] overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-[#0D0D0D] lg:col-span-7">
              <iframe
                title="Mapa de referência da cidade de Ribeirão Preto - SP, não indica o endereço da loja"
                src={`https://www.google.com/maps?q=${STORE_CONFIG.mapsEmbedQuery}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[320px] w-full border-0 opacity-80 grayscale invert contrast-125"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 via-transparent to-[#0D0D0D]/20" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#D4AF37]/25 bg-[#141414]/90 px-4 py-3 backdrop-blur-md">
                <span className="text-xs font-medium text-white">
                  Cidade de referência: Ribeirão Preto
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#D4AF37]">
                  Endereço da loja em confirmação
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Barra Inferior do Rodapé */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
          <BrandLogo variant="crest" />

          <nav
            aria-label="Links rápidos do rodapé"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-[#A1A1AA] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {STORE_CONFIG.instagramUrl && <a
            href={STORE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-amostra="true"
            aria-label="Instagram da H PHONE"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/25 bg-[#1C1C1E] text-[#D4AF37] transition-colors hover:border-[#D4AF37] hover:text-[#F3E5AB]"
          >
            <Instagram className="h-4 w-4" />
          </a>}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/[0.05] pt-6 text-[11px] tracking-[0.18em] text-[#71717A] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {STORE_CONFIG.name} — {STORE_CONFIG.tagline}</p>
          <p>{STORE_CONFIG.city}</p>
        </div>
      </div>
    </footer>
  );
}
