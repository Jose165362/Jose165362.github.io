# ✅ Checklist de Deploy para Netlify

## Antes de Hacer Deploy

### 1. Verificar Archivos de Configuración

```bash
# Verificar que estos archivos existen:
ls -l package.json
ls -l vite.config.ts
ls -l tsconfig.json
ls -l netlify.toml
ls -l index.html
ls -l main.tsx
```

### 2. Probar Build Localmente

```bash
# Limpiar instalación anterior (si existe)
rm -rf node_modules package-lock.json

# Instalar dependencias
npm install --legacy-peer-deps

# Compilar proyecto
npm run build

# Verificar que se creó la carpeta dist
ls -la dist/
```

**✅ Si ves archivos en la carpeta `dist`, el build fue exitoso!**

### 3. Probar el Build Localmente

```bash
npm run preview
```

Abre http://localhost:4173 y verifica que todo funciona.

---

## Configuración en Netlify

### Paso 1: Variables de Entorno

Ve a: **Site Settings** → **Environment variables**

Agrega estas variables:

| Variable | Valor |
|----------|-------|
| `NODE_VERSION` | `18` |
| `NPM_FLAGS` | `--legacy-peer-deps` |
| `CI` | `false` |

### Paso 2: Build Settings

Ve a: **Site Settings** → **Build & Deploy** → **Build settings**

| Setting | Valor |
|---------|-------|
| **Build command** | `npm install && npm run build` |
| **Publish directory** | `dist` |
| **Functions directory** | (dejar vacío) |

### Paso 3: Deploy

1. Ve a **Deploys**
2. Click en **Trigger deploy** → **Clear cache and deploy site**
3. Espera a que termine el build (2-5 minutos)

---

## 🔍 Verificar que el Deploy Funcionó

### En Netlify

1. Ve a la pestaña **Deploys**
2. Busca el deploy más reciente
3. Verifica que el status sea **Published** (verde)
4. Click en el link del sitio para probarlo

### Funcionalidades a Probar

- ✅ POS System carga correctamente
- ✅ Puedes agregar productos al carrito
- ✅ Login funciona (root/123 y JOSE/123)
- ✅ Dashboard de administración muestra gráficas
- ✅ Sistema de pedidos de JOSE funciona
- ✅ localStorage guarda datos correctamente

---

## ❌ Si el Deploy Falla

### Ver el Log de Error

1. Click en el deploy fallido
2. Click en "Deploy log"
3. Busca el mensaje de error (generalmente en rojo)

### Errores Comunes y Soluciones

#### Error: "Module not found"
```bash
# Solución: Verifica package.json tiene todas las dependencias
npm install --legacy-peer-deps
```

#### Error: "Out of memory"
```bash
# Solución: Agrega variable de entorno en Netlify:
NODE_OPTIONS = --max_old_space_size=4096
```

#### Error: "Deploy directory 'dist' does not exist"
```bash
# Solución: El build falló, verifica los errores anteriores en el log
# Usualmente es por falta de dependencias o errores de TypeScript
```

#### Error: "npm ERR! code ERESOLVE"
```bash
# Solución: Ya configurado en .npmrc pero verifica que existe:
echo "legacy-peer-deps=true" > .npmrc
```

### Último Recurso

Si nada funciona, prueba estas alternativas:

1. **Borra y recrea el sitio en Netlify**
2. **Usa Vercel** (más compatible con Vite):
   ```bash
   npm i -g vercel
   vercel
   ```
3. **Deploy manual**:
   ```bash
   npm run build
   # Arrastra carpeta 'dist' a https://app.netlify.com/drop
   ```

---

## 📊 Métricas de Build Esperadas

Un build exitoso debe tomar aproximadamente:

- **Instalación de dependencias**: 1-2 minutos
- **Compilación**: 30-60 segundos
- **Total**: 2-4 minutos

Tamaño esperado del build:
- **dist folder**: ~2-5 MB
- **Archivos generados**: 10-20 archivos

---

## 🎉 Deploy Exitoso

Si todo funcionó, deberías ver:

```
Deploy log:
✓ Site is live
✓ Build time: 2m 34s
✓ Unique Deploy URL: https://[random-id].netlify.app
✓ Production URL: https://[tu-sitio].netlify.app
```

**¡Felicidades! Tu sistema POS está en línea.**

---

## 📝 Notas Adicionales

### Sobre localStorage
- Los datos se guardan en el navegador del usuario
- Cada usuario/dispositivo tiene su propio localStorage
- No se pierden al refrescar la página
- Se pierden si se limpia el caché del navegador

### Futuras Mejoras
Si necesitas datos centralizados (compartidos entre dispositivos), considera:
- Supabase (gratis, fácil de integrar)
- Firebase (gratis, muy popular)
- API REST custom con backend propio

---

**¿Necesitas ayuda?** Comparte el log completo del error de Netlify.
