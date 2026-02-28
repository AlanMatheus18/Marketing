// ── Formatters ──────────────────────────────────────────────────────────────
export function formatBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("pt-BR").format(value)
}

export function formatPercent(value: number): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(1)}%`
}

// ── Types ───────────────────────────────────────────────────────────────────
export type Channel = "Google Ads" | "Meta Ads" | "WhatsApp" | "Organico" | "Email"

export interface Campaign {
  id: string
  name: string
  channel: Channel
  investment: number
  revenue: number
  leads: number
  sales: number
  roas: number
  cpl: number
  status: "ativa" | "pausada" | "finalizada"
  avgResponseMin: number
}

export interface MonthlyData {
  month: string
  receita: number
  investimento: number
  leads: number
  vendas: number
}

export interface ChannelData {
  channel: Channel
  investment: number
  revenue: number
  roas: number
  leads: number
  sales: number
  cpl: number
  ticketMedio: number
}

export interface KPI {
  label: string
  value: string
  rawValue: number
  change: number
  prefix?: string
}

// ── Campaigns ───────────────────────────────────────────────────────────────
export const campaigns: Campaign[] = [
  {
    id: "c1",
    name: "Google - Servicos Locais",
    channel: "Google Ads",
    investment: 3200,
    revenue: 14800,
    leads: 85,
    sales: 22,
    roas: 4.63,
    cpl: 37.65,
    status: "ativa",
    avgResponseMin: 3,
  },
  {
    id: "c2",
    name: "Meta - Promocao Verao",
    channel: "Meta Ads",
    investment: 2800,
    revenue: 9600,
    leads: 120,
    sales: 18,
    roas: 3.43,
    cpl: 23.33,
    status: "ativa",
    avgResponseMin: 8,
  },
  {
    id: "c3",
    name: "Google - Remarketing",
    channel: "Google Ads",
    investment: 1500,
    revenue: 7200,
    leads: 45,
    sales: 14,
    roas: 4.8,
    cpl: 33.33,
    status: "ativa",
    avgResponseMin: 2,
  },
  {
    id: "c4",
    name: "Meta - Institucional",
    channel: "Meta Ads",
    investment: 1800,
    revenue: 1200,
    leads: 35,
    sales: 3,
    roas: 0.67,
    cpl: 51.43,
    status: "ativa",
    avgResponseMin: 15,
  },
  {
    id: "c5",
    name: "WhatsApp - Base Clientes",
    channel: "WhatsApp",
    investment: 500,
    revenue: 4800,
    leads: 60,
    sales: 16,
    roas: 9.6,
    cpl: 8.33,
    status: "ativa",
    avgResponseMin: 1,
  },
  {
    id: "c6",
    name: "Google - Palavras Genéricas",
    channel: "Google Ads",
    investment: 2200,
    revenue: 1800,
    leads: 30,
    sales: 4,
    roas: 0.82,
    cpl: 73.33,
    status: "ativa",
    avgResponseMin: 12,
  },
  {
    id: "c7",
    name: "Organico - Blog SEO",
    channel: "Organico",
    investment: 800,
    revenue: 5400,
    leads: 95,
    sales: 12,
    roas: 6.75,
    cpl: 8.42,
    status: "ativa",
    avgResponseMin: 4,
  },
  {
    id: "c8",
    name: "Email - Newsletter",
    channel: "Email",
    investment: 200,
    revenue: 3200,
    leads: 40,
    sales: 10,
    roas: 16.0,
    cpl: 5.0,
    status: "ativa",
    avgResponseMin: 2,
  },
]

// ── Monthly Trend (12 months) ───────────────────────────────────────────────
export const monthlyData: MonthlyData[] = [
  { month: "Mar", receita: 28000, investimento: 9500, leads: 310, vendas: 58 },
  { month: "Abr", receita: 31000, investimento: 10200, leads: 340, vendas: 62 },
  { month: "Mai", receita: 29500, investimento: 10800, leads: 325, vendas: 55 },
  { month: "Jun", receita: 34000, investimento: 11000, leads: 380, vendas: 70 },
  { month: "Jul", receita: 36500, investimento: 11500, leads: 400, vendas: 75 },
  { month: "Ago", receita: 33000, investimento: 12000, leads: 370, vendas: 68 },
  { month: "Set", receita: 38000, investimento: 11800, leads: 420, vendas: 82 },
  { month: "Out", receita: 41000, investimento: 12500, leads: 450, vendas: 88 },
  { month: "Nov", receita: 39500, investimento: 12200, leads: 430, vendas: 84 },
  { month: "Dez", receita: 45000, investimento: 13000, leads: 480, vendas: 95 },
  { month: "Jan", receita: 43000, investimento: 12800, leads: 470, vendas: 90 },
  { month: "Fev", receita: 48000, investimento: 13000, leads: 510, vendas: 99 },
]

// ── Channel Breakdown ───────────────────────────────────────────────────────
export const channelData: ChannelData[] = [
  {
    channel: "Google Ads",
    investment: 6900,
    revenue: 23800,
    roas: 3.45,
    leads: 160,
    sales: 40,
    cpl: 43.13,
    ticketMedio: 595,
  },
  {
    channel: "Meta Ads",
    investment: 4600,
    revenue: 10800,
    roas: 2.35,
    leads: 155,
    sales: 21,
    cpl: 29.68,
    ticketMedio: 514,
  },
  {
    channel: "WhatsApp",
    investment: 500,
    revenue: 4800,
    roas: 9.6,
    leads: 60,
    sales: 16,
    cpl: 8.33,
    ticketMedio: 300,
  },
  {
    channel: "Organico",
    investment: 800,
    revenue: 5400,
    roas: 6.75,
    leads: 95,
    sales: 12,
    cpl: 8.42,
    ticketMedio: 450,
  },
  {
    channel: "Email",
    investment: 200,
    revenue: 3200,
    roas: 16.0,
    leads: 40,
    sales: 10,
    cpl: 5.0,
    ticketMedio: 320,
  },
]

// ── KPI Cards ───────────────────────────────────────────────────────────────
export const kpis: KPI[] = [
  {
    label: "Receita Total",
    value: formatBRL(48000),
    rawValue: 48000,
    change: 11.6,
    prefix: "R$",
  },
  {
    label: "Investimento",
    value: formatBRL(13000),
    rawValue: 13000,
    change: 1.6,
    prefix: "R$",
  },
  {
    label: "ROAS Geral",
    value: "3.69",
    rawValue: 3.69,
    change: 9.8,
  },
  {
    label: "Leads Totais",
    value: formatNumber(510),
    rawValue: 510,
    change: 8.5,
  },
]

// ── Radar de Prejuizo Invisivel ─────────────────────────────────────────────
export interface InvisibleLoss {
  id: string
  title: string
  description: string
  estimatedLoss: number
  cause: string
  recommendation: string
  icon: "clock" | "ban" | "trending-down" | "shuffle"
}

export const invisibleLosses: InvisibleLoss[] = [
  {
    id: "il1",
    title: "Leads nao atendidos a tempo",
    description:
      "38 leads receberam resposta apos 5 minutos. A taxa de conversao cai 80% apos esse tempo.",
    estimatedLoss: 8360,
    cause: "Tempo medio de resposta acima de 5 minutos em 3 campanhas",
    recommendation:
      "Configure respostas automaticas no WhatsApp e aloque um atendente dedicado nos horarios de pico.",
    icon: "clock",
  },
  {
    id: "il2",
    title: "Campanhas com ROAS abaixo de 1",
    description:
      "2 campanhas ativas estao gerando menos receita do que o investido: Meta Institucional (0.67) e Google Genericas (0.82).",
    estimatedLoss: 3000,
    cause: "Segmentacao ampla demais e criativos desatualizados",
    recommendation:
      "Pause as campanhas, revise a segmentacao e teste novos criativos antes de reativar.",
    icon: "ban",
  },
  {
    id: "il3",
    title: "Custo por lead 65% acima da media",
    description:
      "A campanha 'Google - Palavras Genericas' tem CPL de R$73 vs media de R$28.",
    estimatedLoss: 1350,
    cause: "Palavras-chave muito amplas com alta concorrencia",
    recommendation:
      "Substitua por palavras-chave de cauda longa e adicione palavras negativas.",
    icon: "trending-down",
  },
  {
    id: "il4",
    title: "Oportunidade de redistribuicao de verba",
    description:
      "WhatsApp e Email tem ROAS 3-4x maior que Meta Ads, mas recebem apenas 5% da verba total.",
    estimatedLoss: 4200,
    cause: "Distribuicao de verba nao proporcional ao retorno por canal",
    recommendation:
      "Redistribua 20% da verba de Meta Ads para WhatsApp e Email Marketing.",
    icon: "shuffle",
  },
]

export const totalInvisibleLoss = invisibleLosses.reduce(
  (sum, l) => sum + l.estimatedLoss,
  0
)
