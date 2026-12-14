export const STORE_CONFIG = {
  name: "H PHONE",
  tagline: "IPHONES • ASSISTÊNCIA • ACESSÓRIOS",
  city: "Ribeirão Preto - SP",
  // Dados de amostra: substitua pelo número oficial da loja (DDI + DDD + número)
  whatsappNumber: "5516999999999",
  whatsappDisplay: "(16) 99999-9999",
  // Dados de amostra: substitua pelo Instagram oficial e endereço exato
  instagramHandle: "@hphone.rp",
  instagramUrl: "https://instagram.com/hphone.rp",
  addressLine: "Zona Sul — Ribeirão Preto, SP",
  addressDetail: "Atendimento exclusivo com hora marcada",
  hoursWeekday: "Segunda a Sexta: 09h às 19h",
  hoursSaturday: "Sábado: 09h às 14h",
  mapsEmbedQuery: "Ribeirao+Preto+SP",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
