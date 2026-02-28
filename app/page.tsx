import Link from "next/link"
import { ArrowRight, ShieldAlert, Clock, Ban, Shuffle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "@/components/landing/navbar"
import { Hero } from "@/components/landing/hero"
import { Features } from "@/components/landing/features"
import { Pricing } from "@/components/landing/pricing"
import { Testimonials } from "@/components/landing/testimonials"
import { Footer } from "@/components/landing/footer"

const painPoints = [
  {
    question: "Qual canal de marketing gera mais lucro real?",
    description: "Nao faturamento, mas lucro — descontando o investimento.",
  },
  {
    question: "Quanto voce perde com leads nao atendidos?",
    description: "Cada minuto de atraso reduz drasticamente a chance de venda.",
  },
  {
    question: "Quais campanhas estao dando prejuizo agora?",
    description: "Investir mais nem sempre significa vender mais.",
  },
]

const radarExamples = [
  {
    icon: Clock,
    title: "Leads nao atendidos",
    description:
      "38 leads receberam resposta apos 5 minutos. Perda estimada: R$ 8.360/mes.",
  },
  {
    icon: Ban,
    title: "Campanhas deficitarias",
    description:
      "2 campanhas ativas gerando menos receita que o investido. Prejuizo: R$ 3.000/mes.",
  },
  {
    icon: Shuffle,
    title: "Verba mal distribuida",
    description:
      "Canais com maior ROAS recebem apenas 5% da verba. Oportunidade perdida: R$ 4.200/mes.",
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />

      {/* Social proof bar */}
      <section className="border-y border-border bg-muted/30 py-6">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-8 px-4 text-center md:gap-16">
          <Stat value="500+" label="empresas ativas" />
          <Stat value="R$ 2M+" label="em economia identificada" />
          <Stat value="4.9" label="estrelas de avaliacao" />
        </div>
      </section>

      {/* Pain points */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
              Voce sabe responder?
            </h2>
            <p className="mt-4 text-pretty text-muted-foreground lg:text-lg">
              Se nao tem certeza, voce precisa do Mini BI.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {painPoints.map((p) => (
              <Card
                key={p.question}
                className="border border-border/60 bg-card"
              >
                <CardContent className="pt-6">
                  <p className="text-lg font-semibold text-foreground">
                    {p.question}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Features />

      {/* Radar highlight */}
      <section className="bg-muted/30 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 rounded-full bg-destructive/10 px-3 py-1 text-xs font-medium text-destructive">
                <ShieldAlert className="h-3.5 w-3.5" />
                Exclusivo
              </div>
              <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
                Radar de Prejuizo Invisivel
              </h2>
              <p className="mt-4 max-w-lg text-pretty leading-relaxed text-muted-foreground">
                Nosso motor de analise identifica automaticamente perdas que voce
                nao consegue ver nas planilhas: leads ignorados, campanhas
                deficitarias e verbas mal alocadas.
              </p>
              <Button asChild className="mt-6" variant="outline">
                <Link href="/dashboard/radar">
                  Ver no Dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="w-full max-w-md space-y-4">
              {radarExamples.map((ex) => (
                <Card
                  key={ex.title}
                  className="border-l-4 border-l-destructive border-border/60 bg-card"
                >
                  <CardContent className="flex items-start gap-3 pt-4 pb-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                      <ex.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {ex.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {ex.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Pricing />
      <Testimonials />

      {/* Final CTA */}
      <section className="border-t border-border bg-primary/5 py-20 lg:py-28">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
            Comece a descobrir onde seu dinheiro esta indo
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground lg:text-lg">
            Conecte seus dados em minutos e receba insights imediatos. Sem
            complicacao.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/dashboard">
              Comece Gratis Agora
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  )
}
