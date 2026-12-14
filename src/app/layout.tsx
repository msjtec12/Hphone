import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "H PHONE | iPhones, Assistência Técnica e Acessórios em Ribeirão Preto",
  description:
    "Vitrine digital H PHONE em Ribeirão Preto - SP. iPhones novos lacrados e seminovos certificados, assistência técnica especializada e acessórios selecionados.",
  keywords: [
    "H PHONE",
    "iPhone Ribeirão Preto",
    "Assistência Técnica Apple Ribeirão Preto",
    "iPhone seminovo certificado",
    "Acessórios MagSafe",
  ],
  openGraph: {
    title: "H PHONE | A excelência Apple em cada detalhe",
    description:
      "Venda de iPhones novos e seminovos certificados, assistência técnica especializada e acessórios selecionados em Ribeirão Preto - SP.",
    locale: "pt_BR",
    type: "website",
    images: ["/images/logo-hphone.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={plusJakarta.variable}>
      <body className="min-h-screen bg-[#0D0D0D] font-sans text-white antialiased">
        {children}
      </body>
    </html>
  );
}
