import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CreditCard, Smartphone, Building, Bitcoin } from 'lucide-react';

type PaymentMethod = 'credit-card' | 'paypal' | 'bank-transfer' | 'crypto';

interface PaymentMethodsProps {
  selectedMethod: PaymentMethod;
  onMethodSelect: (method: PaymentMethod) => void;
}

export function PaymentMethods({ selectedMethod, onMethodSelect }: PaymentMethodsProps) {
  const methods = [
    {
      id: 'credit-card' as PaymentMethod,
      title: 'Tarjeta de Crédito/Débito',
      description: 'Visa, Mastercard, American Express',
      icon: CreditCard,
      popular: true,
      processing: 'Instantáneo'
    },
    {
      id: 'paypal' as PaymentMethod,
      title: 'PayPal',
      description: 'Pague con su cuenta de PayPal',
      icon: Smartphone,
      popular: false,
      processing: 'Instantáneo'
    },
    {
      id: 'bank-transfer' as PaymentMethod,
      title: 'OXXO / Transferencia',
      description: 'Pago en OXXO o transferencia bancaria',
      icon: Building,
      popular: false,
      processing: '1-3 días hábiles'
    },
    {
      id: 'crypto' as PaymentMethod,
      title: 'Criptomonedas',
      description: 'Bitcoin, Ethereum, USDT',
      icon: Bitcoin,
      popular: false,
      processing: '10-30 minutos'
    }
  ];

  return (
    <div className="space-y-4">
      {methods.map((method) => {
        const Icon = method.icon;
        const isSelected = selectedMethod === method.id;
        
        return (
          <Card 
            key={method.id}
            className={`cursor-pointer transition-all hover:shadow-md ${
              isSelected ? 'ring-2 ring-primary border-primary' : 'border-border'
            }`}
            onClick={() => onMethodSelect(method.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-lg ${
                    isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium">{method.title}</h3>
                      {method.popular && (
                        <Badge variant="secondary" className="text-xs">
                          Popular
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{method.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Procesamiento: {method.processing}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {method.id === 'credit-card' && (
                    <div className="flex space-x-1">
                      <div className="w-8 h-5 bg-blue-600 rounded text-white text-xs flex items-center justify-center">
                        VISA
                      </div>
                      <div className="w-8 h-5 bg-red-600 rounded text-white text-xs flex items-center justify-center">
                        MC
                      </div>
                    </div>
                  )}
                  
                  <Button
                    variant={isSelected ? "default" : "outline"}
                    size="sm"
                  >
                    {isSelected ? 'Seleccionado' : 'Seleccionar'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
      
      {/* Security Notice */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-6">
        <div className="flex items-start space-x-3">
          <div className="w-5 h-5 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-white text-xs">🥩</span>
          </div>
          <div>
            <p className="text-sm text-red-800">
              <strong>CECINA FUENTES - Calidad Garantizada:</strong> Todos nuestros productos son artesanales y 100% naturales.
              Su pago está protegido y sus productos se mantendrán en cadena de frío durante el envío.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}