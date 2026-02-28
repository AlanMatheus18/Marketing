import {
  BarChart3,
  Lightbulb,
  ShieldAlert,
  GitCompareArrows,
  Share2,
  FileText,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const features = [
  {
    icon: BarChart3,
    title: "Dashboard Inteligente",
    description:
      "KPIs em tempo real com visualizacoes claras. Veja receita, ROAS, leads e vendas de todos os canais num so lugar.",
  },
  {
    icon: Lightbulb,
    title: "Insights Automaticos",
    description:
      "Recomendacoes em linguagem simples, sem jargao tecnico. O sistema analisa seus dados e diz o que fazer.",
  },
  {
    icon: ShieldAlert,
    title: "Radar de Prejuizo Invisivel",
    description:
      "Descubra perdas ocultas: leads nao atendidos, campanhas deficitarias e oportunidades de redistribuicao de verba.",
  },
  {
    icon: GitCompareArrows,
    title: "Comparacao de Periodos",
    description:
      "Compare meses, trimestres ou anos para entender a evolucao do seu marketing e tomar decisoes baseadas em dados.",
  },
  {
    icon: Share2,
    title: "Multi-Canal",
    description:
      "Conecte Google Ads, Meta Ads, WhatsApp, Email e canais organicos. Tudo centralizado num unico painel.",
  },
  {
    icon: FileText,
    title: "Relatorios PDF",
    description:
      "Gere relatorios profissionais com um clique. Compartilhe com sua equipe ou socios de forma simples.",
  },
]

export function Features() {
  return (
    <section id="funcionalidades" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
            Tudo que voce precisa para entender seu marketing
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground lg:text-lg">
            Feito para donos de pequenas empresas que querem resultados, nao
            planilhas complicadas.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card
              key={f.title}
              className="group border border-border/60 bg-card transition-shadow hover:shadow-md hover:shadow-primary/5"
            >
              <CardHeader>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <f.icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-base text-foreground">{f.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {f.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
