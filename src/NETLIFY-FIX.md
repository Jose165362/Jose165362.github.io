# 🔧 Solución al Error de Deploy en Netlify

## Error: "Deploy directory 'dist' does not exist"

Este error ocurre cuando el comando de build falla y no genera la carpeta `dist`. Aquí está la solución paso a paso:

---

## ✅ Solución Rápida

### Paso 1: Configurar Variables de Entorno en Netlify

1. Ve a tu sitio en Netlify
2. Navega a: **Site settings** → **Environment variables**
3. Agrega estas variables:

```
NODE_VERSION = 18
NPM_FLAGS = --legacy-peer-deps
CI = false
```

### Paso 2: Configurar Build Settings

1. Ve a: **Site settings** → **Build & deploy** → **Build settings**
2. Configura:
   - **Build command**: `npm install && npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 18

### Paso 3: Limpiar Caché y Re-desplegar

1. Ve a: **Deploys**
2. Click en: **Trigger deploy** → **Clear cache and deploy site**

---

## 🔍 Verificación del Build Local

Si quieres probar el build localmente antes de subir a Netlify:

```bash
# Instalar dependencias
npm install --legacy-peer-deps

# Compilar el proyecto
npm run build

# Verificar que se creó la carpeta dist
ls -la dist/

# Probar el build localmente
npm run preview
```

---

## 🐛 Otros Errores Comunes

### Error: "Module not found"
- **Causa**: Falta alguna dependencia
- **Solución**: Ejecuta `npm install --legacy-peer-deps`

### Error: "TypeScript errors"
- **Causa**: Errores de tipo en el código
- **Solución**: Ya configurado en `tsconfig.json` con `strict: false`

### Error: "Out of memory"
- **Causa**: Netlify tiene límite de memoria para builds gratuitos
- **Solución**: Agrega variable de entorno `NODE_OPTIONS = --max_old_space_size=4096`

---

## 📋 Checklist de Verificación

Antes de hacer deploy, verifica que tienes estos archivos:

- ✅ `package.json` - Con todas las dependencias
- ✅ `vite.config.ts` - Configuración de Vite
- ✅ `tsconfig.json` - Configuración de TypeScript
- ✅ `netlify.toml` - Configuración de Netlify
- ✅ `index.html` - Punto de entrada HTML
- ✅ `main.tsx` - Punto de entrada de React
- ✅ `.npmrc` - Configuración de npm
- ✅ `public/_redirects` - Para routing de SPA

---

## 🆘 Si Nada Funciona

1. **Borra el sitio en Netlify** y créalo de nuevo
2. **Usa Netlify CLI** para deploy local:
   ```bash
   npm install -g netlify-cli
   npm run build
   netlify deploy --prod
   ```

3. **Alternativa: Usa Vercel** (más compatible con Vite):
   - Crea cuenta en [vercel.com](https://vercel.com)
   - Importa tu repositorio
   - Vercel detectará automáticamente la configuración

---

## 💡 Nota sobre localStorage

**localStorage funcionará perfectamente en producción**. Es una API del navegador del lado del cliente, así que:
- ✅ Los datos se guardan en el navegador del usuario
- ✅ Persisten entre sesiones
- ✅ No requieren backend ni base de datos
- ⚠️ Los datos son específicos de cada dispositivo/navegador

Si en el futuro necesitas datos centralizados (accesibles desde cualquier dispositivo), podrías migrar a Supabase o Firebase.

---

## 📞 Contacto

Si sigues teniendo problemas, comparte el **log completo del build** desde Netlify para ayudarte mejor.
