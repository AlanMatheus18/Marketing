import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const plans = [
  {
    name: "Starter",
    price: "Gratis",
    period: "",
    description: "Para comecar a entender seus dados.",
    popular: false,
    features: [
      "1 canal de marketing",
      "Dashboard basico",
      "5 insights por mes",
      "Upload CSV",
      "Historico de 30 dias",
    ],
  },
  {
    name: "Pro",
    price: "R$ 97",
    period: "/mes",
    description: "Para quem quer crescer com inteligencia.",
    popular: true,
    features: [
      "Canais ilimitados",
      "Dashboard completo",
      "Insights ilimitados",
      "Radar de Prejuizo Invisivel",
      "Comparacao de periodos",
      "Relatorios PDF",
      "Suporte prioritario",
    ],
  },
  {
    name: "Enterprise",
    price: "R$ 297",
    period: "/mes",
    description: "Para equipes e multiplos negocios.",
    popular: false,
    features: [
      "Tudo do Pro",
      "Multiplas empresas",
      "API de integracao",
      "Usuarios ilimitados",
      "Onboarding dedicado",
      "SLA garantido",
      "Dashboard customizado",
    ],
  },
]

export function Pricing() {
  return (
    <section id="precos" className="bg-muted/30 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
            Planos simples, sem surpresas
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground lg:text-lg">
            Comece gratis e escale conforme seu negocio cresce.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                "relative flex flex-col border bg-card",
                plan.popular
                  ? "border-primary shadow-lg shadow-primary/10"
                  : "border-border/60"
              )}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                  Mais Popular
                </Badge>
              )}
              <CardHeader>
                <CardTitle className="text-lg text-foreground">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-muted-foreground">{plan.period}</span>
                  )}
                </div>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col">
                <ul className="flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className="mt-8 w-full"
                  variant={plan.popular ? "default" : "outline"}
                >
                  <Link href="/dashboard">
                    {plan.price === "Gratis" ? "Comecar Gratis" : "Assinar Agora"}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
