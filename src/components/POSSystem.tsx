import React, { useState, useCallback } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { SalesTicket } from './SalesTicket';
import { 
  Search, 
  ShoppingCart, 
  CreditCard, 
  Building2, 
  Smartphone,
  Trash2,
  Plus,
  Minus,
  Calculator,
  Receipt,
  Settings
} from 'lucide-react';

interface Producto {
  id: string;
  codigo: string;
  nombre: string;
  precio: number;
  unidad: string;
  categoria: string;
  stock: number;
  imagen?: string;
}

interface ItemVenta {
  id: string;
  codigo: string;
  nombre: string;
  precio: number;
  unidad: string;
  cantidad: number;
  subtotal: number;
}

interface POSSystemProps {
  productos: Producto[];
  onAdminAccess?: () => void;
}

type MetodoPago = 'efectivo' | 'tarjeta' | 'transferencia' | 'oxxo';

export function POSSystem({ productos, onAdminAccess }: POSSystemProps) {
  const [carrito, setCarrito] = useState<ItemVenta[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [metodoPago, setMetodoPago] = useState<MetodoPago>('efectivo');
  const [efectivoRecibido, setEfectivoRecibido] = useState('');
  const [mostrarPago, setMostrarPago] = useState(false);
  const [mostrarTicket, setMostrarTicket] = useState(false);
  const [datosVenta, setDatosVenta] = useState<{
    carrito: ItemVenta[];
    metodoPago: string;
    efectivoRecibido?: string;
    cambio?: number;
    subtotal: number;
    impuestos: number;
    total: number;
    numeroTicket: string;
    fechaHora: Date;
  } | null>(null);

  const productosFiltrados = productos.filter(producto =>
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    producto.codigo.toLowerCase().includes(busqueda.toLowerCase())
  );

  const agregarAlCarrito = useCallback((producto: Producto) => {
    setCarrito(prevCarrito => {
      const itemExistente = prevCarrito.find(item => item.id === producto.id);
      
      if (itemExistente) {
        return prevCarrito.map(item =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1, subtotal: (item.cantidad + 1) * item.precio }
            : item
        );
      }
      
      return [...prevCarrito, {
        id: producto.id,
        codigo: producto.codigo,
        nombre: producto.nombre,
        precio: producto.precio,
        unidad: producto.unidad,
        cantidad: 1,
        subtotal: producto.precio
      }];
    });
  }, []);

  const actualizarCantidad = useCallback((id: string, nuevaCantidad: number) => {
    if (nuevaCantidad <= 0) {
      eliminarDelCarrito(id);
      return;
    }
    
    setCarrito(prevCarrito =>
      prevCarrito.map(item =>
        item.id === id
          ? { ...item, cantidad: nuevaCantidad, subtotal: nuevaCantidad * item.precio }
          : item
      )
    );
  }, []);

  const eliminarDelCarrito = useCallback((id: string) => {
    setCarrito(prevCarrito => prevCarrito.filter(item => item.id !== id));
  }, []);

  const limpiarCarrito = () => {
    setCarrito([]);
    setMostrarPago(false);
    setEfectivoRecibido('');
  };

  const subtotal = carrito.reduce((sum, item) => sum + item.subtotal, 0);
  const impuestos = subtotal * 0.16;
  const total = subtotal + impuestos;
  const cambio = efectivoRecibido ? parseFloat(efectivoRecibido) - total : 0;

  const procesarVenta = () => {
    // Generar número de ticket único
    const numeroTicket = `CF-${Date.now().toString().slice(-6)}`;
    const fechaHora = new Date();
    
    // Guardar datos de la venta para el ticket
    setDatosVenta({
      carrito: [...carrito],
      metodoPago,
      efectivoRecibido: metodoPago === 'efectivo' ? efectivoRecibido : undefined,
      cambio: metodoPago === 'efectivo' && cambio > 0 ? cambio : undefined,
      subtotal,
      impuestos,
      total,
      numeroTicket,
      fechaHora
    });
    
    // Mostrar ticket
    setMostrarTicket(true);
    
    // Limpiar carrito
    limpiarCarrito();
  };

  return (
    <div className="h-screen bg-gray-200 flex flex-col">
      {/* Header */}
      <div className="bg-gray-800 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Receipt className="h-8 w-8 text-red-400" />
              <div>
                <h1 className="text-xl font-bold">CECINA FUENTES</h1>
                <p className="text-sm text-gray-300">Sistema Punto de Venta</p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm">Cajero: Admin</p>
              <p className="text-xs text-gray-300">{new Date().toLocaleString()}</p>
            </div>
            {onAdminAccess && (
              <Button
                variant="outline"
                size="sm"
                onClick={onAdminAccess}
                className="bg-red-600 border-red-600 text-white hover:bg-red-700"
              >
                <Settings className="h-4 w-4 mr-2" />
                Admin
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Panel izquierdo - Productos */}
        <div className="flex-1 p-4">
          <Card className="h-full">
            <div className="p-4 border-b bg-gray-50">
              <div className="flex items-center space-x-2">
                <Search className="h-5 w-5 text-gray-500" />
                <Input
                  placeholder="Buscar producto por nombre o código..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>
            
            <div className="p-4 overflow-auto" style={{ height: 'calc(100% - 80px)' }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {productosFiltrados.map((producto) => (
                  <Card 
                    key={producto.id}
                    className="p-4 cursor-pointer hover:bg-gray-50 border-2 hover:border-red-300 transition-colors overflow-hidden"
                    onClick={() => agregarAlCarrito(producto)}
                  >
                    <div className="space-y-2">
                      {producto.imagen && (
                        <div className="w-full h-32 mb-3 rounded-md overflow-hidden bg-gray-100">
                          <img 
                            src={producto.imagen} 
                            alt={producto.nombre}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="flex justify-between items-start">
                        <Badge variant="outline" className="text-xs">
                          {producto.codigo}
                        </Badge>
                        <Badge 
                          variant={producto.stock > 10 ? "default" : "destructive"}
                          className="text-xs"
                        >
                          Stock: {producto.stock}
                        </Badge>
                      </div>
                      <h3 className="font-medium text-sm">{producto.nombre}</h3>
                      <p className="text-xs text-gray-600">{producto.categoria} - {producto.unidad}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-red-600">
                          ${producto.precio.toFixed(2)}
                        </span>
                        <Button size="sm" variant="outline">
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Panel derecho - Carrito y Pago */}
        <div className="w-96 p-4 space-y-4">
          {/* Carrito */}
          <Card className="h-96">
            <div className="p-4 border-b bg-gray-50 flex items-center justify-between">
              <h2 className="font-bold flex items-center">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Carrito ({carrito.length})
              </h2>
              {carrito.length > 0 && (
                <Button size="sm" variant="outline" onClick={limpiarCarrito}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
            
            <div className="overflow-auto" style={{ height: 'calc(100% - 60px)' }}>
              {carrito.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>Carrito vacío</p>
                  <p className="text-sm">Seleccione productos para agregar</p>
                </div>
              ) : (
                <div className="p-2 space-y-2">
                  {carrito.map((item) => (
                    <div key={item.id} className="p-3 bg-gray-50 rounded border">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{item.nombre}</p>
                          <p className="text-xs text-gray-600">{item.codigo} - {item.unidad}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => eliminarDelCarrito(item.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => actualizarCantidad(item.id, item.cantidad - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="text-sm font-medium w-8 text-center">
                            {item.cantidad}
                          </span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => actualizarCantidad(item.id, item.cantidad + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <span className="font-bold text-red-600">
                          ${item.subtotal.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>

          {/* Totales */}
          <Card className="p-4">
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>IVA (16%):</span>
                <span>${impuestos.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>TOTAL:</span>
                <span className="text-red-600">${total.toFixed(2)} MXN</span>
              </div>
            </div>
          </Card>

          {/* Métodos de Pago */}
          <Card className="p-4">
            <h3 className="font-bold mb-3 flex items-center">
              <Calculator className="h-4 w-4 mr-2" />
              Método de Pago
            </h3>
            
            <div className="grid grid-cols-2 gap-2 mb-4">
              <Button
                variant={metodoPago === 'efectivo' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setMetodoPago('efectivo')}
                className="text-xs"
              >
                💵 Efectivo
              </Button>
              <Button
                variant={metodoPago === 'tarjeta' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setMetodoPago('tarjeta')}
                className="text-xs"
              >
                <CreditCard className="h-3 w-3 mr-1" />
                Tarjeta
              </Button>
              <Button
                variant={metodoPago === 'transferencia' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setMetodoPago('transferencia')}
                className="text-xs"
              >
                <Building2 className="h-3 w-3 mr-1" />
                Transferencia
              </Button>
              <Button
                variant={metodoPago === 'oxxo' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setMetodoPago('oxxo')}
                className="text-xs"
              >
                🏪 OXXO
              </Button>
            </div>

            {metodoPago === 'efectivo' && (
              <div className="space-y-2">
                <Input
                  placeholder="Efectivo recibido"
                  type="number"
                  value={efectivoRecibido}
                  onChange={(e) => setEfectivoRecibido(e.target.value)}
                />
                {cambio > 0 && (
                  <div className="text-sm">
                    <span className="text-green-600 font-medium">
                      Cambio: ${cambio.toFixed(2)}
                    </span>
                  </div>
                )}
                {cambio < 0 && efectivoRecibido && (
                  <div className="text-sm text-red-600">
                    Faltan: ${Math.abs(cambio).toFixed(2)}
                  </div>
                )}
              </div>
            )}

            <Button
              className="w-full mt-4 bg-red-600 hover:bg-red-700"
              size="lg"
              disabled={carrito.length === 0 || (metodoPago === 'efectivo' && cambio < 0)}
              onClick={procesarVenta}
            >
              PROCESAR VENTA
            </Button>
          </Card>
        </div>
      </div>

      {/* Ticket de Venta */}
      {datosVenta && (
        <SalesTicket
          isOpen={mostrarTicket}
          onClose={() => setMostrarTicket(false)}
          carrito={datosVenta.carrito}
          metodoPago={datosVenta.metodoPago}
          efectivoRecibido={datosVenta.efectivoRecibido}
          cambio={datosVenta.cambio}
          subtotal={datosVenta.subtotal}
          impuestos={datosVenta.impuestos}
          total={datosVenta.total}
          numeroTicket={datosVenta.numeroTicket}
          fechaHora={datosVenta.fechaHora}
        />
      )}
    </div>
  );
}