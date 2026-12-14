"use client";

import React, { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { buildWhatsAppUrl } from "@/lib/store-config";

const NAV_LINKS = [
  { href: "#iphones", label: "iPhones" },
  { href: "#assistencia", label: "Assistência Técnica" },
  { href: "#acessorios", label: "Acessórios" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#localizacao", label: "Localização" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const specialistUrl = buildWhatsAppUrl(
    "Olá, H PHONE! Gostaria de falar com um especialista."
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#D4AF37]/15 bg-[#0D0D0D]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#topo"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          aria-label="H PHONE — Voltar ao topo"
        >
          <BrandLogo />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-[#A1A1AA] transition-colors duration-200 hover:text-white focus:outline-none focus-visible:text-[#F3E5AB]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={specialistUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-amostra="true"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#141414] px-4 py-2 text-xs font-semibold tracking-wide text-[#F3E5AB] transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 hover:shadow-gold-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
            Falar com Especialista
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/25 bg-[#141414] text-white transition-colors hover:border-[#D4AF37]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#D4AF37]/15 bg-[#0D0D0D]/95 backdrop-blur-2xl lg:hidden"
        >
          <nav
            aria-label="Navegação mobile"
            className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5 sm:px-6"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-[#A1A1AA] transition-colors hover:bg-[#1C1C1E] hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={specialistUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-amostra="true"
              onClick={() => setMenuOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-5 py-3 text-sm font-semibold text-[#0D0D0D] transition-opacity hover:opacity-95"
            >
              <MessageCircle className="h-4 w-4" />
              Falar com Especialista
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
