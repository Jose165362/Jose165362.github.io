#!/bin/bash
# Script para probar el build antes de subir a Netlify

echo "🧹 Limpiando archivos anteriores..."
rm -rf node_modules package-lock.json dist

echo ""
echo "📦 Instalando dependencias..."
npm install --legacy-peer-deps

if [ $? -ne 0 ]; then
  echo "❌ Error al instalar dependencias"
  exit 1
fi

echo ""
echo "🔨 Compilando proyecto..."
npm run build

if [ $? -ne 0 ]; then
  echo "❌ Error al compilar"
  exit 1
fi

echo ""
echo "✅ Build exitoso!"
echo ""
echo "📁 Archivos generados en la carpeta 'dist':"
ls -lh dist/

echo ""
echo "🎉 ¡Todo listo para deploy!"
echo ""
echo "Opciones:"
echo "1. Arrastra la carpeta 'dist' a Netlify"
echo "2. O haz git push si conectaste con GitHub"
