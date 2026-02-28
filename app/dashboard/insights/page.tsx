"use client"

import { useState } from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { InsightCard } from "@/components/dashboard/insight-card"
import { generateInsights, type Insight } from "@/lib/insights-engine"
import { campaigns, channelData } from "@/lib/mock-data"

const allInsights = generateInsights(campaigns, channelData)

type Tab = "todos" | "critical" | "warning" | "success"

const tabConfig: { value: Tab; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "critical", label: "Criticos" },
  { value: "warning", label: "Alertas" },
  { value: "success", label: "Positivos" },
]

export default function InsightsPage() {
  const [tab, setTab] = useState<Tab>("todos")

  const filtered: Insight[] =
    tab === "todos"
      ? allInsights
      : allInsights.filter((i) => i.severity === tab)

  const criticalCount = allInsights.filter((i) => i.severity === "critical").length
  const warningCount = allInsights.filter((i) => i.severity === "warning").length

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground">Insights Automaticos</h2>
        <p className="text-sm text-muted-foreground">
          O motor de analise identificou{" "}
          <span className="font-medium text-foreground">{allInsights.length} insights</span>{" "}
          nos seus dados.
        </p>
      </div>

      {/* Summary badges */}
      <div className="flex flex-wrap gap-3">
        {criticalCount > 0 && (
          <Badge variant="destructive" className="text-xs">
            {criticalCount} critico{criticalCount > 1 ? "s" : ""}
          </Badge>
        )}
        {warningCount > 0 && (
          <Badge className="bg-amber-500/10 text-xs text-amber-600 hover:bg-amber-500/20">
            {warningCount} alerta{warningCount > 1 ? "s" : ""}
          </Badge>
        )}
        <Badge className="bg-emerald-500/10 text-xs text-emerald-600 hover:bg-emerald-500/20">
          {allInsights.filter((i) => i.severity === "success").length} positivo
          {allInsights.filter((i) => i.severity === "success").length > 1 ? "s" : ""}
        </Badge>
      </div>

      {/* Tabs */}
      <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)}>
        <TabsList>
          {tabConfig.map((t) => (
            <TabsTrigger key={t.value} value={t.value}>
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Insights list */}
      <div className="space-y-4">
        {filtered.map((insight) => (
          <div key={insight.id} className="space-y-2">
            <InsightCard insight={insight} />
            {insight.math && (
              <div className="ml-7 rounded-md border border-border/60 bg-muted/30 px-4 py-2.5">
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">Calculo: </span>
                  {insight.math}
                </p>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Nenhum insight encontrado nesta categoria.
          </p>
        )}
      </div>
    </div>
  )
}
