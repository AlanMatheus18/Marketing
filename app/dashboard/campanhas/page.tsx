"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CampaignTable } from "@/components/dashboard/campaign-table"
import { campaigns, formatBRL } from "@/lib/mock-data"

const channels = ["Todos", "Google Ads", "Meta Ads", "WhatsApp", "Organico", "Email"]

export default function CampanhasPage() {
  const [filter, setFilter] = useState("Todos")

  const filtered =
    filter === "Todos"
      ? campaigns
      : campaigns.filter((c) => c.channel === filter)

  const total = filtered.length
  const profitable = filtered.filter((c) => c.roas >= 1).length
  const losing = filtered.filter((c) => c.roas < 1).length

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">Campanhas</h2>
          <p className="text-sm text-muted-foreground">
            Gerencie e analise todas as suas campanhas de marketing.
          </p>
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {channels.map((ch) => (
              <SelectItem key={ch} value={ch}>
                {ch}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <SummaryCard label="Total de Campanhas" value={String(total)} />
        <SummaryCard
          label="Campanhas Lucrativas"
          value={String(profitable)}
          color="text-emerald-600"
        />
        <SummaryCard
          label="Campanhas em Prejuizo"
          value={String(losing)}
          color="text-destructive"
        />
      </div>

      {/* Full table */}
      <Card className="border border-border/60 bg-card">
        <CardContent className="pt-4">
          <CampaignTable campaigns={filtered} />
        </CardContent>
      </Card>

      {/* Totals */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MiniStat label="Investimento Total" value={formatBRL(filtered.reduce((s, c) => s + c.investment, 0))} />
        <MiniStat label="Receita Total" value={formatBRL(filtered.reduce((s, c) => s + c.revenue, 0))} />
        <MiniStat label="Total Leads" value={String(filtered.reduce((s, c) => s + c.leads, 0))} />
        <MiniStat label="Total Vendas" value={String(filtered.reduce((s, c) => s + c.sales, 0))} />
      </div>
    </div>
  )
}

function SummaryCard({
  label,
  value,
  color,
}: {
  label: string
  value: string
  color?: string
}) {
  return (
    <Card className="border border-border/60 bg-card">
      <CardContent className="p-5">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className={`mt-1 text-2xl font-bold ${color ?? "text-foreground"}`}>{value}</p>
      </CardContent>
    </Card>
  )
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <Card className="border border-border/60 bg-card">
      <CardContent className="p-4">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="mt-1 text-lg font-semibold text-foreground">{value}</p>
      </CardContent>
    </Card>
  )
}
