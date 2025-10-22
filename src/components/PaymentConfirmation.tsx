import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { CheckCircle, Download, Mail, ArrowRight } from 'lucide-react';

interface PaymentConfirmationProps {
  paymentData: any;
  orderData: any;
  onStartNewPayment: () => void;
}

export function PaymentConfirmation({ paymentData, orderData, onStartNewPayment }: PaymentConfirmationProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPaymentMethodDisplay = (method: string) => {
    switch (method) {
      case 'credit-card':
        return 'Tarjeta de Crédito';
      case 'paypal':
        return 'PayPal';
      case 'bank-transfer':
        return 'Transferencia Bancaria';
      case 'crypto':
        return 'Criptomonedas';
      default:
        return method;
    }
  };

  const handleDownloadReceipt = () => {
    // Simular descarga de recibo
    const receiptData = {
      transactionId: paymentData.transactionId,
      date: paymentData.timestamp,
      total: orderData.total,
      items: orderData.items
    };
    
    const dataStr = JSON.stringify(receiptData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `recibo-${paymentData.transactionId}.json`;
    link.click();
  };

  const handleSendEmail = () => {
    // Simular envío de email
    alert('Recibo enviado por correo electrónico');
  };

  return (
    <div className="space-y-6">
      {/* Success Message */}
      <Card className="border-green-200 bg-green-50">
        <CardContent className="pt-6">
          <div className="text-center">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-green-800 mb-2">
              ¡Pedido Confirmado!
            </h2>
            <p className="text-green-700">
              Su pedido de CECINA FUENTES ha sido procesado correctamente. Sus productos artesanales serán enviados con refrigeración especializada.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Transaction Details */}
      <Card>
        <CardHeader>
          <CardTitle>Detalles de la Transacción</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">ID de Transacción</p>
              <p className="font-mono">{paymentData.transactionId}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Fecha y Hora</p>
              <p>{formatDate(paymentData.timestamp)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Método de Pago</p>
              <p>{getPaymentMethodDisplay(paymentData.method)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Estado</p>
              <Badge variant="default" className="bg-green-600">
                Completado
              </Badge>
            </div>
          </div>

          {paymentData.method === 'credit-card' && paymentData.cardNumber && (
            <div>
              <p className="text-sm text-muted-foreground">Tarjeta Utilizada</p>
              <p>
                {paymentData.cardType?.toUpperCase()} terminada en{' '}
                {paymentData.cardNumber.replace(/\s/g, '').slice(-4)}
              </p>
            </div>
          )}

          <Separator />

          <div>
            <p className="text-sm text-muted-foreground">Email de Confirmación</p>
            <p>{paymentData.email}</p>
          </div>
        </CardContent>
      </Card>

      {/* Order Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Resumen del Pedido</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {orderData.items.map((item: any) => (
            <div key={item.id} className="flex justify-between items-center">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  Cantidad: {item.quantity} × ${item.price.toFixed(2)}
                </p>
              </div>
              <p className="font-medium">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}

          <Separator />

          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${orderData.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Impuestos</span>
              <span className="text-muted-foreground">${orderData.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Envío</span>
              <span className="text-green-600">Gratis</span>
            </div>
            <Separator />
            <div className="flex justify-between text-lg font-semibold">
              <span>Total Pagado</span>
              <span>${orderData.total.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Button variant="outline" onClick={handleDownloadReceipt} className="w-full">
          <Download className="h-4 w-4 mr-2" />
          Descargar Recibo
        </Button>
        <Button variant="outline" onClick={handleSendEmail} className="w-full">
          <Mail className="h-4 w-4 mr-2" />
          Enviar por Email
        </Button>
      </div>

      {/* Next Steps */}
      <Card>
        <CardHeader>
          <CardTitle>Próximos Pasos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-sm">
              1
            </div>
            <span>Recibirá confirmación de su pedido por email</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-sm">
              2
            </div>
            <span>Sus productos se prepararán en 24-48 horas</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-sm">
              3
            </div>
            <span>Envío refrigerado especializado con rastreo</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-sm">
              4
            </div>
            <span>Disfrute de sus productos CECINA FUENTES</span>
          </div>
        </CardContent>
      </Card>

      {/* Support */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              ¿Dudas sobre su pedido? CECINA FUENTES - Atención personalizada
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" className="border-red-200 text-red-700 hover:bg-red-50">
                📞 (55) 1234-5678
              </Button>
              <Button variant="outline" className="border-red-200 text-red-700 hover:bg-red-50">
                📧 ventas@cecinafuentes.com
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* New Payment Button */}
      <div className="text-center">
        <Button onClick={onStartNewPayment} className="w-full md:w-auto">
          Realizar Otro Pago
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}