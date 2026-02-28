import {
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Info,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { Insight, InsightSeverity } from "@/lib/insights-engine"

const config: Record<
  InsightSeverity,
  { border: string; bg: string; icon: typeof Info; iconColor: string }
> = {
  critical: {
    border: "border-l-destructive",
    bg: "bg-destructive/5",
    icon: AlertCircle,
    iconColor: "text-destructive",
  },
  warning: {
    border: "border-l-amber-500",
    bg: "bg-amber-500/5",
    icon: AlertTriangle,
    iconColor: "text-amber-600",
  },
  success: {
    border: "border-l-emerald-500",
    bg: "bg-emerald-500/5",
    icon: CheckCircle2,
    iconColor: "text-emerald-600",
  },
  info: {
    border: "border-l-chart-5",
    bg: "bg-chart-5/5",
    icon: Info,
    iconColor: "text-chart-5",
  },
}

interface InsightCardProps {
  insight: Insight
  compact?: boolean
}

export function InsightCard({ insight, compact }: InsightCardProps) {
  const c = config[insight.severity]
  const Icon = c.icon

  return (
    <div
      className={cn(
        "rounded-lg border-l-4 border border-border/60 p-4",
        c.border,
        c.bg
      )}
    >
      <div className="flex items-start gap-3">
        <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", c.iconColor)} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">{insight.title}</p>
          {!compact && (
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {insight.description}
            </p>
          )}
          {!compact && insight.recommendation && (
            <p className="mt-2 text-xs font-medium text-foreground">
              Recomendacao:{" "}
              <span className="font-normal text-muted-foreground">
                {insight.recommendation}
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
