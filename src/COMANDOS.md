# 📋 Comandos Exactos - Copia y Pega

## 🚀 OPCIÓN 1: Deploy Manual (Más Rápido)

### Paso 1: Compila
```bash
npm install --legacy-peer-deps && npm run build
```

### Paso 2: Deploy
1. Ve a https://app.netlify.com
2. Arrastra la carpeta `dist`
3. ¡Listo!

---

## 🔄 OPCIÓN 2: Deploy con GitHub

### Paso 1: Inicializa Git (si no lo has hecho)
```bash
git init
```

### Paso 2: Agrega archivos
```bash
git add .
```

### Paso 3: Haz commit
```bash
git commit -m "Sistema POS CECINA FUENTES - Listo para deploy"
```

### Paso 4: Crea repo en GitHub
1. Ve a https://github.com/new
2. Nombre: `cecina-fuentes-pos`
3. Crea el repositorio

### Paso 5: Conecta y sube
```bash
# Reemplaza TU-USUARIO con tu usuario de GitHub
git remote add origin https://github.com/TU-USUARIO/cecina-fuentes-pos.git
git branch -M main
git push -u origin main
```

### Paso 6: Conecta con Netlify
1. Ve a https://app.netlify.com
2. "Add new site" → "Import from GitHub"
3. Selecciona tu repositorio
4. Build command: `npm install --legacy-peer-deps && npm run build`
5. Publish directory: `dist`
6. Click "Deploy site"

---

## 🧹 Si Tienes Errores: Limpia Todo

```bash
# Elimina archivos temporales
rm -rf node_modules package-lock.json dist

# Reinstala
npm install --legacy-peer-deps

# Compila de nuevo
npm run build
```

**En Windows:**
```cmd
rmdir /s /q node_modules
del package-lock.json
rmdir /s /q dist
npm install --legacy-peer-deps
npm run build
```

---

## 🔍 Verificar que Todo Está Bien

```bash
# Este comando debe completarse sin errores
npm run build
```

Si ves:
```
✓ built in X.XXs
```

¡Estás listo! La carpeta `dist` está lista para subir.

---

## 📊 Actualizar el Sitio (GitHub)

Después de hacer cambios:

```bash
git add .
git commit -m "Descripción de los cambios"
git push
```

Netlify se actualiza automáticamente.

---

## 📊 Actualizar el Sitio (Manual)

```bash
npm run build
```

Luego arrastra la nueva carpeta `dist` a Netlify.

---

## 🎯 Probar Localmente

```bash
# Compila
npm run build

# Previsualiza
npm run preview
```

Abre: http://localhost:4173

---

## 📱 Cambiar Nombre en Netlify

1. Ve a tu sitio en Netlify
2. Site settings → Site details
3. Click "Change site name"
4. Escribe: `cecina-fuentes-pos`
5. Tu URL será: `https://cecina-fuentes-pos.netlify.app`

---

**Eso es todo. ¡Solo copia y pega los comandos! 🚀**
