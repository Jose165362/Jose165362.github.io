#!/bin/bash

echo "🔍 Verificando configuración del proyecto..."
echo ""

# Verificar archivos necesarios
FILES=("package.json" "vite.config.ts" "tsconfig.json" "index.html" "main.tsx" "netlify.toml")

for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file existe"
    else
        echo "❌ $file NO existe"
    fi
done

echo ""
echo "📦 Instalando dependencias..."
npm install --legacy-peer-deps

echo ""
echo "🏗️  Compilando proyecto..."
npm run build

if [ -d "dist" ]; then
    echo ""
    echo "✅ ¡Build exitoso! La carpeta dist fue creada."
    echo ""
    echo "📂 Contenido de dist:"
    ls -lh dist/
    echo ""
    echo "🚀 El proyecto está listo para deployar en Netlify."
else
    echo ""
    echo "❌ Error: La carpeta dist no fue creada."
    echo "   Revisa los errores arriba."
fi
