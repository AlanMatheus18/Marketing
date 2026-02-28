import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Carla Mendes",
    company: "Studio Bella - Estetica",
    initials: "CM",
    quote:
      "Descobri que estava perdendo R$ 3.000/mes com campanhas que nao convertiam. Em 2 semanas o Mini BI se pagou.",
  },
  {
    name: "Rafael Oliveira",
    company: "TechFix - Assistencia",
    initials: "RO",
    quote:
      "Finalmente consigo ver de forma clara qual canal de marketing traz mais clientes. Parei de desperdicar verba no Facebook.",
  },
  {
    name: "Ana Costa",
    company: "Padaria Doce Sabor",
    initials: "AC",
    quote:
      "O Radar de Prejuizo mostrou que eu demorava demais para responder os leads do Google. Ajustei e as vendas subiram 30%.",
  },
]

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
            Quem usa, recomenda
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground lg:text-lg">
            Pequenas empresas que transformaram seus resultados com dados.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card
              key={t.name}
              className="border border-border/60 bg-card"
            >
              <CardContent className="pt-6">
                <p className="text-sm leading-relaxed text-foreground italic">
                  {`"${t.quote}"`}
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="bg-primary/10 text-xs font-medium text-primary">
                      {t.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.company}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
