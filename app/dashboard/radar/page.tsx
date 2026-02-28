import {
  ShieldAlert,
  Clock,
  Ban,
  TrendingDown,
  Shuffle,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  invisibleLosses,
  totalInvisibleLoss,
  formatBRL,
} from "@/lib/mock-data"
import type { InvisibleLoss } from "@/lib/mock-data"

const iconMap: Record<InvisibleLoss["icon"], typeof Clock> = {
  clock: Clock,
  ban: Ban,
  "trending-down": TrendingDown,
  shuffle: Shuffle,
}

const totalBudget = 13000
const lossPercent = Math.round((totalInvisibleLoss / totalBudget) * 100)

export default function RadarPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-destructive" />
          <h2 className="text-xl font-bold text-foreground">
            Radar de Prejuizo Invisivel
          </h2>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          Perdas que nao aparecem nos relatorios tradicionais mas impactam
          diretamente seu lucro.
        </p>
      </div>

      {/* Total loss card */}
      <Card className="border-2 border-destructive/30 bg-destructive/5">
        <CardContent className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Prejuizo Invisivel Estimado
              </p>
              <p className="mt-1 text-3xl font-bold text-destructive">
                {formatBRL(totalInvisibleLoss)}
                <span className="text-base font-normal text-muted-foreground">
                  /mes
                </span>
              </p>
            </div>
            <div className="w-full max-w-xs space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  % do orcamento total afetado
                </span>
                <span className="font-semibold text-destructive">{lossPercent}%</span>
              </div>
              <Progress value={lossPercent} className="h-2.5 [&>div]:bg-destructive" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Explanation */}
      <Card className="border border-border/60 bg-card">
        <CardContent className="p-5">
          <h3 className="text-sm font-semibold text-foreground">
            Como funciona o Radar?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Nosso motor de analise cruza dados de campanhas, tempos de resposta e
            custos por canal para identificar quatro tipos de perda invisivel:
            leads nao atendidos a tempo, campanhas que gastam mais do que
            retornam, custos fora da media, e oportunidades de redistribuicao de
            verba. Para cada item, calculamos o prejuizo estimado e sugerimos
            acoes concretas.
          </p>
        </CardContent>
      </Card>

      {/* Loss cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {invisibleLosses.map((loss) => {
          const Icon = iconMap[loss.icon]
          return (
            <Card
              key={loss.id}
              className="border-l-4 border-l-destructive border-border/60 bg-card"
            >
              <CardHeader className="pb-2">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-sm font-semibold text-foreground">
                      {loss.title}
                    </CardTitle>
                    <p className="mt-0.5 text-lg font-bold text-destructive">
                      {formatBRL(loss.estimatedLoss)}
                      <span className="text-xs font-normal text-muted-foreground">
                        /mes
                      </span>
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {loss.description}
                </p>
                <div className="rounded-md bg-muted/50 px-3 py-2">
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">Causa: </span>
                    {loss.cause}
                  </p>
                </div>
                <div className="rounded-md border border-emerald-500/20 bg-emerald-500/5 px-3 py-2">
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-emerald-600">
                      Recomendacao:{" "}
                    </span>
                    {loss.recommendation}
                  </p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
