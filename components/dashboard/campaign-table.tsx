import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { type Campaign, formatBRL } from "@/lib/mock-data"

const channelColors: Record<string, string> = {
  "Google Ads": "bg-chart-5/10 text-chart-5",
  "Meta Ads": "bg-chart-1/10 text-chart-1",
  WhatsApp: "bg-chart-2/10 text-chart-2",
  Organico: "bg-chart-3/10 text-chart-3",
  Email: "bg-chart-4/10 text-chart-4",
}

function roasColor(roas: number) {
  if (roas >= 3) return "text-emerald-600 font-semibold"
  if (roas >= 1) return "text-amber-600 font-medium"
  return "text-destructive font-semibold"
}

interface CampaignTableProps {
  campaigns: Campaign[]
  compact?: boolean
}

export function CampaignTable({ campaigns, compact }: CampaignTableProps) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-foreground">Campanha</TableHead>
            <TableHead className="text-foreground">Canal</TableHead>
            {!compact && <TableHead className="text-right text-foreground">Investimento</TableHead>}
            <TableHead className="text-right text-foreground">Receita</TableHead>
            {!compact && <TableHead className="text-right text-foreground">Leads</TableHead>}
            {!compact && <TableHead className="text-right text-foreground">Vendas</TableHead>}
            <TableHead className="text-right text-foreground">ROAS</TableHead>
            {!compact && <TableHead className="text-foreground">Status</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {campaigns.map((c) => (
            <TableRow key={c.id}>
              <TableCell className="font-medium text-foreground">{c.name}</TableCell>
              <TableCell>
                <Badge
                  variant="secondary"
                  className={cn(
                    "text-xs",
                    channelColors[c.channel] ?? ""
                  )}
                >
                  {c.channel}
                </Badge>
              </TableCell>
              {!compact && (
                <TableCell className="text-right text-muted-foreground">
                  {formatBRL(c.investment)}
                </TableCell>
              )}
              <TableCell className="text-right text-muted-foreground">
                {formatBRL(c.revenue)}
              </TableCell>
              {!compact && (
                <TableCell className="text-right text-muted-foreground">
                  {c.leads}
                </TableCell>
              )}
              {!compact && (
                <TableCell className="text-right text-muted-foreground">
                  {c.sales}
                </TableCell>
              )}
              <TableCell className={cn("text-right", roasColor(c.roas))}>
                {c.roas.toFixed(2)}x
              </TableCell>
              {!compact && (
                <TableCell>
                  <Badge
                    variant={
                      c.status === "ativa"
                        ? "default"
                        : c.status === "pausada"
                          ? "secondary"
                          : "outline"
                    }
                    className={cn(
                      "text-xs capitalize",
                      c.status === "ativa" && "bg-emerald-500/10 text-emerald-600"
                    )}
                  >
                    {c.status}
                  </Badge>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
