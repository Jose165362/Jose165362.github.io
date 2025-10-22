# ⚡ DESPLIEGUE RÁPIDO - 5 MINUTOS

## 🎯 Opción 1: Manual (MÁS FÁCIL)

### Paso 1: Compilar
```bash
npm install --legacy-peer-deps
npm run build
```

### Paso 2: Subir a Netlify
1. Ve a https://app.netlify.com
2. Crea cuenta gratis (con Google/GitHub)
3. Arrastra la carpeta **`dist`** a la pantalla
4. ¡Listo! 🎉

**Tu sitio estará en:** `https://nombre-random.netlify.app`

---

## 🎯 Opción 2: Con GitHub (RECOMENDADO para actualizaciones)

### Paso 1: Subir a GitHub
```bash
git init
git add .
git commit -m "POS CECINA FUENTES"
git remote add origin https://github.com/TU-USUARIO/cecina-fuentes-pos.git
git push -u origin main
```

### Paso 2: Conectar con Netlify
1. En Netlify: "Add new site" → "Import from GitHub"
2. Selecciona tu repositorio
3. Build command: `npm install --legacy-peer-deps && npm run build`
4. Publish directory: `dist`
5. Click "Deploy"

**Ventaja:** Cada vez que hagas `git push`, se actualiza automáticamente.

---

## ✅ Verificar que Funciona

1. Abre tu URL de Netlify
2. Verifica que las imágenes cargan
3. Prueba agregar productos al carrito
4. Prueba el login: Admin = `root`, Pedidos = `JOSE`/`123`

---

## 🔧 Si Algo Falla

**Build failed:**
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npm run build
```

**Página en blanco:**
- Verifica que existe `/public/_redirects` ✅
- Verifica la consola del navegador (F12)

---

## 📱 Cambiar Nombre del Sitio

En Netlify:
1. Site settings → Site details
2. "Change site name"
3. Escribe: `cecina-fuentes-pos`

URL nueva: `https://cecina-fuentes-pos.netlify.app`

---

## 🎉 ¡Ya Está en Línea!

Comparte tu URL con quien necesites. El sistema funciona 100% en el navegador (no necesita servidor).

**Credenciales del sistema:**
- **Admin:** usuario `root` (sin password)
- **Pedidos:** usuario `JOSE`, password `123`
