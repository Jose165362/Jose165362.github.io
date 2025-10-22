# 📋 PASOS EXACTOS PARA DEPLOYAR

## 🎯 Método Recomendado: Deploy Manual (100% Funciona)

### Por Qué Este Método Es Mejor:
- ✅ No depende de que Netlify compile correctamente
- ✅ Ves los errores localmente antes de subir
- ✅ Más rápido (5 minutos vs 30+ minutos debuggeando)
- ✅ Funciona siempre

---

## PASO 1: Preparar tu Computadora

### ¿Tienes Node.js instalado?
Abre una terminal y ejecuta:
```bash
node --version
```

**Si ves un número (ej: v18.x.x)**: ✅ Continúa al Paso 2

**Si ves "command not found"**: 
1. Ve a https://nodejs.org/
2. Descarga la versión **LTS** (18.x)
3. Instala haciendo doble click
4. Reinicia la terminal
5. Verifica: `node --version`

---

## PASO 2: Descargar el Proyecto

En Figma Make:
1. Click en **Export** o **Download**
2. Descarga todo el proyecto como ZIP
3. Descomprime el ZIP en una carpeta (ej: `cecina-fuentes-pos`)

---

## PASO 3: Abrir Terminal en la Carpeta

### En Windows:
1. Abre la carpeta del proyecto
2. Click en la barra de dirección (donde dice C:\Users\...)
3. Escribe `cmd` y presiona Enter
4. Se abrirá la terminal en esa carpeta

### En Mac:
1. Abre la carpeta del proyecto
2. Click derecho → "Services" → "New Terminal at Folder"

### En Linux:
1. Abre la carpeta del proyecto
2. Click derecho → "Open in Terminal"

---

## PASO 4: Instalar Dependencias

En la terminal que acabas de abrir, copia y pega este comando:

```bash
npm install --legacy-peer-deps
```

**Presiona Enter** y espera (tarda 1-2 minutos).

### ¿Qué verás?
```
added 1247 packages, and audited 1248 packages in 45s
```

✅ Si ves esto, continúa

❌ Si ves errores rojos:
- Verifica que estás en la carpeta correcta
- Ejecuta: `npm cache clean --force`
- Intenta de nuevo: `npm install --legacy-peer-deps`

---

## PASO 5: Compilar el Proyecto

Ahora ejecuta:

```bash
npm run build
```

**Presiona Enter** y espera (tarda 30-60 segundos).

### ¿Qué verás?
```
vite v5.0.0 building for production...
✓ 234 modules transformed.
dist/index.html                   0.45 kB
dist/assets/index-xxxxx.css      12.34 kB
dist/assets/index-xxxxx.js      156.78 kB
✓ built in 2.34s
```

✅ Si ves esto, **¡PERFECTO!** Continúa al Paso 6

❌ Si ves errores:
- Lee el mensaje de error
- Busca líneas rojas que digan "error:"
- Comparte el error completo

---

## PASO 6: Verificar que se Creó la Carpeta `dist`

Dentro de la carpeta de tu proyecto, deberías ver una **nueva carpeta llamada `dist`**.

### Verifica:
```bash
ls dist
```

o en Windows:
```bash
dir dist
```

Deberías ver archivos como:
- `index.html`
- carpeta `assets/`
- varios archivos `.js` y `.css`

✅ Si ves estos archivos, ¡TODO ESTÁ LISTO!

---

## PASO 7: Subir a Netlify (Drag & Drop)

### Opción A: Netlify Drop (MÁS FÁCIL)

1. **Abre tu navegador** y ve a:
   ```
   https://app.netlify.com/drop
   ```

2. **Inicia sesión** en Netlify (o crea cuenta gratis)

3. **Arrastra la carpeta `dist`** a la página
   - ⚠️ **IMPORTANTE**: Solo la carpeta `dist`, NO todo el proyecto
   - Agarra la carpeta `dist` con el mouse
   - Arrástrala al cuadro que dice "Drag a folder here"

4. **Espera 10-30 segundos** mientras Netlify la sube

5. **¡LISTO!** 🎉 
   - Verás tu sitio publicado
   - Te dará una URL como: `https://random-name-123.netlify.app`
   - Copia esa URL y ábrela

### Opción B: Netlify CLI (Más Control)

Si prefieres usar la terminal:

```bash
# Instalar Netlify CLI (solo una vez)
npm install -g netlify-cli

# Iniciar sesión
netlify login

# Desplegar
netlify deploy --prod --dir=dist
```

Sigue las instrucciones:
- "Create & configure a new site" → Yes
- "Team" → Selecciona tu equipo
- "Site name" → dale un nombre (ej: cecina-fuentes-pos)

---

## PASO 8: Probar tu Sitio

Abre la URL que te dio Netlify y verifica:

- ✅ El POS System carga correctamente
- ✅ Puedes agregar productos al carrito
- ✅ El login funciona (root/123 y JOSE/123)
- ✅ Las gráficas se ven bien
- ✅ localStorage guarda datos

---

## 🔄 Actualizaciones Futuras

Cada vez que hagas cambios:

1. **Edita** tus archivos en Figma Make
2. **Descarga** el proyecto actualizado
3. **Ejecuta** en la terminal:
   ```bash
   npm install --legacy-peer-deps
   npm run build
   ```
4. **Arrastra** la nueva carpeta `dist` a Netlify Drop

Netlify creará una nueva versión automáticamente.

---

## ❌ Problemas Comunes

### "npm: command not found"
**Solución**: Instala Node.js (Paso 1)

### "Cannot find module 'vite'"
**Solución**: 
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### "EACCES: permission denied"
**Solución** (Mac/Linux):
```bash
sudo npm install --legacy-peer-deps
```

### La carpeta `dist` está vacía
**Solución**: El build falló. Lee los errores rojos del paso 5.

### "Module parse failed" al abrir el sitio
**Solución**: Asegúrate de subir la carpeta `dist`, no el proyecto completo.

---

## 💻 Comandos de Referencia Rápida

```bash
# Ver versión de Node
node --version

# Ver versión de npm
npm --version

# Limpiar caché
npm cache clean --force

# Reinstalar todo desde cero
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps

# Compilar
npm run build

# Ver contenido de dist
ls -la dist/

# Probar localmente antes de subir
npm run preview
```

---

## 🎉 ¡Éxito!

Si llegaste hasta aquí y tu sitio está funcionando:

**¡FELICIDADES!** 🎊

Tu Sistema POS de CECINA FUENTES está en línea y funcionando.

**URL final**: La que te dio Netlify (guárdala)

**Datos**: Se guardan en localStorage del navegador de cada usuario

**Futuro**: Si necesitas datos centralizados, considera migrar a Supabase

---

## 📞 ¿Necesitas Ayuda?

Si algo no funciona:

1. Lee el mensaje de error completo
2. Busca la línea que dice "Error:" o "error:"
3. Copia TODO el error (no solo una línea)
4. Comparte:
   - El error completo
   - Qué paso estabas siguiendo
   - Sistema operativo (Windows/Mac/Linux)
   - Versión de Node (`node --version`)

Esto ayudará a diagnosticar el problema rápidamente.
