# 🚀 Guía Completa: Cómo Subir CECINA FUENTES POS a la Web

## ✅ Requisitos Previos

1. **Cuenta de GitHub** (gratis) - https://github.com
2. **Cuenta de Netlify** (gratis) - https://netlify.com
3. **Git instalado** en tu computadora - https://git-scm.com/downloads

---

## 📋 MÉTODO 1: Despliegue desde GitHub (RECOMENDADO)

### Paso 1: Preparar Git en tu Proyecto

Abre la terminal/consola en la carpeta de tu proyecto y ejecuta:

```bash
# Inicializar repositorio git (si no lo has hecho)
git init

# Agregar todos los archivos
git add .

# Hacer el primer commit
git commit -m "Sistema POS CECINA FUENTES completo con imágenes"
```

### Paso 2: Subir a GitHub

1. **Crear un nuevo repositorio en GitHub:**
   - Ve a https://github.com/new
   - Nombre: `cecina-fuentes-pos`
   - Descripción: "Sistema POS para CECINA FUENTES"
   - Deja todo lo demás sin marcar
   - Click en "Create repository"

2. **Conectar tu proyecto local con GitHub:**

```bash
# Reemplaza TU-USUARIO con tu nombre de usuario de GitHub
git remote add origin https://github.com/TU-USUARIO/cecina-fuentes-pos.git
git branch -M main
git push -u origin main
```

### Paso 3: Conectar GitHub con Netlify

1. **Ir a Netlify:**
   - Abre https://app.netlify.com
   - Haz login o crea una cuenta (gratis)

2. **Importar desde GitHub:**
   - Click en "Add new site" → "Import an existing project"
   - Selecciona "GitHub"
   - Autoriza a Netlify para acceder a tu GitHub
   - Busca y selecciona el repositorio `cecina-fuentes-pos`

3. **Configurar el Build:**
   - **Branch to deploy:** `main`
   - **Build command:** `npm install --legacy-peer-deps && npm run build`
   - **Publish directory:** `dist`
   - Click en "Deploy site"

4. **¡Listo!** En 2-3 minutos tu sitio estará en línea.

---

## 📋 MÉTODO 2: Despliegue Manual (Arrastra y Suelta)

### Paso 1: Compilar el Proyecto

Abre la terminal en la carpeta del proyecto:

```bash
# Instalar dependencias
npm install --legacy-peer-deps

# Compilar para producción
npm run build
```

Esto creará una carpeta llamada `dist` con todos los archivos listos para producción.

### Paso 2: Subir a Netlify

1. Ve a https://app.netlify.com
2. Haz login o crea una cuenta
3. En el panel principal, verás una zona que dice "Drag and drop your site output folder here"
4. **Arrastra la carpeta `dist`** (no todo el proyecto, solo la carpeta `dist`)
5. ¡Listo! Tu sitio se desplegará automáticamente

---

## 🔧 Solución de Problemas Comunes

### ❌ Error: "Build failed with exit code 2"

**Solución:**
```bash
# Limpiar caché y reinstalar
rm -rf node_modules
rm package-lock.json
npm install --legacy-peer-deps
npm run build
```

### ❌ Error: "Page not found" al recargar la página

**Causa:** Falta el archivo `_redirects`

**Solución:** Ya está incluido en `/public/_redirects`. Si el problema persiste:
1. Ve a Netlify Dashboard
2. Site settings → Build & deploy → Post processing
3. Verifica que las redirects estén configuradas

### ❌ Error: Las imágenes no cargan

**Causa:** Las imágenes de Unsplash están cargando correctamente desde URLs externas.

**Verificación:** Las URLs son públicas y deberían funcionar. Si ves problemas:
- Verifica tu conexión a internet
- Revisa la consola del navegador (F12) para errores específicos

### ❌ Error: "Cannot find module" durante el build

**Solución:**
```bash
npm install --legacy-peer-deps
```

---

## 🌐 Después del Despliegue

### Cambiar el Nombre del Sitio

Por defecto, Netlify te da un nombre aleatorio como `random-name-123456.netlify.app`

**Para cambiarlo:**
1. Ve a Site settings → Site details
2. Click en "Change site name"
3. Escribe algo como: `cecina-fuentes-pos`
4. Tu URL será: `https://cecina-fuentes-pos.netlify.app`

### Configurar un Dominio Personalizado (Opcional)

Si tienes un dominio propio (ej: `www.cecinafuentes.com`):

1. Ve a Site settings → Domain management
2. Click en "Add custom domain"
3. Sigue las instrucciones para configurar los DNS

---

## 🔄 Actualizar el Sitio (Método GitHub)

Después de hacer cambios en tu código:

```bash
# Agregar cambios
git add .

# Hacer commit con un mensaje descriptivo
git commit -m "Descripción de los cambios"

# Subir a GitHub
git push
```

**¡Netlify automáticamente detectará los cambios y redesplegrá tu sitio!**

---

## 🔄 Actualizar el Sitio (Método Manual)

1. Compilar nuevamente:
```bash
npm run build
```

2. En Netlify Dashboard:
   - Ve a "Deploys"
   - Arrastra la nueva carpeta `dist` a la zona de despliegue

---

## 📊 Verificar que Todo Funciona

Después del despliegue, verifica:

✅ La página principal carga (POS System)  
✅ Las imágenes de productos se ven correctamente  
✅ Puedes agregar productos al carrito  
✅ El login funciona (Admin: root, Orders: JOSE/123)  
✅ El dashboard de administración carga  
✅ Los tickets se pueden generar  
✅ El sistema de pedidos de José funciona  

---

## 🎯 URL de Ejemplo

Tu sitio estará disponible en:
- **URL temporal:** `https://random-name-123456.netlify.app`
- **URL personalizada:** `https://cecina-fuentes-pos.netlify.app` (después de cambiar el nombre)

---

## 💡 Consejos Adicionales

### Activar HTTPS Automático
- Netlify activa HTTPS automáticamente (gratis)
- Tu sitio será seguro con certificado SSL

### Monitorear Visitas
- Netlify Analytics está disponible (de pago)
- Puedes usar Google Analytics gratis

### Variables de Entorno
Si necesitas agregar configuraciones:
1. Site settings → Build & deploy → Environment
2. Agrega variables según necesites

---

## 🆘 Soporte

Si tienes problemas:

1. **Revisa los logs del build:**
   - En Netlify, ve a "Deploys" → Click en el deploy fallido → "Deploy log"

2. **Netlify Community:**
   - https://answers.netlify.com

3. **Documentación oficial:**
   - https://docs.netlify.com

---

## 📝 Checklist Final

Antes de compartir tu sitio públicamente:

- [ ] El sitio carga correctamente
- [ ] Todas las imágenes se ven
- [ ] El sistema POS funciona
- [ ] El login funciona (root y JOSE)
- [ ] Los datos se guardan en localStorage
- [ ] Los tickets se pueden imprimir
- [ ] El nombre del sitio está personalizado
- [ ] Has probado en móvil y escritorio

---

## 🎉 ¡Felicidades!

Tu sistema POS de CECINA FUENTES ya está en línea y accesible desde cualquier lugar del mundo.

**URL de acceso:** Comparte tu link de Netlify con quien necesites.

**Credenciales:**
- Admin: `root` (sin contraseña)
- Pedidos: `JOSE` / `123`

---

**Creado para:** CECINA FUENTES - Productos Cárnicos Artesanales desde 1965  
**Versión:** 1.0.0  
**Última actualización:** Octubre 2025
