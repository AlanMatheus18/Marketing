"use client"

import { useState, useCallback } from "react"
import { Upload, FileSpreadsheet, CheckCircle2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const mockParsedData = [
  {
    campanha: "Google - Servicos Locais",
    canal: "Google Ads",
    investimento: "R$ 3.200",
    receita: "R$ 14.800",
    leads: "85",
  },
  {
    campanha: "Meta - Promocao Verao",
    canal: "Meta Ads",
    investimento: "R$ 2.800",
    receita: "R$ 9.600",
    leads: "120",
  },
  {
    campanha: "WhatsApp - Base Clientes",
    canal: "WhatsApp",
    investimento: "R$ 500",
    receita: "R$ 4.800",
    leads: "60",
  },
]

export default function UploadPage() {
  const [uploaded, setUploaded] = useState(false)
  const [dragging, setDragging] = useState(false)

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    // Simulate upload
    setUploaded(true)
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setDragging(false)
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground">Upload de Dados</h2>
        <p className="text-sm text-muted-foreground">
          Importe seus dados de campanhas via arquivo CSV.
        </p>
      </div>

      {!uploaded ? (
        <Card className="border border-border/60 bg-card">
          <CardContent className="p-8">
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => setUploaded(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setUploaded(true)
              }}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 transition-colors ${
                dragging
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50 hover:bg-muted/30"
              }`}
            >
              <Upload className="mb-4 h-10 w-10 text-muted-foreground" />
              <p className="text-sm font-medium text-foreground">
                Arraste seu arquivo CSV ou clique para selecionar
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Formatos aceitos: .csv, .xlsx (max 10MB)
              </p>
            </div>

            <div className="mt-6 flex flex-col items-center gap-3">
              <p className="text-xs text-muted-foreground">
                Precisa de um modelo? Baixe nosso template:
              </p>
              <Button variant="outline" size="sm">
                <FileSpreadsheet className="mr-2 h-3.5 w-3.5" />
                Baixar Template CSV
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Success state */}
          <Card className="border border-emerald-500/30 bg-emerald-500/5">
            <CardContent className="flex items-center gap-3 p-5">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  Arquivo importado com sucesso!
                </p>
                <p className="text-xs text-muted-foreground">
                  3 campanhas encontradas no arquivo campanhas_fev2026.csv
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Preview table */}
          <Card className="border border-border/60 bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold text-foreground">
                Pre-visualizacao dos dados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-foreground">Campanha</TableHead>
                      <TableHead className="text-foreground">Canal</TableHead>
                      <TableHead className="text-right text-foreground">Investimento</TableHead>
                      <TableHead className="text-right text-foreground">Receita</TableHead>
                      <TableHead className="text-right text-foreground">Leads</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockParsedData.map((row) => (
                      <TableRow key={row.campanha}>
                        <TableCell className="font-medium text-foreground">
                          {row.campanha}
                        </TableCell>
                        <TableCell className="text-muted-foreground">{row.canal}</TableCell>
                        <TableCell className="text-right text-muted-foreground">
                          {row.investimento}
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground">
                          {row.receita}
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground">
                          {row.leads}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="mt-4 flex gap-3">
                <Button size="sm">Confirmar Importacao</Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setUploaded(false)}
                >
                  Importar Outro Arquivo
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
