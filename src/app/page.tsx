import React from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { VitrineSection } from "@/components/VitrineSection";
import { AssistenciaSection } from "@/components/AssistenciaSection";
import { AcessoriosSection } from "@/components/AcessoriosSection";
import { DiferenciaisSection } from "@/components/DiferenciaisSection";
import { LocalizacaoFooter } from "@/components/LocalizacaoFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

import { PhonePilot } from "@/components/PhonePilot";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#0D0D0D] text-white">
      <Header />
      <main>
        <HeroSection />
        <PhonePilot />
        <VitrineSection />
        <AssistenciaSection />
        <AcessoriosSection />
        <DiferenciaisSection />
      </main>
      <LocalizacaoFooter />
      <FloatingWhatsApp />
    </div>
  );
}
