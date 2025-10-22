import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { CreditCardForm } from './CreditCardForm';
import { PaymentMethods } from './PaymentMethods';
import { OrderSummary } from './OrderSummary';
import { PaymentConfirmation } from './PaymentConfirmation';
import { Shield, Lock, ArrowLeft } from 'lucide-react';

type PaymentStep = 'methods' | 'details' | 'processing' | 'confirmation';
type PaymentMethod = 'credit-card' | 'paypal' | 'bank-transfer' | 'crypto';

interface PaymentFormProps {
  orderData?: {
    items: Array<{ id: string; name: string; price: number; quantity: number }>;
    subtotal: number;
    tax: number;
    total: number;
  };
}

export function PaymentForm({ orderData }: PaymentFormProps) {
  const [currentStep, setCurrentStep] = useState<PaymentStep>('methods');
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('credit-card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentData, setPaymentData] = useState<any>(null);

  // Datos de ejemplo si no se proporcionan
  const defaultOrderData = {
    items: [
      { id: '1', name: 'Producto Premium', price: 299.99, quantity: 1 },
      { id: '2', name: 'Servicio adicional', price: 49.99, quantity: 2 }
    ],
    subtotal: 399.97,
    tax: 63.99,
    total: 463.96
  };

  const order = orderData || defaultOrderData;

  const handleMethodSelect = (method: PaymentMethod) => {
    setSelectedMethod(method);
    setCurrentStep('details');
  };

  const handlePaymentSubmit = async (formData: any) => {
    setIsProcessing(true);
    setCurrentStep('processing');
    
    // Simular procesamiento de pago
    setTimeout(() => {
      setPaymentData({
        ...formData,
        method: selectedMethod,
        transactionId: `TXN-${Date.now()}`,
        timestamp: new Date().toISOString()
      });
      setIsProcessing(false);
      setCurrentStep('confirmation');
    }, 3000);
  };

  const handleBackToMethods = () => {
    setCurrentStep('methods');
  };

  const handleStartNewPayment = () => {
    setCurrentStep('methods');
    setPaymentData(null);
    setSelectedMethod('credit-card');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1>Finalizar Compra</h1>
          <p className="text-muted-foreground mt-2">
            Complete su pedido de productos CECINA FUENTES
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <Shield className="h-4 w-4 text-green-600" />
            <span className="text-sm text-green-600">Pago 100% Seguro</span>
            <Lock className="h-4 w-4 text-green-600 ml-2" />
            <span className="text-sm text-green-600">Datos Protegidos</span>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            🚚 Envío refrigerado gratuito en pedidos mayores a $1000
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              currentStep === 'methods' ? 'bg-primary text-primary-foreground' : 
              currentStep !== 'methods' ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-600'
            }`}>
              1
            </div>
            <div className={`h-1 w-16 ${
              currentStep !== 'methods' ? 'bg-green-600' : 'bg-gray-300'
            }`} />
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              currentStep === 'details' ? 'bg-primary text-primary-foreground' : 
              ['processing', 'confirmation'].includes(currentStep) ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-600'
            }`}>
              2
            </div>
            <div className={`h-1 w-16 ${
              ['processing', 'confirmation'].includes(currentStep) ? 'bg-green-600' : 'bg-gray-300'
            }`} />
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              currentStep === 'confirmation' ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-600'
            }`}>
              3
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {currentStep === 'methods' && (
              <Card>
                <CardHeader>
                  <CardTitle>Método de Pago</CardTitle>
                </CardHeader>
                <CardContent>
                  <PaymentMethods 
                    selectedMethod={selectedMethod}
                    onMethodSelect={handleMethodSelect}
                  />
                </CardContent>
              </Card>
            )}

            {currentStep === 'details' && (
              <Card>
                <CardHeader className="flex flex-row items-center space-y-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleBackToMethods}
                    className="mr-4"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Volver
                  </Button>
                  <CardTitle>Detalles de Pago</CardTitle>
                </CardHeader>
                <CardContent>
                  <CreditCardForm 
                    paymentMethod={selectedMethod}
                    onSubmit={handlePaymentSubmit}
                    total={order.total}
                  />
                </CardContent>
              </Card>
            )}

            {currentStep === 'processing' && (
              <Card>
                <CardContent className="py-16">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent mx-auto mb-4"></div>
                    <h3 className="mb-2">Procesando su pago...</h3>
                    <p className="text-muted-foreground">
                      Por favor espere mientras verificamos su información de pago
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {currentStep === 'confirmation' && paymentData && (
              <PaymentConfirmation 
                paymentData={paymentData}
                orderData={order}
                onStartNewPayment={handleStartNewPayment}
              />
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <OrderSummary orderData={order} />
            
            {/* Security Features */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-sm">🥩 CECINA FUENTES</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Shield className="h-4 w-4 text-red-600" />
                  <span>Productos 100% Naturales</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Lock className="h-4 w-4 text-red-600" />
                  <span>Calidad Garantizada</span>
                </div>
                <Separator />
                <div className="text-xs text-muted-foreground">
                  <p className="mb-2">🏆 Tradición familiar desde 1965</p>
                  <p className="mb-2">🚚 Envío refrigerado especializado</p>
                  <p>📞 Soporte: (55) 1234-5678</p>
                </div>
                <Separator />
                <div className="grid grid-cols-2 gap-2">
                  <Badge variant="outline" className="justify-center">
                    Visa
                  </Badge>
                  <Badge variant="outline" className="justify-center">
                    Mastercard
                  </Badge>
                  <Badge variant="outline" className="justify-center">
                    OXXO
                  </Badge>
                  <Badge variant="outline" className="justify-center">
                    Transferencia
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}