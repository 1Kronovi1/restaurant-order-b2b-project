// components/order-form-client.tsx
'use client'

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { criarPedidoAction, buscarStatusAction } from "@/app/actions/make-order"
import type { StatusPedido } from "@/app/data/pedidos"

const itensCardapio = [
  "Espetinho de carne",
  "Espetinho de frango",
  "Tapioca",
  "Suco de caju",
  "Caldo de cana",
]

export function FormularioPedidoCliente() {
  const [mesa, setMesa] = useState("")
  const [cliente, setCliente] = useState("")
  const [item, setItem] = useState(itensCardapio[0])
  const [quantidade, setQuantidade] = useState(1)
  const [enviando, setEnviando] = useState(false)

  const [pedidoId, setPedidoId] = useState<number | null>(null)
  const [statusPedido, setStatusPedido] = useState<StatusPedido | null>(null)

  useEffect(() => {
    if (!pedidoId || statusPedido === "entregue") return

    const intervalo = setInterval(async () => {
      const statusAtual = await buscarStatusAction(pedidoId)
      setStatusPedido(statusAtual)
    }, 4000)

    return () => clearInterval(intervalo)
  }, [pedidoId, statusPedido])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!mesa.trim() || !cliente.trim()) return

    setEnviando(true)
    const novoPedido = await criarPedidoAction({ mesa, cliente, item, quantidade })
    setEnviando(false)

    setPedidoId(novoPedido.id)
    setStatusPedido("pendente")

    setMesa("")
    setCliente("")
    setItem(itensCardapio[0])
    setQuantidade(1)
  }

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-2xl text-primary">Fazer pedido</CardTitle>
          <CardDescription>Escolha seu item e informe sua mesa</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="mesa">Número da mesa</Label>
              <Input
                id="mesa"
                type="text"
                value={mesa}
                onChange={(e) => setMesa(e.target.value)}
                placeholder="Ex: Mesa 3"
                className="border-border focus-visible:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="cliente">Seu nome</Label>
              <Input
                id="cliente"
                type="text"
                value={cliente}
                onChange={(e) => setCliente(e.target.value)}
                placeholder="Como podemos te chamar?"
                className="border-border focus-visible:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="item">Item do cardápio</Label>
              <Select value={item} onValueChange={setItem}>
                <SelectTrigger id="item" className="border-border focus:ring-primary">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {itensCardapio.map((nomeItem) => (
                    <SelectItem key={nomeItem} value={nomeItem}>
                      {nomeItem}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="quantidade">Quantidade</Label>
              <Input
                id="quantidade"
                type="number"
                min={1}
                value={quantidade}
                onChange={(e) => setQuantidade(Number(e.target.value))}
                className="w-24 border-border focus-visible:ring-primary"
              />
            </div>

            <Button type="submit" disabled={enviando} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              {enviando ? "Enviando..." : "Enviar pedido"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {statusPedido && (
        <Card
          role="status"
          className={
            statusPedido === "entregue"
              ? "border-border bg-muted/40"
              : statusPedido === "pronto"
              ? "border-primary bg-primary/10"
              : "border-secondary bg-secondary"
          }
        >
          <CardContent className="py-4 text-sm font-medium text-secondary-foreground">
            {statusPedido === "pendente" && "Pedido recebido! Aguardando preparação..."}
            {statusPedido === "pronto" && "Seu pedido está pronto! 🎉"}
            {statusPedido === "entregue" && "Seu pedido foi entregue. Bom apetite!"}
          </CardContent>
        </Card>
      )}
    </div>
  )
}