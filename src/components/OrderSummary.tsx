import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface OrderData {
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
}

interface OrderSummaryProps {
  orderData: OrderData;
}

export function OrderSummary({ orderData }: OrderSummaryProps) {
  const { items, subtotal, tax, total } = orderData;

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle>Resumen del Pedido</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Items */}
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between items-start">
              <div className="flex-1 pr-4">
                <p className="font-medium">{item.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="text-xs">
                    Cantidad: {item.quantity}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    ${item.price.toFixed(2)} c/u
                  </span>
                </div>
              </div>
              <div className="font-medium">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <Separator />

        {/* Subtotal */}
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        {/* Tax */}
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Impuestos</span>
          <span className="text-muted-foreground">${tax.toFixed(2)}</span>
        </div>

        {/* Shipping */}
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Envío Refrigerado</span>
          <span className="text-green-600">Gratis</span>
        </div>

        <Separator />

        {/* Total */}
        <div className="flex justify-between text-lg">
          <span className="font-semibold">Total</span>
          <span className="font-semibold">${total.toFixed(2)}</span>
        </div>

        {/* Discount Code */}
        <div className="pt-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-600 rounded-full"></div>
              <span className="text-sm font-medium text-red-800">
                🚚 Envío refrigerado gratis aplicado
              </span>
            </div>
            <p className="text-xs text-red-700 mt-1">
              Productos mantenidos en cadena de frío
            </p>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="pt-4 space-y-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-1 h-1 bg-red-600 rounded-full"></div>
            <span>Productos artesanales frescos</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-1 h-1 bg-red-600 rounded-full"></div>
            <span>Garantía de calidad CECINA FUENTES</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-1 h-1 bg-red-600 rounded-full"></div>
            <span>Tradición familiar desde 1965</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}