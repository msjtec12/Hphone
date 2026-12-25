export type CatalogCategory = "todos" | "linha-17" | "linha-16" | "linha-15" | "seminovos";

export type CameraLayout = "pro-triple" | "vertical-dual" | "diagonal-dual";

export interface IphoneColorOption {
  name: string;
  hex: string;
  frameHex: string;
}

export interface IphoneModel {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<CatalogCategory, "todos">;
  conditionType: "sealed" | "certified";
  badge: string;
  cameraLayout: CameraLayout;
  capacities: string[];
  colors: IphoneColorOption[];
}

export interface RepairService {
  id: string;
  title: string;
  description: string;
  iconName: "smartphone" | "battery" | "cpu" | "sparkles" | "activity";
}

export interface AccessoryItem {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: "shield" | "layers" | "zap" | "cable" | "watch" | "headphones";
}

export interface CredibilityPillar {
  id: string;
  title: string;
  description: string;
  iconName: "shield-check" | "calendar-check" | "refresh-cw" | "award";
}

export const CATALOG_FILTERS: { id: CatalogCategory; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "linha-17", label: "Linha 17 Pro" },
  { id: "linha-16", label: "Linha 16 / 16 Pro" },
  { id: "linha-15", label: "Linha 15 / 15 Pro" },
  { id: "seminovos", label: "Seminovos" },
];

