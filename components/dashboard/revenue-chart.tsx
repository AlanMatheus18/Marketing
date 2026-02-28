"use client"

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { monthlyData, formatBRL } from "@/lib/mock-data"

export function RevenueChart() {
  return (
    <Card className="border border-border/60 bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-foreground">
          Receita vs Investimento
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="receitaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.45 0.2 265)" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="oklch(0.45 0.2 265)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="investGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.58 0.22 17)" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="oklch(0.58 0.22 17)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91 0.01 265)" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: "oklch(0.5 0.03 265)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "oklch(0.5 0.03 265)" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                formatter={(value: number, name: string) => [
                  formatBRL(value),
                  name === "receita" ? "Receita" : "Investimento",
                ]}
                contentStyle={{
                  background: "oklch(1 0 0)",
                  border: "1px solid oklch(0.91 0.01 265)",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey="receita"
                stroke="oklch(0.45 0.2 265)"
                strokeWidth={2}
                fill="url(#receitaGrad)"
              />
              <Area
                type="monotone"
                dataKey="investimento"
                stroke="oklch(0.58 0.22 17)"
                strokeWidth={2}
                fill="url(#investGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full" style={{ background: "oklch(0.45 0.2 265)" }} />
            <span className="text-xs text-muted-foreground">Receita</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full" style={{ background: "oklch(0.58 0.22 17)" }} />
            <span className="text-xs text-muted-foreground">Investimento</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
