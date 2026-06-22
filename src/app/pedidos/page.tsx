// app/pedidos/page.tsx
export const dynamic = "force-dynamic"

import { listarPedidos } from "@/app/data/pedidos"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { BotoesStatus } from "@/app/components/status-buttons"
import type { StatusPedido } from "@/app/data/pedidos"

const variantePorStatus: Record<StatusPedido, "secondary" | "default" | "outline"> = {
  pendente: "secondary",
  pronto: "default",
  entregue: "outline",
}

export default function PedidosPage() {
  const pedidos = listarPedidos()

  const totalPendentes = pedidos.filter((p) => p.status === "pendente").length
  const totalProntos = pedidos.filter((p) => p.status === "pronto").length
  const totalEntregues = pedidos.filter((p) => p.status === "entregue").length

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Painel de Pedidos</h1>
          <p className="text-slate-500">Gerenciamento de pedidos em tempo real</p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Pendentes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-slate-900">{totalPendentes}</p>
            </CardContent>
          </Card>

          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Prontos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-primary">{totalProntos}</p>
            </CardContent>
          </Card>

          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Entregues</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-slate-400">{totalEntregues}</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg text-slate-900">Todos os pedidos</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mesa</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead>Quantidade</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pedidos.map((pedido) => (
                  <TableRow key={pedido.id} className="hover:bg-slate-50">
                    <TableCell className="font-medium">Mesa: {pedido.mesa}</TableCell>
                    <TableCell>{pedido.cliente}</TableCell>
                    <TableCell>{pedido.item}</TableCell>
                    <TableCell>{pedido.quantidade}</TableCell>
                    <TableCell>
                      <Badge variant={variantePorStatus[pedido.status]}>{pedido.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <BotoesStatus id={pedido.id} statusAtual={pedido.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}