export const IPHONE_MODELS: IphoneModel[] = [
  {
    id: "iphone-17-pro-max",
    name: "iPhone 17 Pro Max",
    subtitle: "Alumínio Unibody • Módulo Pro • Chip A19 Pro",
    category: "linha-17",
    conditionType: "sealed",
    badge: "Lacrado • A consultar",
    cameraLayout: "pro-triple",
    capacities: ["256GB", "512GB", "1TB"],
    colors: [
      { name: "Laranja Cósmico", hex: "#C96839", frameHex: "#9F4D26" },
      { name: "Prateado", hex: "#E4E5E7", frameHex: "#C0C2C5" },
      { name: "Azul-profundo", hex: "#28354A", frameHex: "#1B2433" },
    ],
  },
  {
    id: "iphone-16-pro-max",
    name: "iPhone 16 Pro Max",
    subtitle: "Titânio Aeroespacial • Tela 6,9\" • Chip A18 Pro",
    category: "linha-16",
    conditionType: "sealed",
    badge: "Lacrado • A consultar",
    cameraLayout: "pro-triple",
    capacities: ["256GB", "512GB", "1TB"],
    colors: [
      { name: "Titânio Natural", hex: "#9A968E", frameHex: "#7D7971" },
      { name: "Titânio Deserto", hex: "#C5AD96", frameHex: "#A88F78" },
      { name: "Titânio Branco", hex: "#EAEAE6", frameHex: "#CBCBC6" },
      { name: "Titânio Preto", hex: "#2B2B2D", frameHex: "#1B1B1D" },
    ],
  },
  {
    id: "iphone-16-pro",
    name: "iPhone 16 Pro",
    subtitle: "Titânio Aeroespacial • Tela 6,3\" • Controle da Câmera",
    category: "linha-16",
    conditionType: "sealed",
    badge: "Lacrado • A consultar",
    cameraLayout: "pro-triple",
    capacities: ["128GB", "256GB", "512GB", "1TB"],
    colors: [
      { name: "Titânio Natural", hex: "#9A968E", frameHex: "#7D7971" },
      { name: "Titânio Deserto", hex: "#C5AD96", frameHex: "#A88F78" },
      { name: "Titânio Branco", hex: "#EAEAE6", frameHex: "#CBCBC6" },
      { name: "Titânio Preto", hex: "#2B2B2D", frameHex: "#1B1B1D" },
    ],
  },
  {
    id: "iphone-16",
    name: "iPhone 16",
    subtitle: "Alumínio Aeroespacial • Chip A18 • Botão de Ação",
    category: "linha-16",
    conditionType: "sealed",
    badge: "Lacrado • A consultar",
    cameraLayout: "vertical-dual",
    capacities: ["128GB", "256GB", "512GB"],
    colors: [
      { name: "Preto", hex: "#232426", frameHex: "#151618" },
      { name: "Ultramarino", hex: "#4E63A6", frameHex: "#3A4E8C" },
      { name: "Verde-acinzentado", hex: "#6A8D8B", frameHex: "#527371" },
      { name: "Rosa", hex: "#DDA0B6", frameHex: "#C08198" },
      { name: "Branco", hex: "#F2F2F0", frameHex: "#D5D5D2" },
    ],
  },
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max",
    subtitle: "Titânio • Zoom Óptico 5x • Chip A17 Pro",
    category: "linha-15",
    conditionType: "sealed",
    badge: "Lacrado • A consultar",
    cameraLayout: "pro-triple",
    capacities: ["256GB", "512GB", "1TB"],
    colors: [
      { name: "Titânio Natural", hex: "#9A968E", frameHex: "#7D7971" },
      { name: "Titânio Preto", hex: "#2A2A2C", frameHex: "#1B1B1D" },
      { name: "Titânio Azul", hex: "#394452", frameHex: "#27303B" },
      { name: "Titânio Branco", hex: "#E8E8E3", frameHex: "#CACAC4" },
    ],
  },
  {
    id: "iphone-15",
    name: "iPhone 15",
    subtitle: "Dynamic Island • Câmera 48MP • USB-C",
    category: "linha-15",
    conditionType: "sealed",
    badge: "Lacrado • A consultar",
    cameraLayout: "diagonal-dual",
    capacities: ["128GB", "256GB", "512GB"],
    colors: [
      { name: "Preto", hex: "#252628", frameHex: "#17181A" },
      { name: "Azul", hex: "#C7D6E2", frameHex: "#A8BBC9" },
      { name: "Verde", hex: "#CFE0CC", frameHex: "#AEC4AA" },
      { name: "Rosa", hex: "#EBD0D4", frameHex: "#CEAFB4" },
      { name: "Amarelo", hex: "#EDE5C3", frameHex: "#CFC59E" },
    ],
  },
  {
    id: "iphone-15-pro-seminovo",
    name: "iPhone 15 Pro",
    subtitle: "Condição e revisão a confirmar",
    category: "seminovos",
    conditionType: "certified",
    badge: "Seminovo • A consultar",
    cameraLayout: "pro-triple",
    capacities: ["128GB", "256GB", "512GB"],
    colors: [
      { name: "Titânio Natural", hex: "#9A968E", frameHex: "#7D7971" },
      { name: "Titânio Preto", hex: "#2A2A2C", frameHex: "#1B1B1D" },
      { name: "Titânio Azul", hex: "#394452", frameHex: "#27303B" },
    ],
  },
  {
    id: "iphone-14-pro-max-seminovo",
    name: "iPhone 14 Pro Max",
    subtitle: "Tela ProMotion 120Hz • Condição a consultar",
    category: "seminovos",
    conditionType: "certified",
    badge: "Seminovo • A consultar",
    cameraLayout: "pro-triple",
    capacities: ["128GB", "256GB", "512GB"],
    colors: [
      { name: "Roxo-profundo", hex: "#4B4254", frameHex: "#362F3D" },
      { name: "Dourado", hex: "#E7D9B9", frameHex: "#C7B58E" },
      { name: "Preto-espacial", hex: "#262527", frameHex: "#181719" },
      { name: "Prateado", hex: "#E4E5E7", frameHex: "#C5C7CA" },
    ],
  },
  {
    id: "iphone-13-seminovo",
    name: "iPhone 13",
    subtitle: "Procedência e bateria a confirmar",
    category: "seminovos",
    conditionType: "certified",
    badge: "Seminovo • A consultar",
    cameraLayout: "diagonal-dual",
    capacities: ["128GB", "256GB"],
    colors: [
      { name: "Meia-noite", hex: "#20242B", frameHex: "#14171C" },
      { name: "Estelar", hex: "#EFECE6", frameHex: "#CFCBC3" },
      { name: "Azul", hex: "#355C7D", frameHex: "#25435D" },
    ],
  },
];

