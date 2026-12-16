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
  demoVideo?: string;
  demoVideosByColor?: Record<string, string>;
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
  { id: "seminovos", label: "Seminovos Certificados" },
];

export const IPHONE_MODELS: IphoneModel[] = [
  {
    id: "iphone-17-pro-max",
    name: "iPhone 17 Pro Max",
    subtitle: "Alumínio Unibody • Módulo Pro • Chip A19 Pro",
    category: "linha-17",
    conditionType: "sealed",
    badge: "Lacrado • Garantia Apple",
    cameraLayout: "pro-triple",
    capacities: ["256GB", "512GB", "1TB"],
    demoVideo: "/videos/iphone-17-pro-laranja.mp4",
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
    badge: "Lacrado • Garantia Apple",
    cameraLayout: "pro-triple",
    capacities: ["256GB", "512GB", "1TB"],
    demoVideo: "/videos/iphone-16-pro-titanio.mp4",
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
    badge: "Lacrado • Garantia Apple",
    cameraLayout: "pro-triple",
    capacities: ["128GB", "256GB", "512GB", "1TB"],
    demoVideo: "/videos/iphone-16-pro-titanio.mp4",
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
    badge: "Lacrado • Garantia Apple",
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
    badge: "Lacrado • Garantia Apple",
    cameraLayout: "pro-triple",
    capacities: ["256GB", "512GB", "1TB"],
    demoVideo: "/videos/iphone-15-pro-titanio.mp4",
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
    badge: "Lacrado • Garantia Apple",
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
    subtitle: "Revisado em Laboratório • Aparelho Impecável",
    category: "seminovos",
    conditionType: "certified",
    badge: "Seminovo • Bateria 95%+",
    cameraLayout: "pro-triple",
    capacities: ["128GB", "256GB", "512GB"],
    demoVideo: "/videos/iphone-15-pro-titanio.mp4",
    colors: [
      { name: "Titânio Natural", hex: "#9A968E", frameHex: "#7D7971" },
      { name: "Titânio Preto", hex: "#2A2A2C", frameHex: "#1B1B1D" },
      { name: "Titânio Azul", hex: "#394452", frameHex: "#27303B" },
    ],
  },
  {
    id: "iphone-14-pro-max-seminovo",
    name: "iPhone 14 Pro Max",
    subtitle: "Tela ProMotion 120Hz • 100% Original",
    category: "seminovos",
    conditionType: "certified",
    badge: "Seminovo • Bateria 95%+",
    cameraLayout: "pro-triple",
    capacities: ["128GB", "256GB", "512GB"],
    demoVideo: "/videos/iphone-14-pro-max-roxo.mp4",
    demoVideosByColor: {
      Dourado: "/videos/iphone-pro-dourado.mp4",
    },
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
    subtitle: "Procedência Verificada • Checklist Completo",
    category: "seminovos",
    conditionType: "certified",
    badge: "Seminovo • Bateria 95%+",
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
    title: "Troca de Tela Original",
    description:
      "Substituição com calibração de True Tone, brilho e resposta tátil preservando o padrão de fábrica.",
    iconName: "smartphone",
  },
  {
    id: "bateria",
    title: "Substituição de Bateria",
    description:
      "Células de alta densidade com vedação renovada e leitura saudável de ciclos para autonomia máxima.",
    iconName: "battery",
  },
  {
    id: "placa",
    title: "Reparo em Placa",
    description:
      "Microsoldagem avançada sob microscópio para recuperação de Face ID, áudio, carga e curtos.",
    iconName: "cpu",
  },
  {
    id: "vidro-laser",
    title: "Vidro Traseiro a Laser",
    description:
      "Remoção cirúrgica a laser sem abertura invasiva, devolvendo o acabamento intacto ao chassi.",
    iconName: "sparkles",
  },
  {
    id: "diagnostico",
    title: "Diagnóstico Completo",
    description:
      "Laudo técnico transparente ponto a ponto antes de qualquer intervenção no seu dispositivo.",
    iconName: "activity",
  },
];

export const TRUST_SEALS: string[] = [
  "Peças de Primeira Linha",
  "Garantia no Serviço",
  "Atendimento Rápido em Ribeirão Preto",
  "Transparência Total",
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
    title: "Fontes Originais",
    category: "Energia Segura",
    description:
      "Carregadores USB-C Power Delivery homologados para preservar a vida útil da bateria.",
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
      "Experiência sonora sem fios com cancelamento ativo de ruído e garantia oficial.",
    iconName: "headphones",
  },
];

export const CREDIBILITY_PILLARS: CredibilityPillar[] = [
  {
    id: "procedencia",
    title: "Procedência Garantida",
    description:
      "Todo aparelho é entregue com Nota Fiscal e histórico de IMEI integralmente verificado para sua tranquilidade.",
    iconName: "shield-check",
  },
  {
    id: "atendimento",
    title: "Atendimento Personalizado",
    description:
      "Consultoria individual sem filas e com hora marcada em Ribeirão Preto, focada no aparelho ideal para o seu uso.",
    iconName: "calendar-check",
  },
  {
    id: "upgrade",
    title: "Upgrade Facilitado",
    description:
      "Avaliação justa e transparente do seu iPhone usado como parte do pagamento na troca por um modelo superior.",
    iconName: "refresh-cw",
  },
  {
    id: "pos-venda",
    title: "Curadoria & Pós-Venda Local",
    description:
      "Suporte próximo desde a transferência segura dos seus dados até a manutenção futura em laboratório próprio.",
    iconName: "award",
  },
];
