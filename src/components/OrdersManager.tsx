import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  LogOut, 
  ShoppingCart, 
  Package, 
  TrendingUp, 
  Calendar,
  DollarSign,
  User,
  Clock,
  Plus,
  Minus,
  Trash2,
  Search,
  Filter,
  BarChart3,
  Users,
  Target
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Tipos
interface Producto {
  id: string;
  codigo: string;
  nombre: string;
  precio: number;
  unidad: string;
  categoria: string;
  stock: number;
}

interface OrderItem {
  producto: Producto;
  cantidad: number;
  subtotal: number;
}

interface Order {
  id: string;
  fecha: string;
  hora: string;
  vendedor: string;
  items: OrderItem[];
  total: number;
  metodoPago: string;
  cliente?: string;
  estado: 'completado' | 'pendiente' | 'cancelado';
}

interface OrdersManagerProps {
  productos: Producto[];
  onLogout: () => void;
}

export function OrdersManager({ productos, onLogout }: OrdersManagerProps) {
  const [carrito, setCarrito] = useState<OrderItem[]>([]);
  const [ventasJose, setVentasJose] = useState<Order[]>([]);
  const [filtroProducto, setFiltroProducto] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('todas');
  const [busquedaVenta, setBusquedaVenta] = useState('');
  const [cliente, setCliente] = useState('');
  const [metodoPago, setMetodoPago] = useState('efectivo');

  // Cargar ventas de José desde localStorage
  useEffect(() => {
    const ventasGuardadas = localStorage.getItem('ventasJose');
    if (ventasGuardadas) {
      setVentasJose(JSON.parse(ventasGuardadas));
    }
  }, []);

  // Guardar ventas en localStorage
  const guardarVentas = (nuevasVentas: Order[]) => {
    setVentasJose(nuevasVentas);
    localStorage.setItem('ventasJose', JSON.stringify(nuevasVentas));
  };

  const agregarAlCarrito = (producto: Producto) => {
    const itemExistente = carrito.find(item => item.producto.id === producto.id);
    
    if (itemExistente) {
      setCarrito(carrito.map(item =>
        item.producto.id === producto.id
          ? { ...item, cantidad: item.cantidad + 1, subtotal: (item.cantidad + 1) * producto.precio }
          : item
      ));
    } else {
      setCarrito([...carrito, {
        producto,
        cantidad: 1,
        subtotal: producto.precio
      }]);
    }
  };

  const modificarCantidad = (productId: string, nuevaCantidad: number) => {
    if (nuevaCantidad <= 0) {
      setCarrito(carrito.filter(item => item.producto.id !== productId));
    } else {
      setCarrito(carrito.map(item =>
        item.producto.id === productId
          ? { ...item, cantidad: nuevaCantidad, subtotal: nuevaCantidad * item.producto.precio }
          : item
      ));
    }
  };

  const eliminarDelCarrito = (productId: string) => {
    setCarrito(carrito.filter(item => item.producto.id !== productId));
  };

  const procesarPedido = () => {
    if (carrito.length === 0) return;

    const nuevaVenta: Order = {
      id: `JOSE-${Date.now()}`,
      fecha: new Date().toLocaleDateString('es-MX'),
      hora: new Date().toLocaleTimeString('es-MX'),
      vendedor: 'JOSE',
      items: [...carrito],
      total: carrito.reduce((sum, item) => sum + item.subtotal, 0),
      metodoPago,
      cliente: cliente || 'Cliente General',
      estado: 'completado'
    };

    const nuevasVentas = [nuevaVenta, ...ventasJose];
    guardarVentas(nuevasVentas);

    // Limpiar carrito
    setCarrito([]);
    setCliente('');
    setMetodoPago('efectivo');

    alert('¡Pedido procesado exitosamente!');
  };

  // Filtros
  const categorias = ['todas', ...Array.from(new Set(productos.map(p => p.categoria)))];
  
  const productosFiltrados = productos.filter(producto => {
    const coincideNombre = producto.nombre.toLowerCase().includes(filtroProducto.toLowerCase());
    const coincideCategoria = categoriaFiltro === 'todas' || producto.categoria === categoriaFiltro;
    return coincideNombre && coincideCategoria;
  });

  const ventasFiltradas = ventasJose.filter(venta =>
    venta.id.toLowerCase().includes(busquedaVenta.toLowerCase()) ||
    venta.cliente?.toLowerCase().includes(busquedaVenta.toLowerCase()) ||
    venta.items.some(item => item.producto.nombre.toLowerCase().includes(busquedaVenta.toLowerCase()))
  );

  // Estadísticas de José
  const totalVentasJose = ventasJose.length;
  const ingresosTotalesJose = ventasJose.reduce((sum, venta) => sum + venta.total, 0);
  const promedioVentaJose = totalVentasJose > 0 ? ingresosTotalesJose / totalVentasJose : 0;
  const totalCarrito = carrito.reduce((sum, item) => sum + item.subtotal, 0);

  // Datos para gráficas - José
  const ventasPorDiaJose = ventasJose.reduce((acc, venta) => {
    const fecha = venta.fecha;
    acc[fecha] = (acc[fecha] || 0) + venta.total;
    return acc;
  }, {} as Record<string, number>);

  const datosGraficaJose = Object.entries(ventasPorDiaJose)
    .slice(-7)
    .map(([fecha, total]) => ({ fecha, total }));

  const productosMasVendidosJose = ventasJose
    .flatMap(venta => venta.items)
    .reduce((acc, item) => {
      const nombre = item.producto.nombre;
      acc[nombre] = (acc[nombre] || 0) + item.cantidad;
      return acc;
    }, {} as Record<string, number>);

  const topProductosJose = Object.entries(productosMasVendidosJose)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)
    .map(([nombre, cantidad]) => ({ nombre, cantidad }));

  const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Package className="h-8 w-8 text-orange-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Sistema de Pedidos</h1>
                <p className="text-sm text-gray-600">CECINA FUENTES - Usuario: JOSE</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Badge variant="secondary" className="bg-orange-100 text-orange-800">
              <ShoppingCart className="h-4 w-4 mr-1" />
              {carrito.reduce((sum, item) => sum + item.cantidad, 0)} items
            </Badge>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              <DollarSign className="h-4 w-4 mr-1" />
              ${totalCarrito.toFixed(2)}
            </Badge>
            <Button variant="outline" onClick={onLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6">
        <Tabs defaultValue="pedidos" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="pedidos">Hacer Pedidos</TabsTrigger>
            <TabsTrigger value="historial">Historial</TabsTrigger>
            <TabsTrigger value="estadisticas">Estadísticas JOSE</TabsTrigger>
          </TabsList>

          {/* Tab de Pedidos */}
          <TabsContent value="pedidos" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Productos */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Package className="h-5 w-5 mr-2" />
                      Catálogo de Productos
                    </CardTitle>
                    <div className="flex space-x-4">
                      <div className="flex-1">
                        <div className="relative">
                          <Search className="h-4 w-4 absolute left-3 top-3 text-gray-400" />
                          <Input
                            placeholder="Buscar productos..."
                            value={filtroProducto}
                            onChange={(e) => setFiltroProducto(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                      </div>
                      <Select value={categoriaFiltro} onValueChange={setCategoriaFiltro}>
                        <SelectTrigger className="w-48">
                          <Filter className="h-4 w-4 mr-2" />
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {categorias.map(categoria => (
                            <SelectItem key={categoria} value={categoria}>
                              {categoria === 'todas' ? 'Todas las categorías' : categoria}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                      {productosFiltrados.map(producto => (
                        <div key={producto.id} className="border rounded-lg p-4 hover:bg-gray-50">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-medium">{producto.nombre}</h3>
                              <p className="text-sm text-gray-600">{producto.codigo}</p>
                              <Badge variant="outline" className="mt-1">
                                {producto.categoria}
                              </Badge>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-green-600">
                                ${producto.precio.toFixed(2)}
                              </p>
                              <p className="text-sm text-gray-500">por {producto.unidad}</p>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">
                              Stock: {producto.stock}
                            </span>
                            <Button 
                              size="sm" 
                              onClick={() => agregarAlCarrito(producto)}
                              disabled={producto.stock === 0}
                            >
                              <Plus className="h-4 w-4 mr-1" />
                              Agregar
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Carrito */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <ShoppingCart className="h-5 w-5 mr-2" />
                      Carrito de Pedido
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Info del cliente */}
                      <div>
                        <label className="block text-sm font-medium mb-1">Cliente</label>
                        <Input
                          placeholder="Nombre del cliente (opcional)"
                          value={cliente}
                          onChange={(e) => setCliente(e.target.value)}
                        />
                      </div>

                      {/* Método de pago */}
                      <div>
                        <label className="block text-sm font-medium mb-1">Método de Pago</label>
                        <Select value={metodoPago} onValueChange={setMetodoPago}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="efectivo">Efectivo</SelectItem>
                            <SelectItem value="tarjeta">Tarjeta</SelectItem>
                            <SelectItem value="transferencia">Transferencia</SelectItem>
                            <SelectItem value="paypal">PayPal</SelectItem>
                            <SelectItem value="oxxo">OXXO</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Items del carrito */}
                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {carrito.map(item => (
                          <div key={item.producto.id} className="border rounded p-2">
                            <div className="flex justify-between items-start mb-2">
                              <div className="flex-1">
                                <p className="font-medium text-sm">{item.producto.nombre}</p>
                                <p className="text-xs text-gray-600">
                                  ${item.producto.precio.toFixed(2)} x {item.producto.unidad}
                                </p>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => eliminarDelCarrito(item.producto.id)}
                                className="p-1 h-auto"
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => modificarCantidad(item.producto.id, item.cantidad - 1)}
                                  className="h-8 w-8 p-0"
                                >
                                  <Minus className="h-3 w-3" />
                                </Button>
                                <span className="text-sm font-medium w-8 text-center">
                                  {item.cantidad}
                                </span>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => modificarCantidad(item.producto.id, item.cantidad + 1)}
                                  className="h-8 w-8 p-0"
                                >
                                  <Plus className="h-3 w-3" />
                                </Button>
                              </div>
                              <span className="font-medium text-green-600">
                                ${item.subtotal.toFixed(2)}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {carrito.length === 0 && (
                        <p className="text-center text-gray-500 py-8">
                          El carrito está vacío
                        </p>
                      )}

                      {/* Total y botón de compra */}
                      {carrito.length > 0 && (
                        <div className="border-t pt-4">
                          <div className="flex justify-between items-center mb-4">
                            <span className="font-bold">Total:</span>
                            <span className="font-bold text-xl text-green-600">
                              ${totalCarrito.toFixed(2)}
                            </span>
                          </div>
                          <Button 
                            className="w-full bg-orange-600 hover:bg-orange-700"
                            onClick={procesarPedido}
                          >
                            Procesar Pedido
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Tab de Historial */}
          <TabsContent value="historial" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Historial de Pedidos de JOSE
                </CardTitle>
                <div className="relative">
                  <Search className="h-4 w-4 absolute left-3 top-3 text-gray-400" />
                  <Input
                    placeholder="Buscar en historial..."
                    value={busquedaVenta}
                    onChange={(e) => setBusquedaVenta(e.target.value)}
                    className="pl-10 max-w-md"
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {ventasFiltradas.map(venta => (
                    <div key={venta.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-medium">Pedido #{venta.id}</p>
                          <p className="text-sm text-gray-600">
                            {venta.fecha} - {venta.hora}
                          </p>
                          <p className="text-sm text-gray-600">
                            Cliente: {venta.cliente}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">
                            ${venta.total.toFixed(2)}
                          </p>
                          <Badge variant="secondary">
                            {venta.metodoPago}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-sm text-gray-600">
                        <p>Productos: {venta.items.map(item => 
                          `${item.producto.nombre} (${item.cantidad})`
                        ).join(', ')}</p>
                      </div>
                    </div>
                  ))}
                  {ventasFiltradas.length === 0 && (
                    <p className="text-center text-gray-500 py-8">
                      No se encontraron pedidos
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab de Estadísticas de José */}
          <TabsContent value="estadisticas" className="space-y-6">
            {/* KPIs de José */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <ShoppingCart className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Total Pedidos</p>
                      <p className="text-2xl font-bold text-gray-900">{totalVentasJose}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <DollarSign className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Ingresos Totales</p>
                      <p className="text-2xl font-bold text-gray-900">
                        ${ingresosTotalesJose.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <TrendingUp className="h-6 w-6 text-orange-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Promedio por Pedido</p>
                      <p className="text-2xl font-bold text-gray-900">
                        ${promedioVentaJose.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <User className="h-6 w-6 text-purple-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Vendedor</p>
                      <p className="text-2xl font-bold text-gray-900">JOSE</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Gráficas de José */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Ventas por Día - JOSE</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={datosGraficaJose}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="fecha" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`$${value}`, 'Ventas']} />
                        <Line type="monotone" dataKey="total" stroke="#ea580c" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Productos Más Vendidos - JOSE</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={topProductosJose}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ nombre, percent }) => `${nombre} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="cantidad"
                        >
                          {topProductosJose.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}