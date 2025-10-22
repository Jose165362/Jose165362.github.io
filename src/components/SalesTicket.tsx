import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { 
  Receipt, 
  X, 
  Calendar, 
  Clock, 
  User, 
  CreditCard,
  Building2,
  Smartphone,
  Store
} from 'lucide-react';

interface CarritoItem {
  id: string;
  codigo: string;
  nombre: string;
  precio: number;
  cantidad: number;
  subtotal: number;
  unidad: string;
}

interface SalesTicketProps {
  isOpen: boolean;
  onClose: () => void;
  carrito: CarritoItem[];
  metodoPago: string;
  efectivoRecibido?: string;
  cambio?: number;
  subtotal: number;
  impuestos: number;
  total: number;
  numeroTicket: string;
  fechaHora: Date;
}

export function SalesTicket({ 
  isOpen, 
  onClose, 
  carrito, 
  metodoPago, 
  efectivoRecibido,
  cambio,
  subtotal, 
  impuestos, 
  total, 
  numeroTicket,
  fechaHora
}: SalesTicketProps) {

  const getMetodoPagoIcon = () => {
    switch (metodoPago) {
      case 'tarjeta': return <CreditCard className="h-4 w-4" />;
      case 'transferencia': return <Building2 className="h-4 w-4" />;
      case 'oxxo': return <Store className="h-4 w-4" />;
      default: return <span className="text-lg">💵</span>;
    }
  };

  const getMetodoPagoText = () => {
    switch (metodoPago) {
      case 'tarjeta': return 'Tarjeta de Crédito/Débito';
      case 'transferencia': return 'Transferencia Bancaria';
      case 'oxxo': return 'Pago en OXXO';
      case 'efectivo': return 'Efectivo';
      default: return metodoPago;
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto print:shadow-none print:max-w-none">
        <DialogHeader className="text-center border-b pb-4 print:border-b-2 print:border-black">
          <DialogTitle className="flex items-center justify-center space-x-2">
            <Receipt className="h-6 w-6 text-red-600" />
            <span>Ticket de Venta</span>
          </DialogTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute right-4 top-4 print:hidden"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-4 print:text-black">
          {/* Header de la empresa */}
          <div className="text-center space-y-2 print:space-y-1">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center print:bg-gray-100">
                <Receipt className="h-6 w-6 text-red-600 print:text-black" />
              </div>
            </div>
            <h1 className="text-xl font-bold text-red-600 print:text-black">CECINA FUENTES</h1>
            <p className="text-sm text-muted-foreground print:text-black">Productos Cárnicos Artesanales</p>
            <p className="text-xs text-muted-foreground print:text-black">Tradición Familiar desde 1965</p>
            <div className="text-xs text-muted-foreground print:text-black space-y-1">
              <p>RFC: CFU651201XXX</p>
              <p>Tel: (123) 456-7890</p>
              <p>Dir: Av. Principal #123, Col. Centro</p>
            </div>
          </div>

          <Separator className="print:border-black" />

          {/* Información del ticket */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <Receipt className="h-4 w-4 text-muted-foreground print:text-black" />
                <span className="font-medium">Ticket #</span>
              </div>
              <p className="text-xs text-muted-foreground print:text-black pl-6">{numeroTicket}</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-muted-foreground print:text-black" />
                <span className="font-medium">Cajero</span>
              </div>
              <p className="text-xs text-muted-foreground print:text-black pl-6">Admin</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-muted-foreground print:text-black" />
                <span className="font-medium">Fecha</span>
              </div>
              <p className="text-xs text-muted-foreground print:text-black pl-6">
                {fechaHora.toLocaleDateString('es-MX')}
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground print:text-black" />
                <span className="font-medium">Hora</span>
              </div>
              <p className="text-xs text-muted-foreground print:text-black pl-6">
                {fechaHora.toLocaleTimeString('es-MX')}
              </p>
            </div>
          </div>

          <Separator className="print:border-black" />

          {/* Productos */}
          <div className="space-y-3">
            <h3 className="font-medium flex items-center">
              <Receipt className="h-4 w-4 mr-2" />
              Productos Vendidos
            </h3>
            
            <div className="space-y-2">
              {carrito.map((item, index) => (
                <div key={item.id} className="space-y-1">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.nombre}</p>
                      <p className="text-xs text-muted-foreground print:text-black">
                        {item.codigo} - {item.unidad}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-sm">${item.subtotal.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground print:text-black">
                    <span>{item.cantidad} x ${item.precio.toFixed(2)}</span>
                  </div>
                  {index < carrito.length - 1 && (
                    <div className="border-b border-dotted border-gray-300 print:border-black mt-2"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <Separator className="print:border-black" />

          {/* Totales */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>IVA (16%):</span>
              <span>${impuestos.toFixed(2)}</span>
            </div>
            <Separator className="print:border-black" />
            <div className="flex justify-between text-lg font-bold">
              <span>TOTAL:</span>
              <span>${total.toFixed(2)} MXN</span>
            </div>
          </div>

          <Separator className="print:border-black" />

          {/* Método de pago */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              {getMetodoPagoIcon()}
              <span className="font-medium">Método de Pago</span>
            </div>
            <p className="text-sm text-muted-foreground print:text-black pl-6">
              {getMetodoPagoText()}
            </p>
            
            {metodoPago === 'efectivo' && efectivoRecibido && (
              <div className="pl-6 space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Efectivo recibido:</span>
                  <span>${parseFloat(efectivoRecibido).toFixed(2)}</span>
                </div>
                {cambio && cambio > 0 && (
                  <div className="flex justify-between font-medium text-green-600 print:text-black">
                    <span>Cambio:</span>
                    <span>${cambio.toFixed(2)}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          <Separator className="print:border-black" />

          {/* Footer */}
          <div className="text-center space-y-2 text-xs text-muted-foreground print:text-black">
            <p className="font-medium">¡Gracias por su compra!</p>
            <p>Conserve este ticket para cualquier aclaración</p>
            <p>Productos frescos y de la más alta calidad</p>
            <p className="font-medium">CECINA FUENTES - Tradición que se comparte</p>
          </div>

          {/* Botones de acción */}
          <div className="flex space-x-2 pt-4 print:hidden">
            <Button 
              onClick={handlePrint} 
              className="flex-1 bg-red-600 hover:bg-red-700"
            >
              <Receipt className="h-4 w-4 mr-2" />
              Imprimir Ticket
            </Button>
            <Button 
              variant="outline" 
              onClick={onClose}
              className="flex-1"
            >
              Cerrar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}