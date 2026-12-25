import React from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { VitrineSection } from "@/components/VitrineSection";
import { AssistenciaSection } from "@/components/AssistenciaSection";
import { AcessoriosSection } from "@/components/AcessoriosSection";
import { DiferenciaisSection } from "@/components/DiferenciaisSection";
import { LocalizacaoFooter } from "@/components/LocalizacaoFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { FaqSection } from "@/components/FaqSection";
import { SITE_SCHEMA } from "@/lib/seo";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#0D0D0D] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_SCHEMA).replace(/</g, "\\u003c") }} />
      <Header />
      <main>
        <HeroSection />
        <VitrineSection />
        <AssistenciaSection />
        <AcessoriosSection />
        <DiferenciaisSection />
        <FaqSection />
      </main>
      <LocalizacaoFooter />
      <FloatingWhatsApp />
    </div>
  );
}
