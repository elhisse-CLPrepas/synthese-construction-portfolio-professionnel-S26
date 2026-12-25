@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Installez Node.js 24 ou superieur puis relancez.
 pause
 exit /b 1
)
if not exist node_modules (
 call npm.cmd install
 if errorlevel 1 exit /b 1
)
call npm.cmd run dev -- --open
pause
