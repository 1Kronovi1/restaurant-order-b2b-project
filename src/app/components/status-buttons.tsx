// components/botoes-status.tsx
'use client'

import { Button } from "@/components/ui/button"
import { atualizarStatusAction } from "@/app/actions/make-order"
import type { StatusPedido } from "@/app/data/pedidos"

type BotoesStatusProps = {
  id: number
  statusAtual: StatusPedido
}

export function BotoesStatus({ id, statusAtual }: BotoesStatusProps) {
  if (statusAtual === "entregue") {
    return <span className="text-sm text-muted-foreground">Pedido finalizado</span>
  }

  return (
    <div className="flex gap-2">
      {statusAtual === "pendente" && (
        <Button size="sm" onClick={() => atualizarStatusAction(id, "pronto")}>
          Marcar como pronto
        </Button>
      )}
      {statusAtual === "pronto" && (
        <Button size="sm" onClick={() => atualizarStatusAction(id, "entregue")}>
          Marcar como entregue
        </Button>
      )}
    </div>
  )
}