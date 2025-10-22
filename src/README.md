# CECINA FUENTES - Sistema POS

Sistema de Punto de Venta profesional para CECINA FUENTES, empresa familiar mexicana especializada en productos cárnicos artesanales desde 1965.

## 🚀 Características

- **Sistema POS tradicional** con interfaz profesional similar a software de caja registradora
- **Panel de administración** completo con estadísticas y gestión de inventario
- **Sistema de pedidos independiente** para el usuario JOSE con sus propias estadísticas
- **Métodos de pago mexicanos**: Efectivo, Tarjeta, Transferencia, OXXO
- **Gestión de inventario** con control de stock y alertas
- **Tickets de venta profesionales** listos para imprimir
- **Estadísticas en tiempo real** con gráficas interactivas
- **Persistencia de datos** usando localStorage

## 📦 Productos

### Carnes
- Cecina Premium
- Zopilote
- Carne Enchilada
- Longaniza
- Bistec

### Quesos (variedad amplia)
- Queso Fresco, Panela, Oaxaca, Asadero
- Queso Manchego, Provolone, Añejo
- Y más variedades...

## 🔐 Acceso al Sistema

### POS Principal
- Acceso directo sin credenciales
- Botón "Admin" para acceder a otras funcionalidades

### Panel de Administración
- **Usuario**: root
- **Contraseña**: 123
- Acceso completo a estadísticas, inventario y gestión

### Sistema de Pedidos (JOSE)
- **Usuario**: JOSE
- **Contraseña**: 123
- Estadísticas independientes del negocio general

## 🛠️ Instalación y Despliegue

### ⚠️ PROBLEMAS DE DEPLOY EN NETLIFY

**🚨 IMPORTANTE**: Si el deploy falla, lee estos archivos:

1. **SOLUCION-RAPIDA.md** - Solución al error actual
2. **PASOS-EXACTOS.md** - Instrucciones paso a paso (RECOMENDADO)
3. **DEPLOY-CHECKLIST.md** - Lista de verificación completa
4. **NETLIFY-FIX.md** - Troubleshooting avanzado

**Método Más Confiable**: Deploy Manual
```bash
npm install --legacy-peer-deps
npm run build
# Luego arrastra la carpeta 'dist' a https://app.netlify.com/drop
```

### Desarrollo Local

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Vista previa de la compilación
npm run preview
```

### Despliegue en Netlify

#### Opción 1: Desde Git

1. Sube tu código a GitHub, GitLab o Bitbucket
2. Conecta tu repositorio en [Netlify](https://www.netlify.com)
3. Netlify detectará automáticamente la configuración desde `netlify.toml`
4. El sitio se desplegará automáticamente

#### Opción 2: Deploy Manual (Drag & Drop)

1. Ejecuta `npm run build` localmente
2. Ve a [Netlify Drop](https://app.netlify.com/drop)
3. Arrastra la carpeta `dist` generada
4. Tu sitio estará en línea inmediatamente

#### Opción 3: Netlify CLI

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Iniciar sesión
netlify login

# Compilar y desplegar
npm run build
netlify deploy --prod --dir=dist
```

### Configuración en Netlify (si es necesario)

Si no usas `netlify.toml`, configura manualmente:

- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Node version**: 18

## 💾 Persistencia de Datos

El sistema usa `localStorage` para guardar:
- Ventas de JOSE (independientes)
- Historial de transacciones
- Estado del carrito

**Nota importante**: localStorage es del lado del cliente y funciona perfectamente en producción. Los datos se guardan en el navegador de cada usuario.

## 🌐 Opciones Alternativas de Hosting

Si Netlify presenta problemas, también puedes usar:

### Vercel
```bash
npm install -g vercel
vercel
```

### GitHub Pages
Requiere configuración adicional para SPA

### Railway, Render, o Surge
Todas son opciones viables con configuración similar

## 📱 Características Técnicas

- **Framework**: React 18 con TypeScript
- **Estilos**: Tailwind CSS v4
- **Componentes UI**: ShadCN UI (Radix UI)
- **Gráficas**: Recharts
- **Iconos**: Lucide React
- **Build Tool**: Vite
- **Persistencia**: localStorage API

## 🎨 Diseño

El sistema refleja:
- Tradición familiar desde 1965
- Calidad artesanal de los productos
- Interfaz profesional tipo POS tradicional
- Diseño responsive y accesible

## 📊 Funcionalidades Principales

### Sistema POS
- Búsqueda rápida de productos
- Carrito de compras funcional
- Múltiples métodos de pago
- Cálculo automático de IVA (16%)
- Impresión de tickets

### Dashboard Administrativo
- Estadísticas de ventas
- Gráficas de tendencias
- Productos más vendidos
- Análisis de métodos de pago
- Gestión completa de inventario

### Sistema de Pedidos (JOSE)
- Catálogo de productos con filtros
- Gestión de pedidos
- Historial de ventas de JOSE
- Estadísticas personalizadas
- Gráficas independientes

## 🔧 Solución de Problemas

### El build falla
- Verifica que Node.js esté en versión 18+
- Ejecuta `npm install` para asegurar dependencias
- Revisa errores de TypeScript con `npm run lint`

### Los datos no persisten
- Verifica que localStorage esté habilitado en el navegador
- Los datos son específicos del dominio/navegador
- En modo incógnito, los datos se borran al cerrar

### Errores de importación
- Asegúrate de que todos los archivos de componentes existan
- Verifica las rutas de importación (case-sensitive en producción)

## 📄 Licencia

Sistema POS privado para CECINA FUENTES © 2024

---

**CECINA FUENTES** - Tradición familiar desde 1965 🥩🧀
