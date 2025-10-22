import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { InventoryManager } from './InventoryManager';
import { 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { 
  LogOut, 
  TrendingUp, 
  DollarSign, 
  Package, 
  Users,
  Calendar,
  BarChart3,
  PieChart as PieChartIcon
} from 'lucide-react';

interface Producto {
  id: string;
  codigo: string;
  nombre: string;
  precio: number;
  unidad: string;
  categoria: string;
  stock: number;
}

interface AdminDashboardProps {
  productos: Producto[];
  setProductos: React.Dispatch<React.SetStateAction<Producto[]>>;
  onLogout: () => void;
}

export function AdminDashboard({ productos, setProductos, onLogout }: AdminDashboardProps) {
  // Datos simulados de ventas
  const ventasPorDia = [
    { dia: 'Lun', ventas: 12500, productos: 45 },
    { dia: 'Mar', ventas: 15800, productos: 52 },
    { dia: 'Mié', ventas: 18200, productos: 63 },
    { dia: 'Jue', ventas: 14300, productos: 48 },
    { dia: 'Vie', ventas: 22100, productos: 78 },
    { dia: 'Sáb', ventas: 25600, productos: 89 },
    { dia: 'Dom', ventas: 19400, productos: 67 }
  ];

  const ventasPorMes = [
    { mes: 'Ene', ventas: 124500 },
    { mes: 'Feb', ventas: 135800 },
    { mes: 'Mar', ventas: 148200 },
    { mes: 'Abr', ventas: 162300 },
    { mes: 'May', ventas: 178900 },
    { mes: 'Jun', ventas: 195600 }
  ];

  const ventasPorCategoria = [
    { categoria: 'Carnes', valor: 125400, color: '#dc2626' },
    { categoria: 'Lácteos', valor: 89200, color: '#ea580c' },
    { categoria: 'Embutidos', valor: 67800, color: '#d97706' },
    { categoria: 'Especiales', valor: 43600, color: '#ca8a04' }
  ];

  const productosPopulares = [
    { nombre: 'Cecina Premium', ventasTotal: 2340, ingresos: 1167600 },
    { nombre: 'Queso Panela', ventasTotal: 1890, ingresos: 378000 },
    { nombre: 'Longaniza Artesanal', ventasTotal: 1560, ingresos: 390000 },
    { nombre: 'Carne Enchilada', ventasTotal: 1200, ingresos: 420000 },
    { nombre: 'Queso Fresco', ventasTotal: 980, ingresos: 107800 }
  ];

  const estadisticasGenerales = {
    ventasHoy: 22100,
    ventasMes: 195600,
    productosVendidos: 789,
    clientesAtendidos: 234
  };

  const metodosPago = [
    { metodo: 'Efectivo', valor: 45, color: '#16a34a' },
    { metodo: 'Tarjeta', valor: 35, color: '#2563eb' },
    { metodo: 'Transferencia', valor: 15, color: '#dc2626' },
    { metodo: 'OXXO', valor: 5, color: '#ca8a04' }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-gray-800 text-white p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-4">
            <BarChart3 className="h-8 w-8 text-red-400" />
            <div>
              <h1 className="text-2xl font-bold">CECINA FUENTES - Dashboard</h1>
              <p className="text-gray-300">Panel de Administración</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm">Administrador: root</p>
              <p className="text-xs text-gray-300">{new Date().toLocaleString()}</p>
            </div>
            <Button 
              variant="outline" 
              onClick={onLogout}
              className="bg-red-600 border-red-600 text-white hover:bg-red-700"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Estadísticas rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">Ventas Hoy</p>
                  <p className="text-2xl font-bold text-green-600">
                    ${estadisticasGenerales.ventasHoy.toLocaleString()}
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">Ventas del Mes</p>
                  <p className="text-2xl font-bold text-blue-600">
                    ${estadisticasGenerales.ventasMes.toLocaleString()}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">Productos Vendidos</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {estadisticasGenerales.productosVendidos}
                  </p>
                </div>
                <Package className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">Clientes Atendidos</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {estadisticasGenerales.clientesAtendidos}
                  </p>
                </div>
                <Users className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs para diferentes vistas */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="sales">Ventas</TabsTrigger>
            <TabsTrigger value="products">Productos</TabsTrigger>
            <TabsTrigger value="inventory">Inventario</TabsTrigger>
            <TabsTrigger value="manage">Gestionar</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Gráfica de ventas por categoría (Pie Chart) */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <PieChartIcon className="h-5 w-5 mr-2" />
                    Ventas por Categoría
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={ventasPorCategoria}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ categoria, percent }) => `${categoria} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="valor"
                      >
                        {ventasPorCategoria.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Ventas']} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Gráfica de métodos de pago */}
              <Card>
                <CardHeader>
                  <CardTitle>Métodos de Pago (%)</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={metodosPago}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ metodo, valor }) => `${metodo} ${valor}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="valor"
                      >
                        {metodosPago.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value}%`, 'Porcentaje']} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Productos más populares */}
            <Card>
              <CardHeader>
                <CardTitle>Productos Más Vendidos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {productosPopulares.map((producto, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Badge variant="outline">{index + 1}</Badge>
                        <div>
                          <p className="font-medium">{producto.nombre}</p>
                          <p className="text-sm text-muted-foreground">
                            {producto.ventasTotal} unidades vendidas
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">
                          ${producto.ingresos.toLocaleString()}
                        </p>
                        <p className="text-sm text-muted-foreground">Ingresos</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sales" className="space-y-6">
            {/* Gráfica de ventas por día */}
            <Card>
              <CardHeader>
                <CardTitle>Ventas de la Semana</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={ventasPorDia}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="dia" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [
                      name === 'ventas' ? `$${value.toLocaleString()}` : value,
                      name === 'ventas' ? 'Ventas' : 'Productos'
                    ]} />
                    <Legend />
                    <Bar dataKey="ventas" fill="#dc2626" name="ventas" />
                    <Bar dataKey="productos" fill="#ea580c" name="productos" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Gráfica de tendencia mensual */}
            <Card>
              <CardHeader>
                <CardTitle>Tendencia de Ventas Mensual</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={ventasPorMes}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="mes" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Ventas']} />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="ventas" 
                      stroke="#dc2626" 
                      strokeWidth={3}
                      dot={{ fill: '#dc2626', strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Análisis de Productos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {productos.map((producto) => (
                    <div key={producto.id} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium">{producto.nombre}</h3>
                        <Badge variant="outline">{producto.codigo}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{producto.categoria}</p>
                      <div className="space-y-1">
                        <div className="flex justify-between">
                          <span className="text-sm">Precio:</span>
                          <span className="font-medium">${producto.precio}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Stock:</span>
                          <Badge variant={producto.stock > 10 ? "default" : "destructive"}>
                            {producto.stock}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="inventory" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Estado del Inventario</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {productos.map((producto) => (
                    <div key={producto.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div>
                          <p className="font-medium">{producto.nombre}</p>
                          <p className="text-sm text-muted-foreground">{producto.codigo}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Stock Actual</p>
                          <p className="font-medium">{producto.stock} {producto.unidad}</p>
                        </div>
                        <Badge 
                          variant={
                            producto.stock > 20 ? "default" : 
                            producto.stock > 10 ? "secondary" : "destructive"
                          }
                        >
                          {producto.stock > 20 ? "Bien" : 
                           producto.stock > 10 ? "Medio" : "Bajo"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="manage" className="space-y-6">
            <InventoryManager 
              productos={productos}
              setProductos={setProductos}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}