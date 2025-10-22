import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  Package, 
  Search, 
  ArrowLeft, 
  AlertTriangle, 
  CheckCircle,
  Filter,
  BarChart3,
  TrendingDown,
  TrendingUp,
  Plus,
  Minus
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

interface InventoryViewProps {
  productos: Producto[];
  setProductos: React.Dispatch<React.SetStateAction<Producto[]>>;
  onBackToPos: () => void;
}

export function InventoryView({ productos, setProductos, onBackToPos }: InventoryViewProps) {
  const [busqueda, setBusqueda] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState('Todas');
  const [filtroStock, setFiltroStock] = useState('Todos');

  // Obtener categorías únicas
  const categorias = ['Todas', ...Array.from(new Set(productos.map(p => p.categoria)))];

  // Funciones de actualización rápida del stock
  const updateStock = (productId: string, newStock: number) => {
    if (newStock < 0) return;
    setProductos(prev => prev.map(p => 
      p.id === productId ? { ...p, stock: newStock } : p
    ));
  };

  // Filtrar productos
  const productosFiltrados = productos.filter(producto => {
    const coincideBusqueda = producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
                           producto.codigo.toLowerCase().includes(busqueda.toLowerCase());
    
    const coincideCategoria = filtroCategoria === 'Todas' || producto.categoria === filtroCategoria;
    
    let coincideStock = true;
    if (filtroStock === 'Bajo') coincideStock = producto.stock <= 10;
    else if (filtroStock === 'Medio') coincideStock = producto.stock > 10 && producto.stock <= 20;
    else if (filtroStock === 'Alto') coincideStock = producto.stock > 20;
    
    return coincideBusqueda && coincideCategoria && coincideStock;
  });

  // Estadísticas del inventario
  const totalProductos = productos.length;
  const stockBajo = productos.filter(p => p.stock <= 10).length;
  const stockMedio = productos.filter(p => p.stock > 10 && p.stock <= 20).length;
  const stockAlto = productos.filter(p => p.stock > 20).length;
  const valorTotalInventario = productos.reduce((sum, p) => sum + (p.precio * p.stock), 0);

  const getStockBadge = (stock: number) => {
    if (stock <= 10) return { variant: "destructive" as const, text: "Bajo", icon: TrendingDown };
    if (stock <= 20) return { variant: "secondary" as const, text: "Medio", icon: BarChart3 };
    return { variant: "default" as const, text: "Alto", icon: TrendingUp };
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-gray-800 text-white p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={onBackToPos}
              className="text-white hover:bg-gray-700 mr-4"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Volver al POS
            </Button>
            <Package className="h-8 w-8 text-red-400" />
            <div>
              <h1 className="text-2xl font-bold">Inventario CECINA FUENTES</h1>
              <p className="text-gray-300">Control de Existencias</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm">Total Productos: {totalProductos}</p>
            <p className="text-xs text-gray-300">{new Date().toLocaleString()}</p>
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
                  <p className="text-sm font-medium text-muted-foreground">Valor Total</p>
                  <p className="text-2xl font-bold text-green-600">
                    ${valorTotalInventario.toLocaleString()}
                  </p>
                </div>
                <BarChart3 className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">Stock Bajo</p>
                  <p className="text-2xl font-bold text-red-600">{stockBajo}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">Stock Medio</p>
                  <p className="text-2xl font-bold text-orange-600">{stockMedio}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">Stock Alto</p>
                  <p className="text-2xl font-bold text-green-600">{stockAlto}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filtros y búsqueda */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Filtros y Búsqueda
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Búsqueda */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Buscar Producto</label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Nombre o código..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Filtro por categoría */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Categoría</label>
                <div className="flex flex-wrap gap-1">
                  {categorias.map(categoria => (
                    <Button
                      key={categoria}
                      variant={filtroCategoria === categoria ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFiltroCategoria(categoria)}
                    >
                      {categoria}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Filtro por stock */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Nivel de Stock</label>
                <div className="flex flex-wrap gap-1">
                  {['Todos', 'Bajo', 'Medio', 'Alto'].map(nivel => (
                    <Button
                      key={nivel}
                      variant={filtroStock === nivel ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFiltroStock(nivel)}
                    >
                      {nivel}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lista de productos */}
        <Card>
          <CardHeader>
            <CardTitle>
              Productos en Inventario ({productosFiltrados.length} de {totalProductos})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {productosFiltrados.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                  <p>No se encontraron productos con los filtros aplicados</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {productosFiltrados.map((producto) => {
                    const stockInfo = getStockBadge(producto.stock);
                    const IconComponent = stockInfo.icon;
                    
                    return (
                      <div key={producto.id} className="p-4 border rounded-lg bg-white hover:bg-gray-50 transition-colors">
                        <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-center">
                          {/* Información básica */}
                          <div className="md:col-span-2">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                                <Package className="h-6 w-6 text-red-600" />
                              </div>
                              <div>
                                <h3 className="font-medium">{producto.nombre}</h3>
                                <p className="text-sm text-muted-foreground">{producto.codigo}</p>
                              </div>
                            </div>
                          </div>

                          {/* Categoría */}
                          <div className="text-center">
                            <Badge variant="outline">{producto.categoria}</Badge>
                          </div>

                          {/* Precio */}
                          <div className="text-center">
                            <p className="font-bold text-green-600">${producto.precio}</p>
                            <p className="text-xs text-muted-foreground">por {producto.unidad}</p>
                          </div>

                          {/* Stock */}
                          <div className="text-center">
                            <div className="flex items-center justify-center space-x-2">
                              <IconComponent className="h-4 w-4" />
                              <span className="font-bold">{producto.stock}</span>
                            </div>
                            <p className="text-xs text-muted-foreground">{producto.unidad}</p>
                          </div>

                          {/* Estado y valor */}
                          <div className="text-center space-y-2">
                            <Badge variant={stockInfo.variant}>
                              {stockInfo.text}
                            </Badge>
                            <p className="text-sm font-medium">
                              Valor: ${(producto.precio * producto.stock).toLocaleString()}
                            </p>
                          </div>

                          {/* Controles de stock */}
                          <div className="text-center space-y-2">
                            <div className="flex items-center justify-center space-x-1">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateStock(producto.id, producto.stock - 1)}
                                disabled={producto.stock <= 0}
                                className="h-8 w-8 p-0"
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateStock(producto.id, producto.stock + 1)}
                                className="h-8 w-8 p-0"
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">Ajustar Stock</p>
                          </div>
                        </div>

                        {/* Barra de progreso visual del stock */}
                        <div className="mt-4">
                          <div className="flex justify-between text-xs text-muted-foreground mb-1">
                            <span>Stock Level</span>
                            <span>{producto.stock} / 50 (máx)</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full transition-all ${
                                producto.stock <= 10 ? 'bg-red-500' :
                                producto.stock <= 20 ? 'bg-orange-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${Math.min((producto.stock / 50) * 100, 100)}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Resumen por categoría */}
        <Card>
          <CardHeader>
            <CardTitle>Resumen por Categoría</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {categorias.slice(1).map(categoria => {
                const productosCategoria = productos.filter(p => p.categoria === categoria);
                const stockTotal = productosCategoria.reduce((sum, p) => sum + p.stock, 0);
                const valorTotal = productosCategoria.reduce((sum, p) => sum + (p.precio * p.stock), 0);
                
                return (
                  <div key={categoria} className="p-4 border rounded-lg">
                    <h3 className="font-medium mb-2">{categoria}</h3>
                    <div className="space-y-1 text-sm">
                      <p>Productos: {productosCategoria.length}</p>
                      <p>Stock Total: {stockTotal}</p>
                      <p className="font-medium text-green-600">
                        Valor: ${valorTotal.toLocaleString()}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}