export const REPAIR_SERVICES: RepairService[] = [
  {
    id: "tela-original",
    title: "Troca de Tela",
    description:
      "Avaliação da tela, brilho, resposta tátil e opções de substituição conforme o modelo.",
    iconName: "smartphone",
  },
  {
    id: "bateria",
    title: "Substituição de Bateria",
    description:
      "Avaliação da saúde da bateria, compatibilidade e opções de substituição.",
    iconName: "battery",
  },
  {
    id: "placa",
    title: "Reparo em Placa",
    description:
      "Possibilidades de reparo em placa conforme o diagnóstico e a confirmação técnica.",
    iconName: "cpu",
  },
  {
    id: "vidro-laser",
    title: "Vidro Traseiro a Laser",
    description:
      "Avaliação do vidro traseiro e do método de reparo indicado para o modelo.",
    iconName: "sparkles",
  },
  {
    id: "diagnostico",
    title: "Diagnóstico Completo",
    description:
      "Verificação do aparelho para orientar orçamento e próximos passos.",
    iconName: "activity",
  },
];

export const TRUST_SEALS: string[] = [
  "Tipo de peça",
  "Condições de garantia",
  "Prazo de atendimento",
  "Orçamento e condições",
];

export const ACCESSORIES: AccessoryItem[] = [
  {
    id: "capas-magsafe",
    title: "Capas MagSafe",
    category: "Proteção & Estilo",
    description:
      "Silicone líquido, couro e policarbonato cristal com alinhamento magnético preciso.",
    iconName: "shield",
  },
  {
    id: "peliculas-safira",
    title: "Películas de Safira / Privacidade",
    category: "Blindagem Óptica",
    description:
      "Vidro temperado de alta transparência ou filtro lateral anti-curiosos aplicado sem bolhas.",
    iconName: "layers",
  },
  {
    id: "fontes-originais",
    title: "Fontes e Carregadores",
    category: "Energia Segura",
    description:
      "Opções de carregadores USB-C; confira potência e compatibilidade.",
    iconName: "zap",
  },
  {
    id: "cabos-trancados",
    title: "Cabos Trançados",
    category: "Alta Durabilidade",
    description:
      "Cabos USB-C e Lightning com revestimento em nylon trançado e transferência rápida.",
    iconName: "cable",
  },
  {
    id: "apple-watch",
    title: "Apple Watch",
    category: "Wearables",
    description:
      "Modelos selecionados e pulseiras exclusivas para integrar saúde, rotina e estilo.",
    iconName: "watch",
  },
  {
    id: "airpods",
    title: "AirPods",
    category: "Áudio Espacial",
    description:
      "Opções de áudio sem fios; recursos e garantia variam conforme o modelo.",
    iconName: "headphones",
  },
];

export const CREDIBILITY_PILLARS: CredibilityPillar[] = [
  {
    id: "procedencia",
    title: "Procedência do aparelho",
    description:
      "Confira nota fiscal, identificação do aparelho e histórico antes de comprar.",
    iconName: "shield-check",
  },
  {
    id: "atendimento",
    title: "Atendimento e orientação",
    description:
      "Confirme as condições de atendimento em Ribeirão Preto para avaliar o aparelho ideal para seu uso.",
    iconName: "calendar-check",
  },
  {
    id: "upgrade",
    title: "Possibilidade de upgrade",
    description:
      "Consulte se há possibilidade de avaliação de um iPhone usado como parte de uma troca.",
    iconName: "refresh-cw",
  },
  {
    id: "pos-venda",
    title: "Pós-venda e suporte",
    description:
      "Verifique o suporte disponível, as condições de assistência e o pós-venda.",
    iconName: "award",
  },
];
