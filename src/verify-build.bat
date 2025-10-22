@echo off
echo Verificando configuracion del proyecto...
echo.

echo Instalando dependencias...
call npm install --legacy-peer-deps

echo.
echo Compilando proyecto...
call npm run build

if exist "dist\" (
    echo.
    echo Build exitoso! La carpeta dist fue creada.
    echo.
    echo Contenido de dist:
    dir dist
    echo.
    echo El proyecto esta listo para deployar en Netlify.
) else (
    echo.
    echo Error: La carpeta dist no fue creada.
    echo Revisa los errores arriba.
)

pause
