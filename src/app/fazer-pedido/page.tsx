// app/fazer-pedido/page.tsx
import { FormularioPedidoCliente } from "@/app/components/order-form-client"

export default function FazerPedidoPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-accent">
      <FormularioPedidoCliente />
    </div>
  )
}