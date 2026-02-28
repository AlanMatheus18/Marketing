import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { formatPercent } from "@/lib/mock-data"

interface KpiCardProps {
  label: string
  value: string
  change: number
}

export function KpiCard({ label, value, change }: KpiCardProps) {
  const positive = change >= 0

  return (
    <Card className="border border-border/60 bg-card">
      <CardContent className="p-5">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="mt-2 text-2xl font-bold text-foreground">{value}</p>
        <div className="mt-2 flex items-center gap-1">
          {positive ? (
            <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5 text-destructive" />
          )}
          <span
            className={cn(
              "text-xs font-medium",
              positive ? "text-emerald-600" : "text-destructive"
            )}
          >
            {formatPercent(change)}
          </span>
          <span className="text-xs text-muted-foreground">vs mes anterior</span>
        </div>
      </CardContent>
    </Card>
  )
}
