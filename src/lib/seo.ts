import { STORE_CONFIG } from "./store-config";

export const SITE_URL = STORE_CONFIG.siteUrl;
export const SITE_TITLE = "H PHONE | iPhones e assistência técnica em Ribeirão Preto";
export const SITE_DESCRIPTION =
  "Conheça a vitrine de iPhones novos e seminovos, assistência técnica e acessórios da H PHONE em Ribeirão Preto, SP. Disponibilidade e atendimento a confirmar.";

export const SITE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: STORE_CONFIG.name,
      inLanguage: "pt-BR",
      description: SITE_DESCRIPTION,
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      inLanguage: "pt-BR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  ],
};
