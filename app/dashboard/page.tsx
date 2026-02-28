"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { KpiCard } from "@/components/dashboard/kpi-card"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { ChannelChart } from "@/components/dashboard/channel-chart"
import { InsightCard } from "@/components/dashboard/insight-card"
import { CampaignTable } from "@/components/dashboard/campaign-table"
import { kpis, campaigns } from "@/lib/mock-data"
import { generateInsights } from "@/lib/insights-engine"
import { campaigns as allCampaigns, channelData } from "@/lib/mock-data"

const insights = generateInsights(allCampaigns, channelData)
const topCampaigns = [...campaigns].sort((a, b) => b.roas - a.roas).slice(0, 5)

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* KPI row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <KpiCard key={k.label} label={k.label} value={k.value} change={k.change} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart />
        <ChannelChart />
      </div>

      {/* Insights + Top Campaigns */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Insights feed */}
        <div className="lg:col-span-2">
          <Card className="border border-border/60 bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-semibold text-foreground">
                Insights Automaticos
              </CardTitle>
              <Button asChild variant="ghost" size="sm" className="text-xs">
                <Link href="/dashboard/insights">
                  Ver todos
                  <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {insights.slice(0, 4).map((i) => (
                <InsightCard key={i.id} insight={i} compact />
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Top campaigns */}
        <div className="lg:col-span-3">
          <Card className="border border-border/60 bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-semibold text-foreground">
                Top Campanhas por ROAS
              </CardTitle>
              <Button asChild variant="ghost" size="sm" className="text-xs">
                <Link href="/dashboard/campanhas">
                  Ver todas
                  <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <CampaignTable campaigns={topCampaigns} compact />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
