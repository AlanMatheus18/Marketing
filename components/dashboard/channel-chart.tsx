"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { channelData } from "@/lib/mock-data"

export function ChannelChart() {
  return (
    <Card className="border border-border/60 bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-foreground">
          ROAS por Canal
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={channelData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91 0.01 265)" horizontal={false} />
              <XAxis
                type="number"
                tick={{ fontSize: 12, fill: "oklch(0.5 0.03 265)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="channel"
                tick={{ fontSize: 12, fill: "oklch(0.5 0.03 265)" }}
                axisLine={false}
                tickLine={false}
                width={90}
              />
              <Tooltip
                formatter={(value: number) => [`${value.toFixed(2)}x`, "ROAS"]}
                contentStyle={{
                  background: "oklch(1 0 0)",
                  border: "1px solid oklch(0.91 0.01 265)",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Bar
                dataKey="roas"
                fill="oklch(0.45 0.2 265)"
                radius={[0, 4, 4, 0]}
                barSize={28}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
