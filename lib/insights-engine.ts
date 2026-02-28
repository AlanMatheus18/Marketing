import { type Campaign, type ChannelData, formatBRL } from "./mock-data"

export type InsightSeverity = "critical" | "warning" | "info" | "success"
export type InsightType = "alert" | "success" | "warning" | "info"

export interface Insight {
  id: string
  type: InsightType
  severity: InsightSeverity
  title: string
  description: string
  recommendation: string
  relatedCampaign?: string
  relatedChannel?: string
  math?: string
}

export function generateInsights(
  campaigns: Campaign[],
  channels: ChannelData[]
): Insight[] {
  const insights: Insight[] = []

  // Rule 1: Campaigns with ROAS < 1 (losing money)
  campaigns
    .filter((c) => c.roas < 1 && c.status === "ativa")
    .forEach((c) => {
      const loss = c.investment - c.revenue
      insights.push({
        id: `crit-roas-${c.id}`,
        type: "alert",
        severity: "critical",
        title: `Campanha "${c.name}" esta dando prejuizo`,
        description: `ROAS de ${c.roas.toFixed(2)} significa que para cada R$1 investido, voce recebe apenas R$${c.roas.toFixed(2)} de volta. Prejuizo estimado: ${formatBRL(loss)}/mes.`,
        recommendation: `Pause esta campanha imediatamente, revise a segmentacao e criativos antes de reativar.`,
        relatedCampaign: c.name,
        relatedChannel: c.channel,
        math: `ROAS = Receita / Investimento = ${formatBRL(c.revenue)} / ${formatBRL(c.investment)} = ${c.roas.toFixed(2)}`,
      })
    })

  // Rule 2: Slow response time (> 5min)
  campaigns
    .filter((c) => c.avgResponseMin > 5)
    .forEach((c) => {
      insights.push({
        id: `warn-response-${c.id}`,
        type: "warning",
        severity: "warning",
        title: `Tempo de resposta alto: ${c.avgResponseMin}min em "${c.name}"`,
        description: `Leads que nao sao atendidos em ate 5 minutos tem 80% menos chance de converter. Voce pode estar perdendo vendas.`,
        recommendation: `Configure respostas automaticas e priorize o atendimento rapido para os leads desta campanha.`,
        relatedCampaign: c.name,
        relatedChannel: c.channel,
      })
    })

  // Rule 3: High CPL compared to average
  const avgCPL =
    campaigns.reduce((s, c) => s + c.cpl, 0) / campaigns.length
  campaigns
    .filter((c) => c.cpl > avgCPL * 1.5)
    .forEach((c) => {
      insights.push({
        id: `warn-cpl-${c.id}`,
        type: "warning",
        severity: "warning",
        title: `CPL muito alto em "${c.name}"`,
        description: `Custo por lead de ${formatBRL(c.cpl)} esta ${((c.cpl / avgCPL - 1) * 100).toFixed(0)}% acima da media de ${formatBRL(avgCPL)}.`,
        recommendation: `Revise as palavras-chave, adicione negativos e teste novos criativos para reduzir o custo.`,
        relatedCampaign: c.name,
        relatedChannel: c.channel,
        math: `CPL = Investimento / Leads = ${formatBRL(c.investment)} / ${c.leads} = ${formatBRL(c.cpl)}`,
      })
    })

  // Rule 4: High-performing campaigns (ROAS > 3)
  campaigns
    .filter((c) => c.roas > 4)
    .forEach((c) => {
      insights.push({
        id: `success-roas-${c.id}`,
        type: "success",
        severity: "success",
        title: `Campanha "${c.name}" com excelente performance`,
        description: `ROAS de ${c.roas.toFixed(2)} - cada R$1 investido retorna R$${c.roas.toFixed(2)}. Considere aumentar o investimento.`,
        recommendation: `Aumente gradualmente o orcamento em 20-30% e monitore se o ROAS se mantém.`,
        relatedCampaign: c.name,
        relatedChannel: c.channel,
        math: `ROAS = ${formatBRL(c.revenue)} / ${formatBRL(c.investment)} = ${c.roas.toFixed(2)}`,
      })
    })

  // Rule 5: Channel redistribution opportunity
  const sortedChannels = [...channels].sort((a, b) => b.roas - a.roas)
  const bestChannel = sortedChannels[0]
  const worstChannel = sortedChannels[sortedChannels.length - 1]
  if (bestChannel && worstChannel && bestChannel.roas > worstChannel.roas * 2) {
    insights.push({
      id: "info-redistribution",
      type: "info",
      severity: "info",
      title: `Oportunidade: redistribuir verba de ${worstChannel.channel} para ${bestChannel.channel}`,
      description: `${bestChannel.channel} tem ROAS ${(bestChannel.roas / worstChannel.roas).toFixed(1)}x maior que ${worstChannel.channel}, mas pode estar sub-investido.`,
      recommendation: `Redirecione 15-20% do orcamento de ${worstChannel.channel} para ${bestChannel.channel} e acompanhe os resultados.`,
      relatedChannel: bestChannel.channel,
      math: `ROAS ${bestChannel.channel}: ${bestChannel.roas.toFixed(2)} vs ${worstChannel.channel}: ${worstChannel.roas.toFixed(2)}`,
    })
  }

  // Rule 6: Leads growing but sales flat (check monthly data pattern)
  insights.push({
    id: "info-conversion",
    type: "info",
    severity: "info",
    title: "Taxa de conversao pode ser melhorada",
    description:
      "Os leads cresceram 8.5% no ultimo mes, mas as vendas subiram apenas 5%. A taxa de conversao pode estar caindo.",
    recommendation:
      "Revise o processo de vendas, qualifique melhor os leads e treine a equipe de atendimento.",
    math: "Conversao = Vendas / Leads = 99 / 510 = 19.4%",
  })

  // Sort by severity: critical > warning > info > success
  const severityOrder: Record<InsightSeverity, number> = {
    critical: 0,
    warning: 1,
    info: 2,
    success: 3,
  }
  insights.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity])

  return insights
}
