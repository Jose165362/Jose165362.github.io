import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Alert, AlertDescription } from './ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Search, 
  Package,
  Save,
  X,
  AlertTriangle,
  CheckCircle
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

interface InventoryManagerProps {
  productos: Producto[];
  setProductos: React.Dispatch<React.SetStateAction<Producto[]>>;
}

export function InventoryManager({ productos, setProductos }: InventoryManagerProps) {
  const [busqueda, setBusqueda] = useState('');
  const [editingProduct, setEditingProduct] = useState<Producto | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Estado para formulario de producto
  const [formData, setFormData] = useState({
    codigo: '',
    nombre: '',
    precio: '',
    unidad: '',
    categoria: '',
    stock: ''
  });

  const categorias = ['Carnes', 'Quesos', 'Lácteos'];
  const unidades = ['kg', '500g', '400g', '300g', '250g'];

  // Filtrar productos por búsqueda
  const productosFiltrados = productos.filter(producto =>
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    producto.codigo.toLowerCase().includes(busqueda.toLowerCase())
  );

  const showAlert = (type: 'success' | 'error', message: string) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 3000);
  };

  const resetForm = () => {
    setFormData({
      codigo: '',
      nombre: '',
      precio: '',
      unidad: '',
      categoria: '',
      stock: ''
    });
    setEditingProduct(null);
  };

  const openAddDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const openEditDialog = (producto: Producto) => {
    setFormData({
      codigo: producto.codigo,
      nombre: producto.nombre,
      precio: producto.precio.toString(),
      unidad: producto.unidad,
      categoria: producto.categoria,
      stock: producto.stock.toString()
    });
    setEditingProduct(producto);
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validaciones
    if (!formData.codigo || !formData.nombre || !formData.precio || 
        !formData.unidad || !formData.categoria || !formData.stock) {
      showAlert('error', 'Todos los campos son obligatorios');
      return;
    }

    const precio = parseFloat(formData.precio);
    const stock = parseInt(formData.stock);

    if (isNaN(precio) || precio <= 0) {
      showAlert('error', 'El precio debe ser un número válido mayor a 0');
      return;
    }

    if (isNaN(stock) || stock < 0) {
      showAlert('error', 'El stock debe ser un número válido mayor o igual a 0');
      return;
    }

    // Verificar código duplicado (solo para productos nuevos o si se cambió el código)
    const codigoExiste = productos.some(p => 
      p.codigo === formData.codigo && (!editingProduct || p.id !== editingProduct.id)
    );
    
    if (codigoExiste) {
      showAlert('error', 'Ya existe un producto con ese código');
      return;
    }

    if (editingProduct) {
      // Editar producto existente
      setProductos(prev => prev.map(p => 
        p.id === editingProduct.id 
          ? {
              ...p,
              codigo: formData.codigo,
              nombre: formData.nombre,
              precio: precio,
              unidad: formData.unidad,
              categoria: formData.categoria,
              stock: stock
            }
          : p
      ));
      showAlert('success', 'Producto actualizado correctamente');
    } else {
      // Agregar nuevo producto
      const newId = (Math.max(...productos.map(p => parseInt(p.id))) + 1).toString().padStart(3, '0');
      const newProduct: Producto = {
        id: newId,
        codigo: formData.codigo,
        nombre: formData.nombre,
        precio: precio,
        unidad: formData.unidad,
        categoria: formData.categoria,
        stock: stock
      };
      setProductos(prev => [...prev, newProduct]);
      showAlert('success', 'Producto agregado correctamente');
    }

    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (producto: Producto) => {
    if (window.confirm(`¿Está seguro de eliminar el producto "${producto.nombre}"?`)) {
      setProductos(prev => prev.filter(p => p.id !== producto.id));
      showAlert('success', 'Producto eliminado correctamente');
    }
  };

  const getStockBadge = (stock: number) => {
    if (stock <= 10) return { variant: "destructive" as const, text: "Bajo" };
    if (stock <= 20) return { variant: "secondary" as const, text: "Medio" };
    return { variant: "default" as const, text: "Alto" };
  };

  return (
    <div className="space-y-6">
      {/* Alert */}
      {alert && (
        <Alert variant={alert.type === 'error' ? 'destructive' : 'default'}>
          {alert.type === 'success' ? (
            <CheckCircle className="h-4 w-4" />
          ) : (
            <AlertTriangle className="h-4 w-4" />
          )}
          <AlertDescription>{alert.message}</AlertDescription>
        </Alert>
      )}

      {/* Header con búsqueda y botón agregar */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center">
              <Package className="h-5 w-5 mr-2" />
              Gestión de Inventario
            </span>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={openAddDialog} className="bg-green-600 hover:bg-green-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Agregar Producto
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>
                    {editingProduct ? 'Editar Producto' : 'Agregar Nuevo Producto'}
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="codigo">Código *</Label>
                      <Input
                        id="codigo"
                        value={formData.codigo}
                        onChange={(e) => setFormData(prev => ({ ...prev, codigo: e.target.value }))}
                        placeholder="ej. CEC-001"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="categoria">Categoría *</Label>
                      <Select 
                        value={formData.categoria} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, categoria: value }))}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar" />
                        </SelectTrigger>
                        <SelectContent>
                          {categorias.map(cat => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="nombre">Nombre del Producto *</Label>
                    <Input
                      id="nombre"
                      value={formData.nombre}
                      onChange={(e) => setFormData(prev => ({ ...prev, nombre: e.target.value }))}
                      placeholder="ej. Cecina Premium"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="precio">Precio ($) *</Label>
                      <Input
                        id="precio"
                        type="number"
                        step="0.01"
                        min="0"
                        value={formData.precio}
                        onChange={(e) => setFormData(prev => ({ ...prev, precio: e.target.value }))}
                        placeholder="499.00"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="unidad">Unidad *</Label>
                      <Select 
                        value={formData.unidad} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, unidad: value }))}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar" />
                        </SelectTrigger>
                        <SelectContent>
                          {unidades.map(unidad => (
                            <SelectItem key={unidad} value={unidad}>{unidad}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stock">Stock Inicial *</Label>
                    <Input
                      id="stock"
                      type="number"
                      min="0"
                      value={formData.stock}
                      onChange={(e) => setFormData(prev => ({ ...prev, stock: e.target.value }))}
                      placeholder="25"
                      required
                    />
                  </div>

                  <div className="flex justify-end space-x-2 pt-4">
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setIsDialogOpen(false)}
                    >
                      <X className="h-4 w-4 mr-2" />
                      Cancelar
                    </Button>
                    <Button type="submit" className="bg-red-600 hover:bg-red-700">
                      <Save className="h-4 w-4 mr-2" />
                      {editingProduct ? 'Actualizar' : 'Guardar'}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar producto por nombre o código..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Lista de productos */}
      <Card>
        <CardHeader>
          <CardTitle>
            Productos ({productosFiltrados.length} de {productos.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {productosFiltrados.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                <p>No se encontraron productos</p>
              </div>
            ) : (
              productosFiltrados.map((producto) => {
                const stockInfo = getStockBadge(producto.stock);
                
                return (
                  <div key={producto.id} className="p-4 border rounded-lg bg-white hover:bg-gray-50 transition-colors">
                    <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-center">
                      {/* Información básica */}
                      <div className="md:col-span-2">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                            <Package className="h-5 w-5 text-red-600" />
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
                        <p className="font-bold">{producto.stock}</p>
                        <p className="text-xs text-muted-foreground">{producto.unidad}</p>
                      </div>

                      {/* Estado */}
                      <div className="text-center">
                        <Badge variant={stockInfo.variant}>
                          {stockInfo.text}
                        </Badge>
                      </div>

                      {/* Acciones */}
                      <div className="flex justify-center space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openEditDialog(producto)}
                          className="hover:bg-blue-50"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(producto)}
                          className="hover:bg-red-50 text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </CardContent>
      </Card>

      {/* Estadísticas rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{productos.length}</p>
              <p className="text-sm text-muted-foreground">Total Productos</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">
                {productos.filter(p => p.stock <= 10).length}
              </p>
              <p className="text-sm text-muted-foreground">Stock Bajo</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">
                ${productos.reduce((sum, p) => sum + (p.precio * p.stock), 0).toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Valor Total</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}