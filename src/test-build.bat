@echo off
REM Script para probar el build antes de subir a Netlify (Windows)

echo 🧹 Limpiando archivos anteriores...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del package-lock.json
if exist dist rmdir /s /q dist

echo.
echo 📦 Instalando dependencias...
call npm install --legacy-peer-deps

if %errorlevel% neq 0 (
  echo ❌ Error al instalar dependencias
  exit /b 1
)

echo.
echo 🔨 Compilando proyecto...
call npm run build

if %errorlevel% neq 0 (
  echo ❌ Error al compilar
  exit /b 1
)

echo.
echo ✅ Build exitoso!
echo.
echo 📁 Archivos generados en la carpeta 'dist':
dir dist

echo.
echo 🎉 ¡Todo listo para deploy!
echo.
echo Opciones:
echo 1. Arrastra la carpeta 'dist' a Netlify
echo 2. O haz git push si conectaste con GitHub
