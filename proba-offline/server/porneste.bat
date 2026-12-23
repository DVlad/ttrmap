@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Lipseste Node.js. Il iei de la https://nodejs.org si pornesti din nou fisierul acesta.
  pause
  exit /b 1
)
node harti.mjs
pause
