import React from "react";
import { MessageCircle } from "lucide-react";
import { HAS_WHATSAPP, buildWhatsAppLink } from "@/lib/store-config";

export function FloatingWhatsApp() {
  const url = buildWhatsAppLink(
    "Olá, H PHONE! Vim pelo site e gostaria de atendimento."
  );

  return (
    <div className="fixed right-4 bottom-4 z-50 flex items-center gap-3 sm:right-6 sm:bottom-6">
      <a
        {...url}
        data-amostra="true"
        aria-label={HAS_WHATSAPP ? "Atendimento via WhatsApp" : "Informações de atendimento"}
        className="group relative inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/50 bg-[#141414]/95 p-3.5 text-white shadow-[0_12px_35px_-8px_rgba(212,175,55,0.45)] backdrop-blur-md transition-all duration-300 hover:border-[#F3E5AB] hover:bg-[#1C1C1E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] sm:px-4 sm:py-3"
      >
        {HAS_WHATSAPP && <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70 motion-reduce:hidden" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>}

        <span className="hidden text-xs font-medium tracking-wide text-[#F3E5AB] sm:inline">
          {HAS_WHATSAPP ? "Atendimento" : "Contato em confirmação"}
        </span>

        <MessageCircle className="h-5 w-5 text-[#D4AF37] transition-transform duration-300 group-hover:scale-110" />
      </a>
    </div>
  );
}
