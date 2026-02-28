"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, TrendingUp, Users, DollarSign } from "lucide-react"
import {
  Area,
  AreaChart,
  ResponsiveContainer,
} from "recharts"

const miniChartData = [
  { v: 28 },
  { v: 31 },
  { v: 29 },
  { v: 34 },
  { v: 36 },
  { v: 33 },
  { v: 38 },
  { v: 41 },
  { v: 39 },
  { v: 45 },
  { v: 43 },
  { v: 48 },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 lg:flex-row lg:gap-16 lg:px-8">
        {/* Copy */}
        <div className="flex max-w-xl flex-col items-center text-center lg:items-start lg:text-left">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Novo: Radar de Prejuizo Invisivel
          </div>

          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground lg:text-5xl xl:text-6xl">
            Pare de adivinhar.{" "}
            <span className="text-primary">Comece a lucrar.</span>
          </h1>

          <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground lg:text-lg">
            Conecte seus dados de marketing e vendas e receba insights
            automaticos que mostram onde voce esta ganhando — e onde esta
            perdendo dinheiro.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="/dashboard">
                Comece Gratis
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/dashboard">Ver Demo</Link>
            </Button>
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            Sem cartao de credito. Teste gratis por 14 dias.
          </p>
        </div>

        {/* Hero visual — mini dashboard preview */}
        <div className="w-full max-w-md lg:max-w-lg">
          <Card className="overflow-hidden border border-border/60 bg-card shadow-xl shadow-primary/5">
            <div className="border-b border-border bg-muted/50 px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                <div className="h-2.5 w-2.5 rounded-full bg-chart-3/60" />
                <div className="h-2.5 w-2.5 rounded-full bg-chart-2/60" />
                <span className="ml-2 text-xs text-muted-foreground">
                  dashboard.minibi.com.br
                </span>
              </div>
            </div>

            <div className="p-4">
              {/* Mini KPIs */}
              <div className="grid grid-cols-3 gap-3">
                <MiniKPI
                  icon={<DollarSign className="h-3.5 w-3.5" />}
                  label="Receita"
                  value="R$ 48k"
                  change="+11.6%"
                  positive
                />
                <MiniKPI
                  icon={<TrendingUp className="h-3.5 w-3.5" />}
                  label="ROAS"
                  value="3.69"
                  change="+9.8%"
                  positive
                />
                <MiniKPI
                  icon={<Users className="h-3.5 w-3.5" />}
                  label="Leads"
                  value="510"
                  change="+8.5%"
                  positive
                />
              </div>

              {/* Mini chart */}
              <div className="mt-4 h-28 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={miniChartData}>
                    <defs>
                      <linearGradient
                        id="heroGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="oklch(0.45 0.2 265)"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="100%"
                          stopColor="oklch(0.45 0.2 265)"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <Area
                      type="monotone"
                      dataKey="v"
                      stroke="oklch(0.45 0.2 265)"
                      strokeWidth={2}
                      fill="url(#heroGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Mini insight */}
              <div className="mt-3 rounded-md border-l-2 border-emerald-500 bg-emerald-500/5 px-3 py-2">
                <p className="text-xs font-medium text-foreground">
                  WhatsApp tem ROAS 9.6x
                </p>
                <p className="text-xs text-muted-foreground">
                  Considere aumentar investimento neste canal.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

function MiniKPI({
  icon,
  label,
  value,
  change,
  positive,
}: {
  icon: React.ReactNode
  label: string
  value: string
  change: string
  positive: boolean
}) {
  return (
    <div className="rounded-lg border border-border bg-muted/30 p-2.5">
      <div className="flex items-center gap-1 text-muted-foreground">{icon}<span className="text-[10px]">{label}</span></div>
      <p className="mt-1 text-sm font-semibold text-foreground">{value}</p>
      <p
        className={`text-[10px] font-medium ${positive ? "text-emerald-600" : "text-destructive"}`}
      >
        {change}
      </p>
    </div>
  )
}
