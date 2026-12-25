export const STORE_CONFIG = {
  name: "H PHONE",
  tagline: "IPHONES • ASSISTÊNCIA • ACESSÓRIOS",
  city: "Ribeirão Preto - SP",
  siteUrl: "https://hphone.vercel.app",
  // Preencha somente após confirmação dos dados oficiais da loja.
  whatsappNumber: "",
  instagramHandle: "",
  instagramUrl: "",
  addressLine: "",
  addressDetail: "",
  hoursWeekday: "",
  hoursSaturday: "",
  mapsEmbedQuery: "Ribeirao+Preto+SP",
} as const;

export const HAS_WHATSAPP = /^55\d{10,11}$/.test(STORE_CONFIG.whatsappNumber);

export function buildWhatsAppLink(message: string) {
  return HAS_WHATSAPP
    ? {
        href: `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`,
        target: "_blank" as const,
        rel: "noopener noreferrer",
      }
    : { href: "#localizacao" };
}
