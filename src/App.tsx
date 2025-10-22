import React, { useState } from 'react';
import { POSSystem } from './components/POSSystem';
import { Login, UserType } from './components/Login';
import { AdminDashboard } from './components/AdminDashboard';
import { OrdersManager } from './components/OrdersManager';

type AppMode = 'pos' | 'login' | 'admin' | 'orders';

export default function App() {
  const [currentMode, setCurrentMode] = useState<AppMode>('pos');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isOrdersLoggedIn, setIsOrdersLoggedIn] = useState(false);

  // Productos de CECINA FUENTES con inventario completo
  const [productos, setProductos] = useState([
    // CARNES
    { 
      id: '001', 
      codigo: 'CEC-001',
      nombre: 'Cecina Premium', 
      precio: 499.00, 
      unidad: 'kg',
      categoria: 'Carnes',
      stock: 25,
      imagen: 'https://images.unsplash.com/photo-1719329466280-30d8a22e7cb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXhpY2FuJTIwYmVlZiUyMGplcmt5JTIwY2VjaW5hfGVufDF8fHx8MTc2MTE1NzQ1OXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '002', 
      codigo: 'ZOP-002', 
      nombre: 'Zopilote', 
      precio: 150.00, 
      unidad: '500g',
      categoria: 'Carnes',
      stock: 12,
      imagen: 'https://images.unsplash.com/photo-1605034298498-34a4338a06e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGljeSUyMG1hcmluYXRlZCUyMG1lYXR8ZW58MXx8fHwxNzYxMTU3NDU5fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '003', 
      codigo: 'CAR-003', 
      nombre: 'Carne Enchilada', 
      precio: 350.00, 
      unidad: 'kg',
      categoria: 'Carnes',
      stock: 18,
      imagen: 'https://images.unsplash.com/photo-1605034298498-34a4338a06e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGljeSUyMG1hcmluYXRlZCUyMG1lYXR8ZW58MXx8fHwxNzYxMTU3NDU5fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '004', 
      codigo: 'LON-004', 
      nombre: 'Longaniza', 
      precio: 250.00, 
      unidad: '500g',
      categoria: 'Carnes',
      stock: 40,
      imagen: 'https://images.unsplash.com/photo-1624772398061-bbfa87ec6b5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXhpY2FuJTIwc2F1c2FnZSUyMGNob3Jpem98ZW58MXx8fHwxNzYxMTU3NDYwfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '005', 
      codigo: 'BIS-005', 
      nombre: 'Bistec', 
      precio: 380.00, 
      unidad: 'kg',
      categoria: 'Carnes',
      stock: 15,
      imagen: 'https://images.unsplash.com/photo-1680169126018-83f189ab694e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGJlZWYlMjBzdGVha3xlbnwxfHx8fDE3NjExNTc0NjB8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    
    // QUESOS
    { 
      id: '006', 
      codigo: 'QUE-006', 
      nombre: 'Queso Fresco', 
      precio: 110.00, 
      unidad: '500g',
      categoria: 'Quesos',
      stock: 35,
      imagen: 'https://images.unsplash.com/photo-1698861291923-047ae5036f11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG1leGljYW4lMjBjaGVlc2V8ZW58MXx8fHwxNzYxMTU3NDYwfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '007', 
      codigo: 'QUE-007', 
      nombre: 'Queso Panela', 
      precio: 200.00, 
      unidad: '500g',
      categoria: 'Quesos',
      stock: 30,
      imagen: 'https://images.unsplash.com/photo-1723473620176-8d26dc6314cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYW5lbGElMjBjaGVlc2V8ZW58MXx8fHwxNzYxMTU3NDYxfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '008', 
      codigo: 'QUE-008', 
      nombre: 'Queso Asadero', 
      precio: 180.00, 
      unidad: '500g',
      categoria: 'Quesos',
      stock: 28,
      imagen: 'https://images.unsplash.com/photo-1698861291923-047ae5036f11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG1leGljYW4lMjBjaGVlc2V8ZW58MXx8fHwxNzYxMTU3NDYwfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '009', 
      codigo: 'QUE-009', 
      nombre: 'Queso Oaxaca', 
      precio: 220.00, 
      unidad: '500g',
      categoria: 'Quesos',
      stock: 24,
      imagen: 'https://images.unsplash.com/photo-1673926224304-0c4151b5a295?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvYXhhY2ElMjBjaGVlc2UlMjBzdHJpbmd8ZW58MXx8fHwxNzYxMTU3NDYxfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '010', 
      codigo: 'QUE-010', 
      nombre: 'Queso de Crema', 
      precio: 150.00, 
      unidad: '400g',
      categoria: 'Quesos',
      stock: 22,
      imagen: 'https://images.unsplash.com/photo-1573810655264-8d1e50f1592d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhbSUyMGNoZWVzZXxlbnwxfHx8fDE3NjExNTc0NjF8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '011', 
      codigo: 'QUE-011', 
      nombre: 'Queso Provolone', 
      precio: 280.00, 
      unidad: '500g',
      categoria: 'Quesos',
      stock: 18,
      imagen: 'https://images.unsplash.com/photo-1641297073997-9445f204f56f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm92b2xvbmUlMjBjaGVlc2V8ZW58MXx8fHwxNzYxMTU3NDYzfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '012', 
      codigo: 'QUE-012', 
      nombre: 'Queso Manchego', 
      precio: 320.00, 
      unidad: '500g',
      categoria: 'Quesos',
      stock: 20,
      imagen: 'https://images.unsplash.com/photo-1739874729849-2039afb19389?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5jaGVnbyUyMGNoZWVzZXxlbnwxfHx8fDE3NjExNTc0NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '013', 
      codigo: 'QUE-013', 
      nombre: 'Queso Botanero', 
      precio: 190.00, 
      unidad: '400g',
      categoria: 'Quesos',
      stock: 25,
      imagen: 'https://images.unsplash.com/photo-1698861291923-047ae5036f11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG1leGljYW4lMjBjaGVlc2V8ZW58MXx8fHwxNzYxMTU3NDYwfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '014', 
      codigo: 'QUE-014', 
      nombre: 'Queso Doble Crema', 
      precio: 170.00, 
      unidad: '400g',
      categoria: 'Quesos',
      stock: 27,
      imagen: 'https://images.unsplash.com/photo-1573810655264-8d1e50f1592d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhbSUyMGNoZWVzZXxlbnwxfHx8fDE3NjExNTc0NjF8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '015', 
      codigo: 'QUE-015', 
      nombre: 'Queso Añejo', 
      precio: 350.00, 
      unidad: '500g',
      categoria: 'Quesos',
      stock: 14,
      imagen: 'https://images.unsplash.com/photo-1718939046345-f607c89e92d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ2VkJTIwY2hlZXNlfGVufDF8fHx8MTc2MTE1NzQ2M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '016', 
      codigo: 'QUE-016', 
      nombre: 'Queso Rayado', 
      precio: 240.00, 
      unidad: '400g',
      categoria: 'Quesos',
      stock: 30,
      imagen: 'https://images.unsplash.com/photo-1574175679306-4c5f33146b6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaHJlZGRlZCUyMGNoZWVzZXxlbnwxfHx8fDE3NjExNTc0NjN8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '017', 
      codigo: 'QUE-017', 
      nombre: 'Queso para Tostadas', 
      precio: 130.00, 
      unidad: '300g',
      categoria: 'Quesos',
      stock: 32,
      imagen: 'https://images.unsplash.com/photo-1698861291923-047ae5036f11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG1leGljYW4lMjBjaGVlc2V8ZW58MXx8fHwxNzYxMTU3NDYwfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '018', 
      codigo: 'QUE-018', 
      nombre: 'Manchego Botanero', 
      precio: 340.00, 
      unidad: '500g',
      categoria: 'Quesos',
      stock: 16,
      imagen: 'https://images.unsplash.com/photo-1739874729849-2039afb19389?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5jaGVnbyUyMGNoZWVzZXxlbnwxfHx8fDE3NjExNTc0NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '019', 
      codigo: 'QUE-019', 
      nombre: 'Queso Nata', 
      precio: 160.00, 
      unidad: '400g',
      categoria: 'Quesos',
      stock: 26,
      imagen: 'https://images.unsplash.com/photo-1573810655264-8d1e50f1592d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhbSUyMGNoZWVzZXxlbnwxfHx8fDE3NjExNTc0NjF8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      id: '020', 
      codigo: 'MAN-020', 
      nombre: 'Mantequilla', 
      precio: 120.00, 
      unidad: '250g',
      categoria: 'Lácteos',
      stock: 45,
      imagen: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXR0ZXJ8ZW58MXx8fHwxNzYxMTU3NDYzfDA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ]);

  const handleLoginSuccess = (userType: UserType) => {
    if (userType === 'admin') {
      setIsAdminLoggedIn(true);
      setCurrentMode('admin');
    } else if (userType === 'orders') {
      setIsOrdersLoggedIn(true);
      setCurrentMode('orders');
    }
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    setIsOrdersLoggedIn(false);
    setCurrentMode('pos');
  };

  const goToLogin = () => {
    setCurrentMode('login');
  };

  const goToPos = () => {
    setCurrentMode('pos');
  };



  return (
    <div className="min-h-screen bg-gray-100">
      {currentMode === 'pos' && (
        <POSSystem 
          productos={productos} 
          onAdminAccess={goToLogin}
        />
      )}
      
      {currentMode === 'login' && (
        <Login 
          onLoginSuccess={handleLoginSuccess}
          onBackToPos={goToPos}
        />
      )}
      
      {currentMode === 'admin' && isAdminLoggedIn && (
        <AdminDashboard 
          productos={productos}
          setProductos={setProductos}
          onLogout={handleLogout}
        />
      )}
      
      {currentMode === 'orders' && isOrdersLoggedIn && (
        <OrdersManager 
          productos={productos}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}