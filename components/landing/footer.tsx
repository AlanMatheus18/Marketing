import Link from "next/link"
import { BarChart3 } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 md:flex-row md:justify-between lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
            <BarChart3 className="h-3.5 w-3.5 text-primary-foreground" />
          </div>
          <span className="text-sm font-bold text-foreground">Mini BI</span>
        </Link>

        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <a href="#funcionalidades" className="transition-colors hover:text-foreground">
            Funcionalidades
          </a>
          <a href="#precos" className="transition-colors hover:text-foreground">
            Precos
          </a>
          <a href="#depoimentos" className="transition-colors hover:text-foreground">
            Depoimentos
          </a>
        </div>

        <p className="text-xs text-muted-foreground">
          2026 Mini BI. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
