// actions/pedidos.ts
'use server'

import { criarPedido, atualizarStatusPedido, buscarPedidoPorId, type StatusPedido } from "@/app/data/pedidos"
import { revalidatePath } from "next/cache"

export async function criarPedidoAction(dados: {
  mesa: string
  cliente: string
  item: string
  quantidade: number
}) {
  const pedido = criarPedido(dados)
  revalidatePath("/pedidos")
  return pedido
}

export async function buscarStatusAction(id: number): Promise<StatusPedido | null> {
  const pedido = buscarPedidoPorId(id)
  return pedido ? pedido.status : null
}

export async function atualizarStatusAction(id: number, novoStatus: StatusPedido) {
  atualizarStatusPedido(id, novoStatus)
  revalidatePath("/pedidos")
}