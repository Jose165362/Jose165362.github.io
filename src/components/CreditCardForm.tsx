import React, { useState } from 'react';
import { useForm } from 'react-hook-form@7.55.0';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Card, CardContent } from './ui/card';
import { CreditCard, Lock, Eye, EyeOff } from 'lucide-react';

type PaymentMethod = 'credit-card' | 'paypal' | 'bank-transfer' | 'crypto';

interface CreditCardFormProps {
  paymentMethod: PaymentMethod;
  onSubmit: (data: any) => void;
  total: number;
}

interface FormData {
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  cardholderName: string;
  email: string;
  billingAddress: string;
  city: string;
  zipCode: string;
  country: string;
  saveCard: boolean;
}

export function CreditCardForm({ paymentMethod, onSubmit, total }: CreditCardFormProps) {
  const [showCvv, setShowCvv] = useState(false);
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<FormData>();

  // Formatear número de tarjeta
  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    setValue('cardNumber', formatted);
  };

  const detectCardType = (number: string) => {
    const num = number.replace(/\s/g, '');
    if (num.startsWith('4')) return 'visa';
    if (num.startsWith('5') || num.startsWith('2')) return 'mastercard';
    if (num.startsWith('3')) return 'amex';
    return 'unknown';
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 15 }, (_, i) => currentYear + i);
  const months = Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    return { value: month.toString().padStart(2, '0'), label: month.toString().padStart(2, '0') };
  });

  const cardNumber = watch('cardNumber') || '';
  const cardType = detectCardType(cardNumber);

  const onFormSubmit = (data: FormData) => {
    const paymentData = {
      ...data,
      cardType,
      total,
      paymentMethod
    };
    onSubmit(paymentData);
  };

  if (paymentMethod === 'paypal') {
    return (
      <div className="space-y-6">
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <CreditCard className="h-8 w-8 text-white" />
          </div>
          <h3 className="mb-2">Redirigiendo a PayPal</h3>
          <p className="text-muted-foreground mb-6">
            Será redirigido a PayPal para completar su pago de forma segura.
          </p>
        </div>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="email">Correo Electrónico</Label>
            <Input
              id="email"
              type="email"
              placeholder="su@email.com"
              {...register('email', { required: 'El email es requerido' })}
            />
            {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
          </div>
        </div>

        <Button onClick={handleSubmit(onFormSubmit)} className="w-full bg-red-600 hover:bg-red-700" size="lg">
          Pagar con PayPal - ${total.toFixed(2)}
        </Button>
      </div>
    );
  }

  if (paymentMethod === 'bank-transfer') {
    return (
      <div className="space-y-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h3 className="font-medium text-red-800 mb-2">Opciones de Pago CECINA FUENTES</h3>
          <div className="text-sm text-red-700 space-y-2">
            <div className="bg-white p-3 rounded border">
              <p className="font-medium">💳 Transferencia Bancaria</p>
              <p><strong>Banco:</strong> BBVA Bancomer</p>
              <p><strong>Cuenta:</strong> 0123456789</p>
              <p><strong>CLABE:</strong> 012180001234567890</p>
              <p><strong>Titular:</strong> Cecina Fuentes SA de CV</p>
            </div>
            <div className="bg-white p-3 rounded border">
              <p className="font-medium">🏪 Pago en OXXO</p>
              <p>Referencia: CECINA-{Date.now().toString().slice(-6)}</p>
              <p><strong>Monto:</strong> ${total.toFixed(2)} MXN</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="email">Correo Electrónico para Confirmación</Label>
            <Input
              id="email"
              type="email"
              placeholder="su@email.com"
              {...register('email', { required: 'El email es requerido' })}
            />
            {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
          </div>
        </div>

        <Button onClick={handleSubmit(onFormSubmit)} className="w-full bg-red-600 hover:bg-red-700" size="lg">
          Confirmar Pedido CECINA FUENTES - ${total.toFixed(2)}
        </Button>
      </div>
    );
  }

  if (paymentMethod === 'crypto') {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="w-32 h-32 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <div className="text-4xl">₿</div>
          </div>
          <h3 className="mb-2">Pago con Criptomonedas</h3>
          <p className="text-muted-foreground">
            Seleccione su criptomoneda preferida para continuar
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {['Bitcoin', 'Ethereum', 'USDT'].map((crypto) => (
            <Card key={crypto} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-4 text-center">
                <div className="font-medium">{crypto}</div>
                <div className="text-sm text-muted-foreground">
                  {crypto === 'Bitcoin' ? '₿' : crypto === 'Ethereum' ? 'Ξ' : '₮'}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="email">Correo Electrónico</Label>
            <Input
              id="email"
              type="email"
              placeholder="su@email.com"
              {...register('email', { required: 'El email es requerido' })}
            />
            {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
          </div>
        </div>

        <Button onClick={handleSubmit(onFormSubmit)} className="w-full" size="lg">
          Continuar con Crypto - ${total.toFixed(2)}
        </Button>
      </div>
    );
  }

  // Formulario de tarjeta de crédito
  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
      {/* Tarjeta Visual */}
      <div className="relative">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex justify-between items-start mb-8">
            <div className="w-12 h-8 bg-yellow-400 rounded"></div>
            <div className="text-right">
              {cardType === 'visa' && <div className="font-bold">VISA</div>}
              {cardType === 'mastercard' && <div className="font-bold">MASTERCARD</div>}
              {cardType === 'amex' && <div className="font-bold">AMEX</div>}
            </div>
          </div>
          <div className="text-xl tracking-wider mb-4">
            {cardNumber || '•••• •••• •••• ••••'}
          </div>
          <div className="flex justify-between">
            <div>
              <div className="text-xs opacity-75">CARDHOLDER</div>
              <div className="font-medium">
                {watch('cardholderName') || 'NOMBRE APELLIDO'}
              </div>
            </div>
            <div>
              <div className="text-xs opacity-75">EXPIRES</div>
              <div className="font-medium">
                {watch('expiryMonth') || 'MM'}/{watch('expiryYear')?.slice(-2) || 'YY'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Información de la Tarjeta */}
      <div className="space-y-4">
        <div>
          <Label htmlFor="cardNumber">Número de Tarjeta</Label>
          <Input
            id="cardNumber"
            placeholder="1234 5678 9012 3456"
            maxLength={19}
            {...register('cardNumber', { 
              required: 'El número de tarjeta es requerido',
              pattern: {
                value: /^[\d\s]{13,19}$/,
                message: 'Número de tarjeta inválido'
              }
            })}
            onChange={handleCardNumberChange}
          />
          {errors.cardNumber && <p className="text-sm text-red-600 mt-1">{errors.cardNumber.message}</p>}
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <Label htmlFor="expiryMonth">Mes</Label>
            <Select onValueChange={(value) => setValue('expiryMonth', value)}>
              <SelectTrigger>
                <SelectValue placeholder="MM" />
              </SelectTrigger>
              <SelectContent>
                {months.map((month) => (
                  <SelectItem key={month.value} value={month.value}>
                    {month.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.expiryMonth && <p className="text-sm text-red-600 mt-1">Requerido</p>}
          </div>

          <div>
            <Label htmlFor="expiryYear">Año</Label>
            <Select onValueChange={(value) => setValue('expiryYear', value)}>
              <SelectTrigger>
                <SelectValue placeholder="YYYY" />
              </SelectTrigger>
              <SelectContent>
                {years.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.expiryYear && <p className="text-sm text-red-600 mt-1">Requerido</p>}
          </div>

          <div>
            <Label htmlFor="cvv">CVV</Label>
            <div className="relative">
              <Input
                id="cvv"
                type={showCvv ? 'text' : 'password'}
                placeholder="123"
                maxLength={4}
                {...register('cvv', { 
                  required: 'CVV es requerido',
                  pattern: {
                    value: /^\d{3,4}$/,
                    message: 'CVV inválido'
                  }
                })}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3"
                onClick={() => setShowCvv(!showCvv)}
              >
                {showCvv ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
            {errors.cvv && <p className="text-sm text-red-600 mt-1">{errors.cvv.message}</p>}
          </div>
        </div>

        <div>
          <Label htmlFor="cardholderName">Nombre del Titular</Label>
          <Input
            id="cardholderName"
            placeholder="Como aparece en la tarjeta"
            {...register('cardholderName', { required: 'El nombre del titular es requerido' })}
          />
          {errors.cardholderName && <p className="text-sm text-red-600 mt-1">{errors.cardholderName.message}</p>}
        </div>
      </div>

      {/* Información de Facturación */}
      <div className="space-y-4">
        <h3 className="font-medium">Información de Facturación</h3>
        
        <div>
          <Label htmlFor="email">Correo Electrónico</Label>
          <Input
            id="email"
            type="email"
            placeholder="su@email.com"
            {...register('email', { required: 'El email es requerido' })}
          />
          {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <Label htmlFor="billingAddress">Dirección</Label>
          <Input
            id="billingAddress"
            placeholder="Calle y número"
            {...register('billingAddress', { required: 'La dirección es requerida' })}
          />
          {errors.billingAddress && <p className="text-sm text-red-600 mt-1">{errors.billingAddress.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="city">Ciudad</Label>
            <Input
              id="city"
              placeholder="Ciudad"
              {...register('city', { required: 'La ciudad es requerida' })}
            />
            {errors.city && <p className="text-sm text-red-600 mt-1">{errors.city.message}</p>}
          </div>

          <div>
            <Label htmlFor="zipCode">Código Postal</Label>
            <Input
              id="zipCode"
              placeholder="12345"
              {...register('zipCode', { required: 'El código postal es requerido' })}
            />
            {errors.zipCode && <p className="text-sm text-red-600 mt-1">{errors.zipCode.message}</p>}
          </div>
        </div>

        <div>
          <Label htmlFor="country">País</Label>
          <Select onValueChange={(value) => setValue('country', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar país" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mx">México</SelectItem>
              <SelectItem value="us">Estados Unidos</SelectItem>
              <SelectItem value="es">España</SelectItem>
              <SelectItem value="co">Colombia</SelectItem>
              <SelectItem value="ar">Argentina</SelectItem>
            </SelectContent>
          </Select>
          {errors.country && <p className="text-sm text-red-600 mt-1">El país es requerido</p>}
        </div>
      </div>

      {/* Opciones adicionales */}
      <div className="flex items-center space-x-2">
        <Checkbox 
          id="saveCard" 
          {...register('saveCard')}
        />
        <Label htmlFor="saveCard" className="text-sm">
          Guardar esta tarjeta para futuros pagos
        </Label>
      </div>

      {/* Botón de envío */}
      <Button type="submit" className="w-full bg-red-600 hover:bg-red-700" size="lg">
        <Lock className="h-4 w-4 mr-2" />
        Pagar Productos CECINA FUENTES - ${total.toFixed(2)}
      </Button>
    </form>
  );
}