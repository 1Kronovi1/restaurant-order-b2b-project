// src/app/data/pedidos.ts
import fs from "fs"
import path from "path"

export type StatusPedido = "pendente" | "pronto" | "entregue"

export type Pedido = {
  id: number
  mesa: string
  cliente: string
  item: string
  quantidade: number
  status: StatusPedido
}

const caminhoArquivo = path.join(process.cwd(), "src/app/data/pedidos.json")

function lerArquivo(): Pedido[] {
  const conteudo = fs.readFileSync(caminhoArquivo, "utf-8")
  return JSON.parse(conteudo)
}

function escreverArquivo(pedidos: Pedido[]): void {
  fs.writeFileSync(caminhoArquivo, JSON.stringify(pedidos, null, 2))
}

export function listarPedidos(): Pedido[] {
  return lerArquivo()
}

export function buscarPedidoPorId(id: number): Pedido | undefined {
  const pedidos = lerArquivo()
  return pedidos.find((pedido) => pedido.id === id)
}

export function criarPedido(dados: Omit<Pedido, "id" | "status">): Pedido {
  const pedidos = lerArquivo()
  const proximoId = pedidos.length > 0 ? Math.max(...pedidos.map((p) => p.id)) + 1 : 1

  const novoPedido: Pedido = {
    ...dados,
    id: proximoId,
    status: "pendente",
  }

  escreverArquivo([...pedidos, novoPedido])
  return novoPedido
}

export function atualizarStatusPedido(id: number, novoStatus: StatusPedido): void {
  const pedidos = lerArquivo()
  const atualizados = pedidos.map((pedido) =>
    pedido.id === id ? { ...pedido, status: novoStatus } : pedido
  )
  escreverArquivo(atualizados)